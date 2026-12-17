"use client";

import React from "react";
import {
  AlarmClock,
  ArrowRight,
  AudioLines,
  Coffee,
  CupSoda,
  Headphones,
  ImagePlus,
  Moon,
  Sunrise,
  Utensils,
} from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  EVERYDAY_LITTLE_PAPERS,
  getEverydayLittleLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

function isHexDark(hex: string): boolean {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 135;
}

export function renderEverydayLittlePageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    canEdit,
    photoMap,
    onSelectPage,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;

  const layout = getEverydayLittleLayout(pg, pageIndex);
  const paperId = pg.extras?.llPaper || "auto";
  const showDetails = pg.extras?.llShowDetails !== "false";

  const isDarkLayoutDefault = layout === "ll-cover" || layout === "ll-afterhours";
  const isOatLayoutDefault = layout === "ll-chaos-cover" || layout === "ll-not-morning";

  const defaultBg = isDarkLayoutDefault
    ? "#252525"
    : isOatLayoutDefault
    ? "#FAF4E9"
    : "#FFF9EE";

  const paperEntry = EVERYDAY_LITTLE_PAPERS.find((p) => p.id === paperId);
  const bg = paperId === "auto" || !paperEntry ? defaultBg : paperEntry.bg;
  const darkSurface = isHexDark(bg);

  const ink = darkSurface ? "#FFF9EE" : "#252525";
  const inkMuted = darkSurface ? "rgba(255,249,238,0.74)" : "rgba(37,37,37,0.72)";
  const hairline = darkSurface ? "rgba(255,249,238,0.34)" : "#252525";
  const hairlineSoft = darkSurface ? "rgba(255,249,238,0.2)" : "rgba(37,37,37,0.28)";
  const cobalt = "#2855D9";
  const cobaltInk = darkSurface ? "#F6D96B" : "#2855D9";
  const butter = "#F6D96B";
  const tomato = "#EF5948";
  const bubblegum = "#F5A9B8";
  const softGreen = "#B9C8A8";

  const padCls = isSpreadHalf ? "p-5" : "p-6 sm:p-7";
  const ex = (key: string, fallback: string) => pg.extras?.[key] || fallback;
  const setEx = (key: string) => (v: string) => updatePageExtra(pageIndex, key, v);

  const openPicker = (slotIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canEdit) return;
    onSelectPage(pg.id);
    setPhotoTarget({ pageIndex, slotIndex });
    setOpenPopover("photo");
  };

  const renderSlot = (
    slotIndex: number,
    className: string,
    imgClass = "h-full w-full object-cover",
    emptyBg = darkSurface ? "rgba(255,249,238,0.08)" : "rgba(37,37,37,0.06)"
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const ph = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(slotIndex, e)}
        className={`group relative overflow-hidden ${canEdit ? "cursor-pointer" : ""} ${className}`}
        style={{ backgroundColor: emptyBg }}
      >
        {ph ? (
          <>
            <img
              src={ph.imageUrl}
              alt={ph.caption || "The Little Life"}
              crossOrigin="anonymous"
              loading="lazy"
              decoding="async"
              className={`${imgClass} transition duration-300 ${
                canEdit ? "group-hover:scale-[1.03]" : ""
              } ${getPhotoFocalClass(pg, ph.photoId)}`}
            />
            {canEdit && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/25 group-hover:opacity-100">
                <span className="rounded-full bg-[#FFF9EE]/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#252525] shadow-sm">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center"
            style={{ color: inkMuted }}
          >
            <ImagePlus className="h-4 w-4 opacity-60" />
            <span className="text-[9px] font-bold uppercase tracking-wider">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  /* ── 01 · THE LITTLE LIFE (COVER) ── */
  if (layout === "ll-cover") {
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden"
        style={{ backgroundColor: bg, color: "#FFF9EE" }}
      >
        {/* Full-bleed hero photograph */}
        <div className="absolute inset-0 z-0">
          {renderSlot(0, "h-full w-full", "h-full w-full object-cover", "#1F1F1F")}
        </div>
        {/* Top & bottom editorial gradient scrims */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-48 bg-gradient-to-b from-[#252525]/92 via-[#252525]/65 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-52 bg-gradient-to-t from-[#252525]/94 via-[#252525]/75 to-transparent" />

        {/* Structured Editorial Overlay */}
        <div className={`relative z-10 flex flex-1 flex-col justify-between ${padCls}`}>
          <header className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between border-b border-[#FFF9EE]/60 pb-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#FFF9EE]">
              <InlineText
                value={ex("llIssue", "ISSUE 01")}
                onChange={setEx("llIssue")}
                editable={canEdit}
              />
              <InlineText
                value={ex("llVolume", "VOLUME 2026")}
                onChange={setEx("llVolume")}
                editable={canEdit}
              />
              <InlineText
                value={ex("llEdition", "EVERYDAY EDITION")}
                onChange={setEx("llEdition")}
                editable={canEdit}
              />
            </div>

            <div className="flex items-start justify-between gap-3 pt-1">
              <InlineText
                value={pg.title || "THE LITTLE LIFE"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                editable={canEdit}
                className="font-sans text-[34px] sm:text-[42px] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-[#FFF9EE]"
              />
              {showDetails && (
                <div
                  className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold uppercase tracking-[0.12em]"
                  style={{ backgroundColor: tomato, color: "#252525" }}
                >
                  <InlineText
                    value={ex("llStamp", "NO. 01")}
                    onChange={setEx("llStamp")}
                    editable={canEdit}
                    className="text-center"
                  />
                </div>
              )}
            </div>

            {showDetails && (
              <div className="flex items-center">
                <span
                  className="inline-flex items-center rounded-full px-3.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.16em]"
                  style={{ backgroundColor: butter, color: "#252525" }}
                >
                  <InlineText
                    value={pg.subtitle || "LITTLE MOMENTS, BIG LIFE"}
                    onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, subtitle: v }))}
                    editable={canEdit}
                  />
                </span>
              </div>
            )}
          </header>

          <footer className="flex items-end justify-between gap-4 pt-4">
            <div className="flex max-w-[66%] flex-col gap-3">
              <ul className="flex flex-col gap-1 border-l border-[#FFF9EE]/70 pl-3 text-[11px] leading-snug text-[#FFF9EE]">
                {[
                  ["llLine1Num", "02 /", "llLine1Text", "Slow Mornings & Warm Sunlight"],
                  ["llLine2Num", "06 /", "llLine2Text", "Everyday Comforts & Local Bites"],
                  ["llLine3Num", "08 /", "llLine3Text", "After Hours: Quiet Nights In"],
                  ["llLine4Num", "09 /", "llLine4Text", "A Visual Archive of Tiny Keepsakes"],
                ].map(([nk, nv, tk, tv]) => (
                  <li key={nk} className="flex items-baseline gap-1.5">
                    <span
                      className="shrink-0 text-[9px] font-extrabold uppercase tracking-[0.14em]"
                      style={{ color: butter }}
                    >
                      <InlineText value={ex(nk, nv)} onChange={setEx(nk)} editable={canEdit} />
                    </span>
                    <InlineText value={ex(tk, tv)} onChange={setEx(tk)} editable={canEdit} />
                  </li>
                ))}
              </ul>

              {showDetails && (
                <div className="flex items-center gap-2.5 pt-0.5">
                  <svg
                    width="58"
                    height="18"
                    viewBox="0 0 72 24"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-[#FFF9EE]"
                  >
                    <rect x="0" y="0" width="2" height="24" fill="currentColor" />
                    <rect x="4" y="0" width="1" height="24" fill="currentColor" />
                    <rect x="8" y="0" width="3" height="24" fill="currentColor" />
                    <rect x="14" y="0" width="1" height="24" fill="currentColor" />
                    <rect x="17" y="0" width="2" height="24" fill="currentColor" />
                    <rect x="22" y="0" width="4" height="24" fill="currentColor" />
                    <rect x="29" y="0" width="1" height="24" fill="currentColor" />
                    <rect x="33" y="0" width="2" height="24" fill="currentColor" />
                    <rect x="38" y="0" width="1" height="24" fill="currentColor" />
                    <rect x="42" y="0" width="3" height="24" fill="currentColor" />
                    <rect x="48" y="0" width="2" height="24" fill="currentColor" />
                    <rect x="53" y="0" width="1" height="24" fill="currentColor" />
                    <rect x="57" y="0" width="3" height="24" fill="currentColor" />
                    <rect x="63" y="0" width="1" height="24" fill="currentColor" />
                    <rect x="67" y="0" width="2" height="24" fill="currentColor" />
                    <rect x="71" y="0" width="1" height="24" fill="currentColor" />
                  </svg>
                  <span className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#FFF9EE]/90">
                    <InlineText
                      value={ex("llSeries", "WRAPBOOK SERIES — 2026")}
                      onChange={setEx("llSeries")}
                      editable={canEdit}
                    />
                  </span>
                </div>
              )}
            </div>

            <div className="pb-0.5 text-right">
              <InlineText
                value={ex("llSignoff", "collected & lived.")}
                onChange={setEx("llSignoff")}
                editable={canEdit}
                className="font-handwriting text-[19px] font-semibold leading-tight"
                style={{ color: butter }}
              />
            </div>
          </footer>
        </div>
      </div>
    );
  }

  /* ── 02 · SLOW MORNING ── */
  if (layout === "ll-morning") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ backgroundColor: bg, color: ink }}
      >
        {/* Upper 55% */}
        <section className="grid grid-cols-12 gap-3.5 items-stretch flex-[1.15] min-h-0">
          <div className="col-span-3 flex flex-col justify-between pb-1">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5">
                <Sunrise className="h-3.5 w-3.5 shrink-0" style={{ color: ink }} />
                <span
                  className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
                  style={{ color: cobaltInk }}
                >
                  <InlineText
                    value={ex("llChap", "CHAPTER 02")}
                    onChange={setEx("llChap")}
                    editable={canEdit}
                  />
                </span>
              </div>
              <InlineText
                value={pg.title || "02\nSLOW\nMORNING"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                editable={canEdit}
                multiline
                className="font-sans text-[24px] sm:text-[28px] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]"
              />
            </div>

            {showDetails && (
              <div className="flex flex-col gap-1 border-t pt-1.5" style={{ borderColor: hairline }}>
                <span
                  className="w-fit px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
                  style={{ backgroundColor: butter, color: "#252525" }}
                >
                  <InlineText
                    value={ex("llTime1", "07:15 AM")}
                    onChange={setEx("llTime1")}
                    editable={canEdit}
                  />
                </span>
                <InlineText
                  value={ex("llTime1Cap", "Linen & sunlight.")}
                  onChange={setEx("llTime1Cap")}
                  editable={canEdit}
                  className="text-[10px] font-medium"
                />
              </div>
            )}
          </div>

          <div className="col-span-9 flex flex-col gap-1.5 min-h-0">
            {renderSlot(0, "flex-1 w-full min-h-0")}
            <div className="flex items-center justify-between text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
              <InlineText
                value={ex("llHeroCap", "FIRST LIGHT — BEDROOM WINDOW")}
                onChange={setEx("llHeroCap")}
                editable={canEdit}
              />
              <span style={{ color: cobaltInk }}>
                <InlineText
                  value={ex("llFolio", "THE LITTLE LIFE / P.02")}
                  onChange={setEx("llFolio")}
                  editable={canEdit}
                />
              </span>
            </div>
          </div>
        </section>

        {/* Hairline divider */}
        <div className="my-2.5 w-full border-t" style={{ borderColor: hairline }} />

        {/* Lower 45%: 3-Column Rhythm */}
        <section className="grid grid-cols-12 gap-3.5 items-stretch flex-[0.92] min-h-0">
          {/* Col 1: Butter Yellow block */}
          <div className="col-span-4 flex flex-col justify-between gap-1.5 min-h-0">
            <div
              className="flex flex-1 flex-col justify-between p-2.5 min-h-0"
              style={{ backgroundColor: butter, color: "#252525" }}
            >
              {renderSlot(1, "flex-1 w-full min-h-0", "h-full w-full object-cover", "rgba(37,37,37,0.1)")}
              {showDetails && (
                <div className="mt-1.5 flex items-center justify-between gap-1">
                  <InlineText
                    value={ex("llMorningNote", "my favorite hour")}
                    onChange={setEx("llMorningNote")}
                    editable={canEdit}
                    className="font-handwriting text-[15px] font-semibold leading-none text-[#252525]"
                  />
                  <Coffee className="h-3.5 w-3.5 shrink-0 text-[#252525]" />
                </div>
              )}
            </div>
            <InlineText
              value={ex("llCol1Cap", "07:35 AM — First cup, zero rush.")}
              onChange={setEx("llCol1Cap")}
              editable={canEdit}
              className="text-[9.5px] font-medium"
            />
          </div>

          {/* Col 2: Vertical breakfast shot */}
          <div className="col-span-4 flex flex-col justify-between gap-1.5 min-h-0">
            {renderSlot(2, "flex-1 w-full min-h-0")}
            <div
              className="flex items-center justify-between border-t pt-1 text-[8.5px]"
              style={{ borderColor: hairlineSoft }}
            >
              <span className="font-extrabold uppercase tracking-[0.12em]">
                <InlineText
                  value={ex("llCol2Title", "07:50 AM — SOURDOUGH")}
                  onChange={setEx("llCol2Title")}
                  editable={canEdit}
                />
              </span>
              <span className="font-medium opacity-80">
                <InlineText
                  value={ex("llCol2Sub", "Open window")}
                  onChange={setEx("llCol2Sub")}
                  editable={canEdit}
                />
              </span>
            </div>
          </div>

          {/* Col 3: Time-Log + Body Copy */}
          <div className="col-span-4 flex flex-col justify-between gap-2 pl-1 min-h-0">
            {showDetails && (
              <div className="flex flex-col gap-1">
                <span
                  className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
                  style={{ color: cobaltInk }}
                >
                  MORNING TIME-LOG
                </span>
                <div
                  className="flex flex-col gap-0.5 border-y py-1.5 text-[9.5px]"
                  style={{ borderColor: hairlineSoft }}
                >
                  {[
                    ["llLog1T", "07:15", "llLog1V", "Blinds open"],
                    ["llLog2T", "07:35", "llLog2V", "Kettle & pour-over"],
                    ["llLog3T", "07:50", "llLog3V", "Toast by the sill"],
                  ].map(([tk, tv, vk, vv]) => (
                    <div key={tk} className="flex justify-between gap-1">
                      <span className="font-bold">
                        <InlineText value={ex(tk, tv)} onChange={setEx(tk)} editable={canEdit} />
                      </span>
                      <span className="opacity-85 text-right">
                        <InlineText value={ex(vk, vv)} onChange={setEx(vk)} editable={canEdit} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <InlineText
              value={
                pg.story ||
                "Before the notifications start and the city speeds up, there are twenty quiet minutes that belong entirely to the light through the blinds and the first warm sip."
              }
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              editable={canEdit}
              multiline
              className="text-[11px] leading-[1.55]"
            />

            <div
              className="flex items-center justify-between border-t pt-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
              style={{ borderColor: hairline }}
            >
              <span>DAYLIGHT SERIES</span>
              <span style={{ color: cobaltInk }}>02</span>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ── 03 · ON MY WAY ── */
  if (layout === "ll-commute") {
    return (
      <div
        className={`relative grid flex-1 h-full w-full grid-cols-12 gap-5 overflow-hidden ${padCls}`}
        style={{ backgroundColor: bg, color: ink }}
      >
        {/* Left 5 cols */}
        <section className="col-span-5 flex flex-col justify-between min-h-0">
          <div
            className="flex items-center justify-between border-b pb-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
            style={{ borderColor: hairline }}
          >
            <InlineText
              value={ex("llChap", "CHAPTER 03")}
              onChange={setEx("llChap")}
              editable={canEdit}
            />
            <span style={{ color: cobaltInk }}>P.03</span>
          </div>

          {renderSlot(0, "my-2.5 flex-1 w-full min-h-0")}

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              {showDetails && (
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tomato }} />
              )}
              <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
                <InlineText
                  value={ex("llJournalLabel", "COMMUTER JOURNAL")}
                  onChange={setEx("llJournalLabel")}
                  editable={canEdit}
                />
              </span>
            </div>
            <InlineText
              value={
                pg.story ||
                "The same three intersections, a rotating soundtrack, and the quiet comfort of watching the neighborhood wake up in motion."
              }
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              editable={canEdit}
              multiline
              className="text-[11px] leading-[1.5]"
            />
          </div>
        </section>

        {/* Right 7 cols */}
        <section className="col-span-7 flex flex-col justify-between min-h-0">
          <header
            className="flex flex-col gap-0.5 border-b pb-2"
            style={{ borderColor: cobaltInk }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
                <InlineText
                  value={ex("llRouteSub", "DAILY TRANSIT NOTES — 8.4 KM ROUTINE")}
                  onChange={setEx("llRouteSub")}
                  editable={canEdit}
                />
              </span>
              <ArrowRight className="h-3.5 w-3.5" style={{ color: cobaltInk }} />
            </div>
            <InlineText
              value={pg.title || "ON MY WAY"}
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              editable={canEdit}
              className="font-sans text-[30px] sm:text-[34px] font-extrabold uppercase leading-none tracking-[-0.03em]"
              style={{ color: cobaltInk }}
            />
          </header>

          {/* Staggered 3 transit shots along vertical Cobalt Blue route line */}
          <div className={`relative flex flex-1 flex-col justify-between gap-2.5 py-2.5 min-h-0 ${showDetails ? "pl-6" : ""}`}>
            {showDetails && (
              <div
                className="pointer-events-none absolute bottom-3 left-1.5 top-3 w-[3px]"
                style={{ backgroundColor: cobaltInk }}
              />
            )}

            {/* Shot A */}
            <div className="relative flex flex-1 flex-col gap-1 min-h-0">
              {showDetails && (
                <span
                  className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full border-2"
                  style={{ backgroundColor: tomato, borderColor: bg }}
                />
              )}
              <div className="flex items-center justify-between gap-2">
                {showDetails && (
                  <span
                    className="inline-flex items-center rounded-full border px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.12em]"
                    style={{ backgroundColor: butter, color: "#252525", borderColor: "#252525" }}
                  >
                    <InlineText
                      value={ex("llStop1", "08:20 AM COMMUTE")}
                      onChange={setEx("llStop1")}
                      editable={canEdit}
                    />
                  </span>
                )}
                <InlineText
                  value={ex("llStop1Cap", "Window seat, north line")}
                  onChange={setEx("llStop1Cap")}
                  editable={canEdit}
                  className="text-[9.5px] font-medium"
                />
              </div>
              {renderSlot(1, "flex-1 w-full rounded-[4px] min-h-0")}
            </div>

            {/* Shot B */}
            <div className="relative flex items-center gap-3 pl-3">
              {showDetails && (
                <span
                  className="absolute -left-[22px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2"
                  style={{ backgroundColor: tomato, borderColor: bg }}
                />
              )}
              {renderSlot(2, "h-[96px] w-[96px] shrink-0 rounded-[8px]")}
              <div className="flex flex-col gap-1.5 min-w-0">
                {showDetails && (
                  <span
                    className="inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.12em]"
                    style={{ backgroundColor: cobalt, color: "#FFF9EE" }}
                  >
                    <Headphones className="h-2.5 w-2.5 shrink-0" />
                    <InlineText
                      value={ex("llNowPlaying", "NOW PLAYING: LO-FI WALK")}
                      onChange={setEx("llNowPlaying")}
                      editable={canEdit}
                    />
                  </span>
                )}
                <InlineText
                  value={ex(
                    "llStop2Cap",
                    "Canvas tote, paperback, and forty minutes of uninterrupted instrumental tracks."
                  )}
                  onChange={setEx("llStop2Cap")}
                  editable={canEdit}
                  multiline
                  className="text-[10.5px] leading-snug"
                />
              </div>
            </div>

            {/* Shot C */}
            <div className="relative flex flex-1 flex-col gap-1 min-h-0">
              {showDetails && (
                <span
                  className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full border-2"
                  style={{ backgroundColor: tomato, borderColor: bg }}
                />
              )}
              <div className="flex items-center justify-between gap-2">
                {showDetails && (
                  <span
                    className="inline-flex items-center rounded-full border px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.12em]"
                    style={{ borderColor: hairline }}
                  >
                    <InlineText
                      value={ex("llStop3", "STOP 01: CORNER CROSSWALK")}
                      onChange={setEx("llStop3")}
                      editable={canEdit}
                    />
                  </span>
                )}
                <InlineText
                  value={ex("llStop3Cap", "Two blocks left")}
                  onChange={setEx("llStop3Cap")}
                  editable={canEdit}
                  className="text-[9.5px] font-medium"
                />
              </div>
              {renderSlot(3, "flex-1 w-full min-h-0")}
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ── 04 · MY LITTLE CORNER ── */
  if (layout === "ll-corner") {
    const items = [
      ["01", "llCat1T", "DAILY NOTEBOOK", "llCat1D", "Filled with half-baked ideas and grocery lists."],
      ["02", "llCat2T", "CURRENT READ", "llCat2D", "Three chapters a night, zero pressure."],
      ["03", "llCat3T", "DESK LAMP", "llCat3D", "Warm bulb for rainy afternoons."],
      ["04", "llCat4T", "CERAMIC MUG", "llCat4D", "Slightly chipped, irreplaceable."],
    ] as const;

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ backgroundColor: bg, color: ink }}
      >
        <header
          className="flex items-baseline justify-between border-b pb-2"
          style={{ borderColor: hairline }}
        >
          <InlineText
            value={pg.title || "04 / MY LITTLE CORNER"}
            onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            editable={canEdit}
            className="font-sans text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.03em]"
          />
          <span
            className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
            style={{ color: cobaltInk }}
          >
            <InlineText
              value={ex("llCornerSub", "PERSONAL SANCTUARY INDEX")}
              onChange={setEx("llCornerSub")}
              editable={canEdit}
            />
          </span>
        </header>

        {/* Main Center-Left Desk + Right Catalog */}
        <section className="grid grid-cols-12 gap-4 items-stretch flex-1 py-3 min-h-0">
          <div className="col-span-7 flex flex-col gap-1.5 min-h-0">
            <div className="relative flex-1 w-full border min-h-0" style={{ borderColor: hairline }}>
              {renderSlot(0, "h-full w-full")}
              {showDetails && (
                <>
                  {[
                    { num: "01", cls: "top-[62%] left-[18%]", right: false },
                    { num: "02", cls: "top-[22%] left-[60%]", right: true },
                    { num: "03", cls: "top-[16%] left-[14%]", right: false },
                    { num: "04", cls: "top-[52%] left-[68%]", right: true },
                  ].map((pt) => (
                    <div
                      key={pt.num}
                      className={`pointer-events-none absolute ${pt.cls} flex items-center`}
                    >
                      {pt.right && (
                        <>
                          <span className="h-1.5 w-1.5 rounded-full bg-[#252525]" />
                          <span className="h-[1px] w-5 bg-[#252525]" />
                        </>
                      )}
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-extrabold shadow-xs"
                        style={{ backgroundColor: cobalt, color: "#FFF9EE" }}
                      >
                        {pt.num}
                      </span>
                      {!pt.right && (
                        <>
                          <span className="h-[1px] w-5 bg-[#252525]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#252525]" />
                        </>
                      )}
                    </div>
                  ))}
                </>
              )}
            </div>
            <div className="flex items-center justify-between text-[9px]">
              <InlineText
                value={ex("llDeskCap", "Fig 4.1 — South-facing window desk, afternoon light.")}
                onChange={setEx("llDeskCap")}
                editable={canEdit}
                className="font-medium"
              />
              <span className="font-extrabold uppercase tracking-[0.12em]">4 OBJECTS</span>
            </div>
          </div>

          <aside
            className="col-span-5 flex flex-col justify-between border-t pt-2 min-h-0"
            style={{ borderColor: hairline }}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: cobaltInk }}
              >
                CATALOG INDEX
              </span>
              <div
                className="flex flex-col divide-y border-y"
                style={{ borderColor: hairline }}
              >
                {items.map(([num, tk, tv, dk, dv]) => (
                  <div
                    key={num}
                    className="flex items-start gap-2 py-1.5"
                    style={{ borderColor: hairlineSoft }}
                  >
                    <span
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[8px] font-extrabold"
                      style={{ backgroundColor: cobalt, color: "#FFF9EE" }}
                    >
                      {num}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[8.5px] font-extrabold uppercase tracking-[0.12em]">
                        <InlineText value={ex(tk, tv)} onChange={setEx(tk)} editable={canEdit} />
                      </span>
                      <InlineText
                        value={ex(dk, dv)}
                        onChange={setEx(dk)}
                        editable={canEdit}
                        className="text-[10px] leading-snug opacity-85"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {showDetails && (
              <div
                className="flex items-center justify-between gap-2 border px-2.5 py-2"
                style={{ backgroundColor: butter, color: "#252525", borderColor: "#252525" }}
              >
                <InlineText
                  value={ex("llCornerNote", "where good days take shape")}
                  onChange={setEx("llCornerNote")}
                  editable={canEdit}
                  className="font-handwriting text-[15px] font-semibold leading-tight"
                />
                <span className="shrink-0 text-[8px] font-extrabold uppercase tracking-[0.14em]">
                  FAV SPOT
                </span>
              </div>
            )}
          </aside>
        </section>

        {/* Bottom Detail Strip */}
        <section
          className="grid grid-cols-12 gap-4 items-end border-t pt-2.5"
          style={{ borderColor: hairline }}
        >
          <div className="col-span-4 flex items-center gap-2">
            {renderSlot(1, "h-[82px] w-[82px] shrink-0 border")}
            <div className="flex flex-col gap-0.5 min-w-0">
              <span
                className="text-[8px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: cobaltInk }}
              >
                DETAIL A
              </span>
              <InlineText
                value={ex("llDetA", "Tabbed passages worth returning to.")}
                onChange={setEx("llDetA")}
                editable={canEdit}
                className="text-[9.5px] leading-snug"
              />
            </div>
          </div>

          <div className="col-span-4 flex items-center gap-2">
            {renderSlot(2, "h-[82px] w-[82px] shrink-0 border")}
            <div className="flex flex-col gap-0.5 min-w-0">
              <span
                className="text-[8px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: cobaltInk }}
              >
                DETAIL B
              </span>
              <InlineText
                value={ex("llDetB", "Everyday ink & grid paper.")}
                onChange={setEx("llDetB")}
                editable={canEdit}
                className="text-[9.5px] leading-snug"
              />
            </div>
          </div>

          <div className="col-span-4 flex flex-col items-end justify-end gap-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
            <span>THE LITTLE LIFE — ISSUE 01</span>
            <span style={{ color: cobaltInk }}>PAGE 04</span>
          </div>
        </section>
      </div>
    );
  }

  /* ── 05 · PEOPLE & PLACES ── */
  if (layout === "ll-people") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ backgroundColor: bg, color: ink }}
      >
        {/* Top Row */}
        <section className="grid grid-cols-12 gap-4 items-stretch flex-[1.2] min-h-0">
          <div className="col-span-5 flex flex-col justify-between gap-2 min-h-0">
            <div className="flex flex-col gap-0.5">
              <span
                className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: cobaltInk }}
              >
                <InlineText
                  value={ex("llChap", "05 / COMMUNITY")}
                  onChange={setEx("llChap")}
                  editable={canEdit}
                />
              </span>
              <h2 className="font-sans text-[28px] sm:text-[32px] font-extrabold uppercase leading-[0.94] tracking-[-0.03em]">
                <InlineText
                  value={pg.title || "PEOPLE"}
                  onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  editable={canEdit}
                />
                <br />
                <span style={{ color: tomato }}>&amp; </span>
                <InlineText
                  value={pg.subtitle || "PLACES"}
                  onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, subtitle: v }))}
                  editable={canEdit}
                />
              </h2>
            </div>

            <div className="flex flex-1 flex-col gap-1 min-h-0 pt-1">
              {renderSlot(1, "flex-1 w-full min-h-0")}
              {showDetails && (
                <span
                  className="w-fit px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.13em]"
                  style={{ backgroundColor: butter, color: "#252525" }}
                >
                  <InlineText
                    value={ex("llSpotTag", "FAVORITE NEIGHBORHOOD SPOT")}
                    onChange={setEx("llSpotTag")}
                    editable={canEdit}
                  />
                </span>
              )}
            </div>
          </div>

          {/* Right: Anchor Portrait over offset Cobalt Blue backing block */}
          <div className="col-span-7 relative flex flex-col justify-between min-h-0 pl-3 pt-2">
            {showDetails && (
              <div
                className="pointer-events-none absolute right-0 top-0 h-[86%] w-[86%]"
                style={{ backgroundColor: cobalt }}
              />
            )}
            <div className="relative z-10 flex flex-1 flex-col min-h-0 pr-3 pt-2">
              {renderSlot(0, "flex-1 w-full min-h-0")}
            </div>
            <div className="relative z-10 flex items-center justify-between pr-3 pt-1">
              <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
                <InlineText
                  value={ex("llTableCap", "THE USUAL TABLE")}
                  onChange={setEx("llTableCap")}
                  editable={canEdit}
                />
              </span>
              <InlineText
                value={ex("llGoodOnes", "the good ones")}
                onChange={setEx("llGoodOnes")}
                editable={canEdit}
                className="font-handwriting text-[16px] font-semibold leading-none"
                style={{ color: cobaltInk }}
              />
            </div>
          </div>
        </section>

        {/* Bottom Row */}
        <section className="grid grid-cols-12 gap-4 items-stretch flex-[0.85] pt-3 min-h-0">
          <div className="col-span-4 flex flex-col gap-1 min-h-0">
            {renderSlot(2, "flex-1 w-full min-h-0")}
            <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
              <InlineText
                value={ex("llWalkCap", "SUNDAY CATCH-UP")}
                onChange={setEx("llWalkCap")}
                editable={canEdit}
              />
            </span>
          </div>

          <div className="col-span-4 flex flex-col justify-center gap-2">
            <div className="h-[3px] w-8" style={{ backgroundColor: tomato }} />
            <InlineText
              value={
                pg.story ||
                "“Home isn’t always an address—sometimes it’s a corner table and the people who make two hours feel like ten minutes.”"
              }
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              editable={canEdit}
              multiline
              className="font-sans text-[13px] font-bold leading-[1.35] tracking-[-0.01em]"
            />
            {showDetails && (
              <div
                className="w-fit border px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.14em]"
                style={{ borderColor: hairline }}
              >
                <InlineText
                  value={ex("llArchiveStamp", "AFTERNOON ARCHIVE")}
                  onChange={setEx("llArchiveStamp")}
                  editable={canEdit}
                />
              </div>
            )}
          </div>

          <div className="col-span-4 flex flex-col justify-end gap-1 min-h-0">
            {renderSlot(3, "flex-1 w-full rounded-[10px] min-h-0")}
            <div
              className="flex items-center justify-between border-t pt-1 text-[9px]"
              style={{ borderColor: hairline }}
            >
              <InlineText
                value={ex("llDrinksCap", "Iced oat & matcha")}
                onChange={setEx("llDrinksCap")}
                editable={canEdit}
              />
              <span className="font-extrabold uppercase" style={{ color: cobaltInk }}>
                P.05
              </span>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ── 06 · SOMETHING DELICIOUS ── */
  if (layout === "ll-delicious") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ backgroundColor: bg, color: ink }}
      >
        <header
          className="flex flex-col gap-1 border-b pb-2"
          style={{ borderColor: hairline }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Utensils className="h-3.5 w-3.5 shrink-0" style={{ color: tomato }} />
              <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
                <InlineText
                  value={ex("llFoodSub", "EVERYDAY CRAVINGS, LOCAL SPOTS & SMALL COMFORTS")}
                  onChange={setEx("llFoodSub")}
                  editable={canEdit}
                />
              </span>
            </div>
            <div className="flex items-center gap-2">
              {showDetails && (
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[8px] font-extrabold uppercase"
                  style={{ backgroundColor: tomato, color: "#252525" }}
                >
                  FAV
                </span>
              )}
              <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]">P.06</span>
            </div>
          </div>

          <InlineText
            value={pg.title || "SOMETHING DELICIOUS"}
            onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            editable={canEdit}
            className="font-sans text-[28px] sm:text-[32px] font-extrabold uppercase leading-none tracking-[-0.03em]"
            style={{ color: tomato }}
          />
        </header>

        <section className="grid grid-cols-12 gap-4 flex-1 pt-3 min-h-0">
          {/* Left 6 cols: Hero Food + Tasting Notes Card */}
          <div className="col-span-6 flex flex-col justify-between gap-2.5 min-h-0">
            <div className="flex flex-1 flex-col gap-1 min-h-0">
              {renderSlot(0, "flex-1 w-full rounded-[4px] min-h-0")}
              <div className="flex items-center justify-between text-[9px]">
                <InlineText
                  value={ex("llCroissantCap", "Warm from the 8:30 AM batch")}
                  onChange={setEx("llCroissantCap")}
                  editable={canEdit}
                />
                <span className="inline-flex items-center gap-1 font-extrabold uppercase tracking-[0.12em]">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tomato }} />
                  CORNER BAKERY
                </span>
              </div>
            </div>

            {showDetails && (
              <div
                className="flex flex-col gap-1.5 border p-3"
                style={{ backgroundColor: butter, color: "#252525", borderColor: "#252525" }}
              >
                <div className="flex items-center justify-between border-b border-[#252525] pb-1">
                  <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
                    TASTING NOTES
                  </span>
                  <InlineText
                    value={ex("llFoodNote", "always worth the detour!")}
                    onChange={setEx("llFoodNote")}
                    editable={canEdit}
                    className="font-handwriting text-[14px] font-semibold leading-none"
                  />
                </div>
                <div className="flex flex-col divide-y divide-[#252525]/25 text-[10px]">
                  {[
                    ["llTaste1L", "BEST BITE", "llTaste1V", "Warm almond croissant from the corner bakery."],
                    ["llTaste2L", "GO-TO ORDER", "llTaste2V", "Iced oat latte, light ice."],
                    ["llTaste3L", "MOOD", "llTaste3V", "Unhurried & well-fed."],
                  ].map(([lk, lv, vk, vv]) => (
                    <div key={lk} className="py-1">
                      <span className="block text-[7.5px] font-extrabold uppercase tracking-[0.14em]">
                        <InlineText value={ex(lk, lv)} onChange={setEx(lk)} editable={canEdit} />
                      </span>
                      <InlineText value={ex(vk, vv)} onChange={setEx(vk)} editable={canEdit} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 6 cols: 3 Food/Drink Crops */}
          <div className="col-span-6 flex flex-col justify-between gap-2.5 min-h-0">
            <div className="flex flex-1 flex-col gap-1 min-h-0">
              {renderSlot(1, "flex-1 w-full rounded-[4px] min-h-0")}
              <div className="flex items-center justify-between text-[8.5px] font-extrabold uppercase tracking-[0.12em]">
                <InlineText
                  value={ex("llFood1", "01 — ICED MATCHA & OAT LATTE")}
                  onChange={setEx("llFood1")}
                  editable={canEdit}
                />
                {showDetails && <CupSoda className="h-3 w-3 shrink-0" />}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2.5 items-center flex-1 min-h-0">
              {renderSlot(2, "col-span-7 h-full w-full rounded-[8px] min-h-0")}
              <div className="col-span-5 flex flex-col gap-1">
                <span className="inline-flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-[0.12em]">
                  {showDetails && (
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tomato }} />
                  )}
                  02 — DINNER BOWL
                </span>
                <InlineText
                  value={ex(
                    "llFood2",
                    "Broth, soft-boiled egg, scallions, and steam on a quiet weeknight."
                  )}
                  onChange={setEx("llFood2")}
                  editable={canEdit}
                  multiline
                  className="text-[10px] leading-snug"
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-1 min-h-0">
              {renderSlot(3, "flex-1 w-full rounded-[4px] min-h-0")}
              <div
                className="flex items-center justify-between border-t pt-1 text-[8.5px]"
                style={{ borderColor: hairlineSoft }}
              >
                <span className="font-extrabold uppercase tracking-[0.12em]">
                  <InlineText
                    value={ex("llFood3", "03 — NEIGHBORHOOD COUNTER")}
                    onChange={setEx("llFood3")}
                    editable={canEdit}
                  />
                </span>
                <InlineText
                  value={ex("llFood3Sub", "Saturday queue")}
                  onChange={setEx("llFood3Sub")}
                  editable={canEdit}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ── 07 · BETWEEN THE HOURS ── */
  if (layout === "ll-hours") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ backgroundColor: bg, color: ink }}
      >
        {showDetails && (
          <div
            className="pointer-events-none absolute right-5 top-5 h-20 w-20 border-r border-t"
            style={{ borderColor: cobaltInk }}
          />
        )}

        {/* Top Row */}
        <section className="grid grid-cols-12 gap-4 items-start flex-[0.95] min-h-0">
          <div className="col-span-7 flex h-full flex-col gap-1 min-h-0">
            {renderSlot(0, "flex-1 w-full min-h-0")}
            <InlineText
              value={ex("llHours1", "01. Park shadows")}
              onChange={setEx("llHours1")}
              editable={canEdit}
              className="text-[9.5px] font-medium"
            />
          </div>

          <header className="col-span-5 flex flex-col items-end gap-2 pt-2 pr-2 text-right">
            {showDetails && (
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: butter }} />
                <span
                  className="text-[8px] font-extrabold uppercase tracking-[0.14em]"
                  style={{ color: cobaltInk }}
                >
                  <InlineText
                    value={ex("llHoursTime", "03:30 PM — 05:45 PM / GOLDEN DRIFT")}
                    onChange={setEx("llHoursTime")}
                    editable={canEdit}
                  />
                </span>
              </div>
            )}
            <InlineText
              value={pg.title || "BETWEEN\nTHE\nHOURS"}
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              editable={canEdit}
              multiline
              className="font-sans text-[22px] sm:text-[26px] font-extrabold uppercase leading-[1.08] tracking-[0.12em] text-right"
            />
          </header>
        </section>

        {/* Middle Row */}
        <section className="grid grid-cols-12 gap-4 items-center flex-[1.2] my-2 min-h-0">
          <div className="col-span-6 flex flex-col justify-center pl-2">
            {showDetails && (
              <>
                <div className="mb-2 h-[1px] w-10" style={{ backgroundColor: cobaltInk }} />
                <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em] opacity-70">
                  <InlineText
                    value={ex("llHoursChap", "CHAPTER 07 — AFTERNOON PAUSE")}
                    onChange={setEx("llHoursChap")}
                    editable={canEdit}
                  />
                </span>
              </>
            )}
          </div>
          <div className="col-span-6 flex h-full flex-col items-end gap-1 min-h-0">
            {renderSlot(1, "flex-1 w-[84%] min-h-0")}
            <InlineText
              value={ex("llHours2", "02. Corner light")}
              onChange={setEx("llHours2")}
              editable={canEdit}
              className="w-[84%] text-[9.5px] font-medium"
            />
          </div>
        </section>

        {/* Bottom Row */}
        <section className="grid grid-cols-12 gap-4 items-end flex-[0.75] min-h-0">
          <div className="col-span-5 flex h-full flex-col gap-1 min-h-0">
            {renderSlot(2, "flex-1 w-[82%] min-h-0")}
            <InlineText
              value={ex("llHours3", "03. Slow drift")}
              onChange={setEx("llHours3")}
              editable={canEdit}
              className="text-[9.5px] font-medium"
            />
          </div>

          <div className="col-span-7 flex flex-col justify-end gap-2.5 pl-2">
            <InlineText
              value={
                pg.story ||
                "Nothing big happened this afternoon. Just a slow walk with no destination, warm light on concrete, and the quiet luxury of noticing."
              }
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              editable={canEdit}
              multiline
              className="text-[11px] leading-[1.55]"
            />
            <div
              className="flex items-center justify-between border-t pt-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
              style={{ borderColor: cobaltInk }}
            >
              <span>THE LITTLE LIFE — GALLERY</span>
              <span style={{ color: cobaltInk }}>P.07</span>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ── 08 · AFTER HOURS ── */
  if (layout === "ll-afterhours") {
    const nightBg = paperId === "auto" ? "#252525" : bg;
    const nightDark = isHexDark(nightBg);
    const nightInk = nightDark ? "#FFF9EE" : "#252525";
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ backgroundColor: nightBg, color: nightInk }}
      >
        {/* Deep Cobalt Blue Upper Graphic Field */}
        {showDetails && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[42%]"
            style={{ backgroundColor: cobalt }}
          />
        )}

        <header className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <Moon className="h-3.5 w-3.5" style={{ color: butter }} />
              <span
                className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: showDetails ? "#FFF9EE" : nightInk }}
              >
                <InlineText
                  value={ex("llNightChap", "CHAPTER 08 — NOCTURNAL")}
                  onChange={setEx("llNightChap")}
                  editable={canEdit}
                />
              </span>
            </div>
            <h2 className="font-sans text-[34px] sm:text-[40px] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
              <span className="block" style={{ color: butter }}>
                <InlineText
                  value={pg.title || "AFTER"}
                  onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  editable={canEdit}
                />
              </span>
              <span className="block" style={{ color: showDetails ? "#FFF9EE" : nightInk }}>
                <InlineText
                  value={pg.subtitle || "HOURS"}
                  onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, subtitle: v }))}
                  editable={canEdit}
                />
              </span>
            </h2>
          </div>

          {/* Top-Right Herbal Tea Inset */}
          <div className="flex flex-col items-end gap-1">
            {renderSlot(
              1,
              "h-[96px] w-[96px] border",
              "h-full w-full object-cover",
              "rgba(255,249,238,0.12)"
            )}
            <InlineText
              value={ex("llTeaCap", "Chamomile & glasses")}
              onChange={setEx("llTeaCap")}
              editable={canEdit}
              className="text-[9px] opacity-90"
              style={{ color: showDetails ? "#FFF9EE" : nightInk }}
            />
          </div>
        </header>

        {/* Center Asymmetric Layering */}
        <section className="relative z-10 grid grid-cols-12 gap-4 items-stretch flex-1 my-3 min-h-0">
          <div className="col-span-5 flex flex-col justify-between gap-2 pt-3 min-h-0">
            <div className="flex flex-col gap-2">
              {showDetails && (
                <span
                  className="w-fit px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
                  style={{ backgroundColor: butter, color: "#252525" }}
                >
                  <InlineText
                    value={ex("llNightTag", "QUIET NIGHTS IN")}
                    onChange={setEx("llNightTag")}
                    editable={canEdit}
                  />
                </span>
              )}
              <InlineText
                value={
                  pg.story ||
                  "When the lamps click on and the outside noise fades, the night slows down to a playlist, a good story, and nowhere left to be."
                }
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                editable={canEdit}
                multiline
                className="text-[11px] leading-[1.5]"
              />
            </div>

            <div className="flex flex-col gap-1">
              {renderSlot(
                2,
                "h-[115px] w-full border border-[#FFF9EE]/25",
                "h-full w-full object-cover",
                "rgba(255,249,238,0.08)"
              )}
              <div className="flex items-center justify-between text-[9px] opacity-85">
                <InlineText
                  value={ex("llVinylCap", "Side B — ambient vinyl")}
                  onChange={setEx("llVinylCap")}
                  editable={canEdit}
                />
                {showDetails && <AudioLines className="h-3.5 w-3.5" style={{ color: butter }} />}
              </div>
            </div>
          </div>

          <div className="col-span-7 flex flex-col gap-1 min-h-0">
            {renderSlot(
              0,
              "flex-1 w-full border border-[#F6D96B]/45 min-h-0",
              "h-full w-full object-cover",
              "rgba(255,249,238,0.08)"
            )}
            <div className="flex items-center justify-between text-[9px]">
              <InlineText
                value={ex("llLampCap", "Amber lamp, soft knit, late pages")}
                onChange={setEx("llLampCap")}
                editable={canEdit}
                className="opacity-85"
              />
              <span className="font-extrabold uppercase" style={{ color: butter }}>
                P.08
              </span>
            </div>
          </div>
        </section>

        {/* Bottom Routine Bar */}
        {showDetails && (
          <footer
            className="relative z-10 flex items-center justify-between border px-3 py-2 text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
            style={{ borderColor: butter, backgroundColor: nightBg }}
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: butter }} />
              <span style={{ color: butter }}>
                <InlineText
                  value={ex("llNightBar", "21:45 — SOFT LAMP / GOOD FILM / DEEP BREATH")}
                  onChange={setEx("llNightBar")}
                  editable={canEdit}
                />
              </span>
            </div>
            <span>THE LITTLE LIFE</span>
          </footer>
        )}
      </div>
    );
  }

  /* ── 09 · RANDOM MEMORIES ── */
  if (layout === "ll-memories") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ backgroundColor: bg, color: ink }}
      >
        <header
          className="flex items-baseline justify-between border-b pb-2"
          style={{ borderColor: hairline }}
        >
          <InlineText
            value={pg.title || "09 — RANDOM MEMORIES"}
            onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            editable={canEdit}
            className="font-sans text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.03em]"
          />
          <span
            className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
            style={{ color: cobaltInk }}
          >
            VISUAL ARCHIVE / FRAGMENTS
          </span>
        </header>

        {/* 6-Cell Asymmetric Swiss Specimen Grid */}
        <section
          className="my-2.5 grid flex-1 grid-cols-12 border-x border-b min-h-0"
          style={{ borderColor: hairline }}
        >
          {/* ARC-01 (8 cols) */}
          <article
            className="col-span-8 flex flex-col justify-between gap-1.5 border-b border-r p-2 min-h-0"
            style={{ borderColor: hairline }}
          >
            <div className="flex items-center justify-between text-[8px] font-extrabold uppercase tracking-[0.12em]">
              <div className="flex items-center gap-1.5">
                {showDetails && <span className="h-2 w-2" style={{ backgroundColor: tomato }} />}
                <InlineText
                  value={ex("llArc1", "ARC-01 / SPONTANEOUS SATURDAY")}
                  onChange={setEx("llArc1")}
                  editable={canEdit}
                />
              </div>
              <span className="font-medium normal-case opacity-75">35mm</span>
            </div>
            {renderSlot(0, "flex-1 w-full min-h-0")}
          </article>

          {/* ARC-02 (4 cols) */}
          <article
            className="col-span-4 flex flex-col justify-between gap-1.5 border-b p-2 min-h-0"
            style={{ borderColor: hairline }}
          >
            {showDetails && (
              <div className="flex items-center justify-between text-[8px] font-extrabold uppercase tracking-[0.12em]">
                <span className="h-2 w-2" style={{ backgroundColor: cobalt }} />
                <span>ARC-02</span>
              </div>
            )}
            {renderSlot(1, "flex-1 w-full min-h-0")}
            <InlineText
              value={ex("llArc2", "LATE SHOWING — ROW G")}
              onChange={setEx("llArc2")}
              editable={canEdit}
              className="text-[7.5px] font-extrabold uppercase tracking-[0.1em]"
            />
          </article>

          {/* ARC-03, 04, 05 (3 x 4 cols) */}
          {[
            [2, "llArc3", "RAINY DAY RECEIPT", "ARC-03", butter, true],
            [3, "llArc4", "FOUND ON WALK HOME", "ARC-04", tomato, true],
            [4, "llArc5", "AUTUMN KEEPSAKE", "ARC-05", cobalt, false],
          ].map(([slot, key, defVal, code, dotColor, hasBorderR]) => (
            <article
              key={code as string}
              className={`col-span-4 flex flex-col justify-between gap-1 border-b ${
                hasBorderR ? "border-r" : ""
              } p-2 min-h-0`}
              style={{ borderColor: hairline }}
            >
              {showDetails && (
                <div className="flex items-center justify-between text-[8px] font-extrabold uppercase tracking-[0.12em]">
                  <span
                    className="h-2 w-2"
                    style={{
                      backgroundColor: dotColor as string,
                      border: dotColor === butter ? "1px solid #252525" : undefined,
                    }}
                  />
                  <span>{code as string}</span>
                </div>
              )}
              {renderSlot(slot as number, "flex-1 w-full min-h-0")}
              <InlineText
                value={ex(key as string, defVal as string)}
                onChange={setEx(key as string)}
                editable={canEdit}
                className="text-[7.5px] font-extrabold uppercase tracking-[0.1em]"
              />
            </article>
          ))}

          {/* ARC-06 (12 cols split) */}
          <article className="col-span-12 grid grid-cols-12 items-center gap-3 p-2 min-h-0">
            {renderSlot(5, "col-span-4 h-[92px] w-full")}
            <div className="col-span-8 flex h-full flex-col justify-between py-0.5">
              <div className="flex items-center gap-1.5 text-[8px] font-extrabold uppercase tracking-[0.12em]">
                {showDetails && (
                  <span
                    className="h-2 w-2 border border-[#252525]"
                    style={{ backgroundColor: butter }}
                  />
                )}
                <InlineText
                  value={ex("llArc6Title", "ARC-06 / NOTE TO SELF")}
                  onChange={setEx("llArc6Title")}
                  editable={canEdit}
                />
              </div>
              <InlineText
                value={
                  pg.story ||
                  "Date-stamped postcards, ticket stubs tucked into coat pockets, and the small paper trail of an ordinary year."
                }
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                editable={canEdit}
                multiline
                className="text-[10.5px] leading-snug"
              />
              {showDetails && (
                <span
                  className="text-[8px] font-extrabold uppercase tracking-[0.12em]"
                  style={{ color: cobaltInk }}
                >
                  CATALOG COMPLETE — 06 / 06
                </span>
              )}
            </div>
          </article>
        </section>

        <footer className="flex items-center justify-between text-[10px]">
          <InlineText
            value={ex("llMemFooter", "Proof that the smallest scraps hold the loudest memories.")}
            onChange={setEx("llMemFooter")}
            editable={canEdit}
          />
          <span className="text-[8.5px] font-extrabold uppercase" style={{ color: cobaltInk }}>
            P.09
          </span>
        </footer>
      </div>
    );
  }

  /* ── 10 · LIFE GOES ON (CLOSING) ── */
  if (layout === "ll-closing") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ backgroundColor: bg, color: ink }}
      >
        <section className="flex flex-[1.55] flex-col items-center justify-center min-h-0">
          {renderSlot(0, "h-full w-[76%] min-h-0")}
        </section>

        <section className="flex flex-col items-center gap-2.5 pt-3 text-center">
          {showDetails && <div className="h-[3px] w-14" style={{ backgroundColor: butter }} />}
          <InlineText
            value={pg.title || "LIFE GOES ON"}
            onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            editable={canEdit}
            className="font-sans text-[24px] sm:text-[28px] font-extrabold uppercase tracking-[0.08em]"
          />
          <InlineText
            value={
              pg.story ||
              "Nothing stays the same for long, and that’s what makes today worth keeping. Here’s to the quiet mornings, the familiar streets, the people who stay, and all the ordinary days still waiting to unfold."
            }
            onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            editable={canEdit}
            multiline
            className="max-w-[82%] text-[11px] leading-[1.6] text-center"
          />
          {showDetails && (
            <InlineText
              value={ex("llClosingSign", "until the next chapter.")}
              onChange={setEx("llClosingSign")}
              editable={canEdit}
              className="font-handwriting text-[19px] font-semibold leading-none"
            />
          )}
        </section>

        {showDetails && (
          <footer
            className="mt-2 flex items-center justify-center gap-2 border-t pt-2 text-[8px] font-extrabold uppercase tracking-[0.14em]"
            style={{ borderColor: hairlineSoft }}
          >
            <InlineText
              value={ex(
                "llColophon",
                "THE LITTLE LIFE — WRAPBOOK ISSUE 01 | LITTLE MOMENTS, BIG LIFE | FIN."
              )}
              onChange={setEx("llColophon")}
              editable={canEdit}
            />
            <span className="h-2 w-2 shrink-0" style={{ backgroundColor: tomato }} />
          </footer>
        )}
      </div>
    );
  }

  /* ── 11 · JUST MY KIND OF CHAOS (COVER) ── */
  if (layout === "ll-chaos-cover") {
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden"
        style={{ backgroundColor: bg, color: ink }}
      >
        {/* Right-edge bleed candid portrait */}
        <div className="absolute bottom-0 right-0 z-0 h-[72%] w-[68%]">
          {renderSlot(0, "h-full w-full", "h-full w-full object-cover object-top")}
        </div>

        {/* Top Micro-bar */}
        <header
          className="relative z-10 mx-6 mt-5 flex items-center justify-between border-b pb-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
          style={{ borderColor: hairline }}
        >
          <InlineText
            value={ex("llChaosIssue", "ISSUE 01 — OOPS! JUST ANOTHER DAY")}
            onChange={setEx("llChaosIssue")}
            editable={canEdit}
          />
          <div className="flex items-center gap-2">
            {showDetails && (
              <span
                className="rounded-full px-2.5 py-0.5 text-[8px] font-extrabold uppercase"
                style={{ backgroundColor: bubblegum, color: "#252525" }}
              >
                VOL. 2026
              </span>
            )}
            <span className="hidden sm:inline">EVERYDAY EDITION</span>
          </div>
        </header>

        {/* Staggered Hero Title */}
        <section className="relative z-10 px-6 pt-3 flex flex-col gap-1">
          <InlineText
            value={pg.title || "JUST MY KIND"}
            onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            editable={canEdit}
            className="font-sans text-[32px] sm:text-[38px] font-extrabold uppercase leading-none tracking-[-0.04em]"
          />
          <div className="flex items-center gap-2 pl-6">
            {showDetails && (
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path
                  d="M14 2L16.5 11.5L26 14L16.5 16.5L14 26L11.5 16.5L2 14L11.5 11.5L14 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <span
              className="px-3 py-0.5 font-sans text-[30px] sm:text-[36px] font-extrabold italic leading-none tracking-[-0.03em]"
              style={{ backgroundColor: butter, color: "#252525" }}
            >
              <InlineText
                value={pg.subtitle || "of CHAOS"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, subtitle: v }))}
                editable={canEdit}
              />
            </span>
            {showDetails && (
              <svg width="16" height="16" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path
                  d="M14 2L16.5 11.5L26 14L16.5 16.5L14 26L11.5 16.5L2 14L11.5 11.5L14 2Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </div>
        </section>

        {/* Left Architectural Margin */}
        <aside className="relative z-10 flex flex-1 w-[34%] flex-col justify-between pb-6 pl-6 pt-6">
          <div className="flex flex-col gap-2.5">
            <span
              className="w-fit border-b pb-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em]"
              style={{ borderColor: hairline }}
            >
              INSIDE THIS ISSUE
            </span>
            <ul className="flex flex-col gap-2 text-[10.5px] leading-snug">
              {[
                ["02 /", "llCh1", "Snooze Button Chronicles"],
                ["04 /", "llCh2", "Curated Desk Mess"],
                ["06 /", "llCh3", "Good Food, Bad Decisions"],
                ["09 /", "llCh4", "Unexplainable Moments"],
              ].map(([num, key, defVal]) => (
                <li key={key} className="flex flex-col">
                  <span className="text-[8.5px] font-extrabold uppercase tracking-[0.12em]">
                    {num}
                  </span>
                  <InlineText value={ex(key, defVal)} onChange={setEx(key)} editable={canEdit} />
                </li>
              ))}
            </ul>
          </div>

          {showDetails && (
            <div className="flex flex-col gap-1">
              <svg
                width="64"
                height="32"
                viewBox="0 0 84 44"
                fill="none"
                aria-hidden="true"
                className="ml-6"
              >
                <path
                  d="M6 38C28 32 52 22 76 8M76 8L64 7M76 8L71 19"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <InlineText
                value={ex("llChaosNote", "imperfect & completely mine.")}
                onChange={setEx("llChaosNote")}
                editable={canEdit}
                className="font-handwriting text-[17px] font-semibold leading-tight"
              />
            </div>
          )}
        </aside>
      </div>
    );
  }

  /* ── 12 · NOT A MORNING PERSON ── */
  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
      style={{ backgroundColor: bg, color: ink }}
    >
      <section className="grid grid-cols-12 gap-4 items-stretch flex-1 min-h-0">
        {/* Left 7 cols */}
        <div className="col-span-7 flex flex-col justify-between gap-2.5 min-h-0">
          <div className="relative flex-1 w-full min-h-0">
            {renderSlot(0, "h-full w-full")}
            {showDetails && (
              <span
                className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 font-handwriting text-[16px] font-semibold"
                style={{ backgroundColor: "rgba(250,244,233,0.95)", color: "#252525" }}
              >
                <InlineText
                  value={ex("llSnoozeTag", "5 more minutes...")}
                  onChange={setEx("llSnoozeTag")}
                  editable={canEdit}
                />
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            {showDetails && (
              <div className="flex items-center gap-2">
                <span
                  className="rounded-full px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.12em]"
                  style={{ backgroundColor: softGreen, color: "#252525" }}
                >
                  <InlineText
                    value={ex("llWakeTime", "07:45 AM")}
                    onChange={setEx("llWakeTime")}
                    editable={canEdit}
                  />
                </span>
                <span className="text-[8.5px] font-extrabold uppercase tracking-[0.14em]">
                  WAKE-UP REPORT
                </span>
              </div>
            )}
            <InlineText
              value={
                pg.story ||
                "Officially awake at 07:30. Mentally present sometime after the second espresso."
              }
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              editable={canEdit}
              multiline
              className="text-[11px] leading-[1.5]"
            />
          </div>
        </div>

        {/* Right 5 cols */}
        <div className="col-span-5 flex flex-col justify-between gap-2 min-h-0">
          <header className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase"
                style={{ backgroundColor: bubblegum, color: "#252525" }}
              >
                02
              </span>
              {showDetails && <AlarmClock className="h-4 w-4" style={{ color: ink }} />}
            </div>
            <h2 className="font-sans text-[22px] sm:text-[25px] font-extrabold uppercase leading-[1.06] tracking-[-0.03em]">
              <InlineText
                value={pg.title || "NOT A"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                editable={canEdit}
              />
              <br />
              <span
                className="inline-block -rotate-2 px-1.5"
                style={{ backgroundColor: butter, color: "#252525" }}
              >
                <InlineText
                  value={pg.subtitle || "MORNING"}
                  onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, subtitle: v }))}
                  editable={canEdit}
                />
              </span>
              <br />
              <InlineText
                value={ex("llPersonWord", "PERSON")}
                onChange={setEx("llPersonWord")}
                editable={canEdit}
              />
            </h2>
          </header>

          <div className="flex flex-1 flex-col gap-1 min-h-0">
            {renderSlot(1, "flex-1 w-full rounded-[4px] min-h-0")}
            <InlineText
              value={ex("llExA", "Exhibit A: Life support.")}
              onChange={setEx("llExA")}
              editable={canEdit}
              className="text-[9.5px] font-medium"
            />
          </div>

          <div className="flex flex-[1.2] flex-col gap-1 min-h-0">
            {renderSlot(2, "flex-1 w-full rounded-[4px] min-h-0")}
            <InlineText
              value={ex("llExB", "Breakfast of champions (mostly crumbs).")}
              onChange={setEx("llExB")}
              editable={canEdit}
              className="text-[9.5px] font-medium"
            />
          </div>
        </div>
      </section>

      {showDetails && (
        <footer className="mt-2.5 border-t pt-2" style={{ borderColor: hairline }}>
          <div
            className="flex items-center justify-between px-3 py-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.12em]"
            style={{ backgroundColor: butter, color: "#252525" }}
          >
            <InlineText
              value={ex(
                "llSnoozeBar",
                "07:15 SNOOZE  →  07:30 SNOOZE AGAIN  →  07:50 PANIC COFFEE"
              )}
              onChange={setEx("llSnoozeBar")}
              editable={canEdit}
            />
            <span className="shrink-0">P.02</span>
          </div>
        </footer>
      )}
    </div>
  );
}
