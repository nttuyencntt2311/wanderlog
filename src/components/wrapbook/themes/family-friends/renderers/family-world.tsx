"use client";

import type React from "react";
import { Check, ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  FAMILY_WORLD_PAPERS,
  getFamilyWorldLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const DOT_GRID_BG: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(52, 58, 64, 0.06) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
};

const POLAROID_SHADOW: React.CSSProperties = {
  boxShadow:
    "0 8px 20px rgba(52, 58, 64, 0.12), 0 2px 5px rgba(52, 58, 64, 0.07)",
};

const WASHI_STYLES: Record<string, React.CSSProperties> = {
  blue: {
    background:
      "repeating-linear-gradient(-45deg, rgba(169,221,245,0.9), rgba(169,221,245,0.9) 6px, rgba(255,249,236,0.88) 6px, rgba(255,249,236,0.88) 12px)",
    boxShadow: "0 1px 3px rgba(52,58,64,0.12)",
  },
  coral: {
    backgroundColor: "rgba(255,158,158,0.88)",
    backgroundImage:
      "radial-gradient(rgba(255,249,236,0.92) 1.8px, transparent 1.8px)",
    backgroundSize: "9px 9px",
    boxShadow: "0 1px 3px rgba(52,58,64,0.12)",
  },
  green: {
    backgroundColor: "rgba(168,207,165,0.84)",
    backgroundImage:
      "linear-gradient(90deg, rgba(255,249,236,0.45) 50%, transparent 50%), linear-gradient(rgba(255,249,236,0.45) 50%, transparent 50%)",
    backgroundSize: "10px 10px",
    boxShadow: "0 1px 3px rgba(52,58,64,0.12)",
  },
  yellow: {
    background:
      "repeating-linear-gradient(45deg, rgba(255,229,138,0.94), rgba(255,229,138,0.94) 5px, rgba(255,255,255,0.82) 5px, rgba(255,255,255,0.82) 10px)",
    boxShadow: "0 1px 3px rgba(52,58,64,0.12)",
  },
};

const RULED_PAPER_STYLE: React.CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent, transparent 25px, rgba(169, 221, 245, 0.55) 25px, rgba(169, 221, 245, 0.55) 26px)",
  lineHeight: "26px",
};

const GENERIC_TITLE_RE = /^(trang|page|khoảnh khắc trang)\s*\d+$/i;

function resolveDisplayTitle(pg: WrapbookPage, fallback: string): string {
  const raw = (pg.title || "").trim();
  if (!raw || GENERIC_TITLE_RE.test(raw)) return fallback;
  return raw;
}

function SunSticker({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#FFF9EC" />
      <circle cx="32" cy="32" r="14" fill="#FFE58A" stroke="#343A40" strokeWidth="2.5" />
      <path
        d="M32 8V14M32 50V56M8 32H14M50 32H56M15 15L19.5 19.5M44.5 44.5L49 49M49 15L44.5 19.5M19.5 44.5L15 49"
        stroke="#343A40"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="27.5" cy="30" r="1.5" fill="#343A40" />
      <circle cx="36.5" cy="30" r="1.5" fill="#343A40" />
      <path d="M27.5 35C29 37 35 37 36.5 35" stroke="#343A40" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function StarSticker({
  fill = "#A9DDF5",
  className = "w-7 h-7",
}: {
  fill?: string;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 5L29.2 16.5L41.8 18L32.4 26.6L35 39L24 32.8L13 39L15.6 26.6L6.2 18L18.8 16.5L24 5Z"
        fill={fill}
        stroke="#343A40"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartSticker({
  fill = "#FF9E9E",
  className = "w-7 h-7",
}: {
  fill?: string;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 41C24 41 6 29.5 6 17.5C6 11.5 10.6 7.5 16 7.5C19.5 7.5 22.4 9.5 24 12C25.6 9.5 28.5 7.5 32 7.5C37.4 7.5 42 11.5 42 17.5C42 29.5 24 41 24 41Z"
        fill={fill}
        stroke="#343A40"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DaisySticker({
  centerFill = "#FFE58A",
  className = "w-7 h-7",
}: {
  centerFill?: string;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="14" r="7" fill="#FFF9EC" stroke="#343A40" strokeWidth="2.2" />
      <circle cx="41" cy="24" r="7" fill="#FFF9EC" stroke="#343A40" strokeWidth="2.2" />
      <circle cx="36" cy="39" r="7" fill="#FFF9EC" stroke="#343A40" strokeWidth="2.2" />
      <circle cx="20" cy="39" r="7" fill="#FFF9EC" stroke="#343A40" strokeWidth="2.2" />
      <circle cx="15" cy="24" r="7" fill="#FFF9EC" stroke="#343A40" strokeWidth="2.2" />
      <circle cx="28" cy="28" r="7.5" fill={centerFill} stroke="#343A40" strokeWidth="2.2" />
    </svg>
  );
}

function SmileySticker({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#FFE58A" stroke="#343A40" strokeWidth="2.4" />
      <circle cx="18" cy="20" r="2.2" fill="#343A40" />
      <circle cx="30" cy="20" r="2.2" fill="#343A40" />
      <path d="M16 28C18.5 33 29.5 33 32 28" stroke="#343A40" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function HouseSticker({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M10 26L28 11L46 26V45H10V26Z" fill="#FFE58A" stroke="#343A40" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="23" y="31" width="10" height="14" rx="2" fill="#FF9E9E" stroke="#343A40" strokeWidth="2" />
    </svg>
  );
}

function CameraSticker({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 52" fill="none" aria-hidden="true">
      <rect x="7" y="15" width="38" height="26" rx="5" fill="#FFE58A" stroke="#343A40" strokeWidth="2.4" />
      <path d="M18 15L21 10H31L34 15" fill="#FF9E9E" stroke="#343A40" strokeWidth="2.4" />
      <circle cx="26" cy="28" r="7.5" fill="#A9DDF5" stroke="#343A40" strokeWidth="2.4" />
    </svg>
  );
}

function PinSticker({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path d="M22 6C15.4 6 10 11.4 10 18C10 27 22 39 22 39C22 39 34 27 34 18C34 11.4 28.6 6 22 6Z" fill="#FF9E9E" stroke="#343A40" strokeWidth="2.4" />
      <circle cx="22" cy="18" r="4.5" fill="#FFF9EC" stroke="#343A40" strokeWidth="2" />
    </svg>
  );
}

function PizzaSticker({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L41 38H7L24 6Z" fill="#FFE58A" stroke="#343A40" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="3" fill="#FF9E9E" />
      <circle cx="19" cy="31" r="2.5" fill="#FF9E9E" />
      <circle cx="29" cy="31" r="2.5" fill="#FF9E9E" />
    </svg>
  );
}

function CakeSticker({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="10" y="20" width="28" height="18" rx="4" fill="#FFF9EC" stroke="#343A40" strokeWidth="2.4" />
      <path d="M10 26C14 29 18 23 24 26C30 29 34 23 38 26" stroke="#FF9E9E" strokeWidth="3" strokeLinecap="round" />
      <line x1="24" y1="10" x2="24" y2="20" stroke="#343A40" strokeWidth="2.4" />
      <circle cx="24" cy="8" r="2.5" fill="#FFE58A" stroke="#343A40" strokeWidth="1.5" />
    </svg>
  );
}

function BalloonsSticker({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <ellipse cx="18" cy="18" rx="9" ry="11" fill="#FF9E9E" stroke="#343A40" strokeWidth="2.2" />
      <ellipse cx="30" cy="15" rx="9" ry="11" fill="#A9DDF5" stroke="#343A40" strokeWidth="2.2" />
      <path d="M18 29V42M30 26V42" stroke="#343A40" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function GiftSticker({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="9" y="18" width="30" height="22" rx="3" fill="#FFE58A" stroke="#343A40" strokeWidth="2.2" />
      <rect x="7" y="13" width="34" height="7" rx="2" fill="#FF9E9E" stroke="#343A40" strokeWidth="2.2" />
      <line x1="24" y1="13" x2="24" y2="40" stroke="#343A40" strokeWidth="2.2" />
    </svg>
  );
}

function EnvelopeIcon({ className = "w-8 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 36" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="44" height="28" rx="3" fill="#FFF9EC" stroke="#343A40" strokeWidth="2.2" />
      <path d="M2 6L24 21L46 6" stroke="#343A40" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export function renderFamilyWorldPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
): React.ReactNode {
  const {
    canEdit,
    onSelectPage,
    photoMap,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;

  const layout = getFamilyWorldLayout(pg, pageIndex);
  const showStickers = pg.extras?.fwShowStickers !== "false";
  const paperId = pg.extras?.fwPaper || "auto";
  const pad = isSpreadHalf ? "p-4 sm:p-5" : "p-5 sm:p-6";
  const pageNumStr = String(pageIndex + 1).padStart(2, "0");

  const getPaperBg = (defaultBg: string) => {
    if (paperId === "auto") return defaultBg;
    return FAMILY_WORLD_PAPERS.find((p) => p.id === paperId)?.bg || defaultBg;
  };

  const getExtra = (key: string, fallback: string) =>
    pg.extras?.[key] !== undefined && pg.extras[key] !== "" ? pg.extras[key] : fallback;

  const renderPhotoSlot = (
    slotIdx: number,
    className: string,
    tintBg = "#FFF0C4"
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const ph = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => {
          if (!canEdit) return;
          e.stopPropagation();
          onSelectPage(pg.id);
          setPhotoTarget({ pageIndex, slotIndex: slotIdx });
          setOpenPopover("photo");
        }}
        className={`group/slot relative overflow-hidden ${className} ${
          canEdit ? "cursor-pointer" : ""
        }`}
        style={{ backgroundColor: tintBg }}
      >
        {ph ? (
          <>
            <img
              src={ph.imageUrl}
              alt={ph.caption || "Ảnh kỷ niệm"}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(pg, ph.photoId)}`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover/slot:bg-black/20 group-hover/slot:opacity-100">
                <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#343A40] shadow-sm">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center text-[#595F65]/75">
            <ImagePlus className="h-4 w-4 opacity-70" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderPageBadge = (bg: string, textColor = "#343A40") => (
    <span
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CBC6BA] text-[10.5px] font-extrabold shadow-xs"
      style={{ backgroundColor: bg, color: textColor }}
    >
      {pageNumStr}
    </span>
  );

  // ==================== 01 · COVER — OUR LITTLE WORLD ====================
  if (layout === "fw-cover") {
    const bg = getPaperBg("#FFF9EC");
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <>
            <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-52 rounded-[48%_52%_62%_38%] bg-[#FFF0C4]/90" />
            <div className="pointer-events-none absolute left-10 top-44 h-44 w-72 -rotate-2 rounded-3xl bg-[#DFF4FF]/80" />
            <div className="pointer-events-none absolute -left-8 bottom-14 h-40 w-44 rounded-[56%_44%_38%_62%] bg-[#FFEDEC]/90" />
          </>
        )}

        {/* Header */}
        <header className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-1.5 flex items-center justify-center gap-2.5">
            {showStickers && <SunSticker className="h-8 w-8 -rotate-6" />}
            <span className="inline-flex items-center rounded-full border border-[#CBC6BA] bg-[#FFE58A] px-3 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-[#221B00] shadow-xs">
              <InlineText
                value={getExtra("fwBadge", "FAMILY & FRIENDSHIP SCRAPBOOK")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwBadge", v)}
              />
            </span>
            {showStickers && <StarSticker fill="#A9DDF5" className="h-7 w-7 rotate-12" />}
          </div>

          <h1 className="text-[24px] sm:text-[28px] font-extrabold leading-tight tracking-tight text-[#343A40]">
            <InlineText
              value={resolveDisplayTitle(pg, "OUR LITTLE WORLD")}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            />
          </h1>

          <div className="relative inline-block">
            <p className="font-serif italic text-[14px] sm:text-[16px] font-semibold text-[#343A40]">
              <InlineText
                value={getExtra("fwSubtitle", "The people who make life beautiful.")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwSubtitle", v)}
              />
            </p>
            <svg className="mx-auto h-2 w-40" viewBox="0 0 260 12" fill="none" aria-hidden="true">
              <path d="M4 7C62 2 185 11 256 4" stroke="#FF9E9E" strokeWidth="4.5" strokeLinecap="round" />
            </svg>
          </div>
        </header>

        {/* Center 4-Polaroid Staggered Collage */}
        <div className="relative z-10 my-2 grid flex-1 grid-cols-2 gap-3 sm:gap-4 items-center">
          {[
            { slot: 0, rot: "-rotate-2", washi: "blue", tint: "#DFF4FF", key: "fwCap1", def: "Sunny park picnics" },
            { slot: 1, rot: "rotate-2 translate-y-1", washi: "coral", tint: "#FFEDEC", key: "fwCap2", def: "Golden hour hugs" },
            { slot: 2, rot: "rotate-1", washi: "green", tint: "#D3FBCF", key: "fwCap3", def: "Walking by the sea" },
            { slot: 3, rot: "-rotate-2 -translate-y-1", washi: "yellow", tint: "#FFF0C4", key: "fwCap4", def: "Sweet afternoon talks" },
          ].map((item) => (
            <article
              key={item.slot}
              className={`relative flex h-full flex-col rounded-sm border border-[#CBC6BA] bg-white p-1.5 pb-2 ${item.rot}`}
              style={POLAROID_SHADOW}
            >
              {showStickers && (
                <div
                  className="pointer-events-none absolute -top-2 left-1/2 z-10 h-3.5 w-14 -translate-x-1/2 -rotate-3"
                  style={WASHI_STYLES[item.washi]}
                />
              )}
              {renderPhotoSlot(item.slot, "flex-1 min-h-[100px] w-full mb-1.5", item.tint)}
              <p className="text-center font-serif italic text-[11.5px] font-semibold text-[#343A40]">
                <InlineText
                  value={getExtra(item.key, item.def)}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, item.key, v)}
                />
              </p>
            </article>
          ))}

          {showStickers && (
            <>
              <SmileySticker className="pointer-events-none absolute -left-2 top-1/2 z-20 h-9 w-9 -translate-y-1/2 -rotate-12" />
              <HeartSticker fill="#FF9E9E" className="pointer-events-none absolute -right-2 top-1/2 z-20 h-8 w-8 -translate-y-1/2 rotate-12" />
              <DaisySticker className="pointer-events-none absolute -bottom-2 -left-1 z-20 h-8 w-8 -rotate-6" />
            </>
          )}
        </div>

        {/* Footer */}
        <footer className="relative z-10 flex items-center justify-between gap-2 pt-1">
          <div
            className="relative -rotate-1 rounded-md border border-[#CBC6BA] bg-white px-3 py-1.5"
            style={POLAROID_SHADOW}
          >
            {showStickers && (
              <div
                className="pointer-events-none absolute -top-1.5 left-4 h-2.5 w-10 rotate-2"
                style={WASHI_STYLES.blue}
              />
            )}
            <p className="text-[11px] font-semibold text-[#343A40]">
              <InlineText
                value={pg.story || "A collection of our favorite memories."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              />
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {showStickers && <HeartSticker fill="#A9DDF5" className="h-6 w-6" />}
            {renderPageBadge("#FF9E9E", "#3D050B")}
          </div>
        </footer>
      </div>
    );
  }

  // ==================== 02 · MY FAVORITE PEOPLE ====================
  if (layout === "fw-people") {
    const bg = getPaperBg("#DFF4FF");
    const portraits = [
      { slot: 0, rot: "-rotate-1", washi: "coral", tint: "#FFF0C4", nKey: "fwP1Name", nDef: "Mom", nickKey: "fwP1Nick", nickDef: '"Mama Bear"', tagKey: "fwP1Tag", tagDef: "Warmhearted", tagBg: "#FFE58A" },
      { slot: 1, rot: "rotate-1", washi: "blue", tint: "#DFF4FF", nKey: "fwP2Name", nDef: "Dad", nickKey: "fwP2Nick", nickDef: '"Home Chef"', tagKey: "fwP2Tag", tagDef: "Hilarious", tagBg: "#A9DDF5" },
      { slot: 2, rot: "rotate-1", washi: "green", tint: "#D3FBCF", nKey: "fwP3Name", nDef: "Maya", nickKey: "fwP3Nick", nickDef: '"Sunshine"', tagKey: "fwP3Tag", tagDef: "Loyal", tagBg: "#FFEDEC" },
      { slot: 3, rot: "-rotate-1", washi: "yellow", tint: "#FFEDEC", nKey: "fwP4Name", nDef: "Leo", nickKey: "fwP4Nick", nickDef: '"Captain"', tagKey: "fwP4Tag", tagDef: "Adventurous", tagBg: "#D3FBCF" },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <>
            <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-[#FFF0C4]/85" />
            <div className="pointer-events-none absolute -right-8 bottom-10 h-40 w-56 rotate-3 rounded-2xl bg-[#FFF9EC]/90" />
          </>
        )}

        <header className="relative z-10 flex items-start justify-between gap-2">
          <div>
            <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-[#FFE58A] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#221B00]">
              <InlineText
                value={getExtra("fwChip", "CHAPTER 02 · PORTRAITS")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
              />
            </span>
            <h2 className="text-[20px] sm:text-[23px] font-extrabold leading-tight text-[#343A40]">
              <InlineText
                value={resolveDisplayTitle(pg, "MY FAVORITE PEOPLE")}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              />
            </h2>
          </div>
          <div
            className="relative rotate-2 rounded-md border border-[#CBC6BA] bg-[#FFEDEC] px-2.5 py-1.5"
            style={POLAROID_SHADOW}
          >
            {showStickers && (
              <div className="pointer-events-none absolute -top-1.5 right-3 h-2.5 w-10 -rotate-3" style={WASHI_STYLES.yellow} />
            )}
            <p className="font-serif italic text-[11.5px] font-bold text-[#343A40]">
              <InlineText
                value={getExtra("fwBanner", "People who make me smile")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwBanner", v)}
              />
            </p>
          </div>
        </header>

        <div className="relative z-10 my-2 grid flex-1 grid-cols-2 gap-3">
          {portraits.map((p) => (
            <article
              key={p.slot}
              className={`relative flex flex-col rounded-sm border border-[#CBC6BA] bg-white p-1.5 pb-2 ${p.rot}`}
              style={POLAROID_SHADOW}
            >
              {showStickers && (
                <div
                  className="pointer-events-none absolute -top-2 left-1/2 z-10 h-3 w-12 -translate-x-1/2 -rotate-3"
                  style={WASHI_STYLES[p.washi]}
                />
              )}
              {renderPhotoSlot(p.slot, "flex-1 min-h-[88px] w-full mb-1.5", p.tint)}
              <div className="flex items-baseline justify-between gap-1 px-0.5">
                <span className="text-[12.5px] font-extrabold text-[#343A40]">
                  <InlineText
                    value={getExtra(p.nKey, p.nDef)}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, p.nKey, v)}
                  />
                </span>
                <span className="font-serif italic text-[10.5px] text-[#595F65]">
                  <InlineText
                    value={getExtra(p.nickKey, p.nickDef)}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, p.nickKey, v)}
                  />
                </span>
              </div>
              <div className="mt-1 px-0.5">
                <span
                  className="inline-block rounded-full px-2 py-0.5 text-[9px] font-bold text-[#343A40]"
                  style={{ backgroundColor: p.tagBg }}
                >
                  <InlineText
                    value={getExtra(p.tagKey, p.tagDef)}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, p.tagKey, v)}
                  />
                </span>
              </div>
            </article>
          ))}
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            {showStickers && (
              <>
                <HeartSticker fill="#FF9E9E" className="h-6 w-6 -rotate-6" />
                <StarSticker fill="#FFE58A" className="h-6 w-6 rotate-12" />
              </>
            )}
            <p className="font-serif italic text-[12px] font-semibold text-[#343A40]">
              <InlineText
                value={pg.story || "Lucky to have each of you."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              />
            </p>
          </div>
          {renderPageBadge("#FFE58A", "#221B00")}
        </footer>
      </div>
    );
  }

  // ==================== 03 · FAMILY, MY FIRST HOME ====================
  if (layout === "fw-family") {
    const bg = getPaperBg("#FFF9EC");
    const prompts = [
      { bg: "#FFF0C4", rot: "-rotate-1", tKey: "fwF1T", tDef: "Our funniest moment", bKey: "fwF1B", bDef: "When Dad tried flipping pancakes and one landed on the teapot lid." },
      { bg: "#DFF4FF", rot: "rotate-1", tKey: "fwF2T", tDef: "A family tradition", bKey: "fwF2B", bDef: "Board games and hot cocoa every rainy Saturday night." },
      { bg: "#FFEDEC", rot: "rotate-1", tKey: "fwF3T", tDef: "My favorite family meal", bKey: "fwF3B", bDef: "Mom's homemade noodle soup with extra crispy shallots." },
      { bg: "#FFFFFF", rot: "-rotate-1", tKey: "fwF4T", tDef: "Something I love about us", bKey: "fwF4B", bDef: "No matter how busy life gets, we always show up for each other." },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <div className="pointer-events-none absolute left-0 top-36 h-40 w-full -rotate-1 rounded-2xl bg-[#D3FBCF]/75" />
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-[#D3FBCF] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#2C4E2E]">
              <InlineText
                value={getExtra("fwChip", "CHAPTER 03 · HOME & ROOTS")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
              />
            </span>
            <h2 className="text-[20px] sm:text-[23px] font-extrabold leading-tight text-[#343A40]">
              <InlineText
                value={resolveDisplayTitle(pg, "FAMILY, MY FIRST HOME")}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              />
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            {showStickers && <HouseSticker className="h-8 w-8 rotate-3" />}
            <div
              className="-rotate-2 rounded-sm border border-[#CBC6BA] bg-white px-2 py-1 text-right"
              style={POLAROID_SHADOW}
            >
              <div className="text-[8px] font-bold uppercase tracking-wider text-[#595F65]">
                SPECIAL DATE
              </div>
              <div className="font-serif italic text-[11px] font-bold text-[#343A40]">
                <InlineText
                  value={pg.date || "Oct 14, 2024"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Center Hero + Inset Photo */}
        <div className="relative z-10 my-2 flex flex-1 items-center justify-center">
          <article
            className="relative flex h-full w-[86%] -rotate-1 flex-col rounded-sm border border-[#CBC6BA] bg-white p-2 pb-2.5"
            style={POLAROID_SHADOW}
          >
            {showStickers && (
              <>
                <div className="pointer-events-none absolute -top-2 left-6 h-3.5 w-16 -rotate-6" style={WASHI_STYLES.green} />
                <div className="pointer-events-none absolute -top-2 right-6 h-3.5 w-14 rotate-6" style={WASHI_STYLES.coral} />
              </>
            )}
            {renderPhotoSlot(0, "flex-1 min-h-[140px] w-full mb-1.5", "#FFF0C4")}
            <p className="text-center font-serif italic text-[12.5px] font-bold text-[#343A40]">
              <InlineText
                value={getExtra("fwHeroCap", "Sunday afternoons in our cozy living room")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwHeroCap", v)}
              />
            </p>
          </article>

          <article
            className="absolute -bottom-2 right-0 z-20 w-24 sm:w-28 rotate-6 rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5"
            style={POLAROID_SHADOW}
          >
            {renderPhotoSlot(1, "h-16 sm:h-20 w-full mb-1", "#DFF4FF")}
            <p className="text-center font-serif italic text-[10px] font-semibold text-[#343A40]">
              <InlineText
                value={getExtra("fwInsetCap", "Park days")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwInsetCap", v)}
              />
            </p>
          </article>
        </div>

        {/* 4 Family Prompt Cards */}
        <div className="relative z-10 grid grid-cols-2 gap-2 my-1">
          {prompts.map((pr) => (
            <div
              key={pr.tKey}
              className={`rounded-md border border-[#CBC6BA] p-2 ${pr.rot}`}
              style={{ backgroundColor: pr.bg, ...POLAROID_SHADOW }}
            >
              <h3 className="text-[11px] font-extrabold text-[#343A40]">
                <InlineText
                  value={getExtra(pr.tKey, pr.tDef)}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, pr.tKey, v)}
                />
              </h3>
              <p className="mt-0.5 font-serif italic text-[10.5px] leading-snug text-[#343A40]/90">
                <InlineText
                  value={getExtra(pr.bKey, pr.bDef)}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, pr.bKey, v)}
                />
              </p>
            </div>
          ))}
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            {showStickers && <DaisySticker centerFill="#FF9E9E" className="h-6 w-6" />}
            <span className="text-[10.5px] font-medium text-[#595F65]">
              <InlineText
                value={pg.story || "Home is wherever we are together."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              />
            </span>
          </div>
          {renderPageBadge("#A8CFA5", "#343A40")}
        </footer>
      </div>
    );
  }

  // ==================== 04 · FRIENDSHIP IS MAGIC ====================
  if (layout === "fw-friends") {
    const bg = getPaperBg("#A9DDF5");
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <>
            <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[#FFEDEC]/95" />
            <div className="pointer-events-none absolute -bottom-10 left-6 h-40 w-40 rounded-full bg-[#FFF0C4]/85" />
          </>
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-white px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#343A40]">
              <InlineText
                value={getExtra("fwChip", "CHAPTER 04 · BEST FRIENDS")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
              />
            </span>
            <h2 className="text-[20px] sm:text-[23px] font-extrabold leading-tight text-[#343A40]">
              <InlineText
                value={resolveDisplayTitle(pg, "FRIENDSHIP IS MAGIC")}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              />
            </h2>
          </div>
          {showStickers && (
            <div className="flex items-center gap-1">
              <CameraSticker className="h-8 w-8 -rotate-6" />
              <StarSticker fill="#FF9E9E" className="h-7 w-7 rotate-12" />
            </div>
          )}
        </header>

        {/* Main Split: Photobooth Strip + Notes */}
        <div className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-3 items-stretch">
          <div
            className="relative col-span-5 flex -rotate-1 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1.5"
            style={POLAROID_SHADOW}
          >
            {showStickers && (
              <div className="pointer-events-none absolute -top-2 left-1/2 h-3 w-14 -translate-x-1/2 rotate-2" style={WASHI_STYLES.yellow} />
            )}
            <div className="flex flex-1 flex-col gap-1.5">
              {renderPhotoSlot(0, "flex-1 min-h-[68px] w-full border border-[#CBC6BA]", "#DFF4FF")}
              {renderPhotoSlot(1, "flex-1 min-h-[68px] w-full border border-[#CBC6BA]", "#FFEDEC")}
              {renderPhotoSlot(2, "flex-1 min-h-[68px] w-full border border-[#CBC6BA]", "#FFF0C4")}
            </div>
            <p className="mt-1.5 text-center font-serif italic text-[11px] font-bold text-[#343A40]">
              <InlineText
                value={getExtra("fwStripCap", "Photobooth Strip #04")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwStripCap", v)}
              />
            </p>
          </div>

          <div className="col-span-7 flex flex-col justify-between gap-2.5">
            <div
              className="relative flex-1 rotate-1 rounded-lg border border-[#CBC6BA] bg-white p-3"
              style={POLAROID_SHADOW}
            >
              {showStickers && (
                <div className="pointer-events-none absolute -top-2 right-5 h-3 w-12 -rotate-3" style={WASHI_STYLES.coral} />
              )}
              <h3 className="mb-1.5 text-[12.5px] font-extrabold text-[#343A40]">
                <InlineText
                  value={getExtra("fwJokeTitle", "Our inside jokes")}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "fwJokeTitle", v)}
                />
              </h3>
              <ul className="space-y-1 font-serif italic text-[11.5px] text-[#343A40]">
                <li>
                  •{" "}
                  <InlineText
                    value={getExtra("fwJoke1", '"Wait, did we miss the last bus again?"')}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "fwJoke1", v)}
                  />
                </li>
                <li>
                  •{" "}
                  <InlineText
                    value={getExtra("fwJoke2", "Ordering 4 desserts for 3 people")}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "fwJoke2", v)}
                  />
                </li>
                <li>
                  •{" "}
                  <InlineText
                    value={getExtra("fwJoke3", "Singing off-key on every road trip")}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "fwJoke3", v)}
                  />
                </li>
              </ul>
            </div>

            <div
              className="relative flex-1 -rotate-1 rounded-lg border border-[#CBC6BA] bg-[#FFE58A] p-3 text-[#221B00]"
              style={POLAROID_SHADOW}
            >
              {showStickers && (
                <div className="pointer-events-none absolute -top-2 left-5 h-3 w-12 rotate-3" style={WASHI_STYLES.blue} />
              )}
              <h3 className="mb-1 text-[12.5px] font-extrabold">
                <InlineText
                  value={getExtra("fwOnlyTitle", "Things only we understand")}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "fwOnlyTitle", v)}
                />
              </h3>
              <p className="font-serif italic text-[11.5px] leading-relaxed">
                <InlineText
                  value={
                    pg.story ||
                    "One look across the room and we already know what the other person is thinking—no words needed."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                />
              </p>
            </div>

            {showStickers && (
              <div className="flex items-center justify-around py-0.5">
                <SmileySticker className="h-8 w-8 -rotate-12" />
                <StarSticker fill="#FF9E9E" className="h-8 w-8 rotate-6" />
                <HeartSticker fill="#FFF9EC" className="h-8 w-8 -rotate-6" />
              </div>
            )}
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <p className="text-[10.5px] font-semibold text-[#343A40]">
            <InlineText
              value={getExtra("fwFoot", "Youth, laughter & late-night talks.")}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "fwFoot", v)}
            />
          </p>
          {renderPageBadge("#FFFFFF", "#343A40")}
        </footer>
      </div>
    );
  }

  // ==================== 05 · LITTLE MOMENTS, BIG MEMORIES ====================
  if (layout === "fw-moments") {
    const bg = getPaperBg("#FFF0C4");
    const frames = [
      { slot: 0, span: "col-span-7", rot: "-rotate-1", washi: "blue", key: "fwM1", def: "Sunday together", tint: "#DFF4FF" },
      { slot: 1, span: "col-span-5", rot: "rotate-2", washi: "coral", key: "fwM2", def: "Random laughter", tint: "#FFEDEC" },
      { slot: 2, span: "col-span-5", rot: "rotate-1", washi: "green", key: "fwM3", def: "Best day ever", tint: "#D3FBCF" },
      { slot: 3, span: "col-span-7", rot: "-rotate-1", washi: "yellow", key: "fwM4", def: "Just being us", tint: "#FFF9EC" },
      { slot: 4, span: "col-span-6", rot: "-rotate-1", washi: "", key: "fwM5", def: "Warm sunshine", tint: "#DFF4FF" },
      { slot: 5, span: "col-span-6", rot: "rotate-1", washi: "", key: "fwM6", def: "Cozy evenings", tint: "#FFEDEC" },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <>
            <div className="pointer-events-none absolute -left-8 top-20 h-44 w-44 rotate-6 rounded-2xl bg-[#FFF9EC]/85" />
            <div className="pointer-events-none absolute -right-8 bottom-12 h-48 w-48 rounded-full bg-[#DFF4FF]/85" />
          </>
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-white px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#343A40]">
              <InlineText
                value={getExtra("fwChip", "CHAPTER 05 · EVERYDAY JOYS")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
              />
            </span>
            <h2 className="text-[19px] sm:text-[22px] font-extrabold leading-tight text-[#343A40]">
              <InlineText
                value={resolveDisplayTitle(pg, "LITTLE MOMENTS, BIG MEMORIES")}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              />
            </h2>
          </div>
          <span className="rotate-3 rounded-sm border border-[#CBC6BA] bg-[#FFEDEC] px-2.5 py-0.5 font-serif italic text-[11.5px] font-bold text-[#343A40]">
            <InlineText
              value={pg.date || "2024–2025"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
            />
          </span>
        </header>

        <div className="relative z-10 my-2 grid flex-1 grid-cols-12 grid-rows-3 gap-2.5">
          {frames.map((f) => (
            <article
              key={f.slot}
              className={`${f.span} relative flex flex-col rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5 ${f.rot}`}
              style={POLAROID_SHADOW}
            >
              {showStickers && f.washi && (
                <div
                  className="pointer-events-none absolute -top-1.5 left-1/2 z-10 h-2.5 w-12 -translate-x-1/2"
                  style={WASHI_STYLES[f.washi]}
                />
              )}
              {renderPhotoSlot(f.slot, "flex-1 min-h-[60px] w-full mb-1", f.tint)}
              <p className="text-center font-serif italic text-[10.5px] font-semibold text-[#343A40]">
                <InlineText
                  value={getExtra(f.key, f.def)}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, f.key, v)}
                />
              </p>
            </article>
          ))}
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            {showStickers && (
              <svg className="h-4 w-9" viewBox="0 0 64 24" fill="none" aria-hidden="true">
                <path d="M4 16C20 4 40 20 56 8M56 8L48 6M56 8L53 16" stroke="#343A40" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <span className="font-serif italic text-[11.5px] font-semibold text-[#343A40]">
              <InlineText
                value={pg.story || "Every ordinary day turns into gold."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              />
            </span>
          </div>
          {renderPageBadge("#A9DDF5", "#001F29")}
        </footer>
      </div>
    );
  }

  // ==================== 06 · OUR HAPPY PLACES ====================
  if (layout === "fw-places") {
    const bg = getPaperBg("#D3FBCF");
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <>
            <div className="pointer-events-none absolute -top-8 right-0 h-44 w-44 rounded-full bg-[#DFF4FF]/85" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-28 w-full bg-[#FFF0C4]/80" />
          </>
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-[#A9DDF5] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#001F29]">
              <InlineText
                value={getExtra("fwChip", "CHAPTER 06 · TRAVEL & SPOTS")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
              />
            </span>
            <h2 className="text-[20px] sm:text-[23px] font-extrabold leading-tight text-[#343A40]">
              <InlineText
                value={resolveDisplayTitle(pg, "OUR HAPPY PLACES")}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              />
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="rotate-3 rounded-sm border border-[#CBC6BA] bg-[#FFE58A] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#221B00]"
              style={POLAROID_SHADOW}
            >
              <InlineText
                value={getExtra("fwTicket", "ADMIT ONE · TRIP #12")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwTicket", v)}
              />
            </div>
            {showStickers && <PinSticker className="h-7 w-7" />}
          </div>
        </header>

        {/* Hero Travel Polaroid */}
        <article
          className="relative z-10 my-1.5 flex flex-[1.4] -rotate-1 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1.5 pb-2"
          style={POLAROID_SHADOW}
        >
          {showStickers && (
            <div className="pointer-events-none absolute -top-2 left-8 h-3 w-16 -rotate-3" style={WASHI_STYLES.blue} />
          )}
          {renderPhotoSlot(0, "flex-1 min-h-[120px] w-full mb-1", "#DFF4FF")}
          <div className="flex items-center justify-between px-1">
            <p className="font-serif italic text-[12.5px] font-bold text-[#343A40]">
              <InlineText
                value={getExtra("fwSpotHero", "Pine Ridge Overlook")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwSpotHero", v)}
              />
            </p>
            <p className="text-[9.5px] font-bold uppercase tracking-wider text-[#595F65]">
              <InlineText
                value={pg.date || "AUG 19, 2024"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
              />
            </p>
          </div>
        </article>

        {/* 3 Smaller Spots */}
        <div className="relative z-10 grid flex-1 grid-cols-3 gap-2 my-1">
          {[
            { slot: 1, rot: "rotate-2", key: "fwSpot1", def: "Blue Bay", tint: "#DFF4FF" },
            { slot: 2, rot: "-rotate-2", key: "fwSpot2", def: "Corner Cafe", tint: "#FFF0C4" },
            { slot: 3, rot: "rotate-1", key: "fwSpot3", def: "Botanical Park", tint: "#D3FBCF" },
          ].map((sp) => (
            <article
              key={sp.slot}
              className={`flex flex-col rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5 ${sp.rot}`}
              style={POLAROID_SHADOW}
            >
              {renderPhotoSlot(sp.slot, "flex-1 min-h-[60px] w-full mb-1", sp.tint)}
              <p className="text-center font-serif italic text-[10px] font-semibold text-[#343A40]">
                <InlineText
                  value={getExtra(sp.key, sp.def)}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, sp.key, v)}
                />
              </p>
            </article>
          ))}
        </div>

        {/* Place Details Card */}
        <div
          className="relative z-10 grid grid-cols-3 gap-2 rounded-md border border-[#CBC6BA] bg-white p-2"
          style={POLAROID_SHADOW}
        >
          <div>
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#595F65]">LOCATION</div>
            <div className="font-serif italic text-[11px] font-semibold text-[#343A40]">
              <InlineText
                value={pg.location || "Da Lat & Coastal Hwy"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
              />
            </div>
          </div>
          <div>
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#595F65]">SEASON</div>
            <div className="font-serif italic text-[11px] font-semibold text-[#343A40]">
              <InlineText
                value={getExtra("fwSeason", "Summer 2024")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwSeason", v)}
              />
            </div>
          </div>
          <div>
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#595F65]">HIGHLIGHT</div>
            <div className="font-serif italic text-[11px] font-semibold text-[#343A40]">
              <InlineText
                value={pg.story || "Watching clouds roll in."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              />
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <p className="text-[10.5px] font-medium text-[#343A40]">
            <InlineText
              value={getExtra("fwFoot", "Collected tickets, maps & sunlit roads.")}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "fwFoot", v)}
            />
          </p>
          {renderPageBadge("#FFE58A", "#221B00")}
        </footer>
      </div>
    );
  }

  // ==================== 07 · THE FOOD WE SHARE ====================
  if (layout === "fw-food") {
    const bg = getPaperBg("#FFEDEC");
    const foodPrompts = [
      { bg: "#FFFFFF", tKey: "fwD1T", tDef: "Our favorite dish", bKey: "fwD1B", bDef: "Wood-fired margherita pizza & garlic bread." },
      { bg: "#FFF0C4", tKey: "fwD2T", tDef: "Who cooks the best?", bKey: "fwD2B", bDef: "Mom for soup, Dad for weekend BBQ!" },
      { bg: "#DFF4FF", tKey: "fwD3T", tDef: "Funniest dinner moment", bKey: "fwD3B", bDef: "Dropping the last slice—5-second rule in action." },
      { bg: "#FFFFFF", tKey: "fwD4T", tDef: "Place we always go back to", bKey: "fwD4B", bDef: "Little Lantern Bistro on 4th Street." },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <div className="pointer-events-none absolute -top-8 right-4 h-36 w-52 rotate-3 rounded-2xl bg-[#FFF0C4]/90" />
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-[#FFE58A] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#221B00]">
              <InlineText
                value={getExtra("fwChip", "CHAPTER 07 · GOOD EATS")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
              />
            </span>
            <h2 className="text-[20px] sm:text-[23px] font-extrabold leading-tight text-[#343A40]">
              <InlineText
                value={resolveDisplayTitle(pg, "THE FOOD WE SHARE")}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              />
            </h2>
          </div>
          {showStickers && (
            <div className="flex items-center gap-1">
              <PizzaSticker className="h-7 w-7 -rotate-12" />
              <CakeSticker className="h-7 w-7 rotate-6" />
            </div>
          )}
        </header>

        {/* Food Trio */}
        <div className="relative z-10 my-1.5 grid flex-1 grid-cols-12 gap-2.5 items-stretch">
          <article
            className="relative col-span-7 flex -rotate-1 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1.5 pb-2"
            style={POLAROID_SHADOW}
          >
            {showStickers && (
              <div className="pointer-events-none absolute -top-2 left-8 h-3 w-14" style={WASHI_STYLES.yellow} />
            )}
            {renderPhotoSlot(0, "flex-1 min-h-[130px] w-full mb-1", "#FFF0C4")}
            <p className="text-center font-serif italic text-[11.5px] font-semibold text-[#343A40]">
              <InlineText
                value={getExtra("fwFood1", "Pizza & pasta night")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwFood1", v)}
              />
            </p>
          </article>
          <div className="col-span-5 flex flex-col gap-2">
            <article
              className="flex flex-1 rotate-2 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5"
              style={POLAROID_SHADOW}
            >
              {renderPhotoSlot(1, "flex-1 min-h-[60px] w-full mb-1", "#FFEDEC")}
              <p className="text-center font-serif italic text-[10px] font-semibold text-[#343A40]">
                <InlineText
                  value={getExtra("fwFood2", "Sweet treats")}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "fwFood2", v)}
                />
              </p>
            </article>
            <article
              className="flex flex-1 -rotate-2 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5"
              style={POLAROID_SHADOW}
            >
              {renderPhotoSlot(2, "flex-1 min-h-[60px] w-full mb-1", "#DFF4FF")}
              <p className="text-center font-serif italic text-[10px] font-semibold text-[#343A40]">
                <InlineText
                  value={getExtra("fwFood3", "Iced coffee runs")}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "fwFood3", v)}
                />
              </p>
            </article>
          </div>
        </div>

        {/* 4 Food Prompt Boxes */}
        <div className="relative z-10 grid grid-cols-2 gap-2 my-1">
          {foodPrompts.map((fp) => (
            <div
              key={fp.tKey}
              className="rounded-md border border-[#CBC6BA] p-2"
              style={{ backgroundColor: fp.bg, ...POLAROID_SHADOW }}
            >
              <h3 className="text-[11px] font-extrabold text-[#343A40]">
                <InlineText
                  value={getExtra(fp.tKey, fp.tDef)}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, fp.tKey, v)}
                />
              </h3>
              <p className="mt-0.5 font-serif italic text-[10.5px] leading-snug text-[#343A40]/90">
                <InlineText
                  value={getExtra(fp.bKey, fp.bDef)}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, fp.bKey, v)}
                />
              </p>
            </div>
          ))}
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <p className="text-[10.5px] font-medium text-[#343A40]">
            <InlineText
              value={pg.story || "Good food tastes even better together."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            />
          </p>
          {renderPageBadge("#FFFFFF", "#343A40")}
        </footer>
      </div>
    );
  }

  // ==================== 08 · CELEBRATE TOGETHER ====================
  if (layout === "fw-celebrate") {
    const bg = getPaperBg("#FFF0C4");
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <>
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#FFEDEC]/90" />
            <div className="pointer-events-none absolute -left-10 bottom-8 h-40 w-40 rounded-full bg-[#DFF4FF]/90" />
          </>
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-[#FFEDEC] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#343A40]">
              <InlineText
                value={getExtra("fwChip", "CHAPTER 08 · BIRTHDAYS & HOLIDAYS")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
              />
            </span>
            <h2 className="text-[20px] sm:text-[23px] font-extrabold leading-tight text-[#343A40]">
              <InlineText
                value={resolveDisplayTitle(pg, "CELEBRATE TOGETHER")}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              />
            </h2>
          </div>
          {showStickers && (
            <div className="flex items-center gap-1">
              <BalloonsSticker className="h-8 w-8 -rotate-6" />
              <GiftSticker className="h-8 w-8 rotate-6" />
            </div>
          )}
        </header>

        {/* 5-Photo Symmetric Celebration Gallery */}
        <div className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-2 items-stretch">
          <div className="col-span-3 flex flex-col gap-2.5 justify-center">
            <article className="flex flex-1 -rotate-3 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5" style={POLAROID_SHADOW}>
              {renderPhotoSlot(1, "flex-1 min-h-[60px] w-full mb-1", "#FFEDEC")}
              <p className="text-center font-serif italic text-[9.5px] font-semibold">
                <InlineText value={getExtra("fwCel1", "Make a wish")} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "fwCel1", v)} />
              </p>
            </article>
            <article className="flex flex-1 rotate-2 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5" style={POLAROID_SHADOW}>
              {renderPhotoSlot(2, "flex-1 min-h-[60px] w-full mb-1", "#DFF4FF")}
              <p className="text-center font-serif italic text-[9.5px] font-semibold">
                <InlineText value={getExtra("fwCel2", "Countdown!")} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "fwCel2", v)} />
              </p>
            </article>
          </div>

          <article
            className="relative col-span-6 flex flex-col rounded-sm border border-[#CBC6BA] bg-white p-1.5 pb-2"
            style={POLAROID_SHADOW}
          >
            {showStickers && (
              <div className="pointer-events-none absolute -top-2 left-1/2 h-3 w-16 -translate-x-1/2" style={WASHI_STYLES.coral} />
            )}
            {renderPhotoSlot(0, "flex-1 min-h-[150px] w-full mb-1.5", "#FFF0C4")}
            <p className="text-center font-serif italic text-[12.5px] font-bold text-[#343A40]">
              <InlineText
                value={getExtra("fwCelHero", "22nd Birthday Surprise!")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwCelHero", v)}
              />
            </p>
          </article>

          <div className="col-span-3 flex flex-col gap-2.5 justify-center">
            <article className="flex flex-1 rotate-3 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5" style={POLAROID_SHADOW}>
              {renderPhotoSlot(3, "flex-1 min-h-[60px] w-full mb-1", "#D3FBCF")}
              <p className="text-center font-serif italic text-[9.5px] font-semibold">
                <InlineText value={getExtra("fwCel3", "Tet feast")} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "fwCel3", v)} />
              </p>
            </article>
            <article className="flex flex-1 -rotate-2 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5" style={POLAROID_SHADOW}>
              {renderPhotoSlot(4, "flex-1 min-h-[60px] w-full mb-1", "#FFF0C4")}
              <p className="text-center font-serif italic text-[9.5px] font-semibold">
                <InlineText value={getExtra("fwCel4", "Spring day")} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "fwCel4", v)} />
              </p>
            </article>
          </div>
        </div>

        {/* 3 Event Details */}
        <div className="relative z-10 grid grid-cols-3 gap-2 my-1">
          <div className="rounded-md border border-[#CBC6BA] bg-[#FFEDEC] p-2" style={POLAROID_SHADOW}>
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#595F65]">EVENT</div>
            <div className="font-serif italic text-[11px] font-semibold">
              <InlineText value={getExtra("fwEvent", "Birthday & Tet Eve")} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "fwEvent", v)} />
            </div>
          </div>
          <div className="rounded-md border border-[#CBC6BA] bg-[#DFF4FF] p-2" style={POLAROID_SHADOW}>
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#595F65]">DATE</div>
            <div className="font-serif italic text-[11px] font-semibold">
              <InlineText value={pg.date || "Dec 24 & Jan 29"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))} />
            </div>
          </div>
          <div className="rounded-md border border-[#CBC6BA] bg-white p-2" style={POLAROID_SHADOW}>
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#595F65]">MEMORY</div>
            <div className="font-serif italic text-[11px] font-semibold">
              <InlineText value={getExtra("fwMem", "Confetti in our hair!")} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "fwMem", v)} />
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <p className="text-[10.5px] font-medium text-[#343A40]">
            <InlineText
              value={pg.story || "Here's to every candle we blow out together."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            />
          </p>
          {renderPageBadge("#A9DDF5", "#001F29")}
        </footer>
      </div>
    );
  }

  // ==================== 09 · A LITTLE NOTE FOR YOU ====================
  if (layout === "fw-letters") {
    const bg = getPaperBg("#FFF9EC");
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
        style={{ backgroundColor: bg, ...DOT_GRID_BG }}
      >
        {showStickers && (
          <div className="pointer-events-none absolute -top-8 left-8 h-40 w-40 rounded-full bg-[#FFEDEC]/90" />
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-[#DFF4FF] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#343A40]">
              <InlineText
                value={getExtra("fwChip", "CHAPTER 09 · LETTERS")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
              />
            </span>
            <h2 className="text-[20px] sm:text-[23px] font-extrabold leading-tight text-[#343A40]">
              <InlineText
                value={resolveDisplayTitle(pg, "A LITTLE NOTE FOR YOU")}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              />
            </h2>
          </div>
          <div className="rotate-3 rounded-sm border-2 border-dashed border-[#343A40] bg-[#FFE58A] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-[#221B00]">
            <InlineText
              value={getExtra("fwStamp", "AIR MAIL ♥ 2025")}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "fwStamp", v)}
            />
          </div>
        </header>

        {/* 3 Envelope Cards */}
        <div className="relative z-10 grid grid-cols-3 gap-2 my-2">
          {[
            { bg: "#FFEDEC", rot: "-rotate-1", key: "fwEnv1", def: "Dear Family" },
            { bg: "#FFF0C4", rot: "rotate-1", key: "fwEnv2", def: "Dear Best Friend" },
            { bg: "#DFF4FF", rot: "-rotate-1", key: "fwEnv3", def: "Dear Future Us" },
          ].map((env) => (
            <div
              key={env.key}
              className={`rounded-md border border-[#CBC6BA] p-2 text-center ${env.rot}`}
              style={{ backgroundColor: env.bg, ...POLAROID_SHADOW }}
            >
              <EnvelopeIcon className="mx-auto mb-1 h-6 w-8" />
              <p className="font-serif italic text-[11.5px] font-bold text-[#343A40]">
                <InlineText
                  value={getExtra(env.key, env.def)}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, env.key, v)}
                />
              </p>
            </div>
          ))}
        </div>

        {/* Ruled Letter Paper + Corner Polaroid */}
        <div
          className="relative z-10 my-1 flex flex-1 flex-col justify-between rounded-md border border-[#CBC6BA] bg-white p-4"
          style={POLAROID_SHADOW}
        >
          {showStickers && (
            <div className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-16 -translate-x-1/2" style={WASHI_STYLES.blue} />
          )}
          <div className="flex-1 pr-28 sm:pr-32" style={RULED_PAPER_STYLE}>
            <p className="font-serif italic text-[14px] font-bold text-[#343A40]">
              <InlineText
                value={getExtra("fwLetterHead", "Thank you for being part of my story.")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwLetterHead", v)}
              />
            </p>
            <p className="mt-1 font-serif italic text-[12px] text-[#595F65]">
              <InlineText
                value={
                  pg.story ||
                  "No matter how many seasons pass, I will always keep these days close to my heart—every shared laugh, quiet dinner, and unplanned detour."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              />
            </p>
          </div>

          <article
            className="absolute bottom-3 right-3 w-24 sm:w-28 rotate-3 rounded-sm border border-[#CBC6BA] bg-white p-1 pb-1.5"
            style={POLAROID_SHADOW}
          >
            {renderPhotoSlot(0, "h-16 sm:h-20 w-full mb-1", "#FFEDEC")}
            <p className="text-center font-serif italic text-[10px] font-semibold text-[#343A40]">
              <InlineText
                value={getExtra("fwLetterCap", "Always grateful")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwLetterCap", v)}
              />
            </p>
          </article>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <p className="text-[10.5px] font-medium text-[#595F65]">
            <InlineText
              value={getExtra("fwFoot", "Signed with love & ink.")}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "fwFoot", v)}
            />
          </p>
          {renderPageBadge("#FFEDEC", "#343A40")}
        </footer>
      </div>
    );
  }

  // ==================== 10 · TO BE CONTINUED... (DEFAULT FINALE) ====================
  const bg = getPaperBg("#DFF4FF");
  const checklist = [
    { doneKey: "fwChk1Done", txtKey: "fwChk1", def: "Watch sunrise by the sea" },
    { doneKey: "fwChk2Done", txtKey: "fwChk2", def: "Host a homemade pizza night" },
    { doneKey: "fwChk3Done", txtKey: "fwChk3", def: "Take a weekend road trip" },
  ];

  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#343A40] ${pad}`}
      style={{ backgroundColor: bg, ...DOT_GRID_BG }}
    >
      {showStickers && (
        <>
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#FFF0C4]/90" />
          <div className="pointer-events-none absolute -left-10 bottom-8 h-40 w-40 rounded-full bg-[#FFEDEC]/90" />
        </>
      )}

      <header className="relative z-10 text-center">
        <span className="mb-1 inline-flex rounded-full border border-[#CBC6BA] bg-[#FFE58A] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#221B00]">
          <InlineText
            value={getExtra("fwChip", "PAGE 10 · FINALE")}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "fwChip", v)}
          />
        </span>
        <h2 className="text-[22px] sm:text-[26px] font-extrabold leading-tight text-[#343A40]">
          <InlineText
            value={resolveDisplayTitle(pg, "TO BE CONTINUED...")}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
          />
        </h2>
        <p className="font-serif italic text-[13px] font-semibold text-[#343A40]">
          <InlineText
            value={getExtra("fwSub", "More memories are waiting for us.")}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "fwSub", v)}
          />
        </p>
      </header>

      {/* Large Group Sunset Photo */}
      <div className="relative z-10 my-2 flex flex-1 justify-center">
        <article
          className="relative flex h-full w-[88%] -rotate-1 flex-col rounded-sm border border-[#CBC6BA] bg-white p-1.5 pb-2"
          style={POLAROID_SHADOW}
        >
          {showStickers && (
            <>
              <div className="pointer-events-none absolute -top-2 left-6 h-3 w-14 -rotate-3" style={WASHI_STYLES.coral} />
              <div className="pointer-events-none absolute -top-2 right-6 h-3 w-14 rotate-3" style={WASHI_STYLES.yellow} />
            </>
          )}
          {renderPhotoSlot(0, "flex-1 min-h-[130px] w-full mb-1", "#FFF0C4")}
          <p className="text-center font-serif italic text-[11.5px] font-semibold text-[#343A40]">
            <InlineText
              value={getExtra("fwCrewCap", "Our favorite crew, forever")}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "fwCrewCap", v)}
            />
          </p>
        </article>
      </div>

      {/* Future Plans + Interactive 3-Item Checklist */}
      <div className="relative z-10 grid grid-cols-12 gap-2 my-1">
        <div className="col-span-6 flex flex-col gap-2">
          <div className="flex-1 rounded-md border border-[#CBC6BA] bg-white p-2" style={POLAROID_SHADOW}>
            <h3 className="text-[11px] font-extrabold text-[#343A40]">Our next adventure</h3>
            <p className="mt-0.5 font-serif italic text-[10.5px] text-[#595F65]">
              <InlineText
                value={getExtra("fwNextAdv", "Campervan weekend by the lake...")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwNextAdv", v)}
              />
            </p>
          </div>
          <div className="flex-1 rounded-md border border-[#CBC6BA] bg-[#FFF0C4] p-2" style={POLAROID_SHADOW}>
            <h3 className="text-[11px] font-extrabold text-[#343A40]">Places we want to go</h3>
            <p className="mt-0.5 font-serif italic text-[10.5px] text-[#595F65]">
              <InlineText
                value={getExtra("fwPlacesGo", "Kyoto in autumn, coastal road trip...")}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "fwPlacesGo", v)}
              />
            </p>
          </div>
        </div>

        <div
          className="col-span-6 flex flex-col justify-between rounded-md border border-[#CBC6BA] bg-white p-2"
          style={POLAROID_SHADOW}
        >
          <div>
            <h3 className="mb-1.5 text-[11px] font-extrabold text-[#343A40]">
              Things to do together
            </h3>
            <ul className="space-y-1">
              {checklist.map((item) => {
                const checked = pg.extras?.[item.doneKey] === "true";
                return (
                  <li key={item.txtKey} className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        if (!canEdit) return;
                        e.stopPropagation();
                        updatePageExtra(pageIndex, item.doneKey, checked ? "false" : "true");
                      }}
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border border-[#343A40] transition ${
                        checked ? "bg-[#A8CFA5] text-[#2C4E2E]" : "bg-white"
                      } ${canEdit ? "cursor-pointer" : ""}`}
                      aria-label="Toggle checklist item"
                    >
                      {checked && <Check className="h-3 w-3 stroke-[3]" />}
                    </button>
                    <span
                      className={`flex-1 border-b border-[#CBC6BA]/70 font-serif italic text-[10px] leading-tight ${
                        checked ? "line-through opacity-60" : "text-[#343A40]"
                      }`}
                    >
                      <InlineText
                        value={getExtra(item.txtKey, item.def)}
                        canEdit={canEdit}
                        onCommit={(v) => updatePageExtra(pageIndex, item.txtKey, v)}
                      />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mt-1.5 border-t border-[#CBC6BA] pt-1 text-[8.5px] font-bold uppercase tracking-wider text-[#595F65]">
            COMPLETED:{" "}
            <InlineText
              value={pg.date || "2025"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
            />
          </div>
        </div>
      </div>

      <footer className="relative z-10 flex items-center justify-between pt-1">
        <p className="font-serif italic text-[12px] font-bold text-[#343A40]">
          <InlineText
            value={pg.story || "The best stories are the ones we share."}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
          />
        </p>
        {renderPageBadge("#FFE58A", "#221B00")}
      </footer>
    </div>
  );
}
