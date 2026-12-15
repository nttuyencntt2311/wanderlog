"use client";

import type React from "react";
import { Compass, ImagePlus, MapPin, PawPrint, Stamp, Ticket } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  PET_POSTCARDS_PAPERS,
  getPetPostcardsLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const AIRMAIL_STRIPE_BG =
  "repeating-linear-gradient(-45deg, #B95D49 0px, #B95D49 9px, #FAF4E8 9px, #FAF4E8 16px, #263B52 16px, #263B52 25px, #FAF4E8 25px, #FAF4E8 32px)";

const LINED_LETTER_STYLE: React.CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(38, 59, 82, 0.14) 28px)",
  lineHeight: "28px",
};

export function renderPetPostcardsPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    authorName,
    canEdit,
    onSelectPage,
    photoMap,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;

  const layout = getPetPostcardsLayout(pg, pageIndex);
  const paperId = pg.extras?.ppPaper || "aged";
  const paperMeta =
    PET_POSTCARDS_PAPERS.find((p) => p.id === paperId) || PET_POSTCARDS_PAPERS[0];
  const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-10";
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  // Default tactile paper cadence across the 10 distinct pages
  const defaultLayoutBg =
    layout === "pp-postcards"
      ? "#DFC9A6"
      : layout === "pp-tickets" || layout === "pp-explorer"
      ? "#F1E7D3"
      : "#FAF4E8";
  const resolvedBg = paperId === "aged" ? defaultLayoutBg : paperMeta.bg;
  const isDarkBg = resolvedBg.toLowerCase() === "#263b52";

  const openPicker = (e: React.MouseEvent, slotIdx: number) => {
    e.stopPropagation();
    if (!canEdit) return;
    onSelectPage(pg.id);
    setPhotoTarget({ pageIndex, slotIndex: slotIdx });
    setOpenPopover("photo");
  };

  const renderSlot = (
    slotIdx: number,
    sizeCls: string,
    _placeholderLabel = "Chọn ảnh",
    extraClass = ""
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(e, slotIdx)}
        className={`group relative overflow-hidden bg-[#E5D8C1] ${sizeCls} ${extraClass} ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {photo ? (
          <>
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Paws & Postcards ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(
                pg,
                photo.photoId
              )} transition duration-500 group-hover:scale-[1.03]`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/25">
                <span className="rounded-full bg-[#263B52]/85 px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider text-[#FAF4E8] opacity-0 transition group-hover:opacity-100">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-1 text-[#7D6A54]">
            <ImagePlus className="h-4 w-4 opacity-70" />
            <span className="font-mono-meta text-[8.5px] uppercase tracking-[0.14em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderPostmarkSvg = (color = "#B95D49") => (
    <svg
      className="h-6 w-14 shrink-0 opacity-65"
      viewBox="0 0 64 24"
      fill="none"
      stroke={color}
      strokeWidth="1.3"
      aria-hidden="true"
    >
      <path d="M2 6c6-3 12 3 18 0s12 3 18 0 12 3 22 0" />
      <path d="M2 12c6-3 12 3 18 0s12 3 18 0 12 3 22 0" />
      <path d="M2 18c6-3 12 3 18 0s12 3 18 0 12 3 22 0" />
    </svg>
  );

  /* ========================================================= */
  /* PAGE 01: THE TRAVEL POSTCARD (AIRMAIL COVER)              */
  /* ========================================================= */
  if (layout === "pp-cover") {
    return (
      <div className="flex flex-1 h-full w-full flex-col p-2.5 sm:p-3" style={{ background: AIRMAIL_STRIPE_BG }}>
        <div className={`flex flex-1 flex-col justify-between gap-5 bg-[#FAF4E8] text-[#263B52] ${padCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBB89D] pb-3.5">
            <div className="min-w-0">
              <InlineText
                value={pg.extras?.ppEyebrow || `PAR AVION · BY AIR MAIL · PAGE ${numStr} / 10`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppEyebrow", v)}
                className="block font-mono-meta text-[9.5px] uppercase tracking-[0.2em] text-[#B95D49]"
              />
              <InlineText
                as="h1"
                value={customTitle || "PAWS & POSTCARDS"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`mt-1 block font-headline font-bold uppercase leading-[0.98] tracking-tight text-[#263B52] ${
                  isSpreadHalf ? "text-[30px] sm:text-[36px]" : "text-[36px] sm:text-[46px]"
                }`}
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:block">{renderPostmarkSvg("#B95D49")}</div>
              <div className="flex h-16 w-16 rotate-6 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#B95D49] text-center font-mono-meta text-[8.5px] font-semibold leading-tight text-[#B95D49]">
                <InlineText
                  value={pg.extras?.ppStampCity || "DA LAT"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppStampCity", v)}
                />
                <InlineText
                  value={pg.extras?.ppStampDate || "15 FEB"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppStampDate", v)}
                />
                <span>2026</span>
              </div>
            </div>
          </div>

          <div className="my-auto border border-[#CBB89D] bg-white p-2 shadow-[0_12px_28px_-12px_rgba(38,59,82,0.22)]">
            {renderSlot(
              0,
              isSpreadHalf ? "aspect-[16/11] w-full" : "aspect-[16/10] w-full",
              "Ảnh bưu thiếp bìa"
            )}
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-dashed border-[#CBB89D] pt-3">
            <InlineText
              value={pg.extras?.ppGreeting || "“Greetings from our little adventure.”"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "ppGreeting", v)}
              className="font-handwriting text-[22px] sm:text-[26px] text-[#B95D49]"
            />
            <InlineText
              value={pg.extras?.ppDest || "DESTINATION: HIGHLANDS & COAST"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "ppDest", v)}
              className="font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#263B52]"
            />
          </div>
        </div>
      </div>
    );
  }

  /* ========================================================= */
  /* PAGE 02: PASSPORT TO PAWS (PET PASSPORT SPREAD)           */
  /* ========================================================= */
  if (layout === "pp-passport") {
    return (
      <div className="grid h-full w-full flex-1 grid-cols-12 overflow-hidden bg-[#FAF4E8] text-[#263B52]">
        <div className="col-span-12 sm:col-span-5 flex flex-col items-center justify-between gap-6 bg-[#263B52] p-6 sm:p-8 text-center text-[#FAF4E8]">
          <span className="font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#FAF4E8]/75">
            PET TRAVELER · OFFICIAL LOG
          </span>

          <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#B99B76] bg-[#FAF4E8]/5">
            <PawPrint className="h-11 w-11 text-[#DFC9A6]" />
          </div>

          <div className="space-y-1.5">
            <InlineText
              as="h2"
              value={customTitle || "PASSPORT"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-headline text-[26px] sm:text-[30px] font-bold uppercase tracking-[0.12em] text-[#FAF4E8]"
            />
            <InlineText
              value={pg.extras?.ppPassSub || "TO PAWS & PLACES"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "ppPassSub", v)}
              className="block font-mono-meta text-[9.5px] uppercase tracking-[0.2em] text-[#DFC9A6]"
            />
          </div>

          <div className="w-full border-t border-[#FAF4E8]/20 pt-3 font-mono-meta text-[9px] tracking-[0.2em] text-[#FAF4E8]/70">
            <InlineText
              value={pg.extras?.ppPassNo || "NO. WL-PET-0482"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "ppPassNo", v)}
            />
          </div>
        </div>

        <div className="col-span-12 sm:col-span-7 flex flex-col justify-between gap-5 bg-[#FAF4E8] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#CBB89D] pb-2.5 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#B95D49]">
            <span>PAGE {numStr} · IDENTIFICATION</span>
            <span>ISSUED 2026</span>
          </div>

          <div className="grid grid-cols-12 items-start gap-4 sm:gap-5">
            <div className="col-span-5 border border-[#CBB89D] bg-white p-1.5 shadow-sm">
              {renderSlot(0, "aspect-[3/4] w-full", "Ảnh hộ chiếu")}
            </div>

            <dl className="col-span-7 space-y-2.5 font-mono-meta text-[10px]">
              <div>
                <dt className="text-[8.5px] uppercase tracking-wider text-[#B95D49]">
                  SURNAME / NAME
                </dt>
                <dd className="font-headline text-[20px] font-bold text-[#263B52]">
                  <InlineText
                    value={pg.extras?.ppPetName || "MƯỚP"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "ppPetName", v)}
                  />
                </dd>
              </div>
              <div>
                <dt className="text-[8.5px] uppercase tracking-wider text-[#B95D49]">BREED</dt>
                <dd className="text-[12px] font-sans text-[#263B52]">
                  <InlineText
                    value={pg.extras?.ppBreed || "Domestic Tabby"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "ppBreed", v)}
                  />
                </dd>
              </div>
              <div>
                <dt className="text-[8.5px] uppercase tracking-wider text-[#B95D49]">
                  DATE OF BIRTH
                </dt>
                <dd className="text-[12px] font-sans text-[#263B52]">
                  <InlineText
                    value={pg.extras?.ppDob || "14 OCT 2023"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "ppDob", v)}
                  />
                </dd>
              </div>
              <div>
                <dt className="text-[8.5px] uppercase tracking-wider text-[#B95D49]">
                  COMPANION ID
                </dt>
                <dd className="text-[11px] text-[#263B52]">
                  <InlineText
                    value={pg.extras?.ppIdCode || "WL-2026-0482"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "ppIdCode", v)}
                  />
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-3 border-t border-dashed border-[#CBB89D] pt-4">
            <div className="flex flex-wrap gap-2.5">
              {[
                { k: "ppVisa1", def: "ENTRY · ĐÀ LẠT", cls: "border-[#B95D49] text-[#B95D49] -rotate-2" },
                { k: "ppVisa2", def: "ENTRY · HỘI AN", cls: "border-[#263B52] text-[#263B52] rotate-2" },
                { k: "ppVisa3", def: "ENTRY · PHÚ YÊN", cls: "border-[#9CAEBB] text-[#263B52] -rotate-1" },
              ].map((v) => (
                <span
                  key={v.k}
                  className={`inline-flex items-center gap-1 rounded-full border-2 border-dashed px-2.5 py-1 font-mono-meta text-[9px] font-semibold uppercase ${v.cls}`}
                >
                  <Stamp className="h-3 w-3 opacity-75" />
                  <InlineText
                    value={pg.extras?.[v.k] || v.def}
                    canEdit={canEdit}
                    onCommit={(val) => updatePageExtra(pageIndex, v.k, val)}
                  />
                </span>
              ))}
            </div>
            <div className="font-mono-meta text-[8.5px] tracking-[0.22em] text-[#9CAEBB]">
              P&lt;VNM&lt;&lt;MUOP&lt;&lt;COMPANION&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;0482
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ========================================================= */
  /* PAGE 10: RETURN ADDRESS: HOME (POSTCARD BACK CLOSING)     */
  /* ========================================================= */
  if (layout === "pp-home") {
    return (
      <div className="flex flex-1 h-full w-full flex-col p-2.5 sm:p-3" style={{ background: AIRMAIL_STRIPE_BG }}>
        <div className={`flex flex-1 flex-col justify-between gap-6 bg-[#FAF4E8] text-[#263B52] ${padCls}`}>
          <div className="border border-[#CBB89D] bg-white p-2 shadow-sm">
            {renderSlot(
              0,
              isSpreadHalf ? "aspect-[16/9] w-full" : "aspect-[16/8.5] w-full",
              "Ảnh trở về nhà"
            )}
          </div>

          <div className="my-auto grid grid-cols-12 gap-5 border-t border-[#CBB89D] pt-5">
            <div className="col-span-12 sm:col-span-7 flex flex-col justify-between space-y-3 sm:border-r sm:border-[#CBB89D] sm:pr-5">
              <span className="font-mono-meta text-[9.5px] uppercase tracking-[0.2em] text-[#B95D49]">
                PAGE {numStr} / 10 · CLOSING POSTCARD
              </span>
              <InlineText
                as="h2"
                value={customTitle || "“Every journey leads back to you.”"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-handwriting text-[28px] sm:text-[34px] leading-snug text-[#263B52]"
              />
              <InlineText
                value={
                  pg.story ||
                  "No matter how far the road stretches, home is always the quiet corner where your paws rest."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="block text-[12px] leading-relaxed text-[#263B52]/80"
              />
            </div>

            <div className="col-span-12 sm:col-span-5 flex flex-col justify-between space-y-3 font-mono-meta text-[10px]">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[9px] uppercase tracking-wider text-[#B95D49]">
                  RETURN ADDRESS:
                </span>
                <span className="shrink-0 border-2 border-dashed border-[#B95D49] px-2 py-1 text-[8.5px] font-bold text-[#B95D49]">
                  HOME · 2026
                </span>
              </div>
              <div className="space-y-2.5">
                <InlineText
                  value={pg.extras?.ppAddr1 || `${authorName || "MƯỚP & MINH ANH"}`}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppAddr1", v)}
                  className="block border-b border-[#CBB89D] pb-1.5 uppercase"
                />
                <InlineText
                  value={pg.extras?.ppAddr2 || "THE SUNLIT LIVING ROOM"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppAddr2", v)}
                  className="block border-b border-[#CBB89D] pb-1.5 uppercase"
                />
                <InlineText
                  value={pg.extras?.ppAddr3 || "ALWAYS & FOREVER"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppAddr3", v)}
                  className="block border-b border-[#CBB89D] pb-1.5 uppercase text-[#B95D49]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inkMain = isDarkBg ? "text-[#FAF4E8]" : "text-[#263B52]";
  const borderCol = isDarkBg ? "border-white/20" : "border-[#CBB89D]";

  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between gap-5 ${inkMain} ${padCls}`}
      style={{ backgroundColor: resolvedBg }}
    >
      {/* ========================================================= */}
      {/* PAGE 03: POSTCARDS FROM EVERYWHERE (3 DISTINCT CARDS)     */}
      {/* ========================================================= */}
      {layout === "pp-postcards" && (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <InlineText
              as="h2"
              value={customTitle || "Postcards From Everywhere"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-headline text-[26px] sm:text-[30px] font-bold leading-tight"
            />
            <span className="font-mono-meta text-[9.5px] uppercase tracking-[0.18em] text-[#B95D49]">
              PAGE {numStr} · 3 DESTINATIONS
            </span>
          </div>

          <div className="my-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 items-start py-1">
            {/* Postcard 1 */}
            <div className="-rotate-2 space-y-2.5 border border-[#CBB89D] bg-[#FAF4E8] p-3 text-[#263B52] shadow-[0_14px_26px_-12px_rgba(38,59,82,0.22)]">
              <div className="flex items-center justify-between font-mono-meta text-[8.5px] text-[#B95D49]">
                <InlineText
                  value={pg.extras?.ppCard1Place || "ĐÀ LẠT · 1.500M"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppCard1Place", v)}
                />
                <span className="border border-dashed border-[#B95D49] px-1">50c</span>
              </div>
              {renderSlot(0, "aspect-[4/3] w-full", "Bưu thiếp 1")}
              <InlineText
                value={pg.extras?.ppCard1Msg || "Pine needles & chilly morning walks."}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppCard1Msg", v)}
                className="block font-handwriting text-[17px] leading-snug text-[#263B52]"
              />
            </div>

            {/* Postcard 2 (dropped & tilted opposite, blue header) */}
            <div className="rotate-2 sm:mt-6 space-y-2.5 border border-[#9CAEBB] bg-[#FAF4E8] p-3 text-[#263B52] shadow-[0_14px_26px_-12px_rgba(38,59,82,0.22)]">
              <div className="flex items-center justify-between bg-[#263B52] px-2 py-1 font-mono-meta text-[8px] uppercase tracking-wider text-[#FAF4E8]">
                <InlineText
                  value={pg.extras?.ppCard2Place || "HỘI AN · LANTERN TOWN"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppCard2Place", v)}
                />
                <span>AIR</span>
              </div>
              {renderSlot(1, "aspect-[4/3] w-full", "Bưu thiếp 2")}
              <InlineText
                value={pg.extras?.ppCard2Msg || "Warm golden lanterns by the river."}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppCard2Msg", v)}
                className="block font-handwriting text-[17px] leading-snug text-[#B95D49]"
              />
            </div>

            {/* Postcard 3 (aged paper & dashed stamp corner) */}
            <div className="-rotate-1 sm:mt-2 space-y-2.5 border-2 border-dashed border-[#B99B76] bg-[#F1E7D3] p-3 text-[#263B52] shadow-[0_14px_26px_-12px_rgba(38,59,82,0.22)]">
              {renderSlot(2, "aspect-[4/3] w-full", "Bưu thiếp 3")}
              <div className="flex items-center justify-between border-t border-[#CBB89D] pt-1.5 font-mono-meta text-[8.5px] text-[#263B52]">
                <InlineText
                  value={pg.extras?.ppCard3Place || "PHÚ YÊN · COAST"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppCard3Place", v)}
                />
                <span className="text-[#B95D49]">POSTMARK</span>
              </div>
              <InlineText
                value={pg.extras?.ppCard3Msg || "Ocean breeze and basalt cliffs."}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppCard3Msg", v)}
                className="block font-handwriting text-[17px] leading-snug text-[#263B52]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#263B52]/80">
            <span>COLLECTED ON THE ROAD</span>
            <span>PAWS &amp; POSTCARDS</span>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 04: OUR LITTLE ROAD TRIP (ROUTE MAP + SCRAPBOOK)     */}
      {/* ========================================================= */}
      {layout === "pp-roadtrip" && (
        <>
          <div className={`flex flex-wrap items-end justify-between gap-2 border-b ${borderCol} pb-3`}>
            <div>
              <InlineText
                value={pg.extras?.ppRouteMeta || `PAGE ${numStr} · ROUTE LOG · 112 KM`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppRouteMeta", v)}
                className="block font-mono-meta text-[9.5px] uppercase tracking-[0.18em] text-[#B95D49]"
              />
              <InlineText
                as="h2"
                value={customTitle || "Our Little Road Trip"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-headline text-[26px] sm:text-[30px] font-bold leading-tight"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-meta text-[9.5px] uppercase text-[#263B52]">
              <Compass className="h-3.5 w-3.5 text-[#B95D49]" />
              STOP 01 → STOP 03
            </span>
          </div>

          {/* Illustrated Road Route Strip */}
          <div className="relative overflow-hidden border border-[#CBB89D] bg-[#F1E7D3] px-4 py-3 text-[#263B52]">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              viewBox="0 0 600 60"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 38 C140 10, 220 52, 320 26 S480 48, 590 22"
                stroke="#B95D49"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
            </svg>
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono-meta text-[9.5px] font-semibold">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[#B95D49]" />
                <InlineText
                  value={pg.extras?.ppStop1 || "KM 00 · HOME"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppStop1", v)}
                />
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[#263B52]" />
                <InlineText
                  value={pg.extras?.ppStop2 || "KM 48 · PINE PASS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppStop2", v)}
                />
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[#B95D49]" />
                <InlineText
                  value={pg.extras?.ppStop3 || "KM 112 · TEA HILLS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppStop3", v)}
                />
              </span>
            </div>
          </div>

          <div className="my-auto grid grid-cols-12 items-start gap-4 sm:gap-5">
            <div className="col-span-12 sm:col-span-8 space-y-2">
              <div className="border border-[#CBB89D] bg-white p-1.5 shadow-sm">
                {renderSlot(0, "aspect-[16/10] w-full", "Ảnh chặng đường chính")}
              </div>
              <InlineText
                value={pg.story || "First rest stop along the sunlit valley road."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="block font-handwriting text-[19px] text-[#B95D49]"
              />
            </div>

            <div className="col-span-12 sm:col-span-4 space-y-3.5">
              <div className="border border-[#CBB89D] bg-white p-1.5 shadow-sm">
                {renderSlot(1, "aspect-[4/3] w-full", "Ảnh trạm dừng")}
              </div>
              <div className="space-y-1 border-2 border-dashed border-[#B99B76] bg-[#DFC9A6] p-3 font-mono-meta text-[9.5px] text-[#263B52]">
                <span className="block font-bold text-[#964130]">TRIP SUMMARY</span>
                <InlineText
                  value={pg.extras?.ppTripDate || "DATE: 16 FEB 2026"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppTripDate", v)}
                  className="block"
                />
                <InlineText
                  value={pg.extras?.ppTripDist || "DISTANCE: 112.4 KM"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppTripDist", v)}
                  className="block"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 05: TICKET TO ADVENTURE (LAYERED TRANSIT STUBS)      */}
      {/* ========================================================= */}
      {layout === "pp-tickets" && (
        <>
          <div className="flex items-baseline justify-between gap-2">
            <InlineText
              as="h2"
              value={customTitle || "Ticket To Adventure"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-headline text-[26px] sm:text-[30px] font-bold"
            />
            <span className="inline-flex items-center gap-1 font-mono-meta text-[9.5px] uppercase text-[#B95D49]">
              <Ticket className="h-3.5 w-3.5" />
              PAGE {numStr} · TRANSIT STUBS
            </span>
          </div>

          <div className="my-auto space-y-4">
            {/* Ticket 1: Heritage Rail */}
            <div className="grid grid-cols-12 items-center gap-3.5 border-2 border-dashed border-[#B99B76] bg-[#FAF4E8] p-3.5 text-[#263B52] shadow-md">
              <div className="col-span-4 sm:col-span-3">
                {renderSlot(0, "aspect-[4/3] w-full", "Ảnh vé tàu")}
              </div>
              <div className="col-span-8 sm:col-span-6 space-y-0.5">
                <span className="block font-mono-meta text-[8.5px] font-semibold uppercase text-[#B95D49]">
                  HERITAGE RAIL · NO. 004821
                </span>
                <InlineText
                  value={pg.extras?.ppTkt1Route || "DA LAT → TRAI MAT"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppTkt1Route", v)}
                  className="block font-headline text-[18px] font-bold"
                />
                <InlineText
                  value={pg.extras?.ppTkt1Sub || "Pet carrier seat 04A · Window view"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppTkt1Sub", v)}
                  className="block text-[11.5px] opacity-80"
                />
              </div>
              <div className="col-span-12 sm:col-span-3 sm:border-l sm:border-dashed sm:border-[#CBB89D] sm:pl-3 font-mono-meta text-[9.5px] space-y-0.5">
                <div>DEP: 14:15</div>
                <div>ARR: 14:40</div>
                <div className="font-semibold text-[#B95D49]">15 FEB 2026</div>
              </div>
            </div>

            {/* Ticket 2: Valley Express (Kraft & slight tilt) */}
            <div className="rotate-1 grid grid-cols-12 items-center gap-3.5 border-2 border-dashed border-[#263B52]/50 bg-[#DFC9A6] p-3.5 text-[#263B52] shadow-md">
              <div className="col-span-4 sm:col-span-3">
                {renderSlot(1, "aspect-[4/3] w-full", "Ảnh vé xe")}
              </div>
              <div className="col-span-8 sm:col-span-6 space-y-0.5">
                <span className="block font-mono-meta text-[8.5px] font-semibold uppercase text-[#263B52]">
                  VALLEY EXPRESS · NO. 009104
                </span>
                <InlineText
                  value={pg.extras?.ppTkt2Route || "PINE RIDGE → LAKE"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppTkt2Route", v)}
                  className="block font-headline text-[18px] font-bold"
                />
                <InlineText
                  value={pg.extras?.ppTkt2Sub || "One passenger + one sleepy tabby"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppTkt2Sub", v)}
                  className="block text-[11.5px] opacity-85"
                />
              </div>
              <div className="col-span-12 sm:col-span-3 sm:border-l sm:border-dashed sm:border-[#263B52]/40 sm:pl-3 font-mono-meta text-[9.5px] space-y-0.5">
                <div>DEP: 07:30</div>
                <div>ARR: 08:15</div>
                <div className="font-semibold text-[#964130]">16 FEB 2026</div>
              </div>
            </div>

            {/* Ticket 3: Compact Coastal Pass */}
            <div className="-rotate-1 grid grid-cols-12 items-center gap-3.5 border border-[#9CAEBB] bg-[#263B52] p-3 text-[#FAF4E8] shadow-md">
              <div className="col-span-3">
                {renderSlot(2, "aspect-[4/3] w-full", "Ảnh vé biển")}
              </div>
              <div className="col-span-6 space-y-0.5">
                <span className="block font-mono-meta text-[8.5px] uppercase text-[#DFC9A6]">
                  COASTAL FERRY · PASS #310
                </span>
                <InlineText
                  value={pg.extras?.ppTkt3Route || "HARBOR → BASALT CLIFFS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppTkt3Route", v)}
                  className="block font-headline text-[16px] font-bold text-[#FAF4E8]"
                />
              </div>
              <div className="col-span-3 text-right font-mono-meta text-[9px] text-[#DFC9A6]">
                ADMIT TWO
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 06: STAMP COLLECTION (6 PERFORATED POSTAGE STAMPS)   */}
      {/* ========================================================= */}
      {layout === "pp-stamps" && (
        <>
          <div className="space-y-0.5 text-center">
            <span className="block font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#B95D49]">
              PAGE {numStr} · PHILATELIC ARCHIVE
            </span>
            <InlineText
              as="h2"
              value={customTitle || "Stamp Collection"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-headline text-[26px] sm:text-[30px] font-bold"
            />
          </div>

          <div className="my-auto grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { slot: 0, labelKey: "ppSt1", labelDef: "HIGHLANDS", price: "50c" },
              { slot: 1, labelKey: "ppSt2", labelDef: "PAW PRINT", price: "75c" },
              { slot: 2, labelKey: "ppSt3", labelDef: "AMBER", price: "$1.00" },
              { slot: 3, labelKey: "ppSt4", labelDef: "PLAYTIME", price: "$1.25" },
              { slot: 4, labelKey: "ppSt5", labelDef: "NOON NAP", price: "$1.50" },
              { slot: 5, labelKey: "ppSt6", labelDef: "SUNBEAM", price: "$2.00" },
            ].map((st) => (
              <div
                key={st.slot}
                className="relative space-y-1.5 border-[3px] border-dashed border-[#B99B76] bg-[#FAF4E8] p-2 text-[#263B52] shadow-xs"
              >
                {renderSlot(st.slot, "aspect-[4/3] w-full", `Tem ${st.slot + 1}`)}
                <div className="flex items-center justify-between font-mono-meta text-[9px] font-semibold">
                  <InlineText
                    value={pg.extras?.[st.labelKey] || st.labelDef}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, st.labelKey, v)}
                  />
                  <span className="text-[#B95D49]">{st.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#263B52]/75">
            <span>LIMITED EDITION PET POSTAGE</span>
            <span>SERIES 2026</span>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 07: A LETTER TO MY BEST FRIEND (LINED STATIONERY)    */}
      {/* ========================================================= */}
      {layout === "pp-letter" && (
        <div className="grid flex-1 grid-cols-12 items-center gap-5 sm:gap-7">
          <div className="col-span-12 sm:col-span-5 space-y-4">
            <div className="-rotate-2 border border-[#CBB89D] bg-white p-2.5 shadow-md">
              {renderSlot(0, "aspect-[3/4] w-full", "Ảnh người bạn nhỏ")}
            </div>
            <div className="border border-[#CBB89D] bg-[#DFC9A6] p-3.5 font-mono-meta text-[9.5px] text-[#263B52]">
              <InlineText
                value={pg.extras?.ppLetTo || "TO: MY BEST FRIEND MƯỚP"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppLetTo", v)}
                className="block font-semibold"
              />
              <InlineText
                value={pg.extras?.ppLetFrom || "FROM: ALWAYS YOURS"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppLetFrom", v)}
                className="mt-0.5 block text-[#964130]"
              />
            </div>
          </div>

          <div
            className="col-span-12 sm:col-span-7 flex flex-col justify-between space-y-4 border border-[#CBB89D] bg-[#F1E7D3] p-5 sm:p-6 text-[#263B52]"
            style={LINED_LETTER_STYLE}
          >
            <div className="flex items-center justify-between">
              <InlineText
                value={pg.extras?.ppLetDate || `PAGE ${numStr} · DECEMBER 2026`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppLetDate", v)}
                className="font-mono-meta text-[9.5px] uppercase text-[#B95D49]"
              />
              <span className="border border-[#B95D49] px-2 py-0.5 font-mono-meta text-[8.5px] font-semibold text-[#B95D49]">
                AIR MAIL
              </span>
            </div>

            <div className="space-y-3">
              <InlineText
                as="h2"
                value={customTitle || "Dear Mướp,"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-handwriting text-[28px] text-[#263B52]"
              />
              <InlineText
                as="p"
                value={
                  pg.story ||
                  "Thank you for riding quietly beside me on every long road, sleeping on my maps, and making every unfamiliar room feel like home the moment you curl up by the window."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="block font-handwriting text-[21px] leading-[28px] text-[#263B52]"
              />
            </div>

            <InlineText
              value={pg.extras?.ppLetSign || `With all my love, ${authorName || "Minh Anh"}`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "ppLetSign", v)}
              className="block pt-2 font-handwriting text-[22px] text-[#B95D49]"
            />
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* PAGE 08: THE LITTLE EXPLORER (DYNAMIC ADVENTURE COLLAGE)  */}
      {/* ========================================================= */}
      {layout === "pp-explorer" && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="block font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#B95D49]">
                PAGE {numStr} · FIELD SCRAPBOOK
              </span>
              <InlineText
                as="h2"
                value={customTitle || "The Little Explorer"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-headline text-[26px] sm:text-[30px] font-bold leading-tight"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#263B52] px-3 py-1 font-mono-meta text-[9px] uppercase tracking-wider text-[#FAF4E8]">
              <PawPrint className="h-3 w-3 text-[#DFC9A6]" />
              PAW TRAIL LOGGED
            </span>
          </div>

          <div className="my-auto grid grid-cols-12 items-center gap-4">
            <div className="col-span-12 sm:col-span-4 -rotate-2 border border-[#CBB89D] bg-[#FAF4E8] p-2.5 text-[#263B52] shadow-md">
              {renderSlot(0, "aspect-[3/4] w-full", "Khám phá 1")}
              <InlineText
                value={pg.extras?.ppExp1 || "climbing everything!"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppExp1", v)}
                className="mt-2 block font-handwriting text-[18px]"
              />
            </div>

            <div className="col-span-6 sm:col-span-4 space-y-3.5">
              <div className="rotate-1 border border-[#CBB89D] bg-[#FAF4E8] p-2 text-[#263B52] shadow-md">
                {renderSlot(1, "aspect-[4/3] w-full", "Khám phá 2")}
                <InlineText
                  value={pg.extras?.ppExp2 || "STATION PLATFORM"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppExp2", v)}
                  className="mt-1.5 block font-mono-meta text-[8.5px] font-semibold text-[#B95D49]"
                />
              </div>
              <div className="-rotate-1 border border-[#CBB89D] bg-[#FAF4E8] p-2 text-[#263B52] shadow-md">
                {renderSlot(2, "aspect-[4/3] w-full", "Khám phá 3")}
                <InlineText
                  value={pg.extras?.ppExp3 || "DUSTY PAWS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppExp3", v)}
                  className="mt-1.5 block font-mono-meta text-[8.5px] font-semibold text-[#263B52]"
                />
              </div>
            </div>

            <div className="col-span-6 sm:col-span-4 rotate-2 border border-[#B99B76] bg-[#DFC9A6] p-2.5 text-[#263B52] shadow-md">
              {renderSlot(3, "aspect-[3/4] w-full", "Khám phá 4")}
              <InlineText
                value={pg.extras?.ppExp4 || "mountain breeze · 23.27° N"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "ppExp4", v)}
                className="mt-2 block font-handwriting text-[17px]"
              />
            </div>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 09: MEMORIES IN TRANSIT (ANALOG FILM ARCHIVE)        */}
      {/* ========================================================= */}
      {layout === "pp-transit" && (
        <>
          <div className={`flex items-baseline justify-between border-b ${borderCol} pb-3`}>
            <InlineText
              as="h2"
              value={customTitle || "Memories In Transit"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-headline text-[26px] sm:text-[30px] font-bold"
            />
            <InlineText
              value={pg.extras?.ppRollNo || `PAGE ${numStr} · 35MM ROLL #14`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "ppRollNo", v)}
              className="font-mono-meta text-[9.5px] uppercase text-[#B95D49]"
            />
          </div>

          <div className="my-auto space-y-5">
            {/* Horizontal Vintage Navy Film Strip */}
            <div className="bg-[#263B52] p-3.5 text-[#FAF4E8] shadow-md">
              <div className="mb-2 flex justify-between font-mono-meta text-[8px] tracking-[0.2em] text-[#DFC9A6]/80">
                <span>KODAK GOLD 200 · TRANSIT ARCHIVE</span>
                <span>34 — 36</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { slot: 0, labelKey: "ppF1", def: "34 · DAWN LAKE" },
                  { slot: 1, labelKey: "ppF2", def: "35 · WINDOW WATCH" },
                  { slot: 2, labelKey: "ppF3", def: "36 · SEA CLIFFS" },
                ].map((f) => (
                  <div key={f.slot} className="space-y-1">
                    {renderSlot(f.slot, "aspect-[4/3] w-full", `Frame ${f.slot + 1}`)}
                    <InlineText
                      value={pg.extras?.[f.labelKey] || f.def}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, f.labelKey, v)}
                      className="block font-mono-meta text-[8px] text-[#FAF4E8]/80"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 items-center gap-5">
              <div className="col-span-12 sm:col-span-5 grid grid-cols-2 gap-2.5 bg-[#263B52] p-2.5">
                {renderSlot(3, "aspect-square w-full", "Frame A")}
                {renderSlot(4, "aspect-square w-full", "Frame B")}
              </div>
              <div className="col-span-12 sm:col-span-7 space-y-2">
                <span className="block font-mono-meta text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#B95D49]">
                  ANALOG ARCHIVE NOTES
                </span>
                <InlineText
                  as="p"
                  value={
                    pg.story ||
                    "Every roll developed from our trips carries a few unexpected frames of Mướp—blinking in the morning sun or waiting patiently by the luggage."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block text-[12.5px] leading-relaxed opacity-90"
                />
                <InlineText
                  value={pg.extras?.ppTransitSign || "developed & archived · winter 2026"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "ppTransitSign", v)}
                  className="block font-handwriting text-[18px] text-[#B95D49]"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
