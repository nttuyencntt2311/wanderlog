export function isVideoUrl(url?: string | null): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  if (lower.includes("/video/upload/")) return true;
  const clean = lower.split("?")[0].split("#")[0];
  return (
    clean.endsWith(".mp4") ||
    clean.endsWith(".webm") ||
    clean.endsWith(".mov") ||
    clean.endsWith(".m4v") ||
    clean.endsWith(".ogv")
  );
}

export function isGifUrl(url?: string | null): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  if (lower.startsWith("data:image/gif")) return true;
  const clean = lower.split("?")[0].split("#")[0];
  return clean.endsWith(".gif");
}

export function isVideoFile(file: File): boolean {
  if (file.type.startsWith("video/")) return true;
  const name = file.name.toLowerCase();
  return (
    name.endsWith(".mp4") ||
    name.endsWith(".webm") ||
    name.endsWith(".mov") ||
    name.endsWith(".m4v")
  );
}

export function isGifFile(file: File): boolean {
  return file.type === "image/gif" || file.name.toLowerCase().endsWith(".gif");
}

export function getVideoPosterUrl(url: string): string | undefined {
  if (!url.includes("/video/upload/")) return undefined;
  return url
    .replace("/video/upload/", "/video/upload/so_0/")
    .replace(/\.(mp4|webm|mov|m4v)(\?.*)?$/i, ".jpg");
}

export type FilmOverlayId =
  | "none"
  | "kodak"
  | "fuji"
  | "bw"
  | "vintage"
  | "lightleak"
  | "dreamy";

export const FILM_OVERLAYS: {
  id: FilmOverlayId;
  label: string;
  swatch: string;
  filterCss: string;
}[] = [
  {
    id: "none",
    label: "Gốc",
    swatch: "linear-gradient(135deg, #FAF8F5, #E4E2DF)",
    filterCss: "none",
  },
  {
    id: "kodak",
    label: "Kodak ấm",
    swatch: "linear-gradient(135deg, #F5C27D, #C2593F)",
    filterCss: "contrast(1.06) saturate(1.18) sepia(0.16) brightness(1.02)",
  },
  {
    id: "fuji",
    label: "Fuji mát",
    swatch: "linear-gradient(135deg, #98C6B0, #355B9F)",
    filterCss: "contrast(1.05) saturate(1.08) hue-rotate(-8deg) brightness(1.03)",
  },
  {
    id: "bw",
    label: "Đen trắng",
    swatch: "linear-gradient(135deg, #2A2725, #D4D2CE)",
    filterCss: "grayscale(1) contrast(1.22) brightness(1.02)",
  },
  {
    id: "vintage",
    label: "Phim 90s",
    swatch: "linear-gradient(135deg, #C79A6B, #5C4330)",
    filterCss: "sepia(0.36) contrast(0.95) brightness(0.98) saturate(0.88)",
  },
  {
    id: "lightleak",
    label: "Lọt sáng",
    swatch: "linear-gradient(135deg, #FF7A45, #FF4D8D, #FFD166)",
    filterCss: "contrast(1.06) saturate(1.15) brightness(1.04)",
  },
  {
    id: "dreamy",
    label: "Mơ màng",
    swatch: "linear-gradient(135deg, #FDE2E4, #CDB4DB)",
    filterCss: "brightness(1.08) contrast(0.92) saturate(1.08)",
  },
];

export function getFilmFilterCss(overlay?: FilmOverlayId | string): string {
  const found = FILM_OVERLAYS.find((f) => f.id === overlay);
  return found?.filterCss ?? "none";
}
