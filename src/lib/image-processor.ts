import { encode } from "blurhash";
import { isGifFile, isVideoFile } from "./media";

export interface ProcessedPhoto {
  webpBlob: Blob;
  uploadFile: Blob;
  resourceType: "image" | "video";
  mediaKind: "image" | "gif" | "video";
  blurhash: string | null;
  lat: number | null;
  lng: number | null;
  takenAt: string | null;
  originalSizeKB: number;
  compressedSizeKB: number;
}

const MAX_VIDEO_BYTES = 25 * 1024 * 1024; // 25MB

export async function processPhotoBeforeUpload(
  file: File
): Promise<ProcessedPhoto> {
  const originalSizeKB = Math.round(file.size / 1024);

  // 1. Video ngắn (MP4 / WebM / MOV) — giữ nguyên tệp gốc, upload trực tiếp lên Cloudinary video endpoint
  if (isVideoFile(file)) {
    if (file.size > MAX_VIDEO_BYTES) {
      throw new Error("Video vượt quá 25MB — hãy chọn đoạn clip ngắn hơn nhé.");
    }
    return {
      webpBlob: file,
      uploadFile: file,
      resourceType: "video",
      mediaKind: "video",
      blurhash: null,
      lat: null,
      lng: null,
      takenAt: file.lastModified
        ? new Date(file.lastModified).toISOString()
        : null,
      originalSizeKB,
      compressedSizeKB: originalSizeKB,
    };
  }

  // 2. Ảnh động GIF — giữ nguyên chuyển động, KHÔNG nén qua Canvas tĩnh
  if (isGifFile(file)) {
    return {
      webpBlob: file,
      uploadFile: file,
      resourceType: "image",
      mediaKind: "gif",
      blurhash: null,
      lat: null,
      lng: null,
      takenAt: file.lastModified
        ? new Date(file.lastModified).toISOString()
        : null,
      originalSizeKB,
      compressedSizeKB: originalSizeKB,
    };
  }

  // 3. Ảnh tĩnh: nạp động exifr (tránh cảnh báo fs/zlib trên Next.js 16 SSR)
  let lat: number | null = null;
  let lng: number | null = null;
  let takenAt: string | null = null;

  try {
    const exifr = (await import("exifr")).default;
    const gps = await exifr.gps(file);
    if (gps?.latitude && gps?.longitude) {
      lat = gps.latitude;
      lng = gps.longitude;
    }
    const meta = await exifr.parse(file, ["DateTimeOriginal", "CreateDate"]);
    const rawDate = meta?.DateTimeOriginal || meta?.CreateDate;
    if (rawDate instanceof Date) {
      takenAt = rawDate.toISOString();
    }
  } catch {
    // Bỏ qua nếu ảnh không có EXIF
  }

  // 4. Nén sang WebP (cạnh dài tối đa 1600px)
  const bitmap = await createImageBitmap(file);
  const maxDim = 1600;
  let width = bitmap.width;
  let height = bitmap.height;

  if (width > maxDim || height > maxDim) {
    if (width > height) {
      height = Math.round((height * maxDim) / width);
      width = maxDim;
    } else {
      width = Math.round((width * maxDim) / height);
      height = maxDim;
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, width, height);

  const webpBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Lỗi nén WebP"))),
      "image/webp",
      0.82
    );
  });

  // 5. Tạo BlurHash từ ảnh thu nhỏ 32px
  const bhWidth = 32;
  const bhHeight = Math.max(1, Math.round((32 * height) / width));
  const bhCanvas = document.createElement("canvas");
  bhCanvas.width = bhWidth;
  bhCanvas.height = bhHeight;
  const bhCtx = bhCanvas.getContext("2d")!;
  bhCtx.drawImage(bitmap, 0, 0, bhWidth, bhHeight);
  const imageData = bhCtx.getImageData(0, 0, bhWidth, bhHeight);
  const blurhash = encode(imageData.data, bhWidth, bhHeight, 4, 3);

  bitmap.close();

  return {
    webpBlob,
    uploadFile: webpBlob,
    resourceType: "image",
    mediaKind: "image",
    blurhash,
    lat,
    lng,
    takenAt,
    originalSizeKB,
    compressedSizeKB: Math.round(webpBlob.size / 1024),
  };
}