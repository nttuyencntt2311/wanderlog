"use client";

import type React from "react";
import { Check, ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  FAMILY_GRANDMA_PAPERS,
  getFamilyGrandmaLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const BROWN_SHADOW: React.CSSProperties = {
  boxShadow: "4px 4px 0px #49342B",
};

const BROWN_SHADOW_SM: React.CSSProperties = {
  boxShadow: "2.5px 2.5px 0px #49342B",
};

const GINGHAM_TAPE: React.CSSProperties = {
  backgroundColor: "#FFF9ED",
  backgroundImage:
    "linear-gradient(90deg, rgba(233,91,72,0.55) 50%, transparent 50%), linear-gradient(rgba(233,91,72,0.55) 50%, transparent 50%)",
  backgroundSize: "9px 9px",
};

const GINGHAM_CORNER: React.CSSProperties = {
  backgroundColor: "#FFF9ED",
  backgroundImage:
    "linear-gradient(90deg, rgba(233,91,72,0.32) 50%, transparent 50%), linear-gradient(rgba(233,91,72,0.32) 50%, transparent 50%)",
  backgroundSize: "16px 16px",
};

const MINT_TAPE: React.CSSProperties = {
  backgroundColor: "#FFF9ED",
  backgroundImage:
    "repeating-linear-gradient(-45deg, #B8D8B5, #B8D8B5 5px, #FFF9ED 5px, #FFF9ED 10px)",
};

const YELLOW_TAPE: React.CSSProperties = {
  backgroundColor: "#FFE69A",
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(255,249,237,0.4) 0px, rgba(255,249,237,0.4) 4px, transparent 4px, transparent 8px)",
};

const TORN_CLIP: React.CSSProperties = {
  clipPath:
    "polygon(0% 3%, 7% 0%, 15% 4%, 25% 1%, 36% 4%, 47% 0%, 58% 3%, 70% 1%, 82% 4%, 93% 0%, 100% 3%, 100% 97%, 92% 100%, 82% 96%, 71% 100%, 59% 96%, 47% 100%, 35% 96%, 23% 100%, 11% 96%, 0% 100%)",
};

const ARCH_RADIUS: React.CSSProperties = {
  borderRadius: "999px 999px 14px 14px",
};

const FILMSTRIP_STYLE: React.CSSProperties = {
  backgroundColor: "#49342B",
  padding: "9px 7px",
  borderRadius: "8px",
  backgroundImage:
    "radial-gradient(#FFF9ED 2px, transparent 2px), radial-gradient(#FFF9ED 2px, transparent 2px)",
  backgroundSize: "12px 100%",
  backgroundPosition: "0 4px, 0 calc(100% - 4px)",
  backgroundRepeat: "repeat-x",
};


const GINGHAM_BLUE: React.CSSProperties = {
  backgroundColor: "#E4F2F8",
  backgroundImage:
    "linear-gradient(90deg, rgba(169,212,232,0.45) 50%, transparent 50%), linear-gradient(rgba(169,212,232,0.45) 50%, transparent 50%)",
  backgroundSize: "18px 18px",
};

const GINGHAM_BUTTER: React.CSSProperties = {
  backgroundColor: "#FFF9ED",
  backgroundImage:
    "linear-gradient(90deg, rgba(255,230,154,0.55) 50%, transparent 50%), linear-gradient(rgba(255,230,154,0.55) 50%, transparent 50%)",
  backgroundSize: "20px 20px",
};

const AIDA_GRID: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(73,52,43,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(73,52,43,0.06) 1px, transparent 1px)",
  backgroundSize: "12px 12px",
};

const STRIPE_TOMATO: React.CSSProperties = {
  backgroundColor: "#FDE7E3",
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(233,91,72,0.16), rgba(233,91,72,0.16) 8px, transparent 8px, transparent 16px)",
};

const GENERIC_TITLE_RE = /^(trang|page|khoảnh khắc trang)\s*\d+$/i;

export function renderFamilyGrandmaPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    canEdit,
    onSelectPage,
    photoMap,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;

  const layout = getFamilyGrandmaLayout(pg, pageIndex);
  const paperId = pg.extras?.fgPaper || "auto";
  const showStickers = pg.extras?.fgShowStickers !== "false";

  const customPaperBg =
    paperId !== "auto"
      ? FAMILY_GRANDMA_PAPERS.find((p) => p.id === paperId)?.bg
      : undefined;

  const rawTitle = (pg.title || "").trim();
  const safeTitle =
    rawTitle && !GENERIC_TITLE_RE.test(rawTitle) ? rawTitle : "";

  const extra = (key: string, fallback: string) => {
    const v = pg.extras?.[key];
    return v !== undefined && v !== "" ? v : fallback;
  };

  const setExtra = (key: string) => (val: string) => {
    updatePageExtra(pageIndex, key, val);
  };

  const setTitle = (val: string) => {
    updatePageAt(pageIndex, (p) => ({ ...p, title: val }));
  };

  const pageNumStr = String(pageIndex + 1).padStart(2, "0");
  const pad = isSpreadHalf ? "p-3.5 sm:p-4" : "p-5 sm:p-6";

  const openSlotPicker = (slotIndex: number) => {
    if (!canEdit) return;
    onSelectPage?.(pg.id);
    setPhotoTarget({ pageIndex, slotIndex });
    setOpenPopover("photo");
  };

  const renderPhotoSlot = (
    slotIndex: number,
    className: string,
    emptyBg = "bg-[#FFFDF7]",
    style?: React.CSSProperties
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const ph = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        key={`fg-slot-${slotIndex}`}
        style={style}
        onClick={(e) => {
          if (!canEdit) return;
          e.stopPropagation();
          openSlotPicker(slotIndex);
        }}
        className={`relative overflow-hidden ${emptyBg} ${
          canEdit ? "cursor-pointer group" : ""
        } ${className}`}
      >
        {ph ? (
          <>
            <img
              src={ph.imageUrl}
              alt={ph.caption || "Sunday at Grandma's"}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover transition duration-300 ${
                canEdit ? "group-hover:scale-[1.03]" : ""
              } ${getPhotoFocalClass(pg, ph.photoId)}`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/25 group-hover:opacity-100">
                <span className="rounded-full border-2 border-[#49342B] bg-[#FFE69A] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#49342B]">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center text-[#49342B]/65">
            <ImagePlus className="h-4 w-4 shrink-0" />
            <span className="text-[9px] font-bold uppercase tracking-wider">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderPagePill = () => (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#49342B]">
      PAGE {pageNumStr}
    </span>
  );

  // ==================== 01 · COVER — SUNDAY AT GRANDMA'S ====================
  if (layout === "fg-cover") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFE69A" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <>
            <div
              style={GINGHAM_CORNER}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-16 w-16 rounded-br-xl border-b-2 border-r-2 border-[#49342B] opacity-80"
            />
            <div
              style={TORN_CLIP}
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-12 h-8 w-28 rotate-6 border-y border-[#49342B] bg-[#B8D8B5]/80"
            />
          </>
        )}

        {/* Header */}
        <header className="relative z-10 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span
              style={BROWN_SHADOW_SM}
              className="rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wider"
            >
              <InlineText
                value={extra("fgTagL", "FAMILY EDITION")}
                onCommit={setExtra("fgTagL")}
                canEdit={canEdit}
                placeholder="FAMILY EDITION"
              />
            </span>
            <span
              style={BROWN_SHADOW_SM}
              className="-rotate-1 rounded-sm border-2 border-dashed border-[#49342B] bg-[#FFFDF7] px-2 py-0.5 font-hand text-[11px] font-bold text-[#B53322]"
            >
              <InlineText
                value={extra("fgStamp", "SUN · GRANDMA'S HOUSE")}
                onCommit={setExtra("fgStamp")}
                canEdit={canEdit}
                placeholder="SUN · GRANDMA'S HOUSE"
              />
            </span>
            <span
              style={BROWN_SHADOW_SM}
              className="rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wider"
            >
              <InlineText
                value={extra("fgTagR", "OUR HAPPY PLACE")}
                onCommit={setExtra("fgTagR")}
                canEdit={canEdit}
                placeholder="OUR HAPPY PLACE"
              />
            </span>
          </div>

          <div className="relative pt-1 text-center">
            {showStickers && (
              <>
                <svg
                  className="pointer-events-none absolute left-1 top-0 h-11 w-12 -rotate-12 drop-shadow-[1.5px_2px_0px_#FFFDF7]"
                  viewBox="0 0 72 64"
                  fill="none"
                  aria-hidden="true"
                >
                  <g stroke="#49342B" strokeWidth="2.5" strokeLinejoin="round">
                    <ellipse cx="36" cy="38" rx="20" ry="16" fill="#A9D4E8" />
                    <path d="M16 34C9 34 8 24 14 22" strokeLinecap="round" />
                    <path d="M55 36C64 36 65 44 56 46" strokeLinecap="round" />
                    <ellipse cx="36" cy="22" rx="12" ry="4" fill="#FFF9ED" />
                    <circle cx="36" cy="16" r="4" fill="#E95B48" />
                  </g>
                </svg>
                <svg
                  className="pointer-events-none absolute right-2 top-0 h-9 w-9 rotate-12 drop-shadow-[1.5px_2px_0px_#FFFDF7]"
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="14"
                    fill="#FFF0A8"
                    stroke="#49342B"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M32 6V12M32 52V58M6 32H12M52 32H58M14 14L19 19M45 45L50 50M50 14L45 19M19 45L14 50"
                    stroke="#49342B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </>
            )}
            <h2 className="font-serif text-[30px] sm:text-[36px] font-black leading-[0.98] tracking-tight text-[#49342B]">
              <InlineText
                value={safeTitle || "SUNDAY AT GRANDMA'S"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="SUNDAY AT GRANDMA'S"
              />
            </h2>
            <p className="mt-1 font-hand text-[14px] font-bold text-[#B53322]">
              <InlineText
                value={extra("fgSub", "Little moments, endless love.")}
                onCommit={setExtra("fgSub")}
                canEdit={canEdit}
                placeholder="Little moments, endless love."
              />
            </p>
          </div>
        </header>

        {/* Centerpiece: Stamp Frame + Arched Feature Photo + Tilted Polaroid */}
        <section className="relative z-10 my-2.5 grid flex-1 grid-cols-12 items-center gap-3">
          {/* Left column */}
          <div className="col-span-4 flex h-full flex-col justify-center gap-2.5">
            <div
              style={BROWN_SHADOW}
              className="relative -rotate-2 border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2"
            >
              {showStickers && (
                <div
                  style={MINT_TAPE}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2 rotate-2 border border-[#49342B]/40"
                />
              )}
              {renderPhotoSlot(
                1,
                "h-24 w-full border border-[#49342B]",
                "bg-[#FFF9ED]"
              )}
              <p className="mt-1 text-center font-hand text-[11px] font-bold">
                <InlineText
                  value={extra("fgCap1", "Flour on our aprons")}
                  onCommit={setExtra("fgCap1")}
                  canEdit={canEdit}
                  placeholder="Flour on our aprons"
                />
              </p>
            </div>

            <div
              style={TORN_CLIP}
              className="relative border-y-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-2.5"
            >
              <p className="font-hand text-[11.5px] font-bold leading-snug">
                <InlineText
                  value={extra(
                    "fgNote",
                    "Warm oven, open door, & extra berries on top!"
                  )}
                  onCommit={setExtra("fgNote")}
                  canEdit={canEdit}
                  placeholder="Warm oven, open door..."
                />
              </p>
            </div>
          </div>

          {/* Right column: Arched Hero + Overlapping Polaroid */}
          <div className="relative col-span-8 flex h-full items-center">
            <div
              style={{ ...ARCH_RADIUS, ...BROWN_SHADOW }}
              className="flex h-full w-full flex-col border-2 border-[#49342B] bg-[#FFF9ED] p-2"
            >
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[180px] w-full border-2 border-[#49342B]",
                "bg-[#A9D4E8]/30",
                ARCH_RADIUS
              )}
            </div>

            {/* Overlapping Polaroid */}
            <div
              style={BROWN_SHADOW_SM}
              className="absolute -bottom-2 -right-1 z-20 w-28 rotate-3 rounded-sm border-2 border-[#49342B] bg-[#FFFDF7] p-1.5"
            >
              {showStickers && (
                <div
                  style={GINGHAM_TAPE}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-1/2 h-3 w-10 -translate-x-1/2 -rotate-3 border border-[#49342B]/40"
                />
              )}
              {renderPhotoSlot(
                2,
                "h-16 w-full rounded-sm border border-[#49342B]",
                "bg-[#F4A0A7]/30"
              )}
              <p className="mt-0.5 text-center font-hand text-[10px] font-bold">
                <InlineText
                  value={extra("fgCap2", "Tea & sweet berries")}
                  onCommit={setExtra("fgCap2")}
                  canEdit={canEdit}
                  placeholder="Tea & sweet berries"
                />
              </p>
            </div>

            {showStickers && (
              <svg
                className="pointer-events-none absolute -right-1 -top-2 h-10 w-10 rotate-12 drop-shadow-[1.5px_2px_0px_#FFFDF7]"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <g stroke="#49342B" strokeWidth="2.5" strokeLinejoin="round">
                  <path
                    d="M32 56C20 50 14 36 16 24C18 16 25 14 32 14C39 14 46 16 48 24C50 36 44 50 32 56Z"
                    fill="#E95B48"
                  />
                  <path
                    d="M22 16C26 10 38 10 42 16L36 20L32 15L28 20L22 16Z"
                    fill="#B8D8B5"
                  />
                </g>
              </svg>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 mt-1 flex items-center justify-between gap-2 border-t-2 border-dashed border-[#49342B] pt-2">
          <div>
            <p className="text-[11px] font-extrabold leading-tight">
              <InlineText
                value={extra("fgFootTitle", "Illustrated Memory Scrapbook")}
                onCommit={setExtra("fgFootTitle")}
                canEdit={canEdit}
                placeholder="Illustrated Memory Scrapbook"
              />
            </p>
            <p className="font-hand text-[11px] font-bold text-[#6B4F43]">
              <InlineText
                value={extra(
                  "fgFootSub",
                  "10 pages of family stories, recipes & weekend sunshine"
                )}
                onCommit={setExtra("fgFootSub")}
                canEdit={canEdit}
                placeholder="10 pages of family stories..."
              />
            </p>
          </div>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 02 · THE PEOPLE AT MY TABLE ====================
  if (layout === "fg-table") {
    const people = [
      {
        slot: 1,
        nameKey: "fgP1Name",
        nameDef: "Grandma Rosie",
        favKey: "fgP1Fav",
        favDef: "Warmest hugs & cobbler",
        shape: "rounded-full",
        cardCls: "rounded-xl -rotate-1",
      },
      {
        slot: 2,
        nameKey: "fgP2Name",
        nameDef: "Grandpa Lou",
        favKey: "fgP2Fav",
        favDef: "Saves the biggest berry",
        shape: "rounded-sm",
        cardCls: "border-dashed rotate-1",
      },
      {
        slot: 3,
        nameKey: "fgP3Name",
        nameDef: "Mom (Chef Clara)",
        favKey: "fgP3Fav",
        favDef: "Turns chores into songs",
        shape: "rounded-t-full rounded-b-md",
        cardCls: "rounded-md rotate-1",
      },
      {
        slot: 4,
        nameKey: "fgP4Name",
        nameDef: "Little Leo",
        favKey: "fgP4Fav",
        favDef: "Loudest belly laughs",
        shape: "rounded-sm",
        cardCls: "rounded-sm -rotate-1",
      },
    ];

    return (
      <div
        style={{ backgroundColor: customPaperBg || "#A9D4E8" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-block rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase">
              WHO MAKES SUNDAY SPECIAL
            </span>
            <h2 className="font-serif text-[22px] sm:text-[26px] font-black leading-none">
              <InlineText
                value={safeTitle || "THE PEOPLE AT MY TABLE"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="THE PEOPLE AT MY TABLE"
              />
            </h2>
          </div>
          <div
            style={BROWN_SHADOW_SM}
            className="max-w-[135px] rotate-2 rounded-md border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-1.5"
          >
            <p className="font-hand text-[11px] font-bold leading-snug text-[#B53322]">
              <InlineText
                value={extra("fgTableQuote", "My favorite people, my favorite place.")}
                onCommit={setExtra("fgTableQuote")}
                canEdit={canEdit}
                placeholder="My favorite people..."
              />
            </p>
          </div>
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2">
          {/* Top 2 portraits */}
          <div className="grid grid-cols-2 gap-2.5">
            {people.slice(0, 2).map((p) => (
              <div
                key={p.slot}
                style={BROWN_SHADOW_SM}
                className={`flex items-center gap-2 border-2 border-[#49342B] bg-[#FFFDF7] p-2 ${p.cardCls}`}
              >
                {renderPhotoSlot(
                  p.slot,
                  `h-14 w-14 shrink-0 border-2 border-[#49342B] ${p.shape}`,
                  "bg-[#FFE69A]/40"
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-[8px] font-extrabold uppercase text-[#B53322]">
                    Name
                  </p>
                  <p className="truncate font-hand text-[12px] font-bold leading-tight">
                    <InlineText
                      value={extra(p.nameKey, p.nameDef)}
                      onCommit={setExtra(p.nameKey)}
                      canEdit={canEdit}
                      placeholder={p.nameDef}
                    />
                  </p>
                  <p className="mt-0.5 text-[7.5px] font-bold uppercase text-[#6B4F43]">
                    Favorite thing
                  </p>
                  <p className="truncate font-hand text-[10.5px] leading-tight">
                    <InlineText
                      value={extra(p.favKey, p.favDef)}
                      onCommit={setExtra(p.favKey)}
                      canEdit={canEdit}
                      placeholder={p.favDef}
                    />
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Center Arched Family Photo */}
          <div
            style={{ ...ARCH_RADIUS, ...BROWN_SHADOW }}
            className="relative mx-auto flex w-[88%] flex-1 flex-col border-2 border-[#49342B] bg-[#FFF9ED] p-2"
          >
            {showStickers && (
              <div
                style={GINGHAM_TAPE}
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-16 -translate-x-1/2 border border-[#49342B]/40"
              />
            )}
            {renderPhotoSlot(
              0,
              "flex-1 min-h-[110px] w-full border-2 border-[#49342B]",
              "bg-[#FFE69A]/35",
              ARCH_RADIUS
            )}
            <div className="mt-1.5 flex items-center justify-between px-2">
              <span className="font-hand text-[12px] font-bold">
                <InlineText
                  value={extra("fgTableCap", "Every chair filled with laughter")}
                  onCommit={setExtra("fgTableCap")}
                  canEdit={canEdit}
                  placeholder="Every chair filled with laughter"
                />
              </span>
              <span className="rounded-sm border border-[#49342B] bg-[#FFE69A] px-1.5 py-0.5 text-[7.5px] font-extrabold uppercase text-[#B53322]">
                SUNDAY TABLE
              </span>
            </div>
          </div>

          {/* Bottom 2 portraits */}
          <div className="grid grid-cols-2 gap-2.5">
            {people.slice(2, 4).map((p) => (
              <div
                key={p.slot}
                style={BROWN_SHADOW_SM}
                className={`flex items-center gap-2 border-2 border-[#49342B] bg-[#FFFDF7] p-2 ${p.cardCls}`}
              >
                {renderPhotoSlot(
                  p.slot,
                  `h-14 w-14 shrink-0 border-2 border-[#49342B] ${p.shape}`,
                  "bg-[#B8D8B5]/40"
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-[8px] font-extrabold uppercase text-[#B53322]">
                    Name
                  </p>
                  <p className="truncate font-hand text-[12px] font-bold leading-tight">
                    <InlineText
                      value={extra(p.nameKey, p.nameDef)}
                      onCommit={setExtra(p.nameKey)}
                      canEdit={canEdit}
                      placeholder={p.nameDef}
                    />
                  </p>
                  <p className="mt-0.5 text-[7.5px] font-bold uppercase text-[#6B4F43]">
                    Favorite thing
                  </p>
                  <p className="truncate font-hand text-[10.5px] leading-tight">
                    <InlineText
                      value={extra(p.favKey, p.favDef)}
                      onCommit={setExtra(p.favKey)}
                      canEdit={canEdit}
                      placeholder={p.favDef}
                    />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B] pt-1.5">
          <p className="font-hand text-[11px] font-bold">
            Fill in a new memory each Sunday we gather.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 03 · THE FAMILY KITCHEN ====================
  if (layout === "fg-kitchen") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <div
            style={GINGHAM_CORNER}
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-xl border-b-2 border-l-2 border-[#49342B]"
          />
        )}

        <header className="relative z-10 flex items-end justify-between gap-2">
          <div>
            <span className="mb-1 inline-block rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase">
              THE FAMILY KITCHEN
            </span>
            <h2 className="font-serif text-[24px] sm:text-[28px] font-black leading-none">
              <InlineText
                value={safeTitle || "MADE WITH LOVE"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="MADE WITH LOVE"
              />
            </h2>
          </div>
          {showStickers && (
            <svg
              className="h-10 w-11 -rotate-6 drop-shadow-[1.5px_2px_0px_#FFFDF7]"
              viewBox="0 0 72 64"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#49342B" strokeWidth="2.5" strokeLinejoin="round">
                <rect x="14" y="24" width="44" height="30" rx="6" fill="#E95B48" />
                <path d="M18 18C18 14 54 14 54 18V24H18V18Z" fill="#FFE69A" />
                <circle cx="36" cy="11" r="3" fill="#49342B" />
              </g>
            </svg>
          )}
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          {/* Top photos */}
          <div className="grid flex-1 grid-cols-12 items-center gap-3">
            <div
              style={BROWN_SHADOW}
              className="relative col-span-8 flex h-full flex-col rounded-md border-2 border-[#49342B] bg-[#FFFDF7] p-2"
            >
              {showStickers && (
                <div
                  style={GINGHAM_TAPE}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-6 h-3.5 w-12 -rotate-6 border border-[#49342B]/40"
                />
              )}
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[110px] w-full",
                "bg-[#FFE69A]/30",
                TORN_CLIP
              )}
              <p className="mt-1 font-hand text-[12px] font-bold">
                <InlineText
                  value={extra("fgKitCap", "Chopping fresh tomatoes")}
                  onCommit={setExtra("fgKitCap")}
                  canEdit={canEdit}
                  placeholder="Chopping fresh tomatoes"
                />
              </p>
            </div>
            <div className="col-span-4 flex flex-col items-center justify-center gap-2">
              <div
                style={BROWN_SHADOW_SM}
                className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#49342B] bg-[#FFFDF7] p-1.5"
              >
                {renderPhotoSlot(
                  1,
                  "h-full w-full rounded-full border border-[#49342B]",
                  "bg-[#F4A0A7]/30"
                )}
                <span className="absolute -bottom-2 rounded-full border border-[#49342B] bg-[#FFE69A] px-2 py-0.5 font-hand text-[10px] font-bold">
                  Pie time!
                </span>
              </div>
              <span className="rounded-sm border-2 border-[#49342B] bg-[#B8D8B5]/60 px-2.5 py-0.5 font-hand text-[11px] font-bold">
                YUM!
              </span>
            </div>
          </div>

          {/* Prompts + Recipe Card */}
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-6 flex flex-col justify-between gap-1.5 rounded-md border-2 border-[#49342B] bg-[#FFE69A]/60 p-2.5">
              <div>
                <p className="text-[9px] font-extrabold">Who is the best cook?</p>
                <p className="border-b border-dashed border-[#49342B] font-hand text-[11px] font-bold">
                  <InlineText
                    value={extra("fgBestCook", "Grandma Rosie — berry pie")}
                    onCommit={setExtra("fgBestCook")}
                    canEdit={canEdit}
                    placeholder="Write name..."
                  />
                </p>
              </div>
              <div>
                <p className="text-[9px] font-extrabold">Our favorite recipe</p>
                <p className="border-b border-dashed border-[#49342B] font-hand text-[11px] font-bold">
                  <InlineText
                    value={extra("fgFavRec", "Sunday tomato pasta")}
                    onCommit={setExtra("fgFavRec")}
                    canEdit={canEdit}
                    placeholder="Write recipe..."
                  />
                </p>
              </div>
              <div>
                <p className="text-[9px] font-extrabold">Funniest moment</p>
                <p className="font-hand text-[11px] font-bold">
                  <InlineText
                    value={extra("fgKitFunny", "Flour bag tipped over!")}
                    onCommit={setExtra("fgKitFunny")}
                    canEdit={canEdit}
                    placeholder="Write moment..."
                  />
                </p>
              </div>
            </div>

            <div
              style={BROWN_SHADOW_SM}
              className="col-span-6 flex flex-col justify-between rounded-md border-2 border-[#49342B] bg-[#FFFDF7] p-2.5"
            >
              <div className="border-b-2 border-[#49342B] pb-1">
                <p className="font-serif text-[13px] font-black text-[#B53322]">
                  Recipe Card
                </p>
              </div>
              <div className="mt-1 space-y-1">
                <div>
                  <p className="text-[7.5px] font-extrabold uppercase">Ingredients</p>
                  <p className="border-b border-dashed border-[#49342B]/60 font-hand text-[10.5px]">
                    <InlineText
                      value={extra("fgIng", "Tomatoes, garlic, basil, olive oil")}
                      onCommit={setExtra("fgIng")}
                      canEdit={canEdit}
                      placeholder="Ingredients..."
                    />
                  </p>
                </div>
                <div>
                  <p className="text-[7.5px] font-extrabold uppercase text-[#B53322]">
                    Secret ingredient
                  </p>
                  <p className="border-b border-dashed border-[#49342B]/60 font-hand text-[10.5px]">
                    <InlineText
                      value={extra("fgSecret", "A pinch of sugar & patience")}
                      onCommit={setExtra("fgSecret")}
                      canEdit={canEdit}
                      placeholder="Secret ingredient..."
                    />
                  </p>
                </div>
                <div>
                  <p className="text-[7.5px] font-extrabold uppercase">Notes</p>
                  <p className="font-hand text-[10.5px]">
                    <InlineText
                      value={extra("fgRecNote", "Simmer slowly while everyone talks")}
                      onCommit={setExtra("fgRecNote")}
                      canEdit={canEdit}
                      placeholder="Cooking notes..."
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B] pt-1.5">
          <p className="font-hand text-[11px] font-bold">
            Tuck your favorite Sunday recipe right here.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 04 · SUNDAY LUNCH CLUB ====================
  if (layout === "fg-lunch") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#B8D8B5" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        <header
          style={BROWN_SHADOW_SM}
          className="relative z-10 flex items-center justify-between rounded-xl border-2 border-[#49342B] bg-[#FFE69A] px-3.5 py-2"
        >
          <div>
            <span className="inline-block rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2 py-0.5 text-[7.5px] font-extrabold uppercase">
              SUNDAY LUNCH CLUB
            </span>
            <h2 className="mt-0.5 font-serif text-[22px] sm:text-[26px] font-black leading-none">
              <InlineText
                value={safeTitle || "GATHER AROUND"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="GATHER AROUND"
              />
            </h2>
          </div>
          <span className="rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-1 font-hand text-[11px] font-bold text-[#B53322]">
            BON APPÉTIT!
          </span>
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          <div className="grid flex-1 grid-cols-12 gap-2.5">
            {/* Main overhead lunch table */}
            <div
              style={BROWN_SHADOW}
              className="relative col-span-7 flex flex-col justify-between rounded-xl border-2 border-[#49342B] bg-[#FFFDF7] p-2"
            >
              {showStickers && (
                <div
                  style={YELLOW_TAPE}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-6 h-3.5 w-12 -rotate-3 border border-[#49342B]/40"
                />
              )}
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[145px] w-full rounded-lg border-2 border-[#49342B]",
                "bg-[#FFE69A]/30"
              )}
              <p className="mt-1.5 text-center font-hand text-[11.5px] font-bold">
                <InlineText
                  value={extra("fgLunchCap", "No phones at the table—just good food")}
                  onCommit={setExtra("fgLunchCap")}
                  canEdit={canEdit}
                  placeholder="No phones at the table..."
                />
              </p>
            </div>

            {/* Right 3 diverse mini frames */}
            <div className="col-span-5 flex flex-col items-center justify-between gap-2">
              <div
                style={BROWN_SHADOW_SM}
                className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#49342B] bg-[#FFFDF7] p-1"
              >
                {renderPhotoSlot(
                  1,
                  "h-full w-full rounded-full border border-[#49342B]",
                  "bg-[#A9D4E8]/30"
                )}
                <span className="absolute -bottom-1.5 rounded-full border border-[#49342B] bg-[#FFE69A] px-1.5 text-[8.5px] font-bold">
                  Cheers!
                </span>
              </div>

              <div
                style={{ ...FILMSTRIP_STYLE, ...BROWN_SHADOW_SM }}
                className="w-full -rotate-1"
              >
                {renderPhotoSlot(2, "h-16 w-full rounded-sm", "bg-[#FFF9ED]")}
              </div>

              <div
                style={BROWN_SHADOW_SM}
                className="w-full rotate-1 rounded-sm border-2 border-[#49342B] bg-[#FFFDF7] p-1"
              >
                {renderPhotoSlot(
                  3,
                  "h-14 w-full rounded-sm border border-[#49342B]",
                  "bg-[#F4A0A7]/30"
                )}
                <p className="mt-0.5 text-center font-hand text-[10px] font-bold">
                  Room for pie
                </p>
              </div>
            </div>
          </div>

          {/* Bottom prompts + Family Classic */}
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-7 flex flex-col justify-between gap-1 rounded-xl border-2 border-[#49342B] bg-[#FFF9ED] p-2.5">
              <div>
                <p className="text-[8.5px] font-extrabold">Our go-to family meal</p>
                <p className="border-b border-dashed border-[#49342B] font-hand text-[11px]">
                  <InlineText
                    value={extra("fgMeal", "Herb-roasted chicken & crispy potatoes")}
                    onCommit={setExtra("fgMeal")}
                    canEdit={canEdit}
                    placeholder="Write meal..."
                  />
                </p>
              </div>
              <div>
                <p className="text-[8.5px] font-extrabold">Who asks for seconds?</p>
                <p className="border-b border-dashed border-[#49342B] font-hand text-[11px]">
                  <InlineText
                    value={extra("fgSeconds", "Uncle Sam & Leo, every time!")}
                    onCommit={setExtra("fgSeconds")}
                    canEdit={canEdit}
                    placeholder="Who asks for seconds?"
                  />
                </p>
              </div>
            </div>
            <div
              style={BROWN_SHADOW_SM}
              className="col-span-5 flex flex-col justify-between rounded-md border-2 border-[#49342B] bg-[#FFFDF7] p-2.5"
            >
              <p className="font-serif text-[12px] font-black text-[#B53322]">
                Family Classic
              </p>
              <p className="mt-1 flex-1 rounded border border-[#49342B] bg-[#FFE69A]/35 p-1.5 font-hand text-[10.5px] leading-snug">
                <InlineText
                  value={extra("fgClassic", "Grandma's warm garlic rolls")}
                  onCommit={setExtra("fgClassic")}
                  canEdit={canEdit}
                  placeholder="Traditional dish..."
                />
              </p>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B] pt-1.5">
          <p className="font-hand text-[11px] font-bold">
            Sunday tastes better when shared.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 05 · GARDEN DAYS ====================
  if (layout === "fg-garden") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-block rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase">
              GARDEN DAYS
            </span>
            <h2 className="font-serif text-[22px] sm:text-[26px] font-black leading-none">
              <InlineText
                value={safeTitle || "LITTLE DAYS IN THE GARDEN"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="LITTLE DAYS IN THE GARDEN"
              />
            </h2>
          </div>
          {showStickers && (
            <svg
              className="h-9 w-9 -rotate-6 drop-shadow-[1.5px_2px_0px_#FFFDF7]"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r="14"
                fill="#FFE69A"
                stroke="#49342B"
                strokeWidth="2.5"
              />
              <path
                d="M32 6V12M32 52V58M6 32H12M52 32H58M14 14L19 19M45 45L50 50"
                stroke="#49342B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          {/* Panoramic garden photo */}
          <div
            style={BROWN_SHADOW}
            className="relative flex-[1.1] rounded-xl border-2 border-[#49342B] bg-[#A9D4E8]/40 p-2"
          >
            {showStickers && (
              <div
                style={YELLOW_TAPE}
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-8 h-3.5 w-14 -rotate-2 border border-[#49342B]/40"
              />
            )}
            {renderPhotoSlot(
              0,
              "h-full min-h-[115px] w-full",
              "bg-[#FFFDF7]",
              TORN_CLIP
            )}
          </div>

          {/* 3 Diverse frames */}
          <div className="grid grid-cols-3 items-center gap-2.5">
            <div
              style={{ ...ARCH_RADIUS, ...BROWN_SHADOW_SM }}
              className="-rotate-2 border-2 border-[#49342B] bg-[#FFFDF7] p-1.5"
            >
              {renderPhotoSlot(
                1,
                "h-20 w-full border border-[#49342B]",
                "bg-[#B8D8B5]/30",
                ARCH_RADIUS
              )}
              <p className="mt-0.5 text-center font-hand text-[10px] font-bold">
                Cherry tomatoes!
              </p>
            </div>
            <div
              style={BROWN_SHADOW_SM}
              className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#49342B] bg-[#FFFDF7] p-1.5"
            >
              {renderPhotoSlot(
                2,
                "h-full w-full rounded-full border border-[#49342B]",
                "bg-[#FFE69A]/30"
              )}
              <span className="absolute -bottom-1.5 rounded-full border border-[#49342B] bg-[#B8D8B5] px-1.5 text-[8.5px] font-bold">
                Morning tea
              </span>
            </div>
            <div
              style={BROWN_SHADOW_SM}
              className="rotate-2 border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-1.5"
            >
              {renderPhotoSlot(
                3,
                "h-20 w-full border border-[#49342B]",
                "bg-[#A9D4E8]/30"
              )}
              <p className="mt-0.5 text-center font-hand text-[10px] font-bold">
                Barefoot on grass
              </p>
            </div>
          </div>

          {/* Torn Mint Paper Scrap */}
          <div
            style={TORN_CLIP}
            className="grid grid-cols-12 items-center gap-2 border-y-2 border-[#49342B] bg-[#B8D8B5] px-4 py-3"
          >
            <div className="col-span-9 space-y-1">
              <div>
                <p className="text-[8.5px] font-extrabold">What we grow together</p>
                <p className="border-b border-dashed border-[#49342B] font-hand text-[11px]">
                  <InlineText
                    value={extra("fgGrow", "Sunflowers, mint leaves, basil & daisies")}
                    onCommit={setExtra("fgGrow")}
                    canEdit={canEdit}
                    placeholder="What we grow..."
                  />
                </p>
              </div>
              <div>
                <p className="text-[8.5px] font-extrabold">Favorite outdoor memory</p>
                <p className="font-hand text-[11px]">
                  <InlineText
                    value={extra("fgOutMem", "Watering the herbs before sunset")}
                    onCommit={setExtra("fgOutMem")}
                    canEdit={canEdit}
                    placeholder="Outdoor memory..."
                  />
                </p>
              </div>
            </div>
            <div className="col-span-3 flex justify-center">
              <svg
                className="h-12 w-14 -rotate-6 drop-shadow-[1.5px_2px_0px_#FFFDF7]"
                viewBox="0 0 80 72"
                fill="none"
                aria-hidden="true"
              >
                <g stroke="#49342B" strokeWidth="2.5" strokeLinejoin="round">
                  <rect x="22" y="28" width="32" height="28" rx="6" fill="#A9D4E8" />
                  <path
                    d="M54 36C62 36 64 26 56 22C48 18 32 20 32 28"
                    strokeLinecap="round"
                  />
                  <path d="M22 44L8 28L12 24L24 36" fill="#A9D4E8" />
                </g>
              </svg>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B] pt-1.5">
          <p className="font-hand text-[11px] font-bold">
            Grown with patience, water, and sunshine.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 06 · OUR LITTLE TRADITIONS ====================
  if (layout === "fg-traditions") {
    const cards = [
      {
        num: "01",
        bg: "bg-[#FFFDF7]",
        numBg: "bg-[#FFE69A]",
        title: "Sunday Mornings",
        pill: "Every Sunday · 9:00 AM",
        key: "fgTrad1",
        def: "Warm croissants, fresh tea & Grandma's radio",
        slot: 0,
        imgCls: "rounded-full border-2 border-[#49342B]",
      },
      {
        num: "02",
        bg: "bg-[#FFF9ED]",
        numBg: "bg-[#F4A0A7]",
        title: "Birthdays",
        pill: "Once a year · Make a wish",
        key: "fgTrad2",
        def: "Homemade berry cake & singing off-key",
        slot: 1,
        imgCls: "rounded-sm border-2 border-dashed border-[#49342B]",
      },
      {
        num: "03",
        bg: "bg-[#B8D8B5]",
        numBg: "bg-[#FFF9ED]",
        title: "Holiday Rituals",
        pill: "December & Spring · Lanterns",
        key: "fgTrad3",
        def: "Hanging string lights & wrapping gifts",
        slot: 2,
        imgCls: "rounded-md border-2 border-[#49342B]",
      },
      {
        num: "04",
        bg: "bg-[#FFF9ED]",
        numBg: "bg-[#B8D8B5]",
        title: "Celebrations",
        pill: "Every milestone · To more Sundays!",
        key: "fgTrad4",
        def: "Graduations & surprise family dinners",
        slot: 3,
        imgCls: "rounded-t-full rounded-b-md border-2 border-[#49342B]",
      },
    ];

    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F9D6D9" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-12 -rotate-12 border border-[#49342B]/35 bg-[#E95B48]/30" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-12 -rotate-6 border border-[#49342B]/35 bg-[#FFE69A]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-dashed border-[#49342B]/25 rounded-sm" />
          </>
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-block rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase">
              OUR LITTLE TRADITIONS
            </span>
            <h2 className="font-serif text-[22px] sm:text-[26px] font-black leading-none">
              <InlineText
                value={safeTitle || "THE THINGS WE ALWAYS DO"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="THE THINGS WE ALWAYS DO"
              />
            </h2>
          </div>
          <span className="rounded-sm border-2 border-[#49342B] bg-[#A9D4E8] px-2 py-0.5 font-hand text-[11px] font-bold -rotate-3">
            EST. 1998
          </span>
        </header>

        <div className="relative z-10 my-2 grid flex-1 grid-cols-2 gap-2.5">
          {cards.map((c) => (
            <article
              key={c.num}
              style={BROWN_SHADOW_SM}
              className={`flex flex-col justify-between rounded-md border-2 border-[#49342B] p-2.5 ${c.bg}`}
            >
              <div className="mb-1 flex items-center gap-1.5">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#49342B] font-hand text-[11px] font-bold ${c.numBg}`}
                >
                  {c.num}
                </span>
                <h3 className="truncate font-serif text-[12.5px] font-black">
                  {c.title}
                </h3>
              </div>
              {renderPhotoSlot(
                c.slot,
                `mb-1.5 flex-1 min-h-[68px] w-full ${c.imgCls}`,
                "bg-[#FFE69A]/30"
              )}
              <span className="mb-1 w-fit rounded-full border border-[#49342B] bg-[#FFE69A] px-2 py-0.2 text-[7.5px] font-bold">
                {c.pill}
              </span>
              <p className="rounded border border-[#49342B]/50 bg-white/75 p-1 font-hand text-[10.5px] leading-snug">
                <InlineText
                  value={extra(c.key, c.def)}
                  onCommit={setExtra(c.key)}
                  canEdit={canEdit}
                  placeholder={c.def}
                />
              </p>
            </article>
          ))}
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B] pt-1.5">
          <p className="font-hand text-[11px] font-bold">
            Little rituals that turn ordinary days into home.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 07 · PLAY DATE AT HOME ====================
  if (layout === "fg-playdate") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#E95B48" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-12 -rotate-12 border border-[#49342B]/35 bg-[#E95B48]/30" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-12 -rotate-6 border border-[#49342B]/35 bg-[#FFE69A]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-dashed border-[#49342B]/25 rounded-sm" />
          </>
        )}

        <header
          style={BROWN_SHADOW_SM}
          className="relative z-10 flex items-center justify-between rounded-xl border-2 border-[#49342B] bg-[#FFF9ED] px-3.5 py-2"
        >
          <div>
            <span className="inline-block rounded-full border-2 border-[#49342B] bg-[#FFE69A] px-2 py-0.5 text-[7.5px] font-extrabold uppercase">
              PLAY DATE AT HOME
            </span>
            <h2 className="mt-0.5 font-serif text-[22px] sm:text-[26px] font-black leading-none">
              <InlineText
                value={safeTitle || "JUST ONE MORE GAME!"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="JUST ONE MORE GAME!"
              />
            </h2>
          </div>
          <span className="rounded-full border-2 border-[#49342B] bg-[#FFE69A] px-2.5 py-0.5 font-hand text-[11px] font-bold rotate-3">
            “Rematch!”
          </span>
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          <div className="grid flex-1 grid-cols-12 items-center gap-2.5">
            {/* Retro TV-bezel hero photo */}
            <div
              style={BROWN_SHADOW}
              className="relative col-span-8 flex h-full -rotate-1 flex-col rounded-xl border-2 border-[#49342B] bg-[#FFE69A] p-2.5"
            >
              <div className="flex flex-1 flex-col rounded-lg border-2 border-[#49342B] bg-[#FFF9ED] p-1.5">
                {renderPhotoSlot(
                  0,
                  "flex-1 min-h-[125px] w-full rounded-md border border-[#49342B]",
                  "bg-[#A9D4E8]/30"
                )}
              </div>
              <p className="mt-1.5 text-center font-hand text-[11.5px] font-bold">
                <InlineText
                  value={extra("fgPlayCap", "Living room championship · No mercy!")}
                  onCommit={setExtra("fgPlayCap")}
                  canEdit={canEdit}
                  placeholder="Living room championship..."
                />
              </p>
            </div>

            {/* Right filmstrip + game box */}
            <div className="col-span-4 flex h-full flex-col justify-between gap-2">
              <div
                style={{ ...FILMSTRIP_STYLE, ...BROWN_SHADOW_SM }}
                className="flex flex-1 rotate-2 flex-col"
              >
                {renderPhotoSlot(1, "flex-1 min-h-[75px] w-full rounded-sm", "bg-[#FFF9ED]")}
                <p className="mt-1 text-center font-hand text-[10px] font-bold text-[#FFF9ED]">
                  Victory dance!
                </p>
              </div>
              <div
                style={BROWN_SHADOW_SM}
                className="flex items-center justify-around rounded-xl border-2 border-[#49342B] bg-[#A9D4E8] p-2"
              >
                <span className="font-hand text-[11px] font-bold">🍿 POPCORN</span>
                <span className="font-hand text-[11px] font-bold">🎲 DICE</span>
              </div>
            </div>
          </div>

          {/* 4 prompt boxes */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { bg: "bg-[#A9D4E8]", label: "Our favorite board game", k: "fgGame1", d: "UNO, Monopoly or Jenga" },
              { bg: "bg-[#FFF9ED]", label: "Movie night pick", k: "fgGame2", d: "Studio Ghibli & popcorn" },
              { bg: "bg-[#FFF9ED]", label: "Most competitive?", k: "fgGame3", d: "Definitely Auntie May!" },
              { bg: "bg-[#A9D4E8]", label: "Funniest moment", k: "fgGame4", d: "Jenga tower crashed!" },
            ].map((q) => (
              <div
                key={q.k}
                style={BROWN_SHADOW_SM}
                className={`rounded-xl border-2 border-[#49342B] p-2 ${q.bg}`}
              >
                <p className="text-[8.5px] font-extrabold">{q.label}</p>
                <p className="mt-0.5 rounded-sm border border-[#49342B] bg-white/80 px-1.5 py-0.5 font-hand text-[10.5px]">
                  <InlineText
                    value={extra(q.k, q.d)}
                    onCommit={setExtra(q.k)}
                    canEdit={canEdit}
                    placeholder={q.d}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between rounded-xl border-2 border-[#49342B] bg-[#FFF9ED] px-3 py-1.5">
          <p className="font-hand text-[11px] font-bold">
            Blankets on the floor, snacks within reach.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 08 · PICNIC & HAPPY DAYS ====================
  if (layout === "fg-picnic") {
    const checklist = [
      { k: "fgPicC1", label: "Snacks" },
      { k: "fgPicC2", label: "Camera" },
      { k: "fgPicC3", label: "Blanket" },
      { k: "fgPicC4", label: "Good company" },
    ];

    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF0A8" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <div
            style={GINGHAM_CORNER}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-32 w-44 rounded-tr-xl border-r-2 border-t-2 border-[#49342B]"
          />
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span className="mb-1 inline-block rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase">
              PICNIC &amp; HAPPY DAYS
            </span>
            <h2 className="font-serif text-[24px] sm:text-[28px] font-black leading-none">
              <InlineText
                value={safeTitle || "PACK A PICNIC!"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="PACK A PICNIC!"
              />
            </h2>
          </div>
          <span className="rotate-3 rounded-sm border-2 border-[#49342B] bg-[#F4A0A7] px-2.5 py-0.5 font-hand text-[11px] font-bold">
            PICNIC PASS
          </span>
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          <div className="grid flex-1 grid-cols-12 items-center gap-2.5">
            <div
              style={BROWN_SHADOW}
              className="relative col-span-8 flex h-full flex-col border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2"
            >
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[120px] w-full border border-[#49342B]",
                "bg-[#B8D8B5]/30"
              )}
              <p className="mt-1 text-center font-hand text-[11px] font-bold">
                <InlineText
                  value={extra(
                    "fgPicCap",
                    "Strawberries, baguette & warm afternoon breeze"
                  )}
                  onCommit={setExtra("fgPicCap")}
                  canEdit={canEdit}
                  placeholder="Strawberries & warm breeze"
                />
              </p>
            </div>
            <div className="col-span-4 flex flex-col items-center gap-2">
              <div
                style={BROWN_SHADOW_SM}
                className="h-20 w-20 rounded-full border-2 border-[#49342B] bg-[#FFFDF7] p-1"
              >
                {renderPhotoSlot(
                  1,
                  "h-full w-full rounded-full border border-[#49342B]",
                  "bg-[#A9D4E8]/30"
                )}
              </div>
              <div
                style={BROWN_SHADOW_SM}
                className="w-full -rotate-2 rounded-sm border-2 border-[#49342B] bg-[#FFFDF7] p-1"
              >
                {renderPhotoSlot(
                  2,
                  "h-16 w-full rounded-sm border border-[#49342B]",
                  "bg-[#FFE69A]/30"
                )}
                <p className="mt-0.5 text-center font-hand text-[9.5px] font-bold">
                  Under the oak tree
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2.5">
            {/* Interactive Picnic Checklist */}
            <div
              style={BROWN_SHADOW_SM}
              className="col-span-5 flex flex-col justify-between rounded-xl border-2 border-[#49342B] bg-[#FFFDF7] p-2.5"
            >
              <p className="mb-1 text-[9.5px] font-extrabold text-[#B53322]">
                Picnic Checklist
              </p>
              <ul className="space-y-1">
                {checklist.map((item) => {
                  const checked = pg.extras?.[item.k] !== "false";
                  return (
                    <li key={item.k} className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          if (!canEdit) return;
                          e.stopPropagation();
                          updatePageExtra(
                            pageIndex,
                            item.k,
                            checked ? "false" : "true"
                          );
                        }}
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-2 border-[#49342B] ${
                          checked ? "bg-[#E95B48] text-[#FFF9ED]" : "bg-[#FFFDF7]"
                        } ${canEdit ? "cursor-pointer" : ""}`}
                        aria-label={item.label}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </button>
                      <span
                        className={`font-hand text-[11.5px] font-bold ${
                          !checked ? "opacity-50" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div
              style={BROWN_SHADOW_SM}
              className="col-span-7 flex flex-col justify-between gap-1 rounded-xl border-2 border-[#49342B] bg-[#B8D8B5] p-2.5"
            >
              <div>
                <p className="text-[8.5px] font-extrabold">Where we went</p>
                <p className="border-b border-dashed border-[#49342B] font-hand text-[11px]">
                  <InlineText
                    value={extra("fgPicWhere", "Riverside Meadow Park")}
                    onCommit={setExtra("fgPicWhere")}
                    canEdit={canEdit}
                    placeholder="Where we went..."
                  />
                </p>
              </div>
              <div>
                <p className="text-[8.5px] font-extrabold">What we brought</p>
                <p className="border-b border-dashed border-[#49342B] font-hand text-[11px]">
                  <InlineText
                    value={extra("fgPicFood", "Strawberry sandwiches & lemon tea")}
                    onCommit={setExtra("fgPicFood")}
                    canEdit={canEdit}
                    placeholder="What we brought..."
                  />
                </p>
              </div>
              <div>
                <p className="text-[8.5px] font-extrabold">The best moment</p>
                <p className="font-hand text-[11px]">
                  <InlineText
                    value={extra("fgPicBest", "Watching clouds drift by")}
                    onCommit={setExtra("fgPicBest")}
                    canEdit={canEdit}
                    placeholder="The best moment..."
                  />
                </p>
              </div>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B] pt-1.5">
          <p className="font-hand text-[11px] font-bold">
            Nothing beats grass underfoot and sunshine overhead.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 09 · A RECIPE FOR LOVE ====================
  if (layout === "fg-recipe") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-12 -rotate-12 border border-[#49342B]/35 bg-[#E95B48]/30" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-12 -rotate-6 border border-[#49342B]/35 bg-[#FFE69A]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-dashed border-[#49342B]/25 rounded-sm" />
          </>
        )}

        <header className="relative z-10 text-center">
          <span className="mb-1 inline-block rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase">
            FROM THE HEART
          </span>
          <h2 className="font-serif text-[24px] sm:text-[28px] font-black leading-none">
            <InlineText
              value={safeTitle || "A RECIPE FOR LOVE"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="A RECIPE FOR LOVE"
            />
          </h2>
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          <div className="grid flex-1 grid-cols-12 items-center gap-3">
            {/* Formula Card */}
            <div
              style={BROWN_SHADOW}
              className="col-span-8 flex h-full flex-col justify-between rounded-md border-2 border-[#49342B] bg-[#FFFDF7] p-3"
            >
              <h3 className="border-b-2 border-[#49342B] pb-1.5 font-serif text-[14px] font-black">
                Grandma&apos;s Secret Formula
              </h3>
              <ul className="mt-2 flex flex-1 flex-col justify-around gap-1.5">
                {[
                  { bg: "bg-[#F4A0A7]/30", dot: "bg-[#E95B48]", k: "fgForm1", d: "2 cups of laughter." },
                  { bg: "bg-[#FFF9ED]", dot: "bg-[#FFE69A]", k: "fgForm2", d: "A handful of kindness." },
                  { bg: "bg-[#FFF9ED]", dot: "bg-[#B8D8B5]", k: "fgForm3", d: "A sprinkle of silly moments." },
                  { bg: "bg-[#FFE69A]", dot: "bg-[#E95B48]", k: "fgForm4", d: "Endless love." },
                ].map((row) => (
                  <li
                    key={row.k}
                    className={`flex items-center gap-2 rounded-lg border-2 border-[#49342B] px-2.5 py-1.5 ${row.bg}`}
                  >
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full border border-[#49342B] ${row.dot}`}
                    />
                    <span className="font-hand text-[12px] font-bold">
                      <InlineText
                        value={extra(row.k, row.d)}
                        onCommit={setExtra(row.k)}
                        canEdit={canEdit}
                        placeholder={row.d}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Arch + Circle photos */}
            <div className="col-span-4 flex h-full flex-col items-center justify-between gap-2">
              <div
                style={{ ...ARCH_RADIUS, ...BROWN_SHADOW_SM }}
                className="flex w-full flex-1 rotate-2 flex-col border-2 border-[#49342B] bg-[#FFFDF7] p-1.5"
              >
                {renderPhotoSlot(
                  0,
                  "flex-1 min-h-[82px] w-full border border-[#49342B]",
                  "bg-[#F4A0A7]/30",
                  ARCH_RADIUS
                )}
                <p className="mt-0.5 text-center font-hand text-[10px] font-bold">
                  Baked with warm hands
                </p>
              </div>
              <div
                style={BROWN_SHADOW_SM}
                className="h-16 w-16 rounded-full border-2 border-[#49342B] bg-[#FFFDF7] p-0.5"
              >
                {renderPhotoSlot(
                  1,
                  "h-full w-full rounded-full",
                  "bg-[#FFE69A]/40"
                )}
              </div>
            </div>
          </div>

          {/* Own recipe box */}
          <div
            style={BROWN_SHADOW_SM}
            className="rounded-xl border-2 border-[#49342B] bg-[#FFFDF7] p-3"
          >
            <div className="mb-1 flex items-center justify-between">
              <h3 className="font-serif text-[13px] font-black text-[#B53322]">
                My Own Recipe for Happiness
              </h3>
              <span className="font-hand text-[10px] text-[#6B4F43]">
                In your own words
              </span>
            </div>
            <p className="border-t border-dashed border-[#49342B]/60 pt-1.5 font-hand text-[12px] leading-relaxed">
              <InlineText
                value={extra(
                  "fgOwnRec",
                  "1. Wake up slow on Sunday morning · 2. Call someone you love · 3. Share something warm from the oven."
                )}
                onCommit={setExtra("fgOwnRec")}
                canEdit={canEdit}
                placeholder="Write your recipe for happiness..."
              />
            </p>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B] pt-1.5">
          <p className="font-hand text-[11px] font-bold">
            Stir gently, serve warm, repeat every weekend.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }


  // ==================== 11 · PATCHWORK HOUSE ====================
  if (layout === "fg-patchhouse") {
    const rooms = [
      { slot: 0, label: "Kitchen Window", bg: "bg-[#A9D4E8]/45", k: "fgPhRoom0" },
      { slot: 1, label: "Dining Table", bg: "bg-[#FFE69A]/55", k: "fgPhRoom1" },
      { slot: 2, label: "Living Room", bg: "bg-[#B8D8B5]/50", k: "fgPhRoom2" },
      { slot: 3, label: "Flower Garden", bg: "bg-[#F9D6D9]/55", k: "fgPhRoom3" },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <>
            <div
              style={GINGHAM_CORNER}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-14 w-14 rounded-br-2xl border-b-2 border-r-2 border-dashed border-[#49342B] opacity-85"
            />
            <div
              style={GINGHAM_BLUE}
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-14 w-14 rounded-bl-2xl border-b-2 border-l-2 border-dashed border-[#49342B] opacity-85"
            />
          </>
        )}

        <header className="relative z-10 flex flex-col items-center text-center">
          <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border-2 border-dashed border-[#49342B] bg-[#FFFDF7] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-wider text-[#B53322]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E95B48]" />
            <InlineText
              value={extra("fgPhBadge", "PATCHWORK FAMILY MEMORY BOOK")}
              onCommit={setExtra("fgPhBadge")}
              canEdit={canEdit}
              placeholder="PATCHWORK FAMILY MEMORY BOOK"
            />
          </span>
          <h2 className="font-serif text-[24px] sm:text-[28px] font-black leading-none text-[#49342B]">
            <InlineText
              value={safeTitle || "A Patchwork of Us"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="A Patchwork of Us"
            />
          </h2>
          <div className="mt-1 rounded-full border-2 border-dashed border-[#49342B] bg-[#FFE69A] px-3 py-0.5 font-hand text-[11px] font-bold">
            <InlineText
              value={extra("fgPhQuote", '"Little moments, stitched together."')}
              onCommit={setExtra("fgPhQuote")}
              canEdit={canEdit}
              placeholder='"Little moments, stitched together."'
            />
          </div>
        </header>

        {/* Illustrated Patchwork House Body */}
        <div className="relative z-10 my-2 flex flex-1 flex-col">
          {/* Gingham Roof */}
          <div className="relative mx-auto flex w-[92%] flex-col items-center">
            <div
              style={{
                backgroundColor: "#E95B48",
                backgroundImage:
                  "linear-gradient(90deg, rgba(73,52,43,0.18) 50%, transparent 50%), linear-gradient(rgba(73,52,43,0.18) 50%, transparent 50%)",
                backgroundSize: "14px 14px",
                clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              }}
              className="flex h-16 sm:h-20 w-full items-end justify-center pb-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#49342B] bg-[#FFE69A] text-[12px] font-black shadow-sm">
                ✿
              </div>
            </div>
            <div className="h-2 w-full rounded-t-sm border-2 border-[#49342B] bg-[#FFFDF7]" />
          </div>

          {/* House 4-Room Photo Grid */}
          <div
            style={BROWN_SHADOW}
            className="mx-auto grid w-[88%] flex-1 grid-cols-2 gap-2 rounded-b-xl border-2 border-t-0 border-[#49342B] bg-[#FFFDF7] p-2.5"
          >
            {rooms.map((r) => (
              <div
                key={r.k}
                className={`flex flex-col rounded-lg border-2 border-dashed border-[#49342B] p-1.5 ${r.bg}`}
              >
                {renderPhotoSlot(
                  r.slot,
                  "flex-1 min-h-[72px] w-full rounded-md border-2 border-[#49342B]",
                  "bg-[#FFF9ED]"
                )}
                <p className="mt-1 text-center font-hand text-[10.5px] font-bold text-[#49342B]">
                  <InlineText
                    value={extra(r.k, r.label)}
                    onCommit={setExtra(r.k)}
                    canEdit={canEdit}
                    placeholder={r.label}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between gap-2 pt-1">
          <div
            style={BROWN_SHADOW_SM}
            className="flex items-center gap-2 rounded-lg border-2 border-dashed border-[#49342B] bg-[#FFFDF7] px-2.5 py-1"
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#49342B] bg-[#FFE69A]" />
            <span className="font-hand text-[11px] font-bold">
              <InlineText
                value={extra("fgPhFamily", "Our Family Story • Stitched Together")}
                onCommit={setExtra("fgPhFamily")}
                canEdit={canEdit}
                placeholder="Our Family Story..."
              />
            </span>
          </div>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 12 · FAMILY TREE TAPESTRY ====================
  if (layout === "fg-tapestry") {
    const notes = [
      {
        title: "Name / Nickname",
        badge: "Mom",
        val: "Always wakes up singing before the kettle boils.",
        bg: "bg-[#FFFDF7]",
        badgeBg: "bg-[#F9D6D9]",
        tk: "fgTapT0",
        vk: "fgTapV0",
      },
      {
        title: "Something I Love",
        badge: "Dad",
        val: "Saves the crispiest corner of Sunday bread for us.",
        bg: "bg-[#FFFDF7]",
        badgeBg: "bg-[#B8D8B5]",
        tk: "fgTapT1",
        vk: "fgTapV1",
      },
      {
        title: "Special Talent",
        badge: "Grandma",
        val: "Turns simple ingredients into everyone's favorite meal.",
        bg: "bg-[#FFE69A]/70",
        badgeBg: "bg-[#FFFDF7]",
        tk: "fgTapT2",
        vk: "fgTapV2",
      },
      {
        title: "A Memory We Share",
        badge: "Together",
        val: "Watching summer evenings from the porch with cold fruit.",
        bg: "bg-[#F9D6D9]/65",
        badgeBg: "bg-[#FFFDF7]",
        tk: "fgTapT3",
        vk: "fgTapV3",
      },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-2xl border-2 border-dashed border-[#3B6B38]/40" />

        <header className="relative z-10 flex items-start justify-between gap-2">
          <div
            style={BROWN_SHADOW_SM}
            className="rounded-xl border-2 border-dashed border-[#49342B] bg-[#B8D8B5] px-3 py-1.5"
          >
            <span className="block text-[7.5px] font-extrabold uppercase tracking-wider text-[#3B6B38]">
              THE FAMILY PORTRAIT TAPESTRY
            </span>
            <h2 className="font-serif text-[20px] sm:text-[23px] font-black leading-tight text-[#49342B]">
              <InlineText
                value={safeTitle || "The People We Call Home"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="The People We Call Home"
              />
            </h2>
          </div>
          <span className="rounded-full border-2 border-dashed border-[#49342B] bg-[#F9D6D9] px-2.5 py-1 text-[8px] font-extrabold uppercase">
            <InlineText
              value={extra("fgTapEst", "EST. HOME")}
              onCommit={setExtra("fgTapEst")}
              canEdit={canEdit}
              placeholder="EST. HOME"
            />
          </span>
        </header>

        {/* 3-Branch Portrait Tapestry */}
        <div className="relative z-10 my-2 grid flex-1 grid-cols-12 items-center gap-2">
          {showStickers && (
            <svg
              aria-hidden="true"
              viewBox="0 0 400 120"
              className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-24 w-full -translate-y-1/2 opacity-50"
            >
              <path
                d="M65 55 Q200 105 335 55"
                fill="none"
                stroke="#3B6B38"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
              <line
                x1="200"
                y1="75"
                x2="200"
                y2="118"
                stroke="#3B6B38"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
            </svg>
          )}

          {/* Left Branch Medallion */}
          <div className="col-span-4 flex flex-col items-center gap-1.5">
            <div
              style={BROWN_SHADOW_SM}
              className="h-24 w-24 sm:h-28 sm:w-28 rounded-full border-2 border-dashed border-[#49342B] bg-[#FFE69A] p-1.5"
            >
              {renderPhotoSlot(
                1,
                "h-full w-full rounded-full border-2 border-[#49342B]",
                "bg-[#FFFDF7]"
              )}
            </div>
            <div className="-rotate-2 rounded-md border-2 border-dashed border-[#49342B] bg-[#FFFDF7] px-2 py-0.5 text-center">
              <p className="text-[8px] font-extrabold uppercase text-[#B53322]">
                <InlineText
                  value={extra("fgTapLeftName", "Grandparents")}
                  onCommit={setExtra("fgTapLeftName")}
                  canEdit={canEdit}
                  placeholder="Grandparents"
                />
              </p>
              <p className="font-hand text-[10px] leading-tight">
                <InlineText
                  value={extra("fgTapLeftSub", "Storytellers & bakers")}
                  onCommit={setExtra("fgTapLeftSub")}
                  canEdit={canEdit}
                  placeholder="Storytellers & bakers"
                />
              </p>
            </div>
          </div>

          {/* Center Main Portrait */}
          <div className="col-span-4 flex h-full flex-col items-center justify-center">
            <div
              style={BROWN_SHADOW}
              className="flex h-full w-full flex-col rounded-2xl border-2 border-dashed border-[#49342B] bg-[#F4A0A7]/50 p-1.5"
            >
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[110px] w-full rounded-xl border-2 border-[#49342B]",
                "bg-[#FFFDF7]"
              )}
              <div className="mt-1 rounded-sm border border-dashed border-[#49342B] bg-[#FFFDF7] px-1.5 py-0.5 text-center text-[8px] font-extrabold uppercase text-[#B53322]">
                <InlineText
                  value={extra("fgTapCenterCap", "ALL OF US • GOLDEN HOUR")}
                  onCommit={setExtra("fgTapCenterCap")}
                  canEdit={canEdit}
                  placeholder="ALL OF US"
                />
              </div>
            </div>
          </div>

          {/* Right Branch Frame */}
          <div className="col-span-4 flex flex-col items-center gap-1.5">
            <div
              style={BROWN_SHADOW_SM}
              className="h-24 w-24 sm:h-28 sm:w-28 rotate-2 rounded-xl border-2 border-dashed border-[#49342B] bg-[#A9D4E8] p-1.5"
            >
              {renderPhotoSlot(
                2,
                "h-full w-full rounded-lg border-2 border-[#49342B]",
                "bg-[#FFFDF7]"
              )}
            </div>
            <div className="rotate-1 rounded-md border-2 border-dashed border-[#49342B] bg-[#FFFDF7] px-2 py-0.5 text-center">
              <p className="text-[8px] font-extrabold uppercase text-[#2B627A]">
                <InlineText
                  value={extra("fgTapRightName", "Little Ones")}
                  onCommit={setExtra("fgTapRightName")}
                  canEdit={canEdit}
                  placeholder="Little Ones"
                />
              </p>
              <p className="font-hand text-[10px] leading-tight">
                <InlineText
                  value={extra("fgTapRightSub", "Fort builders")}
                  onCommit={setExtra("fgTapRightSub")}
                  canEdit={canEdit}
                  placeholder="Fort builders"
                />
              </p>
            </div>
          </div>
        </div>

        {/* 4 Woven Memory Cards */}
        <div className="relative z-10 grid grid-cols-2 gap-2">
          {notes.map((n) => (
            <div
              key={n.vk}
              style={BROWN_SHADOW_SM}
              className={`rounded-lg border-2 border-dashed border-[#49342B] p-2 ${n.bg}`}
            >
              <div className="mb-0.5 flex items-center justify-between gap-1">
                <span className="text-[8.5px] font-extrabold text-[#49342B]">
                  {n.title}
                </span>
                <span
                  className={`rounded-sm border border-[#49342B]/40 px-1.5 py-0.5 text-[7px] font-extrabold uppercase ${n.badgeBg}`}
                >
                  <InlineText
                    value={extra(n.tk, n.badge)}
                    onCommit={setExtra(n.tk)}
                    canEdit={canEdit}
                    placeholder={n.badge}
                  />
                </span>
              </div>
              <p className="font-hand text-[10.5px] leading-snug">
                <InlineText
                  value={extra(n.vk, n.val)}
                  onCommit={setExtra(n.vk)}
                  canEdit={canEdit}
                  placeholder={n.val}
                />
              </p>
            </div>
          ))}
        </div>

        <footer className="relative z-10 mt-1.5 flex items-center justify-between border-t-2 border-dashed border-[#49342B]/50 pt-1">
          <p className="font-hand text-[11px] font-bold">
            Connected by laughter, stories, and Sunday dinners.
          </p>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 13 · KITCHEN APRON POCKETS ====================
  if (layout === "fg-apron") {
    const cards = [
      {
        title: "Who Taught Us?",
        val: "Grandma—who never once used a measuring spoon for vanilla.",
        bg: "bg-[#B8D8B5]/80",
        k: "fgAprC0",
      },
      {
        title: "Secret Ingredient",
        val: "Fresh lemon zest grated right over the warm glaze.",
        bg: "bg-[#FFE69A]/85",
        k: "fgAprC1",
      },
      {
        title: "Funniest Moment",
        val: "Turning on the mixer at full speed and snowing flour everywhere!",
        bg: "bg-[#F9D6D9]/85",
        k: "fgAprC2",
      },
    ];
    return (
      <div
        style={{
          ...(customPaperBg ? { backgroundColor: customPaperBg } : GINGHAM_BUTTER),
        }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {/* Main Apron Card Container */}
        <div
          style={BROWN_SHADOW}
          className="relative z-10 flex flex-1 flex-col justify-between rounded-2xl border-2 border-[#49342B] bg-[#FFF9ED] p-3"
        >
          {showStickers && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-xl border-2 border-dashed border-[#E95B48]/55"
            />
          )}

          {/* Apron Bib Header */}
          <header className="relative z-10 flex flex-col items-center text-center">
            <span className="mb-1 rounded-full border-2 border-dashed border-[#49342B] bg-[#F9D6D9] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase text-[#B53322]">
              KITCHEN APRON MEMORIES
            </span>
            <h2 className="font-serif text-[22px] sm:text-[26px] font-black leading-none text-[#B53322]">
              <InlineText
                value={safeTitle || "Grandma's Little Kitchen"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="Grandma's Little Kitchen"
              />
            </h2>
            <p className="mt-0.5 font-hand text-[11px] font-bold text-[#49342B]/80">
              <InlineText
                value={extra("fgAprSub", "Flour on our noses, jam on our thumbs")}
                onCommit={setExtra("fgAprSub")}
                canEdit={canEdit}
                placeholder="Flour on our noses..."
              />
            </p>
          </header>

          {/* 2 Sewn Pockets */}
          <div className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-2.5">
            {/* Left Pocket: Cooking Photo */}
            <div
              style={{ ...STRIPE_TOMATO, ...BROWN_SHADOW_SM }}
              className="col-span-6 flex -rotate-1 flex-col justify-between rounded-b-2xl rounded-t-md border-2 border-dashed border-[#49342B] p-2"
            >
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[110px] w-full rounded-md border-2 border-[#49342B]",
                "bg-[#FFFDF7]"
              )}
              <div className="mt-1.5 flex items-center justify-between rounded-sm border border-dashed border-[#49342B] bg-[#FFFDF7] px-2 py-0.5">
                <span className="text-[7.5px] font-extrabold uppercase text-[#B53322]">
                  <InlineText
                    value={extra("fgAprDay", "SATURDAY")}
                    onCommit={setExtra("fgAprDay")}
                    canEdit={canEdit}
                    placeholder="SATURDAY"
                  />
                </span>
                <span className="font-hand text-[10px] font-bold">
                  <InlineText
                    value={extra("fgAprDish", "Warm biscuits")}
                    onCommit={setExtra("fgAprDish")}
                    canEdit={canEdit}
                    placeholder="Warm biscuits"
                  />
                </span>
              </div>
            </div>

            {/* Right Pocket: Recipe Card */}
            <div
              style={BROWN_SHADOW_SM}
              className="col-span-6 flex rotate-1 flex-col justify-between rounded-b-2xl rounded-t-md border-2 border-dashed border-[#49342B] bg-[#A9D4E8]/75 p-2"
            >
              <div className="flex items-center justify-between border-b-2 border-dashed border-[#49342B] pb-1">
                <span className="font-serif text-[12px] font-black text-[#49342B]">
                  Our Favorite Recipe
                </span>
                <span className="rounded-sm border border-[#49342B] bg-[#FFFDF7] px-1.5 py-0.5 text-[7px] font-extrabold uppercase">
                  POCKET
                </span>
              </div>
              <div className="mt-1.5 flex flex-1 flex-col justify-between rounded-md border border-dashed border-[#49342B] bg-[#FFFDF7] p-2">
                <p className="text-[10px] font-extrabold text-[#B53322]">
                  <InlineText
                    value={extra("fgAprRecTitle", "Sunday Berry Jam Biscuits")}
                    onCommit={setExtra("fgAprRecTitle")}
                    canEdit={canEdit}
                    placeholder="Recipe title..."
                  />
                </p>
                <ul className="mt-1 space-y-1 font-hand text-[10.5px] leading-snug">
                  <li>
                    •{" "}
                    <InlineText
                      value={extra("fgAprI0", "2 cups sifted flour + baking powder")}
                      onCommit={setExtra("fgAprI0")}
                      canEdit={canEdit}
                      placeholder="Ingredient 1..."
                    />
                  </li>
                  <li>
                    •{" "}
                    <InlineText
                      value={extra("fgAprI1", "6 tbsp cold butter, pinched by hand")}
                      onCommit={setExtra("fgAprI1")}
                      canEdit={canEdit}
                      placeholder="Ingredient 2..."
                    />
                  </li>
                  <li>
                    •{" "}
                    <InlineText
                      value={extra("fgAprI2", "Buttermilk & 1 spoonful warm honey")}
                      onCommit={setExtra("fgAprI2")}
                      canEdit={canEdit}
                      placeholder="Ingredient 3..."
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom 3 Apron Notes */}
          <div className="relative z-10 grid grid-cols-3 gap-2">
            {cards.map((c) => (
              <div
                key={c.k}
                className={`rounded-lg border-2 border-dashed border-[#49342B] p-1.5 ${c.bg}`}
              >
                <p className="text-[8px] font-extrabold uppercase text-[#49342B]">
                  {c.title}
                </p>
                <p className="mt-0.5 font-hand text-[10px] leading-snug">
                  <InlineText
                    value={extra(c.k, c.val)}
                    onCommit={setExtra(c.k)}
                    canEdit={canEdit}
                    placeholder={c.val}
                  />
                </p>
              </div>
            ))}
          </div>

          {/* Cherry Ruffle Strip Footer */}
          <footer className="relative z-10 mt-2 flex items-center justify-between rounded-b-lg border-2 border-[#49342B] bg-[#E95B48] px-2.5 py-1 text-[#FFF9ED]">
            <span className="font-hand text-[11px] font-bold">
              Made with butter, patience &amp; love.
            </span>
            {renderPagePill()}
          </footer>
        </div>
      </div>
    );
  }

  // ==================== 14 · OVERHEAD TABLECLOTH & 4 NAPKINS ====================
  if (layout === "fg-tablecloth") {
    const napkins = [
      {
        title: "Our Go-To Family Meal",
        num: "Napkin 01",
        val: "Baked pasta, garlic bread, and a crisp lemon salad.",
        bg: "bg-[#FFE69A]/85",
        shape: "rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm -rotate-1",
        k: "fgTcN0",
      },
      {
        title: "Always Asks for Seconds",
        num: "Napkin 02",
        val: 'Grandpa—always "just evening out the pan"!',
        bg: "bg-[#B8D8B5]/85",
        shape: "rounded-tr-2xl rounded-bl-2xl rounded-tl-sm rounded-br-sm rotate-1",
        k: "fgTcN1",
      },
      {
        title: "Favorite Dish on Table",
        num: "Napkin 03",
        val: "Warm rosemary bread dipped in olive oil.",
        bg: "bg-[#F9D6D9]/85",
        shape: "rounded-tr-2xl rounded-bl-2xl rounded-tl-sm rounded-br-sm rotate-1",
        k: "fgTcN2",
      },
      {
        title: "Funniest Conversation",
        num: "Napkin 04",
        val: "Why broccoli florets are actually tiny fairy trees.",
        bg: "bg-[#A9D4E8]/80",
        shape: "rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm -rotate-1",
        k: "fgTcN3",
      },
    ];
    return (
      <div
        style={{
          ...(customPaperBg ? { backgroundColor: customPaperBg } : GINGHAM_BLUE),
        }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        <div
          style={BROWN_SHADOW}
          className="relative z-10 flex flex-1 flex-col justify-between rounded-2xl border-2 border-dashed border-[#49342B] bg-[#FFF9ED] p-3"
        >
          <header className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block rounded-sm border border-dashed border-[#49342B] bg-[#A9D4E8] px-2 py-0.5 text-[7.5px] font-extrabold uppercase text-[#2B627A]">
                OVERHEAD DINING COMPOSITION
              </span>
              <h2 className="mt-0.5 font-serif text-[22px] sm:text-[26px] font-black leading-none text-[#2B627A]">
                <InlineText
                  value={safeTitle || "The Table We Share"}
                  onCommit={setTitle}
                  canEdit={canEdit}
                  placeholder="The Table We Share"
                />
              </h2>
            </div>
            {showStickers && (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#E95B48] bg-[#FFE69A] text-[13px] font-black">
                🥐
              </div>
            )}
          </header>

          {/* Centerpiece Placemat Photo */}
          <div
            style={BROWN_SHADOW_SM}
            className="my-2 flex flex-1 flex-col rounded-xl border-2 border-dashed border-[#49342B] bg-[#F9D6D9]/75 p-2"
          >
            {renderPhotoSlot(
              0,
              "flex-1 min-h-[120px] w-full rounded-lg border-2 border-[#49342B]",
              "bg-[#FFFDF7]"
            )}
            <div className="mt-1.5 flex items-center justify-between px-1">
              <span className="text-[8px] font-extrabold uppercase text-[#B53322]">
                <InlineText
                  value={extra("fgTcTime", "SUNDAY DINNER • 6:30 PM")}
                  onCommit={setExtra("fgTcTime")}
                  canEdit={canEdit}
                  placeholder="SUNDAY DINNER"
                />
              </span>
              <span className="font-hand text-[10.5px] font-bold">
                <InlineText
                  value={extra("fgTcCap", "Nobody leaves hungry!")}
                  onCommit={setExtra("fgTcCap")}
                  canEdit={canEdit}
                  placeholder="Nobody leaves hungry!"
                />
              </span>
            </div>
          </div>

          {/* 4 Folded Napkins (2x2) */}
          <div className="grid grid-cols-2 gap-2">
            {napkins.map((n) => (
              <div
                key={n.k}
                className={`border-2 border-dashed border-[#49342B] p-2 shadow-sm ${n.bg} ${n.shape}`}
              >
                <div className="mb-0.5 flex items-center justify-between gap-1">
                  <span className="text-[8.5px] font-extrabold text-[#49342B]">
                    {n.title}
                  </span>
                  <span className="rounded-sm bg-[#FFFDF7] px-1 text-[6.5px] font-extrabold uppercase">
                    {n.num}
                  </span>
                </div>
                <p className="font-hand text-[10px] leading-snug">
                  <InlineText
                    value={extra(n.k, n.val)}
                    onCommit={setExtra(n.k)}
                    canEdit={canEdit}
                    placeholder={n.val}
                  />
                </p>
              </div>
            ))}
          </div>

          <footer className="mt-1.5 flex items-center justify-between border-t-2 border-dashed border-[#49342B]/50 pt-1">
            <span className="font-hand text-[10.5px] font-bold">
              Every chair pulled up close, every bowl passed twice.
            </span>
            {renderPagePill()}
          </footer>
        </div>
      </div>
    );
  }

  // ==================== 15 · BOTANICAL EMBROIDERY HOOP ====================
  if (layout === "fg-hoop") {
    const packets = [
      {
        num: "SEED PACKET 01",
        title: "What We Grow",
        val: "Sweet basil, cherry tomatoes & mint for iced tea.",
        bg: "bg-[#B8D8B5]/80",
        k: "fgHpP0",
      },
      {
        num: "SEED PACKET 02",
        title: "Garden Memory",
        val: "Finding three ladybugs after a warm afternoon rain.",
        bg: "bg-[#A9D4E8]/65",
        k: "fgHpP1",
      },
      {
        num: "SEED PACKET 03",
        title: "Love About Home",
        val: "Fresh herbs by the back steps every morning.",
        bg: "bg-[#F9D6D9]/75",
        k: "fgHpP2",
      },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-12 -rotate-12 border border-[#49342B]/35 bg-[#E95B48]/30" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-12 -rotate-6 border border-[#49342B]/35 bg-[#FFE69A]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-dashed border-[#49342B]/25 rounded-sm" />
          </>
        )}

        <header className="relative z-10 flex flex-col items-center text-center">
          <span className="mb-1 rounded-full border-2 border-dashed border-[#49342B] bg-[#B8D8B5] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase text-[#3B6B38]">
            THE BOTANICAL EMBROIDERY HOOP
          </span>
          <h2 className="font-serif text-[22px] sm:text-[26px] font-black leading-none text-[#3B6B38]">
            <InlineText
              value={safeTitle || "Little Things Grow Here"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="Little Things Grow Here"
            />
          </h2>
        </header>

        {/* Oversized Circular Embroidery Hoop */}
        <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center">
          {/* Brass Hoop Clasp */}
          <div className="z-10 -mb-2 flex h-5 w-10 items-center justify-center rounded-md border-2 border-[#49342B] bg-[#FFE69A]">
            <span className="h-2 w-2 rounded-full bg-[#49342B]" />
          </div>

          <div
            style={BROWN_SHADOW}
            className="relative flex aspect-square h-52 sm:h-60 max-h-[240px] items-center justify-center rounded-full border-[6px] border-[#49342B] bg-[#FFE69A] p-2.5"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-[#3B6B38] bg-[#FFFDF7] p-2">
              {renderPhotoSlot(
                0,
                "h-full w-full rounded-full border-2 border-[#49342B]",
                "bg-[#B8D8B5]/35"
              )}
            </div>
            <div className="absolute -bottom-2.5 rounded-full border-2 border-dashed border-[#49342B] bg-[#FFFDF7] px-3 py-0.5 text-[8px] font-extrabold uppercase text-[#3B6B38] shadow-sm">
              <InlineText
                value={extra("fgHpLabel", "BACKYARD GARDEN • SPRING")}
                onCommit={setExtra("fgHpLabel")}
                canEdit={canEdit}
                placeholder="BACKYARD GARDEN"
              />
            </div>
          </div>
        </div>

        {/* 3 Seed Packets */}
        <div className="relative z-10 mt-2 grid grid-cols-3 gap-2">
          {packets.map((p) => (
            <div
              key={p.k}
              style={BROWN_SHADOW_SM}
              className={`flex flex-col justify-between rounded-xl border-2 border-dashed border-[#49342B] p-2 ${p.bg}`}
            >
              <div>
                <span className="block text-[6.5px] font-extrabold uppercase tracking-wider text-[#49342B]/75">
                  {p.num}
                </span>
                <p className="text-[9px] font-extrabold text-[#49342B]">
                  {p.title}
                </p>
                <p className="mt-0.5 font-hand text-[10px] leading-snug">
                  <InlineText
                    value={extra(p.k, p.val)}
                    onCommit={setExtra(p.k)}
                    canEdit={canEdit}
                    placeholder={p.val}
                  />
                </p>
              </div>
            </div>
          ))}
        </div>

        <footer className="relative z-10 mt-1.5 flex items-center justify-between border-t-2 border-dashed border-[#49342B]/50 pt-1">
          <span className="font-hand text-[10.5px] font-bold">
            Planted with sunshine, watered with love.
          </span>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 16 · FAMILY CLOTHESLINE ====================
  if (layout === "fg-clothesline") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        <header className="relative z-10 flex items-center justify-between">
          <div>
            <span className="inline-block rounded-sm border border-dashed border-[#49342B] bg-[#A9D4E8] px-2 py-0.5 text-[7.5px] font-extrabold uppercase text-[#2B627A]">
              THE FAMILY CLOTHESLINE
            </span>
            <h2 className="mt-0.5 font-serif text-[22px] sm:text-[26px] font-black leading-none text-[#49342B]">
              <InlineText
                value={safeTitle || "Things We Always Do"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="Things We Always Do"
              />
            </h2>
          </div>
          {showStickers && (
            <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#49342B] bg-[#FFE69A] text-[14px]">
              ☀
            </span>
          )}
        </header>

        {/* 2 Clothesline Rows */}
        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          {/* Upper Clothesline */}
          <div className="relative grid flex-1 grid-cols-12 gap-2.5 pt-2">
            {showStickers && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1 border-t-2 border-dashed border-[#49342B]/65"
              />
            )}

            {/* Pennant 1: Sunday Mornings */}
            <div
              style={BROWN_SHADOW_SM}
              className="relative col-span-6 flex -rotate-1 flex-col justify-between rounded-b-2xl rounded-t-sm border-2 border-dashed border-[#49342B] bg-[#FFE69A] p-2"
            >
              {showStickers && (
                <span className="absolute -top-3 left-1/2 h-4 w-2 -translate-x-1/2 rounded-sm border border-[#49342B] bg-[#E95B48]" />
              )}
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#49342B] bg-[#FFFDF7] px-1.5 py-0.5 text-[7px] font-extrabold uppercase">
                  EVERY SUNDAY
                </span>
                <span className="text-[7px] font-extrabold uppercase">01</span>
              </div>
              <p className="mt-0.5 font-serif text-[12px] font-black">
                <InlineText
                  value={extra("fgClT0", "Sunday Mornings")}
                  onCommit={setExtra("fgClT0")}
                  canEdit={canEdit}
                  placeholder="Sunday Mornings"
                />
              </p>
              <div className="mt-1 grid flex-1 grid-cols-12 gap-1.5">
                {renderPhotoSlot(
                  0,
                  "col-span-6 min-h-[68px] rounded-md border-2 border-[#49342B]",
                  "bg-[#FFFDF7]"
                )}
                <div className="col-span-6 rounded-md border border-dashed border-[#49342B] bg-[#FFFDF7] p-1.5 font-hand text-[9.5px] leading-snug">
                  <InlineText
                    value={extra("fgClV0", "Pajamas until noon and pancakes shaped like bears.")}
                    onCommit={setExtra("fgClV0")}
                    canEdit={canEdit}
                    placeholder="Sunday note..."
                  />
                </div>
              </div>
            </div>

            {/* Banner 2: Birthday Traditions */}
            <div
              style={BROWN_SHADOW_SM}
              className="relative col-span-6 flex rotate-1 flex-col justify-between rounded-2xl border-2 border-dashed border-[#49342B] bg-[#F9D6D9] p-2"
            >
              {showStickers && (
                <span className="absolute -top-3 left-1/2 h-4 w-2 -translate-x-1/2 rounded-sm border border-[#49342B] bg-[#B8D8B5]" />
              )}
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#49342B] bg-[#FFFDF7] px-1.5 py-0.5 text-[7px] font-extrabold uppercase">
                  YEARLY RITUAL
                </span>
                <span className="text-[7px] font-extrabold uppercase">02</span>
              </div>
              <p className="mt-0.5 font-serif text-[12px] font-black">
                <InlineText
                  value={extra("fgClT1", "Birthday Traditions")}
                  onCommit={setExtra("fgClT1")}
                  canEdit={canEdit}
                  placeholder="Birthday Traditions"
                />
              </p>
              {renderPhotoSlot(
                1,
                "mt-1 flex-1 min-h-[56px] w-full rounded-full border-2 border-[#49342B]",
                "bg-[#FFFDF7]"
              )}
              <p className="mt-1 rounded-sm border border-dashed border-[#49342B] bg-[#FFFDF7] px-1.5 py-0.5 font-hand text-[9.5px] leading-snug">
                <InlineText
                  value={extra("fgClV1", "Birthday person picks every meal & the special red plate.")}
                  onCommit={setExtra("fgClV1")}
                  canEdit={canEdit}
                  placeholder="Birthday note..."
                />
              </p>
            </div>
          </div>

          {/* Lower Clothesline */}
          <div className="relative grid grid-cols-12 gap-2.5 pt-2">
            {showStickers && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1 border-t-2 border-dashed border-[#49342B]/65"
              />
            )}

            {/* Flag 3: Holiday Rituals */}
            <div
              style={BROWN_SHADOW_SM}
              className="relative col-span-5 flex rotate-1 flex-col justify-between rounded-tl-2xl rounded-br-2xl border-2 border-dashed border-[#49342B] bg-[#A9D4E8]/80 p-2"
            >
              {showStickers && (
                <span className="absolute -top-3 left-1/2 h-4 w-2 -translate-x-1/2 rounded-sm border border-[#49342B] bg-[#FFE69A]" />
              )}
              <p className="font-serif text-[12px] font-black text-[#2B627A]">
                <InlineText
                  value={extra("fgClT2", "Holiday Rituals")}
                  onCommit={setExtra("fgClT2")}
                  canEdit={canEdit}
                  placeholder="Holiday Rituals"
                />
              </p>
              <p className="mt-1 rounded-md border border-dashed border-[#49342B] bg-[#FFFDF7] p-1.5 font-hand text-[10px] leading-snug">
                <InlineText
                  value={extra("fgClV2", "Hanging handmade ornaments while drinking warm cider.")}
                  onCommit={setExtra("fgClV2")}
                  canEdit={canEdit}
                  placeholder="Holiday ritual..."
                />
              </p>
            </div>

            {/* Patch 4: Family Celebrations */}
            <div
              style={BROWN_SHADOW_SM}
              className="relative col-span-7 flex -rotate-1 flex-col justify-between rounded-xl border-2 border-dashed border-[#49342B] bg-[#B8D8B5]/85 p-2"
            >
              {showStickers && (
                <span className="absolute -top-3 left-1/2 h-4 w-2 -translate-x-1/2 rounded-sm border border-[#49342B] bg-[#E95B48]" />
              )}
              <div className="flex items-center justify-between">
                <p className="font-serif text-[12px] font-black text-[#3B6B38]">
                  <InlineText
                    value={extra("fgClT3", "Family Celebrations")}
                    onCommit={setExtra("fgClT3")}
                    canEdit={canEdit}
                    placeholder="Family Celebrations"
                  />
                </p>
                <span className="rounded-sm bg-[#FFFDF7] px-1.5 py-0.5 text-[7px] font-extrabold uppercase">
                  MILESTONES
                </span>
              </div>
              <p className="mt-1 rounded-md border border-dashed border-[#49342B] bg-[#FFFDF7] p-1.5 font-hand text-[10px] leading-snug">
                <InlineText
                  value={extra(
                    "fgClV3",
                    "From a lost tooth to the last day of school, we string up cloth bunting and toast with sparkling lemonade."
                  )}
                  onCommit={setExtra("fgClV3")}
                  canEdit={canEdit}
                  placeholder="Celebration note..."
                />
              </p>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B]/50 pt-1">
          <span className="font-hand text-[10.5px] font-bold">
            Hung out in the sun so we never forget them.
          </span>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 17 · PLAY MAT & SPEECH BUBBLES ====================
  if (layout === "fg-playmat") {
    const cards = [
      {
        tag: "GAME SHELF",
        title: "Favorite Board Game",
        val: "Ticket to Ride—building the longest train together!",
        shape: "rounded-xl rounded-br-none",
        k: "fgPmC0",
      },
      {
        tag: "POPCORN READY",
        title: "Movie Night Pick",
        val: "My Neighbor Totoro under the big quilt with warm popcorn.",
        shape: "rounded-xl",
        k: "fgPmC1",
      },
      {
        tag: "LIVING ROOM",
        title: "Funniest Moment",
        val: 'Dad losing at charades trying to act out "sleepy flamingo."',
        shape: "rounded-xl rounded-tl-none",
        k: "fgPmC2",
      },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {/* Play Mat Organic Backdrop */}
        <div
          style={BROWN_SHADOW}
          className="relative z-10 flex flex-1 flex-col justify-between rounded-[24px] border-2 border-[#49342B] bg-[#A9D4E8]/55 p-3"
        >
          <header className="flex items-center justify-between">
            <div>
              <span className="inline-block rounded-full border-2 border-dashed border-[#49342B] bg-[#E95B48] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase text-[#FFF9ED]">
                THE PATCHED PLAY MAT
              </span>
              <h2 className="mt-0.5 font-serif text-[22px] sm:text-[26px] font-black leading-none text-[#49342B]">
                <InlineText
                  value={safeTitle || "The Playful Room"}
                  onCommit={setTitle}
                  canEdit={canEdit}
                  placeholder="The Playful Room"
                />
              </h2>
            </div>
            {showStickers && (
              <div
                style={BROWN_SHADOW_SM}
                className="flex h-10 w-10 rotate-12 items-center justify-center rounded-xl border-2 border-[#49342B] bg-[#FFFDF7] text-[14px]"
              >
                🎲
              </div>
            )}
          </header>

          {/* Main Collage: Game Photo + Speech Bubble + Small Snapshot */}
          <div className="my-2 grid flex-1 grid-cols-12 items-center gap-2.5">
            <div
              style={BROWN_SHADOW_SM}
              className="col-span-7 flex h-full -rotate-1 flex-col rounded-xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2"
            >
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[115px] w-full rounded-lg border-2 border-[#49342B]",
                "bg-[#F9D6D9]/40"
              )}
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[8px] font-extrabold uppercase text-[#B53322]">
                  <InlineText
                    value={extra("fgPmTag", "FRIDAY GAME NIGHT")}
                    onCommit={setExtra("fgPmTag")}
                    canEdit={canEdit}
                    placeholder="FRIDAY GAME NIGHT"
                  />
                </span>
                <span className="font-hand text-[10px] font-bold">
                  <InlineText
                    value={extra("fgPmCap", "Roll for double sixes!")}
                    onCommit={setExtra("fgPmCap")}
                    canEdit={canEdit}
                    placeholder="Roll for double sixes!"
                  />
                </span>
              </div>
            </div>

            <div className="col-span-5 flex h-full flex-col justify-between gap-2">
              {/* Speech Bubble */}
              <div
                style={BROWN_SHADOW_SM}
                className="rotate-1 rounded-2xl rounded-bl-none border-2 border-dashed border-[#49342B] bg-[#FFE69A] p-2"
              >
                <span className="block text-[7px] font-extrabold uppercase text-[#B53322]">
                  WHO IS MOST COMPETITIVE?
                </span>
                <p className="mt-0.5 font-hand text-[10.5px] font-bold leading-snug">
                  <InlineText
                    value={extra(
                      "fgPmBubble",
                      '"Check the rulebook again! Mom definitely counted six spaces!"'
                    )}
                    onCommit={setExtra("fgPmBubble")}
                    canEdit={canEdit}
                    placeholder="Funny quote..."
                  />
                </p>
              </div>

              {/* Smaller Patch Photo */}
              <div
                style={BROWN_SHADOW_SM}
                className="flex flex-1 -rotate-2 flex-col rounded-xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-1.5"
              >
                {renderPhotoSlot(
                  1,
                  "flex-1 min-h-[62px] w-full rounded-md border border-[#49342B]",
                  "bg-[#B8D8B5]/35"
                )}
                <p className="mt-0.5 text-center font-hand text-[9.5px] font-bold text-[#2B627A]">
                  <InlineText
                    value={extra("fgPmSmall", "Pillow fort champions")}
                    onCommit={setExtra("fgPmSmall")}
                    canEdit={canEdit}
                    placeholder="Pillow fort champions"
                  />
                </p>
              </div>
            </div>
          </div>

          {/* 3 Game Cards */}
          <div className="grid grid-cols-3 gap-2">
            {cards.map((c) => (
              <div
                key={c.k}
                className={`border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2 ${c.shape}`}
              >
                <span className="block text-[6.5px] font-extrabold uppercase text-[#B53322]">
                  {c.tag}
                </span>
                <p className="text-[8.5px] font-extrabold text-[#49342B]">
                  {c.title}
                </p>
                <p className="mt-0.5 font-hand text-[9.5px] leading-snug">
                  <InlineText
                    value={extra(c.k, c.val)}
                    onCommit={setExtra(c.k)}
                    canEdit={canEdit}
                    placeholder={c.val}
                  />
                </p>
              </div>
            ))}
          </div>

          <footer className="mt-1.5 flex items-center justify-between pt-1">
            <span className="font-hand text-[10.5px] font-bold">
              Best played barefoot on the living room rug.
            </span>
            {renderPagePill()}
          </footer>
        </div>
      </div>
    );
  }

  // ==================== 18 · PATCHWORK PICNIC BLANKET ====================
  if (layout === "fg-blanket") {
    const packList = [
      { k: "fgBlChk0", label: "Quilted picnic blanket" },
      { k: "fgBlChk1", label: "Strawberries & sourdough" },
      { k: "fgBlChk2", label: "Cold ginger lemonade" },
      { k: "fgBlChk3", label: "Sketchbook & wildflowers" },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {showStickers && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-12 -rotate-12 border border-[#49342B]/35 bg-[#E95B48]/30" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-12 -rotate-6 border border-[#49342B]/35 bg-[#FFE69A]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-dashed border-[#49342B]/25 rounded-sm" />
          </>
        )}

        <header className="relative z-10 flex flex-col items-center text-center">
          <span className="mb-1 rounded-full border-2 border-dashed border-[#49342B] bg-[#B8D8B5] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase text-[#3B6B38]">
            THE PATCHWORK PICNIC BLANKET
          </span>
          <h2 className="font-serif text-[22px] sm:text-[26px] font-black leading-none text-[#B53322]">
            <InlineText
              value={safeTitle || "Our Little Picnic"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="Our Little Picnic"
            />
          </h2>
        </header>

        {/* 4-Patch Quilt Blanket Backdrop */}
        <div
          style={BROWN_SHADOW}
          className="relative z-10 my-2 flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#49342B] p-2.5"
        >
          {/* 4 Patterned Blanket Quadrants */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-75"
          >
            <div style={STRIPE_TOMATO} className="border-b-2 border-r-2 border-dashed border-[#49342B]" />
            <div className="border-b-2 border-dashed border-[#49342B] bg-[#B8D8B5]/65" />
            <div style={GINGHAM_BUTTER} className="border-r-2 border-dashed border-[#49342B]" />
            <div className="bg-[#A9D4E8]/55" />
          </div>

          {/* Upper Blanket: Main Photo + 2 Small Photos + Interactive Packing Checklist */}
          <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-2.5">
            <div
              style={BROWN_SHADOW_SM}
              className="col-span-7 flex h-full -rotate-1 flex-col rounded-xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2"
            >
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[110px] w-full rounded-lg border-2 border-[#49342B]",
                "bg-[#FFE69A]/35"
              )}
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[7.5px] font-extrabold uppercase text-[#B53322]">
                  <InlineText
                    value={extra("fgBlSpot", "CLOVER MEADOW")}
                    onCommit={setExtra("fgBlSpot")}
                    canEdit={canEdit}
                    placeholder="CLOVER MEADOW"
                  />
                </span>
                <span className="font-hand text-[9.5px] font-bold">
                  <InlineText
                    value={extra("fgBlOak", "Shaded by the old oak")}
                    onCommit={setExtra("fgBlOak")}
                    canEdit={canEdit}
                    placeholder="Shaded by the old oak"
                  />
                </span>
              </div>
            </div>

            <div className="col-span-5 flex h-full flex-col justify-between gap-2">
              <div className="grid grid-cols-2 gap-1.5">
                <div className="rotate-2 rounded-lg border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-1">
                  {renderPhotoSlot(
                    1,
                    "h-14 w-full rounded-sm border border-[#49342B]",
                    "bg-[#B8D8B5]/30"
                  )}
                </div>
                <div className="-rotate-2 rounded-lg border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-1">
                  {renderPhotoSlot(
                    2,
                    "h-14 w-full rounded-sm border border-[#49342B]",
                    "bg-[#FFE69A]/35"
                  )}
                </div>
              </div>

              <div
                style={BROWN_SHADOW_SM}
                className="flex flex-1 flex-col justify-between rounded-xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2"
              >
                <p className="text-[8.5px] font-extrabold uppercase text-[#3B6B38]">
                  Packing Checklist
                </p>
                <ul className="mt-1 space-y-1">
                  {packList.map((item) => {
                    const checked = pg.extras?.[item.k] !== "false";
                    return (
                      <li key={item.k} className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            if (!canEdit) return;
                            e.stopPropagation();
                            updatePageExtra(
                              pageIndex,
                              item.k,
                              checked ? "false" : "true"
                            );
                          }}
                          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-sm border border-[#49342B] ${
                            checked ? "bg-[#E95B48] text-[#FFF9ED]" : "bg-[#FFFDF7]"
                          } ${canEdit ? "cursor-pointer" : ""}`}
                          aria-label={item.label}
                        >
                          {checked && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                        </button>
                        <span
                          className={`font-hand text-[10px] font-bold leading-none ${
                            !checked ? "opacity-50" : ""
                          }`}
                        >
                          {item.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Lower Blanket: Luggage Tag + 2 Memory Patches */}
          <div className="relative z-10 mt-2 grid grid-cols-3 gap-2">
            <div className="rounded-r-xl rounded-l-sm border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2">
              <div className="mb-0.5 flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full border border-[#49342B] bg-[#FFE69A]" />
                <span className="text-[7px] font-extrabold uppercase text-[#B53322]">
                  LUGGAGE TAG
                </span>
              </div>
              <p className="font-hand text-[10px] leading-snug">
                <InlineText
                  value={extra("fgBlWhere", "Blueberry Hill Meadow, past the wooden bridge.")}
                  onCommit={setExtra("fgBlWhere")}
                  canEdit={canEdit}
                  placeholder="Where we went..."
                />
              </p>
            </div>
            <div className="rounded-lg border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2">
              <p className="text-[8px] font-extrabold uppercase text-[#B53322]">
                What We Brought
              </p>
              <p className="mt-0.5 font-hand text-[10px] leading-snug">
                <InlineText
                  value={extra("fgBlFood", "Sandwiches, sweet strawberries & lemon bars.")}
                  onCommit={setExtra("fgBlFood")}
                  canEdit={canEdit}
                  placeholder="What we brought..."
                />
              </p>
            </div>
            <div className="rounded-lg border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2">
              <p className="text-[8px] font-extrabold uppercase text-[#2B627A]">
                The Best Moment
              </p>
              <p className="mt-0.5 font-hand text-[10px] leading-snug">
                <InlineText
                  value={extra("fgBlBest", "Naming clouds shaped like teapots & sailboats.")}
                  onCommit={setExtra("fgBlBest")}
                  canEdit={canEdit}
                  placeholder="The best moment..."
                />
              </p>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <span className="font-hand text-[10.5px] font-bold">
            Sunlit grass, sweet fruit, and slow afternoons.
          </span>
          {renderPagePill()}
        </footer>
      </div>
    );
  }

  // ==================== 19 · EMBROIDERED SAMPLER ====================
  if (layout === "fg-sampler") {
    const phrases = [
      { dot: "bg-[#E95B48]", color: "text-[#B53322]", val: "2 CUPS OF LAUGHTER", k: "fgSmP0" },
      { dot: "bg-[#B8D8B5]", color: "text-[#3B6B38]", val: "A HANDFUL OF KINDNESS", k: "fgSmP1" },
      { dot: "bg-[#A9D4E8]", color: "text-[#2B627A]", val: "A SPRINKLE OF FUN", k: "fgSmP2" },
      { dot: "bg-[#F4A0A7]", color: "text-[#9C3D49]", val: "ENDLESS LOVE", k: "fgSmP3" },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F9D6D9" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        {/* Aida Cloth Sampler Frame */}
        <div
          style={{ ...AIDA_GRID, ...BROWN_SHADOW }}
          className="relative z-10 flex flex-1 flex-col justify-between rounded-2xl border-2 border-[#49342B] bg-[#FFF9ED] p-3"
        >
          {showStickers && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-xl border-2 border-dashed border-[#E95B48]/45"
            />
          )}

          <header className="relative z-10 flex flex-col items-center text-center">
            <span className="mb-1 rounded-full border-2 border-dashed border-[#49342B] bg-[#F9D6D9] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase text-[#9C3D49]">
              THE EMBROIDERED SAMPLER
            </span>
            <h2 className="font-serif text-[22px] sm:text-[26px] font-black leading-none text-[#49342B]">
              <InlineText
                value={safeTitle || "A Recipe for Love"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="A Recipe for Love"
              />
            </h2>
            <p className="mt-0.5 font-hand text-[10.5px] font-bold text-[#49342B]/75">
              Stitched slowly in thread &amp; warmth
            </p>
          </header>

          {/* Main Sampler Panel */}
          <div
            style={BROWN_SHADOW_SM}
            className="relative z-10 my-2 grid flex-1 grid-cols-12 items-center gap-2.5 rounded-xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2.5"
          >
            <div className="col-span-8 flex flex-col justify-center gap-1.5 border-r-2 border-dashed border-[#49342B]/30 pr-2">
              {phrases.map((p) => (
                <div key={p.k} className="flex items-center gap-2">
                  <span
                    className={`h-3 w-3 shrink-0 rounded-full border border-[#49342B] ${p.dot}`}
                  />
                  <span className={`font-serif text-[13px] sm:text-[15px] font-black leading-tight ${p.color}`}>
                    <InlineText
                      value={extra(p.k, p.val)}
                      onCommit={setExtra(p.k)}
                      canEdit={canEdit}
                      placeholder={p.val}
                    />
                  </span>
                </div>
              ))}
            </div>

            <div className="col-span-4 flex h-full flex-col justify-center">
              <div className="flex flex-1 rotate-2 flex-col rounded-lg border-2 border-dashed border-[#49342B] bg-[#FFF9ED] p-1.5">
                {renderPhotoSlot(
                  0,
                  "flex-1 min-h-[78px] w-full rounded-sm border border-[#49342B]",
                  "bg-[#FFE69A]/35"
                )}
                <p className="mt-1 text-center font-hand text-[9.5px] font-bold text-[#9C3D49]">
                  <InlineText
                    value={extra("fgSmCap", "Warm from the oven")}
                    onCommit={setExtra("fgSmCap")}
                    canEdit={canEdit}
                    placeholder="Warm from the oven"
                  />
                </p>
              </div>
            </div>
          </div>

          {/* Heirloom Recipe Linen */}
          <div className="relative z-10 rounded-xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2.5">
            <div className="mb-1.5 flex items-center justify-between border-b border-dashed border-[#49342B]/40 pb-1">
              <span className="font-serif text-[12px] font-black">
                Our Personal Family Recipe
              </span>
              <span className="rounded-full bg-[#FFE69A] px-2 py-0.5 text-[7px] font-extrabold uppercase">
                HANDWRITTEN
              </span>
            </div>
            <div className="space-y-1.5 font-hand text-[10.5px]">
              <p className="border-b border-dashed border-[#49342B]/35 pb-0.5">
                <InlineText
                  value={extra("fgSmL0", "Title: Brown-Butter Oatmeal Chocolate Chip Cookies")}
                  onCommit={setExtra("fgSmL0")}
                  canEdit={canEdit}
                  placeholder="Recipe title..."
                />
              </p>
              <p className="border-b border-dashed border-[#49342B]/35 pb-0.5">
                <InlineText
                  value={extra("fgSmL1", "1. Toast butter until nutty & golden, cool for 10 mins.")}
                  onCommit={setExtra("fgSmL1")}
                  canEdit={canEdit}
                  placeholder="Step 1..."
                />
              </p>
              <p className="border-b border-dashed border-[#49342B]/35 pb-0.5">
                <InlineText
                  value={extra("fgSmL2", "2. Whisk with brown sugar, farm eggs, vanilla & oats.")}
                  onCommit={setExtra("fgSmL2")}
                  canEdit={canEdit}
                  placeholder="Step 2..."
                />
              </p>
            </div>
          </div>

          <footer className="relative z-10 mt-1.5 flex items-center justify-between pt-1">
            <span className="font-hand text-[10.5px] font-bold">
              Passed down one warm tray at a time.
            </span>
            {renderPagePill()}
          </footer>
        </div>
      </div>
    );
  }

  // ==================== 20 · MEMORY QUILT ====================
  if (layout === "fg-quilt") {
    const shares = [
      {
        title: "Favorite Thing About Us",
        val: "No matter how busy the week gets, we always return to the kitchen table.",
        k: "fgQlS0",
        color: "text-[#B53322]",
      },
      {
        title: "A Memory to Keep",
        val: "Singing off-key in the car on the drive home from the lake.",
        k: "fgQlS1",
        color: "text-[#2B627A]",
      },
      {
        title: "Do Together Next",
        val: "Take a train trip to the coast and collect seashells!",
        k: "fgQlS2",
        color: "text-[#3B6B38]",
      },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFF9ED" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
      >
        <div
          style={BROWN_SHADOW}
          className="relative z-10 flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-3"
        >
          {/* 4-Block Soft Memory Quilt Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-45"
          >
            <div className="border-b border-r border-dashed border-[#49342B]/40 bg-[#F9D6D9]" />
            <div className="border-b border-dashed border-[#49342B]/40 bg-[#FFE69A]" />
            <div className="border-r border-dashed border-[#49342B]/40 bg-[#A9D4E8]" />
            <div className="bg-[#B8D8B5]" />
          </div>

          <header className="relative z-10 flex items-center justify-between">
            <div>
              <span className="inline-block rounded-full border border-dashed border-[#49342B] bg-[#F9D6D9] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase text-[#B53322]">
                THE MEMORY QUILT
              </span>
              <h2 className="mt-0.5 font-serif text-[22px] sm:text-[26px] font-black leading-none text-[#B53322]">
                <InlineText
                  value={safeTitle || "Forever Our Home"}
                  onCommit={setTitle}
                  canEdit={canEdit}
                  placeholder="Forever Our Home"
                />
              </h2>
            </div>
            {showStickers && (
              <span className="flex h-9 w-9 rotate-6 items-center justify-center rounded-xl border-2 border-[#49342B] bg-[#FFFDF7] text-[14px]">
                🏡
              </span>
            )}
          </header>

          {/* Main Quilt Collage: Big Photo + Small Photo + Next Patch Slot */}
          <div className="relative z-10 my-2 grid flex-1 grid-cols-12 items-stretch gap-2.5">
            <div
              style={BROWN_SHADOW_SM}
              className="col-span-7 flex -rotate-1 flex-col rounded-xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2"
            >
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[115px] w-full rounded-lg border-2 border-[#49342B]",
                "bg-[#FFE69A]/35"
              )}
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[7.5px] font-extrabold uppercase text-[#B53322]">
                  <InlineText
                    value={extra("fgQlAddr", "OUR HOME PORCH")}
                    onCommit={setExtra("fgQlAddr")}
                    canEdit={canEdit}
                    placeholder="OUR HOME PORCH"
                  />
                </span>
                <span className="font-hand text-[9.5px] font-bold">
                  <InlineText
                    value={extra("fgQlCap0", "Where our stories live")}
                    onCommit={setExtra("fgQlCap0")}
                    canEdit={canEdit}
                    placeholder="Where our stories live"
                  />
                </span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between gap-2">
              <div
                style={BROWN_SHADOW_SM}
                className="flex flex-1 rotate-2 flex-col rounded-xl border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-1.5"
              >
                {renderPhotoSlot(
                  1,
                  "flex-1 min-h-[60px] w-full rounded-md border border-[#49342B]",
                  "bg-[#A9D4E8]/35"
                )}
                <p className="mt-0.5 text-center font-hand text-[9.5px] font-bold text-[#2B627A]">
                  <InlineText
                    value={extra("fgQlCap1", "Every season together")}
                    onCommit={setExtra("fgQlCap1")}
                    canEdit={canEdit}
                    placeholder="Every season together"
                  />
                </p>
              </div>

              <div
                style={BROWN_SHADOW_SM}
                className="flex flex-1 -rotate-1 flex-col rounded-xl border-2 border-dashed border-[#3B6B38] bg-[#FFF9ED] p-1.5"
              >
                {renderPhotoSlot(
                  2,
                  "flex-1 min-h-[56px] w-full rounded-md border border-dashed border-[#49342B]",
                  "bg-[#B8D8B5]/30"
                )}
                <p className="mt-0.5 text-center text-[7.5px] font-extrabold uppercase text-[#3B6B38]">
                  BLANK QUILT PATCH
                </p>
              </div>
            </div>
          </div>

          {/* 3 Bottom Share Cards */}
          <div className="relative z-10 grid grid-cols-3 gap-2">
            {shares.map((s) => (
              <div
                key={s.k}
                className="rounded-lg border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2"
              >
                <p className={`text-[8px] font-extrabold uppercase ${s.color}`}>
                  {s.title}
                </p>
                <p className="mt-0.5 font-hand text-[9.5px] leading-snug">
                  <InlineText
                    value={extra(s.k, s.val)}
                    onCommit={setExtra(s.k)}
                    canEdit={canEdit}
                    placeholder={s.val}
                  />
                </p>
              </div>
            ))}
          </div>

          {/* Woven Closing Statement Banner */}
          <footer className="relative z-10 mt-2 flex items-center justify-between gap-2">
            <div className="flex-1 rounded-full border-2 border-dashed border-[#49342B] bg-[#F9D6D9] px-3 py-1 text-center font-serif text-[11px] font-black text-[#B53322]">
              <InlineText
                value={extra("fgQlQuote", '"Wherever we are, we belong together."')}
                onCommit={setExtra("fgQlQuote")}
                canEdit={canEdit}
                placeholder='"Wherever we are, we belong together."'
              />
            </div>
            {renderPagePill()}
          </footer>
        </div>
      </div>
    );
  }

  // ==================== 10 · HOME IS WHERE WE ARE (FINALE) ====================
  return (
    <div
      style={{ backgroundColor: customPaperBg || "#FFE69A" }}
      className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#49342B] ${pad}`}
    >
      <header className="relative z-10 flex items-start justify-between gap-2">
        <div>
          <span className="mb-1 inline-block rounded-full border-2 border-[#49342B] bg-[#FFF9ED] px-2.5 py-0.5 text-[8px] font-extrabold uppercase">
            DATE: SUNDAY · VOLUME 01
          </span>
          <h2 className="font-serif text-[24px] sm:text-[28px] font-black leading-none">
            <InlineText
              value={safeTitle || "HOME IS WHERE WE ARE"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="HOME IS WHERE WE ARE"
            />
          </h2>
        </div>
        {showStickers && (
          <svg
            className="h-10 w-10 -rotate-6 drop-shadow-[1.5px_2px_0px_#FFFDF7]"
            viewBox="0 0 68 68"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 34L34 12L58 34V58H10V34Z"
              fill="#FFF9ED"
              stroke="#49342B"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M6 34L34 8L62 34"
              stroke="#E95B48"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="27"
              y="40"
              width="14"
              height="18"
              rx="2"
              fill="#A9D4E8"
              stroke="#49342B"
              strokeWidth="2"
            />
          </svg>
        )}
      </header>

      <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
        {/* Arched Finale Hero */}
        <div
          style={{ ...ARCH_RADIUS, ...BROWN_SHADOW }}
          className="relative flex flex-[1.2] flex-col border-2 border-[#49342B] bg-[#FFF9ED] p-2"
        >
          {showStickers && (
            <div
              style={GINGHAM_TAPE}
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-16 -translate-x-1/2 border border-[#49342B]/40"
            />
          )}
          {renderPhotoSlot(
            0,
            "flex-1 min-h-[135px] w-full border-2 border-[#49342B]",
            "bg-[#A9D4E8]/30",
            ARCH_RADIUS
          )}
        </div>

        {/* Prompts + Next Sunday stamp */}
        <div className="grid grid-cols-12 gap-2.5">
          <div
            style={BROWN_SHADOW_SM}
            className="col-span-7 flex flex-col justify-between gap-1.5 rounded-xl border-2 border-[#49342B] bg-[#FFF9ED] p-2.5"
          >
            <div>
              <p className="text-[8.5px] font-extrabold">My favorite thing about us</p>
              <p className="border-b border-dashed border-[#49342B] font-hand text-[11px]">
                <InlineText
                  value={extra("fgHome1", "We always show up for each other")}
                  onCommit={setExtra("fgHome1")}
                  canEdit={canEdit}
                  placeholder="Write here..."
                />
              </p>
            </div>
            <div>
              <p className="text-[8.5px] font-extrabold">A memory to keep forever</p>
              <p className="border-b border-dashed border-[#49342B] font-hand text-[11px]">
                <InlineText
                  value={extra("fgHome2", "Sitting on the porch until dusk")}
                  onCommit={setExtra("fgHome2")}
                  canEdit={canEdit}
                  placeholder="Write here..."
                />
              </p>
            </div>
            <div>
              <p className="text-[8.5px] font-extrabold">Something to do next</p>
              <p className="font-hand text-[11px]">
                <InlineText
                  value={extra("fgHome3", "Berry picking & homemade jam!")}
                  onCommit={setExtra("fgHome3")}
                  canEdit={canEdit}
                  placeholder="Write here..."
                />
              </p>
            </div>
          </div>

          <div
            style={BROWN_SHADOW_SM}
            className="col-span-5 flex rotate-1 flex-col justify-between border-2 border-dashed border-[#49342B] bg-[#FFFDF7] p-2"
          >
            {renderPhotoSlot(
              1,
              "flex-1 min-h-[82px] w-full rounded-sm border-2 border-dashed border-[#49342B]",
              "bg-[#A9D4E8]/25"
            )}
            <p className="mt-1 text-center font-hand text-[10.5px] font-bold">
              To be continued...
            </p>
          </div>
        </div>
      </div>

      <footer className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#49342B] pt-1.5">
        <p className="font-hand text-[12px] font-bold">
          The best days are the ones spent together.
        </p>
        {renderPagePill()}
      </footer>
    </div>
  );
}
