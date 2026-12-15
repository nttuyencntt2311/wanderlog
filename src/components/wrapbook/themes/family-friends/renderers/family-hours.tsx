"use client";

import type React from "react";
import {
  BookOpen,
  Camera,
  Coffee,
  Compass,
  Feather,
  Flower2,
  Heart,
  ImagePlus,
  Leaf,
  Mail,
  MapPin,
  Sparkles,
  Star,
  Utensils,
  Waves,
} from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  FAMILY_HOURS_PAPERS,
  getFamilyHoursLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const PAPER_GRAIN: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(57, 46, 57, 0.038) 1px, transparent 0)",
  backgroundSize: "16px 16px",
};

const GENERIC_TITLE_RE = /^(trang|page|khoảnh khắc trang)\s*\d+$/i;

export function renderFamilyHoursPageInner(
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

  const layout = getFamilyHoursLayout(pg, pageIndex);
  const paperId = pg.extras?.fkPaper || "auto";
  const showRibbon = pg.extras?.fkShowRibbon !== "false";

  const customPaperBg =
    paperId !== "auto"
      ? FAMILY_HOURS_PAPERS.find((p) => p.id === paperId)?.bg
      : undefined;

  const isDark = paperId === "burgundy" || paperId === "plum";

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
  const pad = isSpreadHalf ? "p-4 sm:p-5" : "p-5 sm:p-7";

  const openSlotPicker = (slotIndex: number) => {
    if (!canEdit) return;
    onSelectPage?.(pg.id);
    setPhotoTarget({ pageIndex, slotIndex });
    setOpenPopover("photo");
  };

  const renderPhotoSlot = (
    slotIndex: number,
    className: string,
    emptyBg = "bg-[#F2EDE5]",
    style?: React.CSSProperties
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const ph = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        key={`fk-slot-${slotIndex}`}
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
              alt={ph.caption || "The Hours We Keep"}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover transition duration-300 ${
                canEdit ? "group-hover:scale-[1.03]" : ""
              } ${getPhotoFocalClass(pg, ph.photoId)}`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/25 group-hover:opacity-100">
                <span className="border border-[#DFC296] bg-[#231924] px-2.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#FEF9F1]">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center text-[#623C49]/55">
            <ImagePlus className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span className="text-[8px] font-semibold uppercase tracking-[0.16em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderRibbon = (label?: string, colorClass = "bg-[#623C49]") =>
    showRibbon ? (
      <div
        aria-hidden="true"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)" }}
        className={`pointer-events-none absolute right-7 top-0 z-20 flex h-12 w-4 flex-col items-center justify-end pb-2 shadow-sm ${colorClass}`}
      >
        {label ? (
          <span className="text-[7px] font-semibold tracking-wider text-[#FEF9F1]">
            {label}
          </span>
        ) : (
          <span className="h-6 w-px bg-[#DFC296]/45" />
        )}
      </div>
    ) : null;

  const renderCornerMounts = (colorClass = "border-[#B0966D]") =>
    showRibbon ? (
      <>
        <span aria-hidden="true" className={`pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l-2 border-t-2 ${colorClass}`} />
        <span aria-hidden="true" className={`pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r-2 border-t-2 ${colorClass}`} />
        <span aria-hidden="true" className={`pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b-2 border-l-2 ${colorClass}`} />
        <span aria-hidden="true" className={`pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b-2 border-r-2 ${colorClass}`} />
      </>
    ) : null;

  const inkPrimary = isDark ? "text-[#FEF9F1]" : "text-[#231924]";
  const inkMuted = isDark ? "text-[#DFC296]" : "text-[#623C49]";
  const inkSub = isDark ? "text-[#D3C1D0]" : "text-[#4B454A]";
  const borderAccent = isDark ? "border-[#DFC296]/55" : "border-[#DFC296]";

  // ==================== 01 · PAGE 01 — THE HOURS WE KEEP (COVER) ====================
  if (layout === "fk-cover") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {/* Split Deep Burgundy Left Spine */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-12 z-0">
          <div className="col-span-3 bg-[#623C49] relative">
            <div className="absolute right-0 top-0 bottom-0 w-px bg-[#DFC296]/35" />
            <div className="absolute right-2.5 top-0 bottom-0 w-px bg-white/10" />
          </div>
          <div className="col-span-9" />
        </div>

        {renderRibbon(undefined, "bg-[#402F0E]")}

        {/* Top Folio Metadata */}
        <header className="relative z-10 flex items-center justify-between border-b border-[#B0966D]/55 pb-2 pr-8">
          <span className="text-[7.5px] font-semibold uppercase tracking-[0.2em] text-[#FEF9F1]/85">
            PAGE {pageNumStr} — THE COVER
          </span>
          <span className={`text-[7.5px] font-semibold uppercase tracking-[0.18em] ${isDark ? "text-[#DFC296]" : "text-[#B0966D]"}`}>
            <InlineText
              value={extra("fkCovVol", "A FRIENDSHIP KEEPSAKE · VOLUME 01")}
              onCommit={setExtra("fkCovVol")}
              canEdit={canEdit}
              placeholder="VOLUME 01"
            />
          </span>
        </header>

        {/* Title & Botanical Left Spine */}
        <section className="relative z-10 mt-2 grid grid-cols-12 items-start gap-2">
          <div className="col-span-3 flex flex-col items-start justify-between pr-2 pt-1">
            {showRibbon && (
              <svg
                aria-hidden="true"
                viewBox="0 0 120 155"
                className="h-24 w-16 text-[#DFC296]/85"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M60 148 C58 118, 62 90, 60 62" />
                <path d="M60 118 C45 110, 35 100, 30 88 C42 90, 52 100, 60 112" />
                <path d="M60 98 C74 90, 86 82, 92 70 C79 72, 68 82, 60 94" />
                <path d="M60 62 C46 60, 38 48, 44 35 C50 25, 60 23, 68 31 C76 39, 74 54, 60 62 Z" />
                <path d="M54 50 C50 42, 56 35, 63 38 C68 41, 66 49, 58 52" />
                <circle cx="59" cy="43" r="2" />
              </svg>
            )}
            <div className="mt-2 border border-[#DFC296]/45 px-2 py-1">
              <span className="block text-[7px] font-semibold uppercase tracking-[0.16em] text-[#DFC296]">
                <InlineText value={extra("fkCovEst", "EST. MMXXIV")} onCommit={setExtra("fkCovEst")} canEdit={canEdit} placeholder="EST." />
              </span>
              <span className="block text-[6.5px] uppercase tracking-[0.14em] text-[#FEF9F1]/75">
                EDITION I
              </span>
            </div>
          </div>

          <div className="col-span-9 pl-3">
            <div className="border-l border-[#B0966D]/60 pl-3">
              <h1 className={`font-serif text-[28px] sm:text-[34px] font-normal uppercase leading-[0.98] tracking-tight ${inkPrimary}`}>
                <InlineText
                  value={safeTitle || "THE HOURS WE KEEP"}
                  onCommit={setTitle}
                  canEdit={canEdit}
                  placeholder="THE HOURS WE KEEP"
                />
              </h1>
              <div className="my-2 h-px w-12 bg-[#B0966D]" />
              <p className={`font-serif text-[13px] italic leading-snug ${inkSub}`}>
                <InlineText
                  value={extra("fkCovSub", "An anthology of friendship, laughter and the moments that stay.")}
                  onCommit={setExtra("fkCovSub")}
                  canEdit={canEdit}
                  placeholder="Subtitle..."
                />
              </p>
            </div>
          </div>
        </section>

        {/* Asymmetrical Clipped Hero Photo + Wax Seal */}
        <section className="relative z-10 my-2 flex flex-1 items-center">
          <div className="grid w-full grid-cols-12 items-center">
            <div className="col-span-2" />
            <div className="col-span-10 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 translate-x-1.5 translate-y-1.5 border border-[#B0966D]/50"
              />
              <div
                style={{ clipPath: "polygon(0 5%, 95% 0, 100% 94%, 5% 100%)" }}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EDE5] shadow-lg"
              >
                {renderPhotoSlot(0, "h-full w-full min-h-[165px]", "bg-[#F2EDE5]")}
              </div>
              {showRibbon && (
                <div className="absolute -bottom-3 -left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#DFC296]/60 bg-[#623C49] shadow-md">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFC296]/50">
                    <span className="font-serif text-[11px] font-medium tracking-tight text-[#DFC296]">
                      <InlineText value={extra("fkCovMono", "HK")} onCommit={setExtra("fkCovMono")} canEdit={canEdit} placeholder="HK" />
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Colophon */}
        <footer className="relative z-10 flex items-center justify-between border-t border-[#B0966D]/50 pt-2">
          <span className="inline-flex items-center gap-1.5 text-[7.5px] font-semibold uppercase tracking-[0.16em] text-[#FEF9F1]/90">
            <BookOpen className="h-3 w-3 text-[#DFC296]" strokeWidth={1.5} />
            FOLIO I — ARCHIVAL PRINT
          </span>
          <span className={`text-[7.5px] font-semibold uppercase tracking-[0.16em] ${inkSub}`}>
            <InlineText value={extra("fkCovCity", "PARIS • LONDON • MILAN")} onCommit={setExtra("fkCovCity")} canEdit={canEdit} placeholder="Cities" />
          </span>
        </footer>
      </div>
    );
  }

  // ==================== 02 · PAGE 02 — THE PORTRAIT STUDY ====================
  if (layout === "fk-portraits") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F8F3EB", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {renderRibbon("02")}

        <header className={`relative z-10 flex items-end justify-between border-b ${borderAccent} pb-2 pr-8`}>
          <div>
            <span className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${inkMuted}`}>
              PAGE {pageNumStr} — THE PORTRAIT STUDY
            </span>
            <h2 className={`font-serif text-[20px] sm:text-[24px] font-normal uppercase leading-tight ${inkPrimary}`}>
              <InlineText
                value={safeTitle || "THE PEOPLE WHO MAKE THE HOURS BEAUTIFUL"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="THE PEOPLE WHO MAKE THE HOURS BEAUTIFUL"
              />
            </h2>
          </div>
          <span className={`hidden sm:inline text-[7.5px] font-semibold uppercase tracking-[0.16em] ${inkSub}`}>
            FOLIO II
          </span>
        </header>

        <section className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-2.5">
          {/* Top-Left: Large 4:3 Group Portrait */}
          <div className="col-span-7 flex flex-col">
            <div className="relative flex flex-1 flex-col border border-[#CDC4CA] bg-[#FFFFFF] p-1.5 shadow-xs">
              {renderCornerMounts("border-[#DFC296]")}
              {renderPhotoSlot(0, "flex-1 min-h-[115px] w-full", "bg-[#F2EDE5]")}
              <div className="mt-1 flex items-center justify-between text-[#4B454A]">
                <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em]">
                  <InlineText value={extra("fkPtF1", "FIG. I — THE SUNDAY TABLE")} onCommit={setExtra("fkPtF1")} canEdit={canEdit} placeholder="Caption" />
                </span>
                <span className="font-serif text-[9px] italic text-[#7C757A]">35mm, natural light</span>
              </div>
            </div>
          </div>

          {/* Top-Right: Vertical Portrait + Italic Quote */}
          <div className="col-span-5 flex flex-col justify-between gap-2">
            <div className="relative ml-auto w-[86%] border border-[#CDC4CA] bg-[#FFFFFF] p-1.5 shadow-xs">
              {showRibbon && (
                <div aria-hidden="true" className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2 -rotate-2 border-y border-[#CDC4CA]/60 bg-[#FEF9F1]/80" />
              )}
              {renderPhotoSlot(1, "h-24 w-full", "bg-[#F2EDE5]")}
              <span className="mt-0.5 block text-right text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#623C49]">
                <InlineText value={extra("fkPtF2", "FIG. II — CLARA")} onCommit={setExtra("fkPtF2")} canEdit={canEdit} placeholder="Name" />
              </span>
            </div>

            <blockquote className="border-l-2 border-[#DFC296] pl-2.5">
              <p className={`font-serif text-[12px] italic leading-snug ${inkMuted}`}>
                <InlineText
                  value={extra("fkPtQuote", "“Some people make life feel a little more beautiful.”")}
                  onCommit={setExtra("fkPtQuote")}
                  canEdit={canEdit}
                  placeholder="Quote..."
                />
              </p>
            </blockquote>
          </div>

          {/* Bottom Row: 2 Smaller Portraits + Keeper's Notes */}
          <div className="col-span-3 flex flex-col justify-end">
            <div className="relative border border-[#CDC4CA] bg-[#FFFFFF] p-1">
              {renderPhotoSlot(2, "h-24 w-full", "bg-[#F2EDE5]")}
              <span className="mt-0.5 block text-[6.5px] font-semibold uppercase tracking-[0.12em] text-[#4B454A]">
                <InlineText value={extra("fkPtF3", "FIG. III — JULIAN")} onCommit={setExtra("fkPtF3")} canEdit={canEdit} placeholder="Name" />
              </span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-end">
            <div className="relative border border-[#CDC4CA] bg-[#FFFFFF] p-1">
              {showRibbon && (
                <div aria-hidden="true" className="pointer-events-none absolute -top-1.5 right-3 h-3 w-10 rotate-3 border-y border-[#CDC4CA]/60 bg-[#FEF9F1]/80" />
              )}
              {renderPhotoSlot(3, "h-24 w-full", "bg-[#F2EDE5]")}
              <span className="mt-0.5 block text-[6.5px] font-semibold uppercase tracking-[0.12em] text-[#4B454A]">
                <InlineText value={extra("fkPtF4", "FIG. IV — MARGOT")} onCommit={setExtra("fkPtF4")} canEdit={canEdit} placeholder="Name" />
              </span>
            </div>
          </div>

          <div className="col-span-5 relative border border-[#CDC4CA] bg-[#F2EDE5]/90 p-2 text-[#1D1C17]">
            {showRibbon && (
              <div aria-hidden="true" className="absolute -right-2 -top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#DFC296]/50 bg-[#623C49] text-[8px] font-serif text-[#FEF9F1] shadow-sm">
                H
              </div>
            )}
            <span className="mb-1 block text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#623C49]">
              KEEPER’S NOTES
            </span>
            <div className="space-y-1">
              {[
                { label: "NAME / NICKNAME", val: "Clara & Julian", k: "fkPtN0" },
                { label: "QUALITY I ADMIRE", val: "Unfailing warmth & quiet wit.", k: "fkPtN1" },
                { label: "SIGNATURE HABIT", val: "Always pours the first cup of tea.", k: "fkPtN2" },
                { label: "MEMORY WE SHARE", val: "Late October afternoon in the garden.", k: "fkPtN3" },
              ].map((n) => (
                <div key={n.k} className="border-b border-[#CDC4CA] pb-0.5">
                  <span className="block text-[6px] font-semibold uppercase tracking-[0.12em] text-[#7C5360]">
                    {n.label}
                  </span>
                  <p className="font-hand text-[9.5px] leading-tight text-[#231924]">
                    <InlineText value={extra(n.k, n.val)} onCommit={setExtra(n.k)} canEdit={canEdit} placeholder="Write..." />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="relative z-10 flex items-center justify-between border-t border-[#CDC4CA]/70 pt-1 text-[7px] font-semibold uppercase tracking-[0.16em]">
          <span className={inkSub}>THE HOURS WE KEEP</span>
          <span className={inkMuted}>{pageNumStr}</span>
        </footer>
      </div>
    );
  }

  // ==================== 03 · PAGE 03 — OUR ORDINARY KIND OF MAGIC ====================
  if (layout === "fk-everyday") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {renderRibbon(undefined, "bg-[#402F0E]")}

        <header className={`relative z-10 flex items-center justify-between border-b ${borderAccent} pb-1.5 pr-8`}>
          <div className="flex items-center gap-2">
            <span className={`text-[7.5px] font-semibold uppercase tracking-[0.18em] ${inkMuted}`}>
              PAGE {pageNumStr}
            </span>
            <span className="h-px w-3 bg-[#DFC296]" />
            <span className={`text-[7.5px] font-semibold uppercase tracking-[0.16em] ${inkSub}`}>
              THE EVERYDAY MOMENTS
            </span>
          </div>
          <span className="border border-[#CDC4CA] bg-[#F8F3EB] px-2 py-0.5 text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#4B454A]">
            KEEPSAKE FOLIO · III
          </span>
        </header>

        <div className="relative z-10 mt-1.5 flex items-end justify-between">
          <h2 className={`font-serif text-[22px] sm:text-[26px] font-normal uppercase leading-none ${inkPrimary}`}>
            <InlineText
              value={safeTitle || "OUR ORDINARY KIND OF MAGIC"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="OUR ORDINARY KIND OF MAGIC"
            />
          </h2>
          {showRibbon && (
            <Leaf className="h-5 w-5 shrink-0 text-[#B0966D]" strokeWidth={1.3} />
          )}
        </div>

        <section className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-2.5">
          {/* Large Candid Photo */}
          <div className="col-span-8 flex flex-col justify-between gap-2">
            <div className="relative flex flex-1 flex-col border border-[#CDC4CA] bg-[#F2EDE5] p-1 shadow-xs">
              {renderPhotoSlot(0, "flex-1 min-h-[125px] w-full", "bg-[#ECE8E0]")}
              <div className="absolute bottom-2.5 left-2.5 border border-[#DFC296] bg-[#FEF9F1]/90 px-2.5 py-0.5 text-[7px] font-semibold uppercase tracking-[0.14em] text-[#231924]">
                <InlineText value={extra("fkEvCap", "FIG. I — MORNING LIGHT AT THE CORNER TABLE")} onCommit={setExtra("fkEvCap")} canEdit={canEdit} placeholder="Caption" />
              </div>
            </div>

            {/* Two Staggered Small Photos */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="border border-[#CDC4CA] bg-[#FFFFFF] p-1 shadow-xs">
                {renderPhotoSlot(1, "h-20 w-full", "bg-[#F2EDE5]")}
              </div>
              <div className="mt-1.5 border border-[#CDC4CA] bg-[#FFFFFF] p-1 shadow-xs">
                {renderPhotoSlot(2, "h-20 w-full", "bg-[#F2EDE5]")}
              </div>
            </div>
          </div>

          {/* Narrow Marginalia Column */}
          <aside className="col-span-4 flex flex-col justify-between border-l border-[#DFC296] pl-2.5">
            <div>
              <span className={`block text-[6.5px] font-semibold uppercase tracking-[0.16em] ${inkMuted}`}>
                MARGINALIA
              </span>
              <p className={`mt-1 font-serif text-[12px] italic leading-snug ${inkSub}`}>
                <InlineText
                  value={extra("fkEvMarg", "“Nothing grand happened that Tuesday—only two warm cups, a shared croissant, and an hour that felt like a whole season.”")}
                  onCommit={setExtra("fkEvMarg")}
                  canEdit={canEdit}
                  placeholder="Marginalia..."
                />
              </p>
            </div>
            {showRibbon && (
              <div className="flex items-center gap-1.5 text-[#B0966D]">
                <Coffee className="h-4 w-4" strokeWidth={1.4} />
                <span className="text-[7px] font-semibold uppercase tracking-[0.14em]">CAFÉ NOTES</span>
              </div>
            )}
          </aside>
        </section>

        {/* Center Editorial Quote */}
        <div className={`relative z-10 border-y ${borderAccent} py-1.5 text-center`}>
          <p className={`font-serif text-[12px] italic ${inkPrimary}`}>
            <InlineText
              value={extra("fkEvQ", "“Life is mostly made of afternoons like this.”")}
              onCommit={setExtra("fkEvQ")}
              canEdit={canEdit}
              placeholder="Quote..."
            />
          </p>
        </div>

        {/* 3 Ruled Writing Columns */}
        <section className="relative z-10 mt-2 grid grid-cols-3 gap-2.5">
          {[
            { label: "ORDINARY RITUAL", val: "Espresso at 9am before the street wakes.", k: "fkEvW0" },
            { label: "MOMENT I TREASURE", val: "Reading side by side on rainy Sundays.", k: "fkEvW1" },
            { label: "ALWAYS MAKES US LAUGH", val: "Ordering the exact same pastry every time.", k: "fkEvW2" },
          ].map((w) => (
            <div key={w.k} className="border-b border-[#CDC4CA] pb-1">
              <span className={`block text-[6px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                {w.label}
              </span>
              <p className={`mt-0.5 font-hand text-[10px] leading-snug ${inkPrimary}`}>
                <InlineText value={extra(w.k, w.val)} onCommit={setExtra(w.k)} canEdit={canEdit} placeholder="Write..." />
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ==================== 04 · PAGE 04 — TABLES, TALKS & LONG EVENINGS ====================
  if (layout === "fk-dinner") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {renderRibbon("IV")}
        {renderCornerMounts("border-[#DFC296]")}

        <header className={`relative z-10 border-b ${borderAccent} pb-2 pr-8`}>
          <span className={`block text-[7px] font-semibold uppercase tracking-[0.18em] ${inkMuted}`}>
            PAGE {pageNumStr} — THE DINNER GATHERING
          </span>
          <div className="mt-0.5 flex items-end justify-between gap-2">
            <h2 className={`font-serif text-[21px] sm:text-[25px] font-normal uppercase leading-none ${inkPrimary}`}>
              <InlineText
                value={safeTitle || "TABLES, TALKS & LONG EVENINGS"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="TABLES, TALKS & LONG EVENINGS"
              />
            </h2>
            <span className={`hidden sm:inline font-serif text-[11px] italic ${inkMuted}`}>
              By candlelight &amp; glass
            </span>
          </div>
        </header>

        <section className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-3">
          {/* Left 7: Dominant Overhead Table Photo */}
          <div className="col-span-7 relative flex flex-col border border-[#DFC296] bg-[#F8F3EB] p-1">
            {renderPhotoSlot(0, "flex-1 min-h-[185px] w-full", "bg-[#F2EDE5]")}
            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between border border-[#DFC296] bg-[#FEF9F1]/90 px-2.5 py-1 text-[#231924]">
              <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#623C49]">
                <InlineText value={extra("fkDnF1", "FIG. 01 — THE TABLE LAID FOR EIGHT")} onCommit={setExtra("fkDnF1")} canEdit={canEdit} placeholder="Caption" />
              </span>
              <span className="font-serif text-[9px] italic text-[#4B454A]">20:30</span>
            </div>
          </div>

          {/* Right 5: Folded Menu du Soir + Tableware Strip + Clinking Glasses Photo */}
          <div className="col-span-5 flex flex-col justify-between gap-2">
            <div className="relative border border-[#DFC296] bg-[#FFFFFF] p-2.5 text-[#1D1C17] shadow-xs">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#CDC4CA]/55" />
              <div className="mb-1 flex items-center justify-between border-b border-[#CDC4CA] pb-1">
                <span className="text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#B0966D]">MENU DU SOIR</span>
                <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#623C49]">NO. 04</span>
              </div>
              <div className="space-y-0.5 font-serif text-[9.5px] italic text-[#231924]">
                <p><InlineText value={extra("fkDnM1", "I. Warm sourdough & cultured butter")} onCommit={setExtra("fkDnM1")} canEdit={canEdit} placeholder="Course I" /></p>
                <p><InlineText value={extra("fkDnM2", "II. Roasted figs, burrata & thyme")} onCommit={setExtra("fkDnM2")} canEdit={canEdit} placeholder="Course II" /></p>
                <p><InlineText value={extra("fkDnM3", "III. Braised short rib & shallots")} onCommit={setExtra("fkDnM3")} canEdit={canEdit} placeholder="Course III" /></p>
                <p><InlineText value={extra("fkDnM4", "IV. Poached pear & dark chocolate")} onCommit={setExtra("fkDnM4")} canEdit={canEdit} placeholder="Course IV" /></p>
              </div>
              {showRibbon && (
                <div aria-hidden="true" className="absolute -bottom-2.5 -right-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#DFC296]/60 bg-[#623C49] text-[7.5px] font-serif text-[#FEF9F1] shadow-sm">
                  IV
                </div>
              )}
            </div>

            {showRibbon && (
              <div className="flex items-center justify-between border-y border-[#CDC4CA]/70 px-1.5 py-1 text-[#623C49]">
                <div className="flex items-center gap-2">
                  <Utensils className="h-3.5 w-3.5" strokeWidth={1.4} />
                  <Sparkles className="h-3 w-3 text-[#B0966D]" strokeWidth={1.4} />
                </div>
                <span className="text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#B0966D]">
                  TABLEWARE
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col border border-[#DFC296] bg-[#F8F3EB] p-1">
              {renderPhotoSlot(1, "flex-1 min-h-[75px] w-full", "bg-[#F2EDE5]")}
            </div>
          </div>
        </section>

        {/* 2x2 Handwritten Dinner Notes */}
        <section className={`relative z-10 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t ${borderAccent} pt-2`}>
          {[
            { num: "01.", label: "OUR FAVORITE PLACE TO EAT", val: "The corner bistro with linen tablecloths.", k: "fkDnN0" },
            { num: "02.", label: "THE DISH WE ALWAYS ORDER", val: "Warm sourdough & roasted figs to share.", k: "fkDnN1" },
            { num: "03.", label: "CONVERSATION I STILL REMEMBER", val: "Planning next autumn over candlelight.", k: "fkDnN2" },
            { num: "04.", label: "WHO ALWAYS STAYS THE LONGEST?", val: "All of us—until the candles burn low.", k: "fkDnN3" },
          ].map((n) => (
            <div key={n.k} className="border-b border-[#CDC4CA] pb-0.5">
              <span className={`block text-[6px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                <span className="text-[#B0966D] mr-1">{n.num}</span>
                {n.label}
              </span>
              <p className={`font-hand text-[10px] leading-snug ${inkPrimary}`}>
                <InlineText value={extra(n.k, n.val)} onCommit={setExtra(n.k)} canEdit={canEdit} placeholder="Write..." />
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ==================== 05 · PAGE 05 — THE PLACES THAT FEEL LIKE OURS ====================
  if (layout === "fk-places") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {renderRibbon("V", "bg-[#402F0E]")}

        <header className="relative z-10 border-b border-[#CDC4CA] pb-1.5 pr-8">
          <div className="flex items-center justify-between">
            <span className={`text-[7px] font-semibold uppercase tracking-[0.18em] ${inkMuted}`}>
              PAGE {pageNumStr} — THE SHARED PLACES
            </span>
            {showRibbon && (
              <span className="border border-[#7C5360]/50 bg-[#F8F3EB] px-2 py-0.5 text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#7C5360]">
                AUTUMN • FOLIO V
              </span>
            )}
          </div>
          <div className="mt-1 flex items-end justify-between gap-2">
            <h2 className={`font-serif text-[21px] sm:text-[25px] font-normal uppercase leading-none ${inkPrimary}`}>
              <InlineText
                value={safeTitle || "THE PLACES THAT FEEL LIKE OURS"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="THE PLACES THAT FEEL LIKE OURS"
              />
            </h2>
            {showRibbon && <Camera className="h-4 w-4 shrink-0 text-[#7C5360]" strokeWidth={1.4} />}
          </div>
        </header>

        <section className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-3">
          {/* Left 7: Atmospheric Street Photo + Route Line + Small Candid + 2 Prompts */}
          <div className="col-span-7 flex flex-col justify-between gap-2">
            <div className="relative border border-[#CDC4CA] bg-[#F8F3EB] p-1">
              {renderCornerMounts("border-[#402F0E]")}
              {renderPhotoSlot(0, "h-36 w-full", "bg-[#F2EDE5]")}
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between border border-[#CDC4CA]/70 bg-[#F8F3EB]/90 px-2 py-0.5 text-[#231924]">
                <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em]">
                  <InlineText value={extra("fkPlCap", "RUE DES MARTYRS • 16:40")} onCommit={setExtra("fkPlCap")} canEdit={canEdit} placeholder="Place" />
                </span>
                <span className="font-serif text-[9px] italic text-[#4B454A]">Table by the window</span>
              </div>
            </div>

            {/* Delicate Dashed Route Curve */}
            {showRibbon && (
              <svg aria-hidden="true" viewBox="0 0 360 22" className="h-4 w-full text-[#7C5360]/75" fill="none">
                <path d="M6 14 C 65 2, 125 20, 185 10 C 245 0, 300 18, 354 8" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1.1" />
                <circle cx="6" cy="14" r="2.5" fill="#FEF9F1" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="122" cy="13" r="2" fill="currentColor" />
                <circle cx="242" cy="9" r="2" fill="currentColor" />
                <circle cx="354" cy="8" r="2.5" fill="#FEF9F1" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            )}

            <div className="grid grid-cols-12 items-start gap-2">
              <div className="col-span-5 border border-[#CDC4CA] bg-[#F8F3EB] p-1">
                {renderPhotoSlot(1, "h-24 w-full", "bg-[#F2EDE5]")}
                <span className="mt-0.5 block text-[6px] font-semibold uppercase tracking-[0.14em] text-[#4B454A]">
                  SECOND CUP · NO. 02
                </span>
              </div>
              <div className="col-span-7 flex flex-col gap-2">
                {[
                  { label: "OUR FAVORITE CAFÉ", val: "Two corner seats under the awning.", k: "fkPlW0" },
                  { label: "PLACE WE KEEP RETURNING TO", val: "The quiet bookstore by the river.", k: "fkPlW1" },
                ].map((w) => (
                  <div key={w.k} className="border-b border-[#CDC4CA] pb-1">
                    <span className={`block text-[6px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>{w.label}</span>
                    <p className={`font-serif text-[10.5px] italic leading-snug ${inkPrimary}`}>
                      <InlineText value={extra(w.k, w.val)} onCommit={setExtra(w.k)} canEdit={canEdit} placeholder="Write..." />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5: Tall Vertical Photo + Stationery Strip + 2 Prompts */}
          <div className="col-span-5 flex flex-col justify-between gap-2">
            <div className="flex flex-1 flex-col border border-[#CDC4CA] bg-[#F8F3EB] p-1">
              {renderPhotoSlot(2, "flex-1 min-h-[125px] w-full", "bg-[#F2EDE5]")}
              <div className="mt-1 flex items-center justify-between text-[#231924]">
                <span className="text-[6px] font-semibold uppercase tracking-[0.12em]">PROMENADE SAINT-GERMAIN</span>
                <span className="font-serif text-[8.5px] italic text-[#4B454A]">Late light</span>
              </div>
            </div>

            {showRibbon && (
              <div className="flex items-center justify-between border-y border-[#CDC4CA]/70 px-1 py-1 text-[#7C5360]">
                <span className="inline-flex items-center gap-1 text-[6.5px] font-semibold uppercase tracking-[0.12em]">
                  <Leaf className="h-3 w-3 text-[#402F0E]" strokeWidth={1.5} />
                  PRESSED LEAF
                </span>
                <Mail className="h-3.5 w-3.5" strokeWidth={1.4} />
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#623C49] text-[7px] font-semibold text-[#FEF9F1]">
                  V
                </span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              {[
                { label: "DISCOVERED TOGETHER", val: "A hidden courtyard off the boulevard.", k: "fkPlW2" },
                { label: "VISIT AGAIN", val: "Back here next autumn.", k: "fkPlW3" },
              ].map((w) => (
                <div key={w.k} className="border-b border-[#CDC4CA] pb-0.5">
                  <span className={`block text-[6px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>{w.label}</span>
                  <p className={`font-serif text-[10px] italic leading-snug ${inkPrimary}`}>
                    <InlineText value={extra(w.k, w.val)} onCommit={setExtra(w.k)} canEdit={canEdit} placeholder="Write..." />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="relative z-10 flex items-center justify-between border-t border-[#CDC4CA] pt-1 text-[7px] font-semibold uppercase tracking-[0.16em]">
          <span className={inkSub}>THE HOURS WE KEEP — KEEPSAKE EDITION</span>
          <span className={inkMuted}>05 / X</span>
        </footer>
      </div>
    );
  }

  // ==================== 06 · PAGE 06 — LITTLE THINGS WE REMEMBER ====================
  if (layout === "fk-objects") {
    const callouts = [
      { pos: "left-2 top-3", k: "fkOb0", val: "01 · Ceramic Cup" },
      { pos: "right-2 top-6", k: "fkOb1", val: "02 · Folded Note" },
      { pos: "left-2 top-1/2 -translate-y-1/2", k: "fkOb2", val: "03 · Pressed Bloom" },
      { pos: "right-2 bottom-10", k: "fkOb3", val: "04 · Tortoiseshell Frames" },
      { pos: "left-4 bottom-8", k: "fkOb4", val: "05 · Open Volume" },
      { pos: "right-4 bottom-3", k: "fkOb5", val: "06 · Keepsake Print" },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {renderRibbon("VI")}
        {renderCornerMounts("border-[#DFC296]")}

        <header className={`relative z-10 border-b ${borderAccent} pb-2 pr-8`}>
          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center gap-1 text-[7px] font-semibold uppercase tracking-[0.16em] ${inkMuted}`}>
              <Flower2 className="h-3 w-3 text-[#B0966D]" strokeWidth={1.5} />
              PAGE {pageNumStr} — THE OBJECT STILL LIFE
            </span>
            <span className={`text-[7px] font-semibold uppercase tracking-[0.16em] ${inkSub}`}>
              FOLIO VI · ARCHIVE
            </span>
          </div>
          <div className="mt-1 flex items-end justify-between gap-2">
            <h2 className={`font-serif text-[21px] sm:text-[25px] font-normal uppercase leading-none ${inkPrimary}`}>
              <InlineText
                value={safeTitle || "LITTLE THINGS WE REMEMBER"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="LITTLE THINGS WE REMEMBER"
              />
            </h2>
            <span className={`hidden sm:inline font-serif text-[11px] italic ${inkMuted}`}>
              Quiet artifacts of an afternoon
            </span>
          </div>
        </header>

        {/* Centerpiece Still-Life Photo + 6 Champagne Callout Pins */}
        <section className="relative z-10 my-2 flex flex-1 flex-col border border-[#DFC296] bg-[#F8F3EB] p-1.5">
          <div className="relative flex flex-1 flex-col overflow-hidden">
            {renderPhotoSlot(0, "flex-1 min-h-[210px] w-full", "bg-[#F2EDE5]")}
            {showRibbon &&
              callouts.map((c) => (
                <div
                  key={c.k}
                  className={`absolute ${c.pos} z-10 border border-[#DFC296] bg-[#FEF9F1]/90 px-2 py-0.5 text-[6.5px] font-semibold uppercase tracking-[0.12em] text-[#231924] shadow-xs`}
                >
                  <InlineText value={extra(c.k, c.val)} onCommit={setExtra(c.k)} canEdit={canEdit} placeholder={c.val} />
                </div>
              ))}
          </div>
          <div className="mt-1 flex items-center justify-between border-t border-[#DFC296] pt-1 text-[#4B454A]">
            <span className="font-serif text-[9.5px] italic">
              Plate VI — Arranged on natural linen, late afternoon
            </span>
            <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#B0966D]">
              6 OBJECTS
            </span>
          </div>
        </section>

        {/* 3 Ruled Prompts */}
        <section className={`relative z-10 grid grid-cols-3 gap-2.5 border-t ${borderAccent} pt-2`}>
          {[
            { label: "AN OBJECT THAT REMINDS ME", val: "Two mismatched stoneware espresso cups.", k: "fkObW0" },
            { label: "SOMETHING WE ALWAYS BRING", val: "A pocket film camera & linen tote.", k: "fkObW1" },
            { label: "CONNECTED TO A MEMORY", val: "A pressed wildflower from October.", k: "fkObW2" },
          ].map((w) => (
            <div key={w.k} className="border-b border-[#CDC4CA] pb-0.5">
              <span className={`block text-[6px] font-semibold uppercase tracking-[0.12em] ${inkMuted}`}>{w.label}</span>
              <p className={`mt-0.5 font-serif text-[10px] italic leading-snug ${inkPrimary}`}>
                <InlineText value={extra(w.k, w.val)} onCommit={setExtra(w.k)} canEdit={canEdit} placeholder="Write..." />
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ==================== 07 · PAGE 07 — A THOUSAND LITTLE LAUGHS ====================
  if (layout === "fk-laughs") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {renderRibbon("07")}

        <header className={`relative z-10 border-b ${borderAccent} pb-1.5 pr-8`}>
          <div className="flex items-center justify-between">
            <span className={`text-[7px] font-semibold uppercase tracking-[0.18em] ${inkMuted}`}>
              PAGE {pageNumStr} — THE CANDID PHOTO SEQUENCE
            </span>
            <span className={`text-[7px] font-semibold uppercase tracking-[0.16em] ${inkSub}`}>
              FOLIO VII · ARCHIVE
            </span>
          </div>
          <div className="mt-0.5 flex items-end justify-between gap-2">
            <h2 className={`font-serif text-[21px] sm:text-[25px] font-normal uppercase leading-none ${inkPrimary}`}>
              <InlineText
                value={safeTitle || "A THOUSAND LITTLE LAUGHS"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="A THOUSAND LITTLE LAUGHS"
              />
            </h2>
            <span className={`hidden sm:inline font-serif text-[11px] italic ${inkMuted}`}>
              “unrehearsed &amp; golden”
            </span>
          </div>
        </header>

        {/* 5-Photo Spontaneous Polaroid Sequence */}
        <section className="relative z-10 my-2 grid flex-1 grid-cols-12 items-center gap-2">
          {/* Left Column: 2 tilted snapshots */}
          <div className="col-span-3 flex h-full flex-col justify-between gap-2">
            <div className="relative -rotate-2 border border-[#CDC4CA] bg-[#FFFFFF] p-1 pb-2.5 shadow-sm">
              {showRibbon && (
                <div aria-hidden="true" className="pointer-events-none absolute -top-2 left-2 h-3 w-10 -rotate-12 bg-[#EDB9C8]/65" />
              )}
              {renderPhotoSlot(1, "h-20 w-full", "bg-[#F2EDE5]")}
              <span className="mt-1 block text-center font-serif text-[8.5px] italic text-[#623C49]">
                espresso &amp; jokes
              </span>
            </div>
            <div className="relative rotate-2 border border-[#CDC4CA] bg-[#FFFFFF] p-1 pb-2.5 shadow-sm">
              {renderPhotoSlot(3, "h-20 w-full", "bg-[#F2EDE5]")}
              <span className="mt-1 block text-center font-serif text-[8.5px] italic text-[#623C49]">
                walking home 11pm
              </span>
            </div>
          </div>

          {/* Centerpiece Group Photo */}
          <div className="col-span-6 flex h-full flex-col items-center justify-center">
            <div className="relative flex w-full flex-1 rotate-1 flex-col border border-[#DFC296] bg-[#FFFFFF] p-1.5 pb-3 shadow-md">
              {showRibbon && (
                <div aria-hidden="true" className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-16 -translate-x-1/2 -rotate-1 bg-[#DFC296]/70" />
              )}
              {renderPhotoSlot(0, "flex-1 min-h-[165px] w-full", "bg-[#F2EDE5]")}
              <div className="mt-1.5 flex items-center justify-between px-0.5 text-[#231924]">
                <span className="font-serif text-[10px] italic">
                  <InlineText value={extra("fkLaCap", "the table that never wanted to end")} onCommit={setExtra("fkLaCap")} canEdit={canEdit} placeholder="Caption" />
                </span>
                <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#7C757A]">FIG. 01</span>
              </div>
            </div>
            {showRibbon && (
              <div className="mt-1.5 flex items-center gap-1.5 text-[#B0966D]">
                <Sparkles className="h-3 w-3" strokeWidth={1.5} />
                <span className="font-serif text-[9px] italic">collected by hand</span>
                <Heart className="h-3 w-3 text-[#7C5360]" strokeWidth={1.5} />
              </div>
            )}
          </div>

          {/* Right Column: 2 tilted snapshots */}
          <div className="col-span-3 flex h-full flex-col justify-between gap-2">
            <div className="relative rotate-3 border border-[#CDC4CA] bg-[#FFFFFF] p-1 pb-2.5 shadow-sm">
              {showRibbon && (
                <Star className="absolute -right-1.5 -top-2 h-3.5 w-3.5 text-[#B0966D]" strokeWidth={1.6} />
              )}
              {renderPhotoSlot(2, "h-20 w-full", "bg-[#F2EDE5]")}
              <span className="mt-1 block text-center font-serif text-[8.5px] italic text-[#7C5360]">
                golden hour toast
              </span>
            </div>
            <div className="relative -rotate-2 border border-[#CDC4CA] bg-[#FFFFFF] p-1 pb-2.5 shadow-sm">
              {showRibbon && (
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -right-2 h-3 w-10 -rotate-12 bg-[#EDB9C8]/65" />
              )}
              {renderPhotoSlot(4, "h-20 w-full", "bg-[#F2EDE5]")}
              <span className="mt-1 block text-center font-serif text-[8.5px] italic text-[#7C5360]">
                gelato &amp; chaos
              </span>
            </div>
          </div>
        </section>

        {/* 2x2 Stationery Prompts */}
        <section className={`relative z-10 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t ${borderAccent} pt-2`}>
          {[
            { label: "OUR FUNNIEST MOMENT", val: "Getting caught in summer rain with one umbrella.", k: "fkLaW0" },
            { label: "A JOKE ONLY WE UNDERSTAND", val: "“Table for four, extra napkins please.”", k: "fkLaW1" },
            { label: "MOST UNEXPECTED MEMORY", val: "Missing the last ferry and finding the best gelateria.", k: "fkLaW2" },
            { label: "STILL MAKES US LAUGH", val: "Every single photo from that midnight walk.", k: "fkLaW3" },
          ].map((w) => (
            <div key={w.k} className="border-b border-[#CDC4CA] pb-0.5">
              <span className={`block text-[6px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>{w.label}</span>
              <p className={`font-serif text-[9.5px] italic ${inkPrimary}`}>
                <InlineText value={extra(w.k, w.val)} onCommit={setExtra(w.k)} canEdit={canEdit} placeholder="Write..." />
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ==================== 08 · PAGE 08 — SOMEWHERE, SOMEDAY ====================
  if (layout === "fk-dreams") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {renderRibbon(undefined, "bg-[#402F0E]")}

        <header className={`relative z-10 border-b border-[#CDC4CA] pb-2 pr-8`}>
          <div className="flex items-center justify-between">
            <span className={`text-[7px] font-semibold uppercase tracking-[0.18em] ${inkSub}`}>
              PAGE {pageNumStr} — THE SHARED DREAMS
            </span>
            <span className="inline-flex items-center gap-1 text-[7px] font-semibold uppercase tracking-[0.16em] text-[#B0966D]">
              {showRibbon && <Compass className="h-3 w-3" strokeWidth={1.5} />}
              FOLIO VIII · FUTURE ARCHIVE
            </span>
          </div>
          <div className="mt-1 flex items-end justify-between gap-2">
            <h2 className={`font-serif text-[23px] sm:text-[28px] font-normal uppercase leading-none ${inkPrimary}`}>
              <InlineText
                value={safeTitle || "SOMEWHERE, SOMEDAY"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="SOMEWHERE, SOMEDAY"
              />
            </h2>
            <span className={`hidden sm:inline font-serif text-[10.5px] italic ${inkSub}`}>
              “Coastlines not yet walked”
            </span>
          </div>
        </header>

        <section className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-3">
          {/* Left 7: Destination Photo + 3 Marginalia Notes + Reserved Future Frame */}
          <div className="col-span-7 flex flex-col justify-between gap-2">
            <div className="relative border border-[#CDC4CA] bg-[#FFFFFF] p-1">
              {renderPhotoSlot(0, "h-32 w-full", "bg-[#F2EDE5]")}
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between border border-[#CDC4CA] bg-[#FEF9F1]/90 px-2 py-0.5 text-[#231924]">
                <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em]">
                  <InlineText value={extra("fkDrF1", "FIG. 01 — AMALFI & LIGURIAN COAST")} onCommit={setExtra("fkDrF1")} canEdit={canEdit} placeholder="Destination" />
                </span>
                <span className="font-serif text-[8.5px] italic text-[#4B454A]">late september</span>
              </div>
            </div>

            {/* 3 Destination Marginalia Notes */}
            <div className="border border-[#CDC4CA] bg-[#F8F3EB] p-2 text-[#231924]">
              <div className="mb-1.5 flex items-center justify-between border-b border-[#CDC4CA] pb-0.5">
                <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em]">MARGINALIA &amp; DESTINATION NOTES</span>
                {showRibbon && <Leaf className="h-3 w-3 text-[#B0966D]" strokeWidth={1.5} />}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { tag: "NOTE 01", val: "Mornings in Lisbon, coffee on tiled steps.", rot: "-rotate-1", k: "fkDrN0" },
                  { tag: "NOTE 02", val: "Stone house in Mallorca for ten days.", rot: "rotate-1", k: "fkDrN1" },
                  { tag: "NOTE 03", val: "Night train through the Swiss Alps.", rot: "-rotate-1", k: "fkDrN2" },
                ].map((n) => (
                  <div key={n.k} className={`border border-[#CDC4CA] bg-[#FEF9F1] p-1.5 ${n.rot}`}>
                    <span className="block text-[6px] font-semibold uppercase tracking-[0.14em] text-[#B0966D]">{n.tag}</span>
                    <p className="mt-0.5 font-serif text-[9px] italic leading-snug text-[#231924]">
                      <InlineText value={extra(n.k, n.val)} onCommit={setExtra(n.k)} canEdit={canEdit} placeholder="Note..." />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reserved Future Photo Frame */}
            <div className="relative flex flex-1 flex-col items-center justify-center border border-[#CDC4CA] bg-[#F2EDE5] p-2 text-center text-[#231924]">
              {renderCornerMounts("border-[#B0966D]")}
              {renderPhotoSlot(2, "h-full min-h-[64px] w-full border border-dashed border-[#B0966D]/60", "bg-[#F8F3EB]")}
              <span className="mt-1 text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#231924]">
                RESERVED FOR OUR NEXT JOURNEY
              </span>
            </div>
          </div>

          {/* Right 5: Companion Photo + 4 Keepsake Dream Prompts */}
          <div className="col-span-5 flex flex-col justify-between gap-2">
            <div className="border border-[#CDC4CA] bg-[#FFFFFF] p-1">
              {renderPhotoSlot(1, "h-24 w-full", "bg-[#F2EDE5]")}
              <div className="mt-1 flex items-center justify-between text-[#4B454A]">
                <span className="text-[6px] font-semibold uppercase tracking-[0.14em]">FIG. 02 — THE COMPANIONS</span>
                <Leaf className="h-3 w-3 text-[#B0966D]" strokeWidth={1.5} />
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between border border-[#CDC4CA] bg-[#F8F3EB] p-2.5 text-[#1D1C17]">
              {[
                { label: "PLACES WE WANT TO VISIT", val: "Kyoto in November, Scottish Highlands, Puglia.", k: "fkDrW0", Icon: MapPin },
                { label: "THINGS TO EXPERIENCE", val: "Midnight swim & a long vineyard lunch.", k: "fkDrW1", Icon: Waves },
                { label: "A TRIP WE SHOULD PLAN", val: "Four days by train, no rigid itinerary.", k: "fkDrW2", Icon: Mail },
                { label: "A DREAM TO MAKE REAL", val: "A shared summer tradition every year.", k: "fkDrW3", Icon: Star },
              ].map(({ label, val, k, Icon }) => (
                <div key={k} className="border-b border-[#CDC4CA] pb-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[6px] font-semibold uppercase tracking-[0.12em] text-[#231924]">{label}</span>
                    {showRibbon && <Icon className="h-2.5 w-2.5 text-[#B0966D]" strokeWidth={1.5} />}
                  </div>
                  <p className="mt-0.5 font-hand text-[9.5px] leading-snug text-[#4B454A]">
                    <InlineText value={extra(k, val)} onCommit={setExtra(k)} canEdit={canEdit} placeholder="Write..." />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="relative z-10 flex items-center justify-between border-t border-[#CDC4CA] pt-1 text-[7px] font-semibold uppercase tracking-[0.16em]">
          <span className={inkSub}>THE HOURS WE KEEP — KEEPSAKE EDITION</span>
          <span className="text-[#B0966D]">08 / XII</span>
        </footer>
      </div>
    );
  }

  // ==================== 09 · PAGE 09 — A NOTE FOR YOU ====================
  if (layout === "fk-letter") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
      >
        {renderRibbon("IX")}

        <header className={`relative z-10 flex items-center justify-between border-b ${borderAccent} pb-1.5 pr-8`}>
          <span className={`text-[7px] font-semibold uppercase tracking-[0.18em] ${inkMuted}`}>
            PAGE {pageNumStr} — THE PERSONAL LETTER
          </span>
          <span className={`text-[7px] font-semibold uppercase tracking-[0.16em] ${inkSub}`}>
            FOLIO IX · KEEPSAKE EDITION
          </span>
        </header>

        <div className="relative z-10 mt-1.5 flex items-end justify-between">
          <div>
            <span className="inline-block border border-[#CDC4CA] bg-[#F8F3EB] px-2 py-0.5 text-[6px] font-semibold uppercase tracking-[0.16em] text-[#623C49]">
              PERSONAL CORRESPONDENCE
            </span>
            <h2 className={`mt-1 font-serif text-[24px] sm:text-[28px] font-normal uppercase leading-none ${inkPrimary}`}>
              <InlineText
                value={safeTitle || "A NOTE FOR YOU"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="A NOTE FOR YOU"
              />
            </h2>
          </div>
          {showRibbon && <Feather className="h-5 w-5 text-[#623C49]" strokeWidth={1.3} />}
        </div>

        <blockquote className="relative z-10 my-1.5 border-l-2 border-[#623C49] pl-2.5">
          <p className={`font-serif text-[14px] sm:text-[16px] italic leading-tight ${inkMuted}`}>
            <InlineText
              value={extra("fkLtQ", "“Some friendships become part of who we are.”")}
              onCommit={setExtra("fkLtQ")}
              canEdit={canEdit}
              placeholder="Quote..."
            />
          </p>
        </blockquote>

        {/* Folded Vellum Letter Sheet + Emotional Photo */}
        <section className="relative z-10 my-1 grid flex-1 grid-cols-12 items-stretch gap-3">
          <div className="col-span-8 relative flex flex-col justify-between border border-[#DFC296] bg-[#FFFFFF]/90 p-3 text-[#1D1C17] shadow-sm">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#CDC4CA]/50" />
            <div className="mb-1.5 flex items-center justify-between border-b border-[#CDC4CA]/60 pb-1">
              <span className="font-serif text-[13px] italic text-[#231924]">
                <InlineText value={extra("fkLtDear", "Dearest Friend,")} onCommit={setExtra("fkLtDear")} canEdit={canEdit} placeholder="Dearest Friend," />
              </span>
              <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#7C757A]">
                <InlineText value={extra("fkLtDate", pg.date || "AUTUMN 2026")} onCommit={setExtra("fkLtDate")} canEdit={canEdit} placeholder="Date" />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-1.5">
              {[
                { label: "01 · SOMETHING I HAVE ALWAYS WANTED TO SAY", val: "Thank you for making every ordinary day feel lighter.", k: "fkLtP0" },
                { label: "02 · THANK YOU FOR...", val: "Showing up with warm coffee and honest laughter.", k: "fkLtP1" },
                { label: "03 · ONE THING I HOPE YOU NEVER FORGET", val: "You always have a seat at our table.", k: "fkLtP2" },
                { label: "04 · A WISH FOR OUR FRIENDSHIP", val: "Many more long evenings and unhurried trips.", k: "fkLtP3" },
              ].map((p) => (
                <div key={p.k} className="border-b border-[#CDC4CA]/65 pb-1">
                  <span className="block text-[6px] font-semibold uppercase tracking-[0.14em] text-[#623C49]">
                    {p.label}
                  </span>
                  <p className="mt-0.5 font-hand text-[10px] leading-snug text-[#231924]">
                    <InlineText value={extra(p.k, p.val)} onCommit={setExtra(p.k)} canEdit={canEdit} placeholder="Write..." />
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2 flex items-end justify-between">
              <div>
                <span className="font-serif text-[11px] italic text-[#7C5360]">With all my love,</span>
                <div className="mt-0.5 w-28 border-b border-[#CDC4CA] font-hand text-[11px] text-[#231924]">
                  <InlineText value={extra("fkLtSign", "Always yours")} onCommit={setExtra("fkLtSign")} canEdit={canEdit} placeholder="Signature" />
                </div>
              </div>
              {showRibbon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#574421]/35 bg-[#DFC296] shadow-sm">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#574421]/40">
                    <span className="font-serif text-[11px] italic text-[#574421]">IX</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-between gap-2">
            <div className="relative flex flex-1 flex-col border border-[#CDC4CA] bg-[#F8F3EB] p-1.5">
              {renderCornerMounts("border-[#DFC296]")}
              {renderPhotoSlot(0, "flex-1 min-h-[140px] w-full", "bg-[#F2EDE5]")}
              <div className="mt-1 flex items-center justify-between text-[#4B454A]">
                <span className="text-[6px] font-semibold uppercase tracking-[0.14em]">PLATE 09 · MEMORY</span>
                <Heart className="h-3 w-3 text-[#7C5360]" strokeWidth={1.6} />
              </div>
            </div>
            <div className="border border-[#DFC296]/70 bg-[#F2EDE5]/85 p-2 text-[#1D1C17]">
              <span className="block text-[6px] font-semibold uppercase tracking-[0.14em] text-[#623C49]">
                ARCHIVAL NOTE
              </span>
              <p className="mt-0.5 text-[8.5px] leading-snug text-[#4B454A]">
                Written by hand on uncoated cotton vellum. Keep folded within the volume.
              </p>
            </div>
          </div>
        </section>

        <footer className="relative z-10 mt-1 flex items-center justify-between border-t border-[#CDC4CA]/70 pt-1 text-[7px] font-semibold uppercase tracking-[0.16em]">
          <span className={inkSub}>THE HOURS WE KEEP</span>
          <span className={inkMuted}>SEALED IN MEMORY · 09</span>
        </footer>
      </div>
    );
  }

  // ==================== 10 · PAGE 10 — ALWAYS, IN SOME WAY (CLOSING CHAPTER) ====================
  return (
    <div
      style={{ backgroundColor: customPaperBg || "#FEF9F1", ...PAPER_GRAIN }}
      className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${inkPrimary} ${pad}`}
    >
      {renderRibbon(undefined, "bg-[#392E39]")}

      <header className={`relative z-10 border-b ${borderAccent} pb-2 pr-8`}>
        <div className="flex items-center justify-between">
          <span className={`text-[7px] font-semibold uppercase tracking-[0.18em] ${inkSub}`}>
            PAGE {pageNumStr} — THE CLOSING CHAPTER
          </span>
          <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#B0966D]">
            ARCHIVE NO. X
          </span>
        </div>
        <div className="mt-1 flex items-end justify-between gap-2">
          <h2 className={`font-serif text-[23px] sm:text-[27px] font-normal uppercase leading-none ${inkPrimary}`}>
            <InlineText
              value={safeTitle || "ALWAYS, IN SOME WAY"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="ALWAYS, IN SOME WAY"
            />
          </h2>
          {showRibbon && (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DFC296] bg-[#F8F3EB] font-serif text-[11px] italic text-[#231924]">
              <InlineText value={extra("fkClMono", "A&F")} onCommit={setExtra("fkClMono")} canEdit={canEdit} placeholder="A&F" />
            </div>
          )}
        </div>
      </header>

      <section className="relative z-10 my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
        {/* Left 7: Tall Arch-Cropped Finale Photo + Closing Quote */}
        <div className="col-span-7 flex flex-col justify-between gap-2">
          <div className="relative flex flex-1 flex-col rounded-t-full border border-[#DFC296] bg-[#F8F3EB] p-1.5">
            {renderPhotoSlot(0, "flex-1 min-h-[180px] w-full rounded-t-full", "bg-[#F2EDE5]")}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between border border-[#DFC296] bg-[#FEF9F1]/90 px-2.5 py-1 text-[#231924]">
              <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em]">
                <InlineText value={extra("fkClFig", "FIG. X — THE GATHERING")} onCommit={setExtra("fkClFig")} canEdit={canEdit} placeholder="FIG. X" />
              </span>
              <span className="font-serif text-[8.5px] italic text-[#4B454A]">Unhurried</span>
            </div>
          </div>

          <blockquote className="border-l-2 border-[#DFC296] pl-2.5">
            <p className={`font-serif text-[12px] italic leading-snug ${inkPrimary}`}>
              <InlineText
                value={extra("fkClQ", "“Some moments pass. The people who made them stay.”")}
                onCommit={setExtra("fkClQ")}
                canEdit={canEdit}
                placeholder="Closing quote..."
              />
            </p>
          </blockquote>
        </div>

        {/* Right 5: Keepsake Print Frame + 3 Closing Prompts */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          <div className="relative flex flex-col items-center justify-center border border-[#CDC4CA] bg-[#F8F3EB] p-2 text-center text-[#231924]">
            {renderCornerMounts("border-[#B0966D]")}
            {renderPhotoSlot(1, "h-24 w-full border border-dashed border-[#B0966D]/65", "bg-[#F2EDE5]")}
            <span className="mt-1 text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#4B454A]">
              AFFIX A KEEPSAKE PRINT
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-1.5">
            {[
              { label: "FAVORITE THING ABOUT US", val: "How effortlessly time passes together.", k: "fkClW0" },
              { label: "MEMORY TO KEEP FOREVER", val: "Long summer evenings around the table.", k: "fkClW1" },
              { label: "DO TOGETHER NEXT", val: "Pack our bags for the coast next autumn.", k: "fkClW2" },
            ].map((w) => (
              <div key={w.k} className="border-b border-[#DFC296] pb-1">
                <span className={`block text-[6px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                  {w.label}
                </span>
                <p className={`mt-0.5 font-hand text-[10px] leading-snug ${inkPrimary}`}>
                  <InlineText value={extra(w.k, w.val)} onCommit={setExtra(w.k)} canEdit={canEdit} placeholder="Write..." />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className={`relative z-10 flex items-center justify-between border-t ${borderAccent} pt-1.5`}>
        <span className={`inline-flex items-center gap-1.5 text-[7px] font-semibold uppercase tracking-[0.16em] ${inkSub}`}>
          {showRibbon && <Leaf className="h-3.5 w-3.5 text-[#B0966D]" strokeWidth={1.4} />}
          THE HOURS WE KEEP
        </span>
        <div className="flex items-center gap-2">
          <span className={`text-[7px] font-semibold uppercase tracking-[0.16em] ${inkSub}`}>FOLIO X / X</span>
          {showRibbon && (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7C5360] text-[7.5px] font-semibold text-[#FEF9F1] shadow-xs">
              X
            </span>
          )}
        </div>
      </footer>
    </div>
  );
}
