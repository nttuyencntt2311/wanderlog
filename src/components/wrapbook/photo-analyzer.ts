import type { OpenPhotoItem, PhotoFocalPos } from "@/lib/open-scrapbook-types";

export type PhotoOrientation = "portrait" | "square" | "landscape";
export type PhotoSubject = "person" | "scenery" | "mixed";
export type BurstGroupMode = "group-poses" | "dedupe" | "spread";

export interface PhotoAnalysis {
  photoId: string;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: PhotoOrientation;
  subject: PhotoSubject;
  recommendedFocal: PhotoFocalPos;
  /** 64-bit grayscale difference hash (9x8) for fast duplicate detection */
  dhash: number[];
  /** 64-value (8x8) normalized luminance grid for structural similarity & burst dedupe */
  microGrid: number[];
  /** 15-number normalized RGB signature (top, left, right, bottom, center) for scene/background matching */
  sceneColorSig: number[];
  /** Average perceived luminance 0..1 (separates bright daylight outdoor from dark night/indoor) */
  avgLuminance: number;
  /** Color warmth -1..+1 (negative = cool ocean/sky, positive = warm indoor/sunset) */
  warmth: number;
  lat: number | null;
  lng: number | null;
}

const analysisCache = new Map<string, PhotoAnalysis>();

function toFastThumbUrl(url: string): string {
  if (!url) return url;
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/w_180,c_limit,f_auto,q_70/");
  }
  return url;
}

export function toCloudinarySmartCropUrl(
  url: string,
  targetOrientation: PhotoOrientation,
  mediaType?: "image" | "gif" | "video"
): string {
  if (!url || mediaType === "video" || mediaType === "gif") return url;
  if (!url.includes("res.cloudinary.com") || !url.includes("/image/upload/")) {
    return url;
  }
  if (/\/image\/upload\/[^/]*(c_fill|g_auto)/.test(url)) {
    return url;
  }
  const transform =
    targetOrientation === "portrait"
      ? "c_fill,g_auto:faces,ar_3:4,w_960,f_auto,q_auto"
      : targetOrientation === "landscape"
      ? "c_fill,g_auto:faces,ar_4:3,w_1200,f_auto,q_auto"
      : "c_fill,g_auto:faces,ar_1:1,w_1000,f_auto,q_auto";

  return url.replace("/image/upload/", `/image/upload/${transform}/`);
}

function classifyOrientation(width: number, height: number): PhotoOrientation {
  if (!width || !height) return "square";
  const ratio = width / height;
  if (ratio < 0.88) return "portrait";
  if (ratio > 1.15) return "landscape";
  return "square";
}

function captionHintSubject(caption: string): PhotoSubject | null {
  const c = caption.toLowerCase();
  if (!c) return null;
  if (
    /(selfie|chân dung|portrait|nhóm|bạn bè|gia đình|cô dâu|chú rể|bé|mẹ|ba|anh|em|tôi|mình|tụi mình|chụp chung)/.test(
      c
    )
  ) {
    return "person";
  }
  if (
    /(biển|đảo|núi|rừng|hoàng hôn|bình minh|phong cảnh|bầu trời|mây|hồ|sông|thác|đèo|phố|kiến trúc|landscape|sunset|sunrise|beach)/.test(
      c
    )
  ) {
    return "scenery";
  }
  return null;
}

function isSkinRgb(r: number, g: number, b: number): boolean {
  if (r <= 95 || g <= 40 || b <= 20) return false;
  if (r <= g || r <= b || Math.abs(r - g) <= 15) return false;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max - min <= 15) return false;
  const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
  const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
  return cb >= 77 && cb <= 128 && cr >= 133 && cr <= 175;
}

function computeDHash(img: HTMLImageElement): number[] {
  try {
    const w = 9;
    const h = 8;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return [];
    ctx.drawImage(img, 0, 0, w, h);
    const { data } = ctx.getImageData(0, 0, w, h);
    const bits: number[] = [];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w - 1; x++) {
        const i1 = (y * w + x) * 4;
        const i2 = (y * w + x + 1) * 4;
        const l1 = 0.299 * data[i1] + 0.587 * data[i1 + 1] + 0.114 * data[i1 + 2];
        const l2 = 0.299 * data[i2] + 0.587 * data[i2 + 1] + 0.114 * data[i2 + 2];
        bits.push(l1 > l2 ? 1 : 0);
      }
    }
    return bits;
  } catch {
    return [];
  }
}

export function canonicalImageKey(url: string): string {
  if (!url) return "";
  try {
    const clean = url.split("?")[0].split("#")[0].trim();
    // Strip Cloudinary transformation segments so same underlying image matches
    return clean.replace(/\/image\/upload\/(?:[^/]+\/)?(v\d+\/)/, "/image/upload/$1");
  } catch {
    return url.trim();
  }
}

function computeMicroGrid(img: HTMLImageElement): number[] {
  try {
    const w = 8;
    const h = 8;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return [];
    ctx.drawImage(img, 0, 0, w, h);
    const { data } = ctx.getImageData(0, 0, w, h);
    const grid: number[] = [];
    for (let i = 0; i < w * h; i++) {
      const idx = i * 4;
      const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
      grid.push(lum);
    }
    return grid;
  } catch {
    return [];
  }
}

export function microGridDistance(a: number[], b: number[]): number {
  if (a.length === 0 || b.length === 0 || a.length !== b.length) return 1;
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += Math.abs(a[i] - b[i]);
  }
  return sum / a.length;
}

export function dHashDistance(a: number[], b: number[]): number {
  if (a.length === 0 || b.length === 0 || a.length !== b.length) return 64;
  let dist = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) dist++;
  }
  return dist;
}

export function sceneColorDistance(a: number[], b: number[]): number {
  if (a.length === 0 || b.length === 0 || a.length !== b.length) return 1;
  let weightedSum = 0;
  let totalWeight = 0;
  for (let i = 0; i < a.length; i++) {
    const w = i < 12 ? 1.45 : 0.55;
    weightedSum += Math.abs(a[i] - b[i]) * w;
    totalWeight += w;
  }
  return totalWeight > 0 ? weightedSum / totalWeight : 1;
}

function approxGpsMeters(
  lat1: number | null,
  lng1: number | null,
  lat2: number | null,
  lng2: number | null
): number | null {
  if (lat1 === null || lng1 === null || lat2 === null || lng2 === null) return null;
  const dLat = (lat2 - lat1) * 111_320;
  const dLng = (lng2 - lng1) * 111_320 * Math.cos(((lat1 + lat2) / 2) * (Math.PI / 180));
  return Math.hypot(dLat, dLng);
}

/**
 * Strict identical / accidental double-shot detector (practically the exact same frame).
 * Always filtered out even in "group-poses" mode so clone photos never sit side-by-side.
 */
export function isExactOrIdenticalBurst(a: PhotoAnalysis, b: PhotoAnalysis): boolean {
  const hashDist = dHashDistance(a.dhash, b.dhash);
  const colorDist = sceneColorDistance(a.sceneColorSig, b.sceneColorSig);
  const gridDist = microGridDistance(a.microGrid, b.microGrid);
  const lumDiff = Math.abs(a.avgLuminance - b.avgLuminance);
  if (hashDist <= 6 && lumDiff <= 0.08) return true;
  if (hashDist <= 10 && gridDist <= 0.06 && colorDist <= 0.065) return true;
  if (hashDist <= 14 && gridDist <= 0.045 && colorDist <= 0.05 && lumDiff <= 0.06) return true;
  return false;
}

/**
 * Broader near-duplicate burst shot detector (quick consecutive shots of the same pose/angle).
 * Used in "Lọc ảnh trùng" (dedupe) and "Tách khác trang" (spread) modes.
 */
export function isNearDuplicateBurst(a: PhotoAnalysis, b: PhotoAnalysis): boolean {
  if (isExactOrIdenticalBurst(a, b)) return true;
  const hashDist = dHashDistance(a.dhash, b.dhash);
  const colorDist = sceneColorDistance(a.sceneColorSig, b.sceneColorSig);
  const gridDist = microGridDistance(a.microGrid, b.microGrid);
  const lumDiff = Math.abs(a.avgLuminance - b.avgLuminance);
  if (hashDist <= 12 && lumDiff <= 0.14) return true;
  if (hashDist <= 18 && colorDist <= 0.095 && gridDist <= 0.085 && lumDiff <= 0.12) return true;
  if (colorDist <= 0.06 && gridDist <= 0.065 && lumDiff <= 0.09) return true;
  return false;
}

/**
 * Same-spot / pose-change detector: checks lighting (day vs night), warmth, GPS proximity, and background tone.
 */
export function isSameSceneOrPose(a: PhotoAnalysis, b: PhotoAnalysis): boolean {
  const lumDiff = Math.abs(a.avgLuminance - b.avgLuminance);
  const warmthDiff = Math.abs(a.warmth - b.warmth);
  // Never merge a dark night/indoor photo with a bright daylight outdoor photo
  if (lumDiff > 0.18 || warmthDiff > 0.26) return false;

  const gpsDist = approxGpsMeters(a.lat, a.lng, b.lat, b.lng);
  if (gpsDist !== null && gpsDist > 450) return false;

  const colorDist = sceneColorDistance(a.sceneColorSig, b.sceneColorSig);
  const hashDist = dHashDistance(a.dhash, b.dhash);

  if (hashDist <= 13 && colorDist <= 0.15) return true;
  if (colorDist <= 0.115 && hashDist <= 22) return true;
  if (colorDist <= 0.08) return true;
  return false;
}

/**
 * Visual harmony score between two photos (0 = identical tone, 1 = completely clashing).
 * Used so leftover singletons are ONLY paired if they actually harmonize visually.
 */
export function visualClashScore(a: PhotoAnalysis, b: PhotoAnalysis): number {
  const colorDist = sceneColorDistance(a.sceneColorSig, b.sceneColorSig);
  const lumDiff = Math.abs(a.avgLuminance - b.avgLuminance);
  const warmthDiff = Math.abs(a.warmth - b.warmth);
  return colorDist * 0.55 + lumDiff * 0.3 + warmthDiff * 0.15;
}

/**
 * Groups photos taken at the same spot (similar lighting, warmth, GPS & background)
 * into clusters globally across the trip so pose variations stay together on the same page.
 */
export function clusterPhotosByScene(
  photos: OpenPhotoItem[],
  analysisMap: Map<string, PhotoAnalysis> | undefined
): OpenPhotoItem[][] {
  if (!analysisMap || analysisMap.size === 0 || photos.length <= 1) {
    return photos.map((p) => [p]);
  }

  const clusters: { items: OpenPhotoItem[]; anchor: PhotoAnalysis | null }[] = [];

  for (const ph of photos) {
    const a = analysisMap.get(ph.photoId) || null;
    if (!a || a.sceneColorSig.length === 0) {
      clusters.push({ items: [ph], anchor: null });
      continue;
    }

    // Search across all existing clusters for the closest same-scene match (global clustering)
    let bestCluster: { items: OpenPhotoItem[]; anchor: PhotoAnalysis | null } | null = null;
    let bestDist = Infinity;

    for (let i = clusters.length - 1; i >= 0; i--) {
      const c = clusters[i];
      if (!c.anchor) continue;
      if (isSameSceneOrPose(c.anchor, a)) {
        const dist = visualClashScore(c.anchor, a);
        if (dist < bestDist) {
          bestDist = dist;
          bestCluster = c;
        }
      }
    }

    if (bestCluster) {
      bestCluster.items.push(ph);
    } else {
      clusters.push({ items: [ph], anchor: a });
    }
  }

  return clusters.map((c) => c.items);
}

/**
 * Pairs leftover singleton photos ONLY when they have visually harmonious lighting & colors.
 * Prevents clashing pairs (e.g. bright outdoor coconut trees + dark indoor night selfie).
 */
export function pairHarmoniousSingletons(
  singles: OpenPhotoItem[],
  analysisMap: Map<string, PhotoAnalysis> | undefined,
  maxPairSize: number
): OpenPhotoItem[][] {
  if (singles.length <= 1 || maxPairSize <= 1 || !analysisMap || analysisMap.size === 0) {
    return singles.map((s) => [s]);
  }

  const remaining = [...singles];
  const groups: OpenPhotoItem[][] = [];
  const HARMONY_THRESHOLD = 0.165;

  while (remaining.length > 0) {
    const seed = remaining.shift()!;
    const seedA = analysisMap.get(seed.photoId);
    const group: OpenPhotoItem[] = [seed];

    if (seedA) {
      while (group.length < maxPairSize && remaining.length > 0) {
        let bestIdx = -1;
        let bestClash = HARMONY_THRESHOLD;
        for (let i = 0; i < remaining.length; i++) {
          const candA = analysisMap.get(remaining[i].photoId);
          if (!candA) continue;
          if (Math.abs(seedA.avgLuminance - candA.avgLuminance) > 0.18) continue;
          if (Math.abs(seedA.warmth - candA.warmth) > 0.25) continue;
          const clash = visualClashScore(seedA, candA);
          if (clash < bestClash) {
            bestClash = clash;
            bestIdx = i;
          }
        }
        if (bestIdx >= 0) {
          group.push(remaining.splice(bestIdx, 1)[0]);
        } else {
          break;
        }
      }
    }

    groups.push(group);
  }

  return groups;
}

export function countDuplicateBursts(
  photos: OpenPhotoItem[],
  analysisMap: Map<string, PhotoAnalysis>
): number {
  const kept: PhotoAnalysis[] = [];
  let dupes = 0;
  for (const ph of photos) {
    const a = analysisMap.get(ph.photoId);
    if (!a || a.dhash.length === 0) continue;
    const isDup = kept.some((k) => isNearDuplicateBurst(k, a));
    if (isDup) {
      dupes++;
    } else {
      kept.push(a);
    }
  }
  return dupes;
}

export function countMultiPhotoSceneClusters(
  photos: OpenPhotoItem[],
  analysisMap: Map<string, PhotoAnalysis>
): number {
  const clusters = clusterPhotosByScene(photos, analysisMap);
  return clusters.filter((c) => c.length >= 2).length;
}

/**
 * Removes exact duplicate uploads (same photoId or canonical imageUrl) and
 * virtually identical double-shots while preserving genuine pose changes.
 */
export function filterExactDuplicates(
  photos: OpenPhotoItem[],
  analysisMap: Map<string, PhotoAnalysis> | undefined
): { ordered: OpenPhotoItem[]; skippedCount: number } {
  const seenIds = new Set<string>();
  const seenUrls = new Set<string>();
  const kept: OpenPhotoItem[] = [];
  const keptAnalyses: PhotoAnalysis[] = [];
  let skippedCount = 0;

  for (const ph of photos) {
    const urlKey = canonicalImageKey(ph.imageUrl);
    if (seenIds.has(ph.photoId) || (urlKey && seenUrls.has(urlKey))) {
      skippedCount++;
      continue;
    }
    const a = analysisMap?.get(ph.photoId);
    if (a && a.dhash.length > 0 && keptAnalyses.some((k) => isExactOrIdenticalBurst(k, a))) {
      skippedCount++;
      continue;
    }
    seenIds.add(ph.photoId);
    if (urlKey) seenUrls.add(urlKey);
    kept.push(ph);
    if (a && a.dhash.length > 0) keptAnalyses.push(a);
  }

  return { ordered: kept, skippedCount };
}

export function applyBurstStrategy(
  photos: OpenPhotoItem[],
  analysisMap: Map<string, PhotoAnalysis> | undefined,
  dedupe: boolean
): { ordered: OpenPhotoItem[]; skippedCount: number } {
  // Always strip exact duplicate photoIds / identical image URLs first
  const seenIds = new Set<string>();
  const seenUrls = new Set<string>();
  const uniquePhotos: OpenPhotoItem[] = [];
  let exactDupCount = 0;

  for (const ph of photos) {
    const urlKey = canonicalImageKey(ph.imageUrl);
    if (seenIds.has(ph.photoId) || (urlKey && seenUrls.has(urlKey))) {
      exactDupCount++;
      continue;
    }
    seenIds.add(ph.photoId);
    if (urlKey) seenUrls.add(urlKey);
    uniquePhotos.push(ph);
  }

  if (!analysisMap || analysisMap.size === 0 || uniquePhotos.length <= 1) {
    return { ordered: uniquePhotos, skippedCount: exactDupCount };
  }

  const primary: OpenPhotoItem[] = [];
  const primaryAnalyses: PhotoAnalysis[] = [];
  const duplicates: OpenPhotoItem[] = [];

  for (const ph of uniquePhotos) {
    const a = analysisMap.get(ph.photoId);
    if (!a || a.dhash.length === 0) {
      primary.push(ph);
      continue;
    }
    const isDup = primaryAnalyses.some((k) => isNearDuplicateBurst(k, a));
    if (isDup) {
      duplicates.push(ph);
    } else {
      primary.push(ph);
      primaryAnalyses.push(a);
    }
  }

  if (dedupe) {
    return { ordered: primary, skippedCount: exactDupCount + duplicates.length };
  }

  return { ordered: [...primary, ...duplicates], skippedCount: exactDupCount };
}

function analyzePixels(img: HTMLImageElement): {
  subject: PhotoSubject;
  recommendedFocal: PhotoFocalPos;
  sceneColorSig: number[];
  avgLuminance: number;
  warmth: number;
} {
  try {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      return {
        subject: "mixed",
        recommendedFocal: "center",
        sceneColorSig: [],
        avgLuminance: 0.5,
        warmth: 0,
      };
    }

    ctx.drawImage(img, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    let centerSkin = 0;
    let centerTotal = 0;
    let upperSkin = 0;
    let upperTotal = 0;
    let skyOrWaterOrGreen = 0;
    let lumSum = 0;
    let warmthSum = 0;
    const totalPixels = size * size;

    const sums = Array.from({ length: 5 }, () => [0, 0, 0, 0]);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        lumSum += (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        warmthSum += (r - b) / 255;

        const reg =
          y < size * 0.25
            ? 0
            : y > size * 0.75
            ? 3
            : x < size * 0.25
            ? 1
            : x > size * 0.75
            ? 2
            : 4;
        sums[reg][0] += r;
        sums[reg][1] += g;
        sums[reg][2] += b;
        sums[reg][3] += 1;

        const inCenterX = x >= size * 0.18 && x <= size * 0.82;
        const inUpperBodyY = y >= size * 0.1 && y <= size * 0.65;
        const inUpperThird = y < size * 0.42;

        if (inCenterX && inUpperBodyY) {
          centerTotal++;
          if (isSkinRgb(r, g, b)) {
            centerSkin++;
            if (inUpperThird) upperSkin++;
          }
        }
        if (inUpperThird) {
          upperTotal++;
        }

        const isBlueCyan = b > r + 18 && b > 105 && g > 75;
        const isGreen = g > r + 12 && g > b + 12 && g > 70;
        if (isBlueCyan || isGreen) {
          skyOrWaterOrGreen++;
        }
      }
    }

    const sceneColorSig: number[] = [];
    for (const [sr, sg, sb, cnt] of sums) {
      const denom = Math.max(1, cnt) * 255;
      sceneColorSig.push(sr / denom, sg / denom, sb / denom);
    }

    const avgLuminance = lumSum / totalPixels;
    const warmth = warmthSum / totalPixels;
    const skinRatio = centerTotal > 0 ? centerSkin / centerTotal : 0;
    const upperSkinRatio = upperTotal > 0 ? upperSkin / upperTotal : 0;
    const natureRatio = skyOrWaterOrGreen / totalPixels;

    if (skinRatio >= 0.065 || upperSkinRatio >= 0.045) {
      return {
        subject: "person",
        recommendedFocal: upperSkinRatio >= 0.03 ? "top" : "center",
        sceneColorSig,
        avgLuminance,
        warmth,
      };
    }

    if (natureRatio >= 0.36 && skinRatio < 0.03) {
      return {
        subject: "scenery",
        recommendedFocal: "center",
        sceneColorSig,
        avgLuminance,
        warmth,
      };
    }

    return {
      subject: "mixed",
      recommendedFocal: "center",
      sceneColorSig,
      avgLuminance,
      warmth,
    };
  } catch {
    return {
      subject: "mixed",
      recommendedFocal: "center",
      sceneColorSig: [],
      avgLuminance: 0.5,
      warmth: 0,
    };
  }
}

async function detectFaceIfSupported(
  img: HTMLImageElement
): Promise<{ hasFace: boolean; topBias: boolean } | null> {
  try {
    const Win = window as unknown as {
      FaceDetector?: new (opts?: { fastMode?: boolean; maxDetectedFaces?: number }) => {
        detect: (image: HTMLImageElement) => Promise<Array<{ boundingBox: DOMRectReadOnly }>>;
      };
    };
    if (!Win.FaceDetector) return null;
    const detector = new Win.FaceDetector({ fastMode: true, maxDetectedFaces: 5 });
    const faces = await detector.detect(img);
    if (!faces || faces.length === 0) {
      return { hasFace: false, topBias: false };
    }
    const minY = Math.min(...faces.map((f) => f.boundingBox.top));
    const topBias = img.naturalHeight > 0 && minY / img.naturalHeight < 0.45;
    return { hasFace: true, topBias };
  } catch {
    return null;
  }
}

function loadImage(url: string, withCors: boolean): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (withCors) img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Image load failed"));
    img.src = url;
  });
}

export async function analyzeSinglePhoto(
  photo: OpenPhotoItem
): Promise<PhotoAnalysis> {
  const cached = analysisCache.get(photo.photoId);
  if (cached) return cached;

  const fallback: PhotoAnalysis = {
    photoId: photo.photoId,
    width: 1000,
    height: 1000,
    aspectRatio: 1,
    orientation: "square",
    subject: captionHintSubject(photo.caption) || "mixed",
    recommendedFocal: "center",
    dhash: [],
    microGrid: [],
    sceneColorSig: [],
    avgLuminance: 0.5,
    warmth: 0,
    lat: photo.lat,
    lng: photo.lng,
  };

  if (photo.mediaType === "video") {
    analysisCache.set(photo.photoId, fallback);
    return fallback;
  }

  const thumbUrl = toFastThumbUrl(photo.imageUrl);
  let img: HTMLImageElement | null = null;
  let corsOk = true;
  try {
    img = await loadImage(thumbUrl, true);
  } catch {
    corsOk = false;
    try {
      img = await loadImage(thumbUrl, false);
    } catch {
      analysisCache.set(photo.photoId, fallback);
      return fallback;
    }
  }

  const width = img.naturalWidth || 1000;
  const height = img.naturalHeight || 1000;
  const aspectRatio = height > 0 ? width / height : 1;
  const orientation = classifyOrientation(width, height);

  let subject: PhotoSubject = captionHintSubject(photo.caption) || "mixed";
  let recommendedFocal: PhotoFocalPos = "center";
  let dhash: number[] = [];
  let microGrid: number[] = [];
  let sceneColorSig: number[] = [];
  let avgLuminance = 0.5;
  let warmth = 0;

  if (corsOk) {
    dhash = computeDHash(img);
    microGrid = computeMicroGrid(img);
    const px = analyzePixels(img);
    sceneColorSig = px.sceneColorSig;
    avgLuminance = px.avgLuminance;
    warmth = px.warmth;
    const faceResult = await detectFaceIfSupported(img);
    if (faceResult?.hasFace) {
      subject = "person";
      recommendedFocal = faceResult.topBias ? "top" : "center";
    } else {
      if (subject === "mixed") {
        subject = px.subject;
      }
      recommendedFocal = px.recommendedFocal;
      if (faceResult && !faceResult.hasFace && subject === "person") {
        subject = captionHintSubject(photo.caption) || px.subject;
      }
    }
  }

  const result: PhotoAnalysis = {
    photoId: photo.photoId,
    width,
    height,
    aspectRatio,
    orientation,
    subject,
    recommendedFocal,
    dhash,
    microGrid,
    sceneColorSig,
    avgLuminance,
    warmth,
    lat: photo.lat,
    lng: photo.lng,
  };
  analysisCache.set(photo.photoId, result);
  return result;
}

export async function analyzePhotosBatch(
  photos: OpenPhotoItem[],
  concurrency = 10
): Promise<Map<string, PhotoAnalysis>> {
  const resultMap = new Map<string, PhotoAnalysis>();
  const pending: OpenPhotoItem[] = [];

  for (const ph of photos) {
    const cached = analysisCache.get(ph.photoId);
    if (cached) {
      resultMap.set(ph.photoId, cached);
    } else {
      pending.push(ph);
    }
  }

  for (let i = 0; i < pending.length; i += concurrency) {
    const chunk = pending.slice(i, i + concurrency);
    const settled = await Promise.all(chunk.map((ph) => analyzeSinglePhoto(ph)));
    for (const item of settled) {
      resultMap.set(item.photoId, item);
    }
  }

  return resultMap;
}
