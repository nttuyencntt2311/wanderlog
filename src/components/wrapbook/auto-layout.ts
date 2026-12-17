import type {
  OpenPhotoItem,
  PhotoFocalPos,
  WrapbookPage,
  WrapbookStyleId,
} from "@/lib/open-scrapbook-types";
import {
  applyBurstStrategy,
  canonicalImageKey,
  clusterPhotosByScene,
  filterExactDuplicates,
  pairHarmoniousSingletons,
  type BurstGroupMode,
  type PhotoAnalysis,
  type PhotoOrientation,
  type PhotoSubject,
} from "./photo-analyzer";
import {
  AIRMAIL_LAYOUTS,
  CAFE_RECEIPT_LAYOUTS,
  EDITORIAL_LAYOUTS,
  EVERYDAY_DEAR_LAYOUTS,
  EVERYDAY_LITTLE_LAYOUTS,
  EVERYDAY_MORNING_LAYOUTS,
  EVERYDAY_OLDDAYS_LAYOUTS,
  FAMILY_BESTIES_LAYOUTS,
  FAMILY_GRANDMA_LAYOUTS,
  FAMILY_HEIRLOOM_LAYOUTS,
  FAMILY_HOURS_LAYOUTS,
  FAMILY_WORLD_LAYOUTS,
  FILM35MM_LAYOUTS,
  GPSMAP_LAYOUTS,
  HOBONICHI_LAYOUTS,
  LOVE_COSMOS_LAYOUTS,
  LOVE_GREEN_LAYOUTS,
  LOVE_NIGHT_LAYOUTS,
  LOVE_STORY_LAYOUTS,
  LOVE_SUNDAY_LAYOUTS,
  PANTONE_LAYOUTS,
  PET_CLUB_LAYOUTS,
  PET_COUTURE_LAYOUTS,
  PET_EDITORIAL_LAYOUTS,
  PET_POSTCARDS_LAYOUTS,
  PET_WILD_LAYOUTS,
  POLAROID_LAYOUTS,
  SWISS_JP_LAYOUTS,
  WIDESCREEN_LAYOUTS,
  type BookTemplateId,
} from "./wrapbook-catalog";

export type AutoLayoutDensity = "airy" | "balanced" | "dense";
export type AutoLayoutMode = "unused" | "rebuild";
export type AutoPhotoFitMode = "smart-crop" | "contain";

type SlotPreference = {
  orientation?: PhotoOrientation;
  subject?: PhotoSubject;
};

interface RawLayoutEntry {
  id: string;
  name: string;
  desc: string;
  slots?: number;
}

interface ResolvedLayoutEntry {
  id: string;
  slots: number;
  slotPrefs: SlotPreference[];
}

function formatGpsCoord(lat: number, lng: number): string {
  const latDir = lat >= 0 ? "N" : "S";
  const lngDir = lng >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(4)}° ${latDir} · ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

function inferSlots(entry: RawLayoutEntry): number {
  if (typeof entry.slots === "number" && entry.slots >= 1) {
    return Math.min(6, Math.max(1, entry.slots));
  }
  const haystack = `${entry.id} ${entry.name} ${entry.desc}`.toLowerCase();
  const explicitNum = haystack.match(/(\d+)\s*(ảnh|khung|polaroid|tấm|hình|thẻ|ô)/);
  if (explicitNum) {
    const n = parseInt(explicitNum[1], 10);
    if (n >= 1 && n <= 8) return Math.min(6, n);
  }
  if (/(contact|6|six|sheet|filmstrip)/.test(haystack)) return 4;
  if (/(quad|4|four|strip|grid-4|collage-4|moments|memories)/.test(haystack)) return 4;
  if (/(triptych|trio|3|three|collage-3)/.test(haystack)) return 3;
  if (/(diptych|duet|duo|pair|2|two|cặp|đôi|split)/.test(haystack)) return 2;
  if (
    /(cover|bìa|hero|quote|letter|thư|closing|kết|single|solo|portrait|full|toàn cảnh)/.test(
      haystack
    )
  ) {
    return 1;
  }
  return 2;
}

function inferSlotPrefs(entry: RawLayoutEntry, slots: number): SlotPreference[] {
  const haystack = `${entry.id} ${entry.name} ${entry.desc}`.toLowerCase();
  const isLandscape =
    /(16:9|ngang|panorama|toàn cảnh|architecture|widescreen|cover|bìa|cinematic|horizon|map|bản đồ|banner)/.test(
      haystack
    );
  const isPortrait =
    /(dọc|portrait|asymmetric|diptych|cặp ảnh dọc|3:4|4:5|chân dung|polaroid|thẻ|triptych)/.test(
      haystack
    );
  const prefersScenery =
    /(cảnh|landscape|panorama|toàn cảnh|architecture|map|bản đồ|horizon|sunset|biển|vườn|garden|cover|bìa)/.test(
      haystack
    );
  const prefersPerson =
    /(chân dung|portrait|người|polaroid|selfie|bestie|couple|gia đình|cặp|bên nhau)/.test(
      haystack
    );

  return Array.from({ length: slots }, (_, idx) => {
    if (idx === 0 && slots >= 3 && !isPortrait) {
      return {
        orientation: isLandscape ? "landscape" : "portrait",
        subject: prefersScenery ? "scenery" : undefined,
      };
    }
    return {
      orientation: isLandscape ? "landscape" : isPortrait ? "portrait" : undefined,
      subject: prefersPerson ? "person" : prefersScenery ? "scenery" : undefined,
    };
  });
}

interface TemplateLayoutCatalogEntry {
  extraKey: string;
  styleId: WrapbookStyleId;
  layouts: ResolvedLayoutEntry[];
}

function toResolved(arr: RawLayoutEntry[]): ResolvedLayoutEntry[] {
  return arr.map((item) => {
    const slots = inferSlots(item);
    return {
      id: item.id,
      slots,
      slotPrefs: inferSlotPrefs(item, slots),
    };
  });
}

const TEMPLATE_LAYOUT_MAP: Record<BookTemplateId, TemplateLayoutCatalogEntry> = {
  editorial: { extraKey: "editorialLayout", styleId: "kinfolk", layouts: toResolved(EDITORIAL_LAYOUTS) },
  polaroid: { extraKey: "polaroidLayout", styleId: "cosmos", layouts: toResolved(POLAROID_LAYOUTS) },
  airmail: { extraKey: "airmailLayout", styleId: "airmail", layouts: toResolved(AIRMAIL_LAYOUTS) },
  film35mm: { extraKey: "film35mmLayout", styleId: "darkroom", layouts: toResolved(FILM35MM_LAYOUTS) },
  gpsmap: { extraKey: "gpsMapLayout", styleId: "gps-map", layouts: toResolved(GPSMAP_LAYOUTS) },
  cafereceipt: { extraKey: "cafeReceiptLayout", styleId: "cafe-receipt", layouts: toResolved(CAFE_RECEIPT_LAYOUTS) },
  swissjp: { extraKey: "swissJpLayout", styleId: "photobook", layouts: toResolved(SWISS_JP_LAYOUTS) },
  pantone: { extraKey: "pantoneLayout", styleId: "pantone", layouts: toResolved(PANTONE_LAYOUTS) },
  hobonichi: { extraKey: "hoboLayout", styleId: "hobonichi", layouts: toResolved(HOBONICHI_LAYOUTS) },
  widescreen: { extraKey: "wideLayout", styleId: "widescreen", layouts: toResolved(WIDESCREEN_LAYOUTS) },
  "pet-editorial": { extraKey: "petLayout", styleId: "kinfolk", layouts: toResolved(PET_EDITORIAL_LAYOUTS) },
  "pet-postcards": { extraKey: "ppLayout", styleId: "kinfolk", layouts: toResolved(PET_POSTCARDS_LAYOUTS) },
  "pet-club": { extraKey: "pcLayout", styleId: "kinfolk", layouts: toResolved(PET_CLUB_LAYOUTS) },
  "pet-wild": { extraKey: "wwLayout", styleId: "kinfolk", layouts: toResolved(PET_WILD_LAYOUTS) },
  "pet-couture": { extraKey: "pcoutLayout", styleId: "kinfolk", layouts: toResolved(PET_COUTURE_LAYOUTS) },
  "love-story": { extraKey: "lsLayout", styleId: "kinfolk", layouts: toResolved(LOVE_STORY_LAYOUTS) },
  "love-sunday": { extraKey: "losLayout", styleId: "kinfolk", layouts: toResolved(LOVE_SUNDAY_LAYOUTS) },
  "love-night": { extraKey: "lnLayout", styleId: "kinfolk", layouts: toResolved(LOVE_NIGHT_LAYOUTS) },
  "love-green": { extraKey: "lgLayout", styleId: "kinfolk", layouts: toResolved(LOVE_GREEN_LAYOUTS) },
  "love-cosmos": { extraKey: "lcLayout", styleId: "kinfolk", layouts: toResolved(LOVE_COSMOS_LAYOUTS) },
  "family-world": { extraKey: "fwLayout", styleId: "kinfolk", layouts: toResolved(FAMILY_WORLD_LAYOUTS) },
  "family-besties": { extraKey: "fbLayout", styleId: "kinfolk", layouts: toResolved(FAMILY_BESTIES_LAYOUTS) },
  "family-grandma": { extraKey: "fgLayout", styleId: "kinfolk", layouts: toResolved(FAMILY_GRANDMA_LAYOUTS) },
  "family-heirloom": { extraKey: "fhLayout", styleId: "kinfolk", layouts: toResolved(FAMILY_HEIRLOOM_LAYOUTS) },
  "family-hours": { extraKey: "fkLayout", styleId: "kinfolk", layouts: toResolved(FAMILY_HOURS_LAYOUTS) },
  "everyday-little": { extraKey: "llLayout", styleId: "kinfolk", layouts: toResolved(EVERYDAY_LITTLE_LAYOUTS) },
  "everyday-dear": { extraKey: "deLayout", styleId: "kinfolk", layouts: toResolved(EVERYDAY_DEAR_LAYOUTS) },
  "everyday-morning": { extraKey: "emLayout", styleId: "kinfolk", layouts: toResolved(EVERYDAY_MORNING_LAYOUTS) },
  "everyday-olddays": { extraKey: "odLayout", styleId: "kinfolk", layouts: toResolved(EVERYDAY_OLDDAYS_LAYOUTS) },
};

export function getUsedPhotoIds(pages: WrapbookPage[]): Set<string> {
  const used = new Set<string>();
  for (const pg of pages) {
    for (const id of pg.photoIds || []) {
      if (id && id.trim()) used.add(id);
    }
  }
  return used;
}

export function getUnusedPhotos(
  photos: OpenPhotoItem[],
  pages: WrapbookPage[]
): OpenPhotoItem[] {
  const used = getUsedPhotoIds(pages);
  return photos.filter((p) => !used.has(p.photoId));
}

function scoreLayoutForQueue(
  layout: ResolvedLayoutEntry,
  queue: OpenPhotoItem[],
  analysisMap?: Map<string, PhotoAnalysis>
): number {
  if (!analysisMap || analysisMap.size === 0) return 0;
  const lookahead = queue.slice(0, Math.min(queue.length, layout.slots + 4));
  let score = 0;
  for (const pref of layout.slotPrefs) {
    const hasMatch = lookahead.some((ph) => {
      const a = analysisMap.get(ph.photoId);
      if (!a) return false;
      const oriMatch = !pref.orientation || a.orientation === pref.orientation;
      const subMatch = !pref.subject || a.subject === pref.subject;
      return oriMatch && subMatch;
    });
    if (hasMatch) score += 2;
  }
  return score;
}

function pickLayoutForBatch(
  layouts: ResolvedLayoutEntry[],
  queue: OpenPhotoItem[],
  density: AutoLayoutDensity,
  pageIdx: number,
  lastLayoutId: string | null,
  isOpeningPage: boolean,
  analysisMap?: Map<string, PhotoAnalysis>
): ResolvedLayoutEntry {
  const remaining = queue.length;
  if (layouts.length === 0) {
    return { id: "cover", slots: Math.min(remaining, 2), slotPrefs: [] };
  }

  if (isOpeningPage) {
    return layouts[0];
  }

  const [minSlots, maxSlots] =
    density === "airy"
      ? [1, 2]
      : density === "dense"
      ? [3, 6]
      : [2, 4];

  let pool = layouts.filter(
    (l) => l.slots >= minSlots && l.slots <= Math.min(maxSlots, Math.max(1, remaining))
  );
  if (pool.length === 0) {
    pool = layouts.filter((l) => l.slots <= Math.max(1, remaining));
  }
  if (pool.length === 0) {
    pool = layouts.filter((l) => l.slots >= minSlots && l.slots <= maxSlots);
  }
  if (pool.length === 0) {
    pool = layouts;
  }

  const nonRepeating =
    pool.length > 1 && lastLayoutId ? pool.filter((l) => l.id !== lastLayoutId) : pool;
  const candidates = nonRepeating.length > 0 ? nonRepeating : pool;

  if (analysisMap && analysisMap.size > 0 && candidates.length > 1) {
    const scored = candidates
      .map((c) => ({
        layout: c,
        score: scoreLayoutForQueue(c, queue, analysisMap),
      }))
      .sort((a, b) => b.score - a.score);
    const bestScore = scored[0].score;
    const topTier = scored.filter((s) => s.score >= bestScore - 1).map((s) => s.layout);
    return topTier[pageIdx % topTier.length];
  }

  return candidates[pageIdx % candidates.length];
}

function pickBestPhotoForSlot(
  queue: OpenPhotoItem[],
  pref: SlotPreference,
  analysisMap?: Map<string, PhotoAnalysis>
): OpenPhotoItem {
  if (!analysisMap || analysisMap.size === 0 || queue.length <= 1) {
    return queue.shift()!;
  }

  const windowSize = Math.min(queue.length, 16);
  let bestIdx = 0;
  let bestScore = -999;

  for (let i = 0; i < windowSize; i++) {
    const a = analysisMap.get(queue[i].photoId);
    let score = -i * 0.15;
    if (a) {
      if (pref.orientation) {
        if (a.orientation === pref.orientation) score += 6;
        else if (a.orientation === "square") score += 2;
        else score -= 4;
      }
      if (pref.subject) {
        if (a.subject === pref.subject) score += 5;
        else if (a.subject === "mixed") score += 1;
        else score -= 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }

  const [picked] = queue.splice(bestIdx, 1);
  return picked;
}

export function buildAutoLayoutPages(params: {
  photos: OpenPhotoItem[];
  existingPages: WrapbookPage[];
  templatePage: WrapbookPage;
  templateId: BookTemplateId;
  tripTitle: string;
  mode: AutoLayoutMode;
  density: AutoLayoutDensity;
  fitMode?: AutoPhotoFitMode;
  burstMode?: BurstGroupMode;
  photoAnalysis?: Map<string, PhotoAnalysis>;
  createPage: (
    title: string,
    photoIds: string[],
    styleId: WrapbookStyleId,
    pageNumber: number
  ) => WrapbookPage;
}): {
  pages: WrapbookPage[];
  placedCount: number;
  addedPageCount: number;
  focusPageId: string;
  personCount: number;
  sceneryCount: number;
  skippedDuplicates: number;
} {
  const {
    photos,
    existingPages,
    templatePage,
    templateId,
    tripTitle,
    mode,
    density,
    fitMode = "smart-crop",
    burstMode = "group-poses",
    photoAnalysis,
    createPage,
  } = params;

  const catalog = TEMPLATE_LAYOUT_MAP[templateId] || TEMPLATE_LAYOUT_MAP.editorial;
  const smartCropEnabled = fitMode === "smart-crop";
  const inheritedExtras: Record<string, string> = {
    ...(templatePage.extras || {}),
    templateId,
    photoFit: fitMode === "contain" ? "contain" : "cover",
    smartCrop: smartCropEnabled ? "true" : "false",
  };

  let basePages: WrapbookPage[] =
    mode === "rebuild"
      ? []
      : existingPages.map((pg) => ({
          ...pg,
          photoIds: [...(pg.photoIds || [])],
          extras: {
            ...(pg.extras || {}),
            photoFit: fitMode === "contain" ? "contain" : "cover",
            smartCrop: smartCropEnabled ? "true" : "false",
          },
        }));

  const existingUrlKeys = new Set<string>();
  if (mode === "unused") {
    const byId = new Map(photos.map((p) => [p.photoId, p]));
    for (const pg of basePages) {
      for (const pid of pg.photoIds || []) {
        const ph = byId.get(pid);
        if (ph) {
          const k = canonicalImageKey(ph.imageUrl);
          if (k) existingUrlKeys.add(k);
        }
      }
    }
  }

  const rawQueue: OpenPhotoItem[] = (
    mode === "rebuild" ? [...photos] : getUnusedPhotos(photos, basePages)
  ).filter((p) => {
    if (mode !== "unused") return true;
    const k = canonicalImageKey(p.imageUrl);
    return !k || !existingUrlKeys.has(k);
  });

  const burstResult =
    burstMode === "group-poses"
      ? filterExactDuplicates(rawQueue, photoAnalysis)
      : applyBurstStrategy(rawQueue, photoAnalysis, burstMode === "dedupe");
  const queue = burstResult.ordered;
  const skippedDuplicates = burstResult.skippedCount;

  if (queue.length === 0) {
    return {
      pages: basePages,
      placedCount: 0,
      addedPageCount: 0,
      focusPageId: templatePage.id,
      personCount: 0,
      sceneryCount: 0,
      skippedDuplicates,
    };
  }

  let placedCount = 0;
  let personCount = 0;
  let sceneryCount = 0;

  const buildBatchMeta = (
    batch: OpenPhotoItem[],
    prefs: SlotPreference[]
  ): {
    focals: Record<string, PhotoFocalPos>;
    cropSlots: Record<string, PhotoOrientation>;
    gpsText: string;
    hasGps: boolean;
  } => {
    const focals: Record<string, PhotoFocalPos> = {};
    const cropSlots: Record<string, PhotoOrientation> = {};
    let gpsPhoto: OpenPhotoItem | undefined;

    batch.forEach((ph, idx) => {
      const a = photoAnalysis?.get(ph.photoId);
      if (a) {
        if (a.subject === "person") personCount++;
        else if (a.subject === "scenery") sceneryCount++;
        if (a.recommendedFocal !== "center") {
          focals[ph.photoId] = a.recommendedFocal;
        }
      }
      const targetOri: PhotoOrientation =
        prefs[idx]?.orientation || a?.orientation || "portrait";
      cropSlots[ph.photoId] = targetOri;
      if (!gpsPhoto && ph.lat !== null && ph.lng !== null) {
        gpsPhoto = ph;
      }
    });

    return {
      focals,
      cropSlots,
      gpsText:
        gpsPhoto && gpsPhoto.lat !== null && gpsPhoto.lng !== null
          ? formatGpsCoord(gpsPhoto.lat, gpsPhoto.lng)
          : "",
      hasGps: Boolean(gpsPhoto),
    };
  };

  // In "unused" mode, top up any empty pages first
  if (mode === "unused" && basePages.length > 0) {
    basePages = basePages.map((pg) => {
      if (queue.length === 0) return pg;
      const realIds = (pg.photoIds || []).filter((id) => Boolean(id && id.trim()));
      if (realIds.length > 0) return pg;

      const currentLayoutId = pg.extras?.[catalog.extraKey];
      const matched = catalog.layouts.find((l) => l.id === currentLayoutId);
      const targetSlots = Math.min(
        queue.length,
        matched ? matched.slots : density === "airy" ? 1 : density === "dense" ? 4 : 2
      );
      const prefs = matched?.slotPrefs || [];
      const batch: OpenPhotoItem[] = [];
      for (let s = 0; s < targetSlots && queue.length > 0; s++) {
        batch.push(pickBestPhotoForSlot(queue, prefs[s] || {}, photoAnalysis));
      }
      placedCount += batch.length;
      const meta = buildBatchMeta(batch, prefs);
      return {
        ...pg,
        story:
          pg.story.startsWith("Bấm trực tiếp vào") ? "" : pg.story,
        photoIds: batch.map((p) => p.photoId),
        photoFocals: { ...(pg.photoFocals || {}), ...meta.focals },
        extras: {
          ...(pg.extras || {}),
          smartCropSlots: JSON.stringify(meta.cropSlots),
          showGps: meta.hasGps ? "true" : "false",
          gpsText: meta.gpsText,
        },
      };
    });
  }

  const newPages: WrapbookPage[] = [];
  const stamp = Date.now().toString(36);
  let lastLayoutId: string | null =
    basePages.length > 0
      ? basePages[basePages.length - 1].extras?.[catalog.extraKey] || null
      : null;

  // Helper to pick a layout matching a target cluster size (for "group-poses" mode)
  const pickLayoutForClusterSize = (
    targetCount: number,
    clusterPhotos: OpenPhotoItem[],
    step: number,
    isOpening: boolean
  ): ResolvedLayoutEntry => {
    if (isOpening && catalog.layouts.length > 0) return catalog.layouts[0];
    const maxCap = density === "airy" ? 2 : density === "dense" ? 6 : 4;
    const desired = Math.min(maxCap, Math.max(1, targetCount));
    const exact = catalog.layouts.filter((l) => l.slots === desired);
    const pool =
      exact.length > 0
        ? exact
        : catalog.layouts
            .slice()
            .sort((a, b) => Math.abs(a.slots - desired) - Math.abs(b.slots - desired))
            .slice(0, Math.min(3, catalog.layouts.length));
    const nonRep =
      pool.length > 1 && lastLayoutId ? pool.filter((l) => l.id !== lastLayoutId) : pool;
    const cands = nonRep.length > 0 ? nonRep : pool;
    return cands[step % cands.length] || pickLayoutForBatch(
      catalog.layouts,
      clusterPhotos,
      density,
      step,
      lastLayoutId,
      isOpening,
      photoAnalysis
    );
  };

  // Build page batches: either scene-grouped clusters ("group-poses") or sequential queue
  const plannedBatches: { layout: ResolvedLayoutEntry; batch: OpenPhotoItem[]; isOpening: boolean }[] = [];

  if (burstMode === "group-poses" && queue.length > 0) {
    const rawClusters = clusterPhotosByScene(queue, photoAnalysis);
    const maxPerPage = density === "airy" ? 2 : density === "dense" ? 5 : 4;
    const minPerPage = density === "airy" ? 1 : density === "dense" ? 3 : 2;

    // Keep multi-photo same-scene pose clusters together, and pair leftover singletons
    // ONLY with visually harmonious partners (never gluing bright daylight beach + dark night selfie).
    const grouped: OpenPhotoItem[][] = [];
    const leftoverSingles: OpenPhotoItem[] = [];

    for (const cluster of rawClusters) {
      if (cluster.length === 1) {
        leftoverSingles.push(cluster[0]);
      } else {
        for (let i = 0; i < cluster.length; i += maxPerPage) {
          grouped.push(cluster.slice(i, i + maxPerPage));
        }
      }
    }

    if (leftoverSingles.length > 0) {
      const harmoniousGroups = pairHarmoniousSingletons(
        leftoverSingles,
        photoAnalysis,
        minPerPage
      );
      grouped.push(...harmoniousGroups);
    }

    grouped.forEach((group, idx) => {
      const isOpening = mode === "rebuild" && idx === 0;
      const chosenLayout = pickLayoutForClusterSize(group.length, group, idx, isOpening);
      const localQueue = [...group];
      // If layout has fewer slots than group, spill remainder into a follow-up page
      while (localQueue.length > 0) {
        const subStep = plannedBatches.length;
        const subOpening = isOpening && subStep === 0;
        const layout =
          subStep === idx
            ? chosenLayout
            : pickLayoutForClusterSize(localQueue.length, localQueue, subStep, subOpening);
        const take = Math.min(localQueue.length, Math.max(1, layout.slots));
        const batch: OpenPhotoItem[] = [];
        for (let s = 0; s < take && localQueue.length > 0; s++) {
          batch.push(pickBestPhotoForSlot(localQueue, layout.slotPrefs[s] || {}, photoAnalysis));
        }
        lastLayoutId = layout.id;
        plannedBatches.push({ layout, batch, isOpening: subOpening });
      }
    });
  } else {
    let step = 0;
    while (queue.length > 0) {
      const isOpening = mode === "rebuild" && step === 0;
      const chosenLayout = pickLayoutForBatch(
        catalog.layouts,
        queue,
        density,
        step,
        lastLayoutId,
        isOpening,
        photoAnalysis
      );
      const effectiveTake = Math.min(queue.length, Math.max(1, chosenLayout.slots));
      const batch: OpenPhotoItem[] = [];
      for (let s = 0; s < effectiveTake && queue.length > 0; s++) {
        batch.push(
          pickBestPhotoForSlot(queue, chosenLayout.slotPrefs[s] || {}, photoAnalysis)
        );
      }
      lastLayoutId = chosenLayout.id;
      plannedBatches.push({ layout: chosenLayout, batch, isOpening });
      step += 1;
    }
  }

  const placedIds = new Set<string>(
    mode === "unused" ? Array.from(getUsedPhotoIds(basePages)) : []
  );
  const placedUrls = new Set<string>(existingUrlKeys);

  let pageStep = 0;
  for (const { layout: chosenLayout, batch: rawBatch, isOpening: isOpeningPage } of plannedBatches) {
    const batch = rawBatch.filter((ph) => {
      const urlKey = canonicalImageKey(ph.imageUrl);
      if (placedIds.has(ph.photoId) || (urlKey && placedUrls.has(urlKey))) {
        return false;
      }
      placedIds.add(ph.photoId);
      if (urlKey) placedUrls.add(urlKey);
      return true;
    });
    if (batch.length === 0) continue;
    placedCount += batch.length;

    const pageNumber = basePages.length + newPages.length + 1;
    const captionTitle = batch
      .find((p) => p.caption && p.caption.trim())
      ?.caption.trim();
    const pageTitle = isOpeningPage
      ? tripTitle
      : captionTitle || `Khoảnh khắc ${String(pageNumber).padStart(2, "0")}`;

    const fresh = createPage(
      pageTitle,
      batch.map((p) => p.photoId),
      catalog.styleId,
      pageNumber
    );
    const meta = buildBatchMeta(batch, chosenLayout.slotPrefs);
    fresh.id = `wb-auto-${stamp}-${pageStep}`;
    fresh.story = ""; // Keep pages clean; InlineText only shows subtle prompt when editing
    fresh.paperBg = templatePage.paperBg;
    fresh.date = templatePage.date;
    fresh.location = templatePage.location;
    fresh.photoFocals = { ...(fresh.photoFocals || {}), ...meta.focals };
    fresh.extras = {
      ...inheritedExtras,
      [catalog.extraKey]: chosenLayout.id,
      chapter: `${tripTitle.toUpperCase()} · TRANG ${String(pageNumber).padStart(2, "0")}`,
      eyebrow: `TRANG ${String(pageNumber).padStart(2, "0")}`,
      showGps: meta.hasGps ? "true" : "false",
      gpsText: meta.gpsText,
      smartCropSlots: JSON.stringify(meta.cropSlots),
    };

    newPages.push(fresh);
    pageStep += 1;
  }

  const finalPages = [...basePages, ...newPages];
  const focusPageId = newPages[0]?.id || finalPages[0]?.id || templatePage.id;

  return {
    pages: finalPages,
    placedCount,
    addedPageCount: newPages.length,
    focusPageId,
    personCount,
    sceneryCount,
    skippedDuplicates,
  };
}
