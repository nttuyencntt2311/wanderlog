"use client";

import React from "react";
import { BookMarked, Compass } from "lucide-react";
import type {
  OpenPhotoItem,
  WrapbookCoverConfig,
  WrapbookCoverFontId,
  WrapbookCoverLayoutId,
  WrapbookCoverTextureId,
} from "@/lib/open-scrapbook-types";

interface WrapbookCoverRendererProps {
  cover: WrapbookCoverConfig;
  tripTitle: string;
  authorName: string;
  pageCount: number;
  photoCount: number;
  totalDistanceKm: number;
  coverPhoto: OpenPhotoItem | null;
  canEdit: boolean;
  onClickCover?: () => void;
  compact?: boolean;
  exportStageRef?: React.RefObject<HTMLDivElement | null>;
}

function isHexDark(hex: string): boolean {
  const clean = (hex || "#1E2A38").replace("#", "");
  if (clean.length !== 6) return true;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 148;
}

function getTextureStyle(texture: WrapbookCoverTextureId): React.CSSProperties {
  if (texture === "linen") {
    return {
      backgroundImage:
        "repeating-linear-gradient(0deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 3px)",
    };
  }
  if (texture === "leather") {
    return {
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 0), radial-gradient(rgba(0,0,0,0.08) 1px, transparent 0)",
      backgroundSize: "6px 6px",
      backgroundPosition: "0 0, 3px 3px",
    };
  }
  if (texture === "paper") {
    return {
      backgroundImage:
        "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.14), transparent 55%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.05), transparent 55%)",
    };
  }
  return {};
}

function getTitleFontClass(font: WrapbookCoverFontId): string {
  if (font === "editorial") return "font-editorial italic font-semibold tracking-tight";
  if (font === "sans") return "font-sans font-extrabold tracking-tight uppercase";
  if (font === "mono") return "font-mono-meta font-bold uppercase tracking-[0.14em]";
  return "font-headline font-bold tracking-tight";
}

function extractYearAndTitle(title: string): { main: string; year: string } {
  const m = title.match(/\b(19|20)\d{2}\b/);
  if (!m) return { main: title, year: String(new Date().getFullYear()) };
  const year = m[0];
  const stripped = title.replace(year, "").replace(/\s{2,}/g, " ").trim();
  return { main: stripped || title, year };
}

function splitTwoLines(title: string): [string, string] {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [title.trim() || "WRAPBOOK", ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

const COTTON_NOISE_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='c'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)' opacity='0.4'/%3E%3C/svg%3E")`;

export function WrapbookCoverRenderer({
  cover,
  tripTitle,
  authorName,
  pageCount,
  photoCount,
  totalDistanceKm,
  coverPhoto,
  canEdit,
  onClickCover,
  compact = false,
  exportStageRef,
}: WrapbookCoverRendererProps) {
  const layout: WrapbookCoverLayoutId = cover.layout || "swiss";
  const texture: WrapbookCoverTextureId = cover.texture || "paper";
  const fontStyle: WrapbookCoverFontId = cover.fontStyle || "serif";
  const coverBg = cover.color || "#EAE5DC";
  const darkCover = isHexDark(coverBg);
  const coverText =
    layout === "fullbleed" && coverPhoto
      ? "#FAF6EE"
      : cover.foilColor || (darkCover ? "#FAF6EE" : "#152028");
  const coverAccent = cover.foilColor || (darkCover ? "#E7C496" : "#C8442C");
  const displayTitle = cover.customTitle?.trim() || tripTitle;
  const displaySubtitle = cover.subtitle?.trim() || "";
  const badgeText =
    cover.badgeText !== undefined ? cover.badgeText : "WANDERLOG EDITION";
  const showRibbon = cover.showRibbon !== false;
  const focalCls =
    cover.photoFocal === "top"
      ? "object-top"
      : cover.photoFocal === "bottom"
      ? "object-bottom"
      : "object-center";
  const titleFont = getTitleFontClass(fontStyle);
  const statLabel = totalDistanceKm > 0 ? `${totalDistanceKm} KM` : `${photoCount} ẢNH`;
  const hairline =
    layout === "fullbleed" && coverPhoto
      ? "rgba(255,255,255,0.28)"
      : darkCover
      ? "rgba(255,255,255,0.25)"
      : "rgba(21,32,40,0.22)";

  const { main: splitMainTitle, year: splitYear } = extractYearAndTitle(displayTitle);
  const [line1, line2] = splitTwoLines(displayTitle);

  const isStudioSharp =
    layout === "swiss" ||
    layout === "quarter-cloth" ||
    layout === "crop-editorial" ||
    layout === "specimen" ||
    layout === "brutalist" ||
    layout === "monolith";

  return (
    <div
      ref={exportStageRef}
      onClick={onClickCover}
      className={`relative flex aspect-[3/4] w-full ${compact ? "" : "max-w-[420px]"} flex-col justify-between overflow-hidden select-none transition-all duration-300 ${
        isStudioSharp ? "rounded-none" : "rounded-r-[20px] rounded-l-[5px]"
      } ${canEdit ? "cursor-pointer hover:-translate-y-1" : ""}`}
      style={{
        backgroundColor: coverBg,
        color: coverText,
        ...getTextureStyle(texture),
        boxShadow: isStudioSharp
          ? "0 1px 2px rgba(32,28,22,0.18), 8px 12px 22px -4px rgba(32,28,22,0.22), 20px 32px 52px -12px rgba(32,28,22,0.2)"
          : "inset 20px 0 28px rgba(0,0,0,0.3), 0 28px 60px -18px rgba(24,18,12,0.48)",
      }}
    >
      {/* Physical hardcover studio daylight rim & 12mm binding hinge groove for all 6 Studio Archetypes */}
      {isStudioSharp && (
        <>
          <div
            className="pointer-events-none absolute inset-0 z-30"
            style={{
              boxShadow:
                "inset 1.5px 1.5px 0 rgba(255,255,255,0.22), inset -1px -1px 0 rgba(0,0,0,0.14)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-25 w-[4px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.16) 0%, rgba(0,0,0,0.08) 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-[5.7%] z-25 w-[3px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.09) 42%, rgba(255,255,255,0.24) 75%, rgba(255,255,255,0) 100%)",
            }}
          />
          {texture !== "clean" && (
            <div
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                opacity: darkCover ? 0.18 : 0.26,
                backgroundImage: COTTON_NOISE_BG,
                mixBlendMode: "multiply",
              }}
            />
          )}
        </>
      )}

      {/* ================================================================= */}
      {/* 01. SWISS GRID & CONTOUR ARCHIVE (Faithful to Stitch code.html)   */}
      {/* ================================================================= */}
      {layout === "swiss" && (
        <div className="relative flex-1 p-7">
          {/* Subtle 6-column vertical architectural hairline guides */}
          <div className="pointer-events-none absolute inset-7 z-[2] grid grid-cols-6 gap-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="h-full"
                style={{ borderLeft: "0.5px solid rgba(155,150,141,0.24)" }}
              />
            ))}
          </div>

          {/* Blind-debossed topographic contour lines SVG on left half */}
          <svg
            className="pointer-events-none absolute left-4 top-[22%] z-[3] h-[52%] w-[55%]"
            viewBox="0 0 180 230"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="deboss-swiss-01" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0.8" dy="0.8" stdDeviation="0.5" floodColor="#FFFFFF" floodOpacity="0.72" />
                <feDropShadow dx="-0.6" dy="-0.6" stdDeviation="0.4" floodColor="#8C867C" floodOpacity="0.45" />
              </filter>
            </defs>
            <g filter="url(#deboss-swiss-01)" stroke={darkCover ? "rgba(255,255,255,0.24)" : "#DFDAD0"} strokeWidth="1.15">
              <path d="M-10 38 C 35 28, 72 56, 118 42 C 148 33, 165 55, 146 84 C 128 112, 74 102, 42 128 C 12 152, 26 196, -8 212" />
              <path d="M-10 58 C 28 48, 62 72, 102 60 C 128 52, 138 72, 122 94 C 106 116, 60 112, 32 136 C 8 158, 16 188, -10 198" />
              <path d="M-10 78 C 20 70, 52 88, 86 78 C 106 72, 112 86, 98 104 C 84 122, 48 122, 22 144 C 4 160, 8 178, -10 184" />
              <path d="M26 164 C 54 148, 96 154, 124 138 C 148 124, 162 144, 152 172 C 142 200, 94 214, 52 218" />
              <path d="M48 178 C 72 166, 104 170, 124 158 C 138 150, 144 166, 136 184 C 128 202, 92 208, 64 206" />
            </g>
          </svg>

          {/* Strict 6x8 Swiss Grid */}
          <div className="relative z-[5] grid h-full w-full grid-cols-6 grid-rows-8 gap-1.5">
            <div className="col-span-4 row-span-2 flex flex-col justify-start pt-0.5 text-left">
              <h1 className={`font-sans ${compact ? "text-[20px]" : "text-[28px] sm:text-[31px]"} font-bold uppercase leading-[1.02] tracking-[-0.025em]`}>
                {splitMainTitle}
                <br />
                {splitYear}
              </h1>
              <span
                className="mt-1.5 font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
                style={{ color: darkCover ? "rgba(255,255,255,0.55)" : "#9B968D" }}
              >
                {badgeText || "ARCHIVE SERIES · 01"}
              </span>
            </div>

            {/* Right vertical photo plate (cols 4-6, rows 3-6) + coral signal dot */}
            <div className="relative col-start-4 col-span-3 row-start-3 row-span-4 bg-black/10">
              <span
                className="pointer-events-none absolute -left-3 -top-1 z-10 h-2 w-2 rounded-full bg-[#C8442C]"
                style={{ boxShadow: "inset 0 0.5px 0 rgba(255,255,255,0.45)" }}
              />
              <div className="relative h-full w-full overflow-hidden">
                {coverPhoto ? (
                  <img
                    src={coverPhoto.imageUrl}
                    alt={displayTitle}
                    crossOrigin="anonymous"
                    className={`h-full w-full object-cover ${focalCls}`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center opacity-40">
                    <Compass className="h-7 w-7" />
                  </div>
                )}
                {/* Satin photo plate sheen */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 45%)",
                  }}
                />
              </div>
            </div>

            {/* Bottom-left counterweight year + hairline metadata */}
            <div className="col-span-3 row-start-7 row-span-2 flex flex-col justify-end gap-1.5 text-left">
              <div className={`font-sans ${compact ? "text-[30px]" : "text-[44px] sm:text-[50px]"} font-light leading-[0.88] tracking-[-0.04em]`}>
                {splitYear}
              </div>
              <div
                className="border-t pt-1.5 font-mono-meta text-[8px] uppercase leading-[1.45] tracking-[0.08em]"
                style={{
                  borderColor: darkCover ? "rgba(255,255,255,0.3)" : "#9B968D",
                  color: darkCover ? "rgba(255,255,255,0.68)" : "#7C776E",
                }}
              >
                <div className="truncate">{displaySubtitle || `${authorName} · ${statLabel}`}</div>
                <div>{pageCount} TRANG · PERSONAL ARCHIVE</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 02. QUARTER-CLOTH JAPANESE MINIMALISM (Faithful to Stitch)        */}
      {/* ================================================================= */}
      {layout === "quarter-cloth" && (
        <div className="relative flex-1">
          {/* 18% left indigo woven linen bookcloth spine */}
          <div
            className="absolute inset-y-0 left-0 z-[4] w-[18%]"
            style={{
              backgroundColor: darkCover ? "#0E1A26" : "#1D3247",
              boxShadow: "1px 0 3px rgba(0,0,0,0.16)",
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 2px), repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 1px, transparent 1px 2px)",
            }}
          >
            <span
              className="absolute bottom-7 left-1/2 -translate-x-1/2 font-mono-meta text-[7.5px] uppercase tracking-[0.2em] text-[#BFC4C8]/85"
              style={{ writingMode: "vertical-rl" }}
            >
              {badgeText ? badgeText.slice(0, 14) : "WRAPBOOK · I"}
            </span>
          </div>

          {/* Upper-right wide-tracked serif title */}
          <div className="absolute top-9 right-7 left-[24%] z-[6] text-right">
            <h1 className="font-headline text-[19px] sm:text-[22px] font-medium uppercase tracking-[0.26em] leading-snug">
              {displayTitle}
            </h1>
            {displaySubtitle && (
              <p className="mt-1.5 font-editorial italic text-[12px] opacity-65 truncate">
                {displaySubtitle}
              </p>
            )}
          </div>

          {/* Physically recessed 1.5mm tip-in print in lower-right quadrant (~22% area) */}
          <div
            className="absolute right-7 bottom-10 z-[6] w-[54%] aspect-[4/3] p-[3px]"
            style={{
              backgroundColor: darkCover ? "rgba(255,255,255,0.08)" : "#EAE5DC",
              boxShadow:
                "inset 1.5px 1.5px 3px rgba(42,45,48,0.3), inset -1px -1px 1.5px rgba(255,255,255,0.75), 0 1px 0 rgba(255,255,255,0.65)",
            }}
          >
            {coverPhoto ? (
              <img
                src={coverPhoto.imageUrl}
                alt={displayTitle}
                crossOrigin="anonymous"
                className={`h-full w-full object-cover ${focalCls}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center opacity-40">
                <BookMarked className="h-6 w-6" />
              </div>
            )}
          </div>

          <div className="absolute right-7 bottom-3.5 left-[24%] z-[6] flex items-center justify-between font-mono-meta text-[7.5px] uppercase tracking-[0.18em] opacity-50">
            <span className="truncate">{authorName}</span>
            <span>{statLabel}</span>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 03. CROP-EDGE EDITORIAL TYPOGRAPHY (Faithful to Stitch)           */}
      {/* ================================================================= */}
      {layout === "crop-editorial" && (
        <div className="relative flex-1">
          {/* Upper 52%: Monumental 2-line display serif */}
          <div className="absolute top-3 inset-x-0 z-[6] flex h-[52%] flex-col justify-start px-3 pl-6 pt-2">
            <div
              className={`self-start -ml-1 font-headline ${compact ? "text-[44px]" : "text-[74px] sm:text-[88px]"} font-normal uppercase leading-[0.84] tracking-[-0.03em] max-w-full truncate`}
              style={{ textShadow: "0 1px 0 rgba(0,0,0,0.28)" }}
            >
              {line1}
            </div>
            {line2 && (
              <div
                className={`self-end -mr-1 mt-1.5 font-headline ${compact ? "text-[44px]" : "text-[74px] sm:text-[88px]"} font-normal uppercase leading-[0.84] tracking-[-0.03em] max-w-full truncate`}
                style={{ textShadow: "0 1px 0 rgba(0,0,0,0.28)" }}
              >
                {line2}
              </div>
            )}
          </div>

          {/* Lower-right borderless editorial photo plate with Spot UV gloss */}
          <div className="absolute right-0 bottom-0 z-[5] h-[45%] w-[58%] overflow-hidden bg-black/20">
            {coverPhoto ? (
              <img
                src={coverPhoto.imageUrl}
                alt={displayTitle}
                crossOrigin="anonymous"
                className={`h-full w-full object-cover ${focalCls}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center opacity-40">
                <Compass className="h-8 w-8" />
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 38%, rgba(255,255,255,0) 60%)",
              }}
            />
          </div>

          {/* Lower-left edition & author metadata */}
          <div className="absolute left-7 bottom-6 z-[6] w-[34%] space-y-1 text-left">
            <div
              className="font-sans text-[8.5px] font-medium uppercase tracking-[0.16em] truncate"
              style={{ color: darkCover ? "#E4C997" : "#9D3D26" }}
            >
              {badgeText || `EDITION NO. ${String(pageCount).padStart(2, "0")}`}
            </div>
            <div className="font-sans text-[9px] uppercase tracking-[0.08em] opacity-85 truncate">
              {authorName}
            </div>
            {displaySubtitle && (
              <div className="font-editorial italic text-[10.5px] opacity-70 line-clamp-2 leading-snug">
                {displaySubtitle}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 04. MUSEUM SPECIMEN & ARCHIVE FRAME (Faithful to Stitch)          */}
      {/* ================================================================= */}
      {layout === "specimen" && (
        <div className="relative flex-1 p-6 pl-7">
          <div
            className="grid h-full w-full"
            style={{
              border: `0.75px solid ${darkCover ? "rgba(243,239,230,0.72)" : "rgba(21,32,40,0.65)"}`,
              gridTemplateRows: "14% 72% 14%",
            }}
          >
            {/* Top 14% index header */}
            <div
              className="flex items-center justify-between px-3.5"
              style={{
                borderBottom: `0.75px solid ${darkCover ? "rgba(243,239,230,0.55)" : "rgba(21,32,40,0.45)"}`,
              }}
            >
              <h1 className="font-headline text-[17px] sm:text-[19px] font-semibold uppercase tracking-[0.16em] truncate">
                {displayTitle}
              </h1>
              <span
                className="shrink-0 ml-2 font-mono-meta text-[8.5px] uppercase tracking-[0.1em]"
                style={{ color: darkCover ? "#8BB0CE" : "#6E6A63" }}
              >
                IDX. {String(pageCount).padStart(2, "0")}-B
              </span>
            </div>

            {/* Center 72% specimen plate */}
            <div className="relative overflow-hidden p-3">
              <div className="h-full w-full overflow-hidden bg-black/15">
                {coverPhoto ? (
                  <img
                    src={coverPhoto.imageUrl}
                    alt={displayTitle}
                    crossOrigin="anonymous"
                    className={`h-full w-full object-cover ${focalCls}`}
                    style={{ filter: "contrast(1.06)" }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center opacity-45">
                    <Compass className="h-8 w-8" />
                  </div>
                )}
              </div>
            </div>

            {/* Bottom 14% 4-cell metadata + blind-embossed circular seal */}
            <div
              className="grid"
              style={{
                gridTemplateColumns: "1fr 1fr 1fr 44px",
                borderTop: `0.75px solid ${darkCover ? "rgba(243,239,230,0.55)" : "rgba(21,32,40,0.45)"}`,
              }}
            >
              <div
                className="flex flex-col justify-center px-2 text-left min-w-0"
                style={{ borderRight: `0.75px solid ${darkCover ? "rgba(243,239,230,0.38)" : "rgba(21,32,40,0.3)"}` }}
              >
                <span className="font-mono-meta text-[6.5px] uppercase tracking-[0.12em]" style={{ color: darkCover ? "#8BB0CE" : "#6E6A63" }}>
                  Archive
                </span>
                <span className="font-mono-meta text-[8px] uppercase truncate">
                  {displaySubtitle || splitYear}
                </span>
              </div>
              <div
                className="flex flex-col justify-center px-2 text-left min-w-0"
                style={{ borderRight: `0.75px solid ${darkCover ? "rgba(243,239,230,0.38)" : "rgba(21,32,40,0.3)"}` }}
              >
                <span className="font-mono-meta text-[6.5px] uppercase tracking-[0.12em]" style={{ color: darkCover ? "#8BB0CE" : "#6E6A63" }}>
                  Author
                </span>
                <span className="font-mono-meta text-[8px] uppercase truncate">
                  {authorName}
                </span>
              </div>
              <div
                className="flex flex-col justify-center px-2 text-left min-w-0"
                style={{ borderRight: `0.75px solid ${darkCover ? "rgba(243,239,230,0.38)" : "rgba(21,32,40,0.3)"}` }}
              >
                <span className="font-mono-meta text-[6.5px] uppercase tracking-[0.12em]" style={{ color: darkCover ? "#8BB0CE" : "#6E6A63" }}>
                  Frames
                </span>
                <span className="font-mono-meta text-[8px] uppercase truncate">
                  {photoCount} Plates
                </span>
              </div>
              <div className="flex items-center justify-center">
                <div
                  className="h-5 w-5 rounded-full"
                  style={{
                    border: "0.75px solid rgba(243,239,230,0.28)",
                    boxShadow:
                      "inset 1px 1px 1.5px rgba(0,0,0,0.38), 1px 1px 1px rgba(255,255,255,0.16)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 05. BRUTALIST HORIZON SPLIT (38% / 3px / 62% — Faithful to Stitch)*/}
      {/* ================================================================= */}
      {layout === "brutalist" && (
        <div className="relative flex flex-1 flex-col">
          <div className="relative z-[6] flex h-[38%] flex-col justify-between px-4 pt-3 pb-2 pl-7 text-left">
            <span className="self-end font-mono-meta text-[8px] uppercase tracking-[0.16em] opacity-70">
              {badgeText ? badgeText.slice(0, 18) : `WB—05 / ${splitYear}`}
            </span>
            <h1 className={`font-sans ${compact ? "text-[34px]" : "text-[52px] sm:text-[64px]"} font-black uppercase leading-[0.86] tracking-[-0.03em] break-words`}>
              {displayTitle}
            </h1>
          </div>

          {/* Razor-sharp 3px vermilion horizon line */}
          <div
            className="z-[8] h-[3px] w-full shrink-0"
            style={{ backgroundColor: "#D9532F" }}
          />

          {/* Lower 62% full-bleed edge-to-edge photo with high-gloss UV sheen */}
          <div className="relative z-[5] flex-1 overflow-hidden bg-black/25">
            {coverPhoto ? (
              <img
                src={coverPhoto.imageUrl}
                alt={displayTitle}
                crossOrigin="anonymous"
                className={`h-full w-full object-cover ${focalCls}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center opacity-45">
                <BookMarked className="h-9 w-9" />
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 42%)",
              }}
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 06. BOTANICAL / NEO-CLASSIC BLIND EMBOSS (Faithful to Stitch)     */}
      {/* ================================================================= */}
      {layout === "monolith" && (
        <div className="relative z-[6] flex flex-1 flex-col items-center justify-between px-8 pt-12 pb-8 pl-10 text-center">
          <h1 className="font-editorial italic text-[24px] sm:text-[27px] font-medium uppercase tracking-[0.08em] leading-snug">
            {displayTitle}
          </h1>

          {/* Exact Stitch Neo-Classic Architectural Arch + Botanical Blind Emboss SVG */}
          <div className="flex h-[58%] items-center justify-center">
            <svg
              viewBox="0 0 186 248"
              fill="none"
              className="h-full w-auto"
              aria-hidden="true"
            >
              <defs>
                <filter id="blind-emboss-06" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="1.1" dy="1.2" stdDeviation="0.7" floodColor="#EFEAE1" floodOpacity="0.75" />
                  <feDropShadow dx="-1" dy="-1" stdDeviation="0.7" floodColor="#7B7265" floodOpacity="0.6" />
                </filter>
              </defs>
              <g
                filter="url(#blind-emboss-06)"
                stroke={darkCover ? "rgba(255,255,255,0.28)" : "#BDB4A6"}
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M 28 232 L 28 96 A 65 65 0 0 1 158 96 L 158 232" />
                <path d="M 38 232 L 38 98 A 55 55 0 0 1 148 98 L 148 232" strokeWidth="1.1" />
                <path d="M 93 228 C 93 170, 91 118, 93 62" strokeWidth="1.5" />
                <path d="M 93 184 C 72 174, 58 156, 62 138 C 76 146, 88 164, 93 184 Z" fill={darkCover ? "rgba(255,255,255,0.14)" : "#C2B9AA"} />
                <path d="M 93 156 C 114 146, 128 128, 124 110 C 110 118, 98 136, 93 156 Z" fill={darkCover ? "rgba(255,255,255,0.14)" : "#C2B9AA"} />
                <path d="M 93 122 C 74 112, 66 94, 72 78 C 84 86, 91 102, 93 122 Z" fill={darkCover ? "rgba(255,255,255,0.14)" : "#C2B9AA"} />
                <path d="M 93 96 C 109 86, 117 72, 112 58 C 102 64, 96 78, 93 96 Z" fill={darkCover ? "rgba(255,255,255,0.14)" : "#C2B9AA"} />
                <circle cx="93" cy="52" r="3.5" fill={darkCover ? "rgba(255,255,255,0.2)" : "#C2B9AA"} />
              </g>
            </svg>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <div
              className="h-[1px] w-5"
              style={{ background: "linear-gradient(90deg, #9C7E4E, #DFC28D, #B69664)" }}
            />
            <span
              className="font-mono-meta text-[8px] uppercase tracking-[0.2em]"
              style={{ color: darkCover ? "#DFC28D" : "#8F7042" }}
            >
              {displaySubtitle || `${authorName} · ${statLabel}`}
            </span>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CLASSIC 6 LAYOUTS (Preserved for existing books)                  */}
      {/* ================================================================= */}
      {!isStudioSharp && (
        <>
          {layout === "fullbleed" && coverPhoto && (
            <>
              <img
                src={coverPhoto.imageUrl}
                alt={displayTitle}
                crossOrigin="anonymous"
                className={`absolute inset-0 h-full w-full object-cover ${focalCls}`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/22 to-black/45" />
            </>
          )}

          <div
            className="pointer-events-none absolute inset-y-0 left-5 z-20 w-[2px]"
            style={{ backgroundColor: "rgba(0,0,0,0.28)" }}
          />

          {showRibbon && layout !== "fullbleed" && (
            <div
              className="pointer-events-none absolute top-0 right-7 z-20 h-14 w-5 shadow-md"
              style={{
                backgroundColor: coverAccent,
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
              }}
            />
          )}

          {layout === "minimal" && (
            <div
              className="pointer-events-none absolute inset-y-6 left-9 right-6 z-10 rounded-r-[12px] border"
              style={{ borderColor: hairline }}
            >
              <div
                className="absolute inset-1.5 rounded-r-[8px] border border-dashed opacity-70"
                style={{ borderColor: hairline }}
              />
            </div>
          )}

          <div className="relative z-10 flex flex-1 flex-col justify-between p-8 sm:p-10 pl-10 sm:pl-12">
            <div className="flex items-center justify-between pr-6 font-mono-meta text-[9.5px] uppercase tracking-[0.24em] opacity-80">
              <span className="truncate">{badgeText}</span>
              <span className="shrink-0">{pageCount} TRANG</span>
            </div>

            {layout === "fullbleed" && (
              <div className="mt-auto mb-4 space-y-2.5 text-left">
                <h1 className={`${titleFont} text-[34px] sm:text-[40px] leading-[1.05] drop-shadow-sm`}>
                  {displayTitle}
                </h1>
                {displaySubtitle && (
                  <p className="font-editorial text-[15px] italic opacity-90 max-w-[90%]">
                    {displaySubtitle}
                  </p>
                )}
              </div>
            )}

            {layout === "editorial" && (
              <div className="my-3 flex flex-1 flex-col justify-between gap-4">
                <div className="space-y-1.5 text-left pt-1">
                  <h1 className={`${titleFont} text-[30px] sm:text-[34px] leading-[1.08]`}>
                    {displayTitle}
                  </h1>
                  {displaySubtitle && (
                    <p className="font-editorial text-[14px] italic opacity-85">
                      {displaySubtitle}
                    </p>
                  )}
                </div>
                <div
                  className="w-full flex-1 min-h-[170px] overflow-hidden rounded-[4px] border shadow-md"
                  style={{ borderColor: hairline }}
                >
                  {coverPhoto ? (
                    <img
                      src={coverPhoto.imageUrl}
                      alt={displayTitle}
                      crossOrigin="anonymous"
                      className={`h-full w-full object-cover ${focalCls}`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-black/15 opacity-55">
                      <BookMarked className="h-8 w-8" />
                    </div>
                  )}
                </div>
              </div>
            )}

            {layout === "arch" && (
              <div className="my-auto flex flex-col items-center space-y-5 text-center">
                <div
                  className="relative mx-auto w-[64%] aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[8px] border-[2px] p-1.5 shadow-lg"
                  style={{ borderColor: coverAccent }}
                >
                  <div className="h-full w-full overflow-hidden rounded-t-full rounded-b-[4px] bg-black/15">
                    {coverPhoto ? (
                      <img
                        src={coverPhoto.imageUrl}
                        alt={displayTitle}
                        crossOrigin="anonymous"
                        className={`h-full w-full object-cover ${focalCls}`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center opacity-55">
                        <Compass className="h-9 w-9" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h1 className={`${titleFont} text-[28px] sm:text-[32px] leading-tight`}>
                    {displayTitle}
                  </h1>
                  {displaySubtitle && (
                    <p className="font-editorial text-[14px] italic opacity-85">
                      {displaySubtitle}
                    </p>
                  )}
                </div>
              </div>
            )}

            {layout === "polaroid" && (
              <div className="my-auto flex flex-col items-center space-y-5 text-center">
                <div className="relative mx-auto w-[74%] -rotate-2 bg-[#FAF8F4] p-2.5 pb-7 text-[#221D1A] shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
                  <div
                    className="pointer-events-none absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2 opacity-85 shadow-xs"
                    style={{ backgroundColor: coverAccent }}
                  />
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE4DA]">
                    {coverPhoto ? (
                      <img
                        src={coverPhoto.imageUrl}
                        alt={displayTitle}
                        crossOrigin="anonymous"
                        className={`h-full w-full object-cover ${focalCls}`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#8A7A6E]">
                        <BookMarked className="h-7 w-7" />
                      </div>
                    )}
                  </div>
                  <div className="mt-2.5 font-editorial italic text-[12px] text-[#56423D] truncate">
                    {displaySubtitle || displayTitle}
                  </div>
                </div>
                <h1 className={`${titleFont} text-[28px] sm:text-[32px] leading-tight`}>
                  {displayTitle}
                </h1>
              </div>
            )}

            {layout === "minimal" && (
              <div className="my-auto flex flex-col items-center space-y-5 px-4 text-center">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full border"
                  style={{ borderColor: coverAccent, color: coverAccent }}
                >
                  <Compass className="h-6 w-6" />
                </div>
                <div className="space-y-2.5">
                  <h1 className={`${titleFont} text-[32px] sm:text-[36px] leading-tight`}>
                    {displayTitle}
                  </h1>
                  <div
                    className="mx-auto h-[1.5px] w-14 opacity-70"
                    style={{ backgroundColor: coverAccent }}
                  />
                  {displaySubtitle && (
                    <p className="font-editorial text-[15px] italic opacity-85">
                      {displaySubtitle}
                    </p>
                  )}
                </div>
              </div>
            )}

            {layout === "classic" && (
              <div className="my-auto space-y-5 text-center">
                {coverPhoto ? (
                  <div className="mx-auto w-[74%] aspect-[4/3] overflow-hidden rounded-[6px] border-[3px] border-white/85 shadow-lg">
                    <img
                      src={coverPhoto.imageUrl}
                      alt={displayTitle}
                      crossOrigin="anonymous"
                      className={`h-full w-full object-cover ${focalCls}`}
                    />
                  </div>
                ) : (
                  <div
                    className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-dashed opacity-55"
                    style={{ borderColor: coverText }}
                  >
                    <BookMarked className="h-8 w-8" />
                  </div>
                )}

                <div className="space-y-2">
                  <h1 className={`${titleFont} text-[30px] sm:text-[34px] leading-tight`}>
                    {displayTitle}
                  </h1>
                  {displaySubtitle && (
                    <p className="font-editorial text-[15px] italic opacity-85">
                      {displaySubtitle}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div
              className="flex items-center justify-between border-t pt-3.5 font-mono-meta text-[10px] uppercase tracking-[0.18em] opacity-80"
              style={{ borderColor: hairline }}
            >
              <span className="truncate">{authorName}</span>
              <span className="shrink-0">{statLabel}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
