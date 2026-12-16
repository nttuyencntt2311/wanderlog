"use client";

import React from "react";
import type { EverydayMorningLayoutId } from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { EverydayMorningSharedCtx } from "./everyday-morning-part1";

export function renderEverydayMorningPart2(
  layout: EverydayMorningLayoutId,
  s: EverydayMorningSharedCtx
): React.ReactNode | null {
  const { canEdit, isSpreadHalf, showDetails, isDark, paperStyle, tx, setTx, renderPhoto } = s;

  const inkMain = isDark ? "text-[#F7F5F0]" : "text-[#1E2022]";
  const inkHeading = isDark ? "text-[#EAD28B]" : "text-[#1D3549]";
  const inkMuted = isDark ? "text-[#F7F5F0]/70" : "text-[#6E8898]";
  const inkBrick = isDark ? "text-[#E88D7A]" : "text-[#A64B3A]";
  const borderRule = isDark ? "border-[#F7F5F0]/25" : "border-[#D8D4CC]";
  const borderStrong = isDark ? "border-[#F7F5F0]/60" : "border-[#1E2022]";
  const cardBg = isDark ? "bg-[#F7F5F0]/8" : "bg-[#F7F5F0]";
  const tintBg = isDark ? "bg-[#F7F5F0]/10" : "bg-[#D8D4CC]/25";
  const pad = isSpreadHalf ? "p-4" : "p-6 sm:p-8";

  // ---------------------------------------------------------------------------
  // 10 · Small Conversations (P. 10)
  // ---------------------------------------------------------------------------
  if (layout === "em-conversations") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Broadsheet Masthead */}
        <header className={`border-b-2 pb-2 ${borderStrong}`}>
          <div className="flex items-baseline justify-between">
            <InlineText
              value={tx("em10Chap", "CHAPTER 07 · OVERHEARD BROADSHEET")}
              onCommit={setTx("em10Chap")}
              canEdit={canEdit}
              className={`font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkBrick}`}
            />
            <InlineText
              value={tx("em10Page", "P. 10")}
              onCommit={setTx("em10Page")}
              canEdit={canEdit}
              className="font-mono-meta text-[8px] uppercase tabular-nums"
            />
          </div>
          <InlineText
            value={tx("em10Title", "07. Small Conversations")}
            onCommit={setTx("em10Title")}
            canEdit={canEdit}
            className={`mt-1 block font-editorial leading-tight ${inkHeading} ${
              isSpreadHalf ? "text-[16px]" : "text-[22px]"
            }`}
          />
        </header>

        {/* 3-Column Broadsheet */}
        <section className="my-3 grid flex-1 min-h-0 grid-cols-3 gap-3 items-stretch">
          {/* Col 1: Quote 1 + Photo 1 */}
          <div className={`flex flex-col justify-between gap-2.5 border-r pr-2.5 ${borderRule}`}>
            <div>
              <InlineText
                value={tx("em10T1", "09:14 AM · FLOWER KIOSK")}
                onCommit={setTx("em10T1")}
                canEdit={canEdit}
                className={`block font-mono-meta text-[6.5px] uppercase ${inkBrick}`}
              />
              <InlineText
                value={tx(
                  "em10Q1",
                  "“Take the tighter buds—they will open right around Sunday afternoon.”"
                )}
                onCommit={setTx("em10Q1")}
                canEdit={canEdit}
                multiline
                className="mt-1 block font-editorial italic text-[9.5px] leading-[1.45]"
              />
            </div>
            <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
              {renderPhoto(0, "h-full w-full", { dark: isDark })}
            </div>
          </div>

          {/* Col 2: Photo 2 + Quote 2 */}
          <div className={`flex flex-col justify-between gap-2.5 border-r pr-2.5 ${borderRule}`}>
            <div className={`h-[52%] min-h-0 border p-1 ${borderRule} ${cardBg}`}>
              {renderPhoto(1, "h-full w-full", { dark: isDark })}
            </div>
            <div>
              <InlineText
                value={tx("em10T2", "09:19 AM · BENCH NO. 12")}
                onCommit={setTx("em10T2")}
                canEdit={canEdit}
                className={`block font-mono-meta text-[6.5px] uppercase ${inkBrick}`}
              />
              <InlineText
                value={tx(
                  "em10Q2",
                  "“He still walks the same loop every morning, even after the bakery moved.”"
                )}
                onCommit={setTx("em10Q2")}
                canEdit={canEdit}
                multiline
                className="mt-1 block font-editorial italic text-[9.5px] leading-[1.45]"
              />
            </div>
          </div>

          {/* Col 3: Quote 3 + Archival Note Box */}
          <div className="flex flex-col justify-between gap-2.5">
            <div>
              <InlineText
                value={tx("em10T3", "09:24 AM · CROSSWALK")}
                onCommit={setTx("em10T3")}
                canEdit={canEdit}
                className={`block font-mono-meta text-[6.5px] uppercase ${inkBrick}`}
              />
              <InlineText
                value={tx(
                  "em10Q3",
                  "“Look—no jacket needed anymore. The mist is already gone.”"
                )}
                onCommit={setTx("em10Q3")}
                canEdit={canEdit}
                multiline
                className="mt-1 block font-editorial italic text-[9.5px] leading-[1.45]"
              />
            </div>

            {showDetails && (
              <aside className={`border p-2.5 ${borderStrong} ${tintBg}`}>
                <InlineText
                  value={tx("em10BoxH", "ARCHIVAL NOTE")}
                  onCommit={setTx("em10BoxH")}
                  canEdit={canEdit}
                  className={`block font-mono-meta text-[6.5px] uppercase tracking-[0.14em] ${inkHeading}`}
                />
                <InlineText
                  value={tx(
                    "em10BoxB",
                    "Recorded verbatim in pencil within two minutes of hearing. Names unknown; voices familiar."
                  )}
                  onCommit={setTx("em10BoxB")}
                  canEdit={canEdit}
                  multiline
                  className="mt-1 block font-editorial text-[8.5px] leading-[1.45] opacity-90"
                />
              </aside>
            )}
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em10FootL", "KIOSK & BENCH NO. 12 · OVERHEARD FRAGMENTS")}
            onCommit={setTx("em10FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("em10FootR", "09:14 — 09:28 AM")}
            onCommit={setTx("em10FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 11 · Personal Chronicle (P. 11)
  // ---------------------------------------------------------------------------
  if (layout === "em-chronicle") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <InlineText
            value={tx("em11Chap", "ESSAY · PERSONAL CHRONICLE")}
            onCommit={setTx("em11Chap")}
            canEdit={canEdit}
            className={`font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
          />
          <InlineText
            value={tx("em11Page", "P. 11")}
            onCommit={setTx("em11Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        <div className="my-3 flex flex-1 min-h-0 flex-col gap-3">
          <InlineText
            value={tx("em11Title", "Why Ordinary Mornings Disappear")}
            onCommit={setTx("em11Title")}
            canEdit={canEdit}
            className={`font-editorial italic leading-tight ${inkHeading} ${
              isSpreadHalf ? "text-[17px]" : "text-[23px]"
            }`}
          />

          <div className="grid flex-1 min-h-0 grid-cols-2 gap-4">
            {/* Left Essay Column + Footnote [A] */}
            <div className="flex flex-col justify-between gap-2.5 min-h-0">
              <InlineText
                value={tx(
                  "em11Col1",
                  "We photograph departures, summits, and anniversaries because they announce themselves. An ordinary Tuesday before ten o'clock never asks to be kept. It simply hands you a warm cup, a patch of sun on plaster, and moves on."
                )}
                onCommit={setTx("em11Col1")}
                canEdit={canEdit}
                multiline
                className="font-editorial text-[9.5px] leading-[1.6]"
              />

              <div className={`border p-2 ${borderRule} ${tintBg}`}>
                <div className="flex items-center gap-2.5">
                  <div className={`h-14 w-14 shrink-0 border p-0.5 ${borderRule} ${cardBg}`}>
                    {renderPhoto(0, "h-full w-full", { dark: isDark })}
                  </div>
                  <div className="min-w-0">
                    {showDetails && (
                      <span className={`block font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>
                        FOOTNOTE [A]
                      </span>
                    )}
                    <InlineText
                      value={tx("em11FnA", "Steam rising off porcelain at 07:31 AM.")}
                      onCommit={setTx("em11FnA")}
                      canEdit={canEdit}
                      multiline
                      className="mt-0.5 block font-editorial italic text-[8.5px] leading-snug opacity-85"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Essay Column + Footnote [B] */}
            <div className="flex flex-col justify-between gap-2.5 min-h-0">
              <div className={`border p-2 ${borderRule} ${tintBg}`}>
                <div className="flex items-center gap-2.5">
                  <div className={`h-14 w-14 shrink-0 border p-0.5 ${borderRule} ${cardBg}`}>
                    {renderPhoto(1, "h-full w-full", { dark: isDark })}
                  </div>
                  <div className="min-w-0">
                    {showDetails && (
                      <span className={`block font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>
                        FOOTNOTE [B]
                      </span>
                    )}
                    <InlineText
                      value={tx("em11FnB", "Shadow of the iron gate across gravel.")}
                      onCommit={setTx("em11FnB")}
                      canEdit={canEdit}
                      multiline
                      className="mt-0.5 block font-editorial italic text-[8.5px] leading-snug opacity-85"
                    />
                  </div>
                </div>
              </div>

              <InlineText
                value={tx(
                  "em11Col2",
                  "Years later, though, it is never the itinerary that comes back first. It is the exact weight of the air, the sound of someone sweeping wet leaves, and the quiet relief of having nowhere urgent to be for another hour."
                )}
                onCommit={setTx("em11Col2")}
                canEdit={canEdit}
                multiline
                className="font-editorial text-[9.5px] leading-[1.6]"
              />
            </div>
          </div>
        </div>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em11FootL", "FIELD ESSAY · OCT 14")}
            onCommit={setTx("em11FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("em11FootR", "2 PHOTO FOOTNOTES")}
            onCommit={setTx("em11FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 12 · Cartographic Route (P. 12)
  // ---------------------------------------------------------------------------
  if (layout === "em-route-map") {
    const waypoints = [
      { idx: 0, code: "WP-01", k: "em12W1", d: "NORTH SHORE · 06:42" },
      { idx: 1, code: "WP-02", k: "em12W2", d: "CAFÉ DU LAC · 07:12" },
      { idx: 2, code: "WP-03", k: "em12W3", d: "WILLOW WALL · 08:50" },
      { idx: 3, code: "WP-04", k: "em12W4", d: "SOUTH GATE · 09:40" },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("em12Chap", "CHAPTER 08 · CARTOGRAPHIC ROUTE")}
              onCommit={setTx("em12Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
            />
            <InlineText
              value={tx("em12Title", "08. The Walk Back — 2.4 km Loop")}
              onCommit={setTx("em12Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[15px]" : "text-[19px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em12Page", "P. 12")}
            onCommit={setTx("em12Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* Top 2 Waypoints + Center Vector Lake Map + Bottom 2 Waypoints */}
        <div className="my-2.5 flex flex-1 min-h-0 flex-col justify-between gap-2">
          <div className="grid h-[27%] min-h-0 grid-cols-2 gap-3">
            {waypoints.slice(0, 2).map((w) => (
              <div key={w.code} className="flex flex-col min-h-0">
                <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                  {renderPhoto(w.idx, "h-full w-full", { dark: isDark })}
                </div>
                <div className="mt-0.5 flex items-baseline justify-between">
                  <span className={`font-mono-meta text-[6.5px] font-semibold ${inkBrick}`}>{w.code}</span>
                  <InlineText
                    value={tx(w.k, w.d)}
                    onCommit={setTx(w.k)}
                    canEdit={canEdit}
                    className="font-mono-meta text-[6.5px] uppercase opacity-75"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Central Vector Map SVG */}
          <div className={`relative flex-1 min-h-0 border overflow-hidden ${borderRule} ${tintBg}`}>
            <svg
              className="h-full w-full"
              viewBox="0 0 400 180"
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Coordinate Grid */}
              {showDetails && (
                <g stroke={isDark ? "#F7F5F0" : "#6E8898"} strokeOpacity="0.18" strokeWidth="0.7">
                  <line x1="80" y1="0" x2="80" y2="180" />
                  <line x1="160" y1="0" x2="160" y2="180" />
                  <line x1="240" y1="0" x2="240" y2="180" />
                  <line x1="320" y1="0" x2="320" y2="180" />
                  <line x1="0" y1="45" x2="400" y2="45" />
                  <line x1="0" y1="90" x2="400" y2="90" />
                  <line x1="0" y1="135" x2="400" y2="135" />
                </g>
              )}
              {/* Lake Basin Contour */}
              <path
                d="M110 35 C165 18, 255 24, 295 55 C325 78, 310 132, 260 148 C200 166, 120 152, 95 112 C78 85, 82 44, 110 35 Z"
                fill="#1D3549"
                fillOpacity={isDark ? "0.45" : "0.14"}
                stroke="#1D3549"
                strokeOpacity={isDark ? "0.8" : "0.55"}
                strokeWidth="1.5"
              />
              {/* Dashed Walking Route */}
              <path
                d="M85 38 C140 16, 265 18, 315 58 C342 84, 326 138, 270 156 C210 172, 130 162, 92 135"
                stroke="#6E8898"
                strokeWidth="2.2"
                strokeDasharray="6 4"
              />
              {/* 4 Brick Red Waypoint Dots */}
              <circle cx="85" cy="38" r="5" fill="#A64B3A" />
              <circle cx="315" cy="58" r="5" fill="#A64B3A" />
              <circle cx="270" cy="156" r="5" fill="#A64B3A" />
              <circle cx="92" cy="135" r="5" fill="#A64B3A" />
            </svg>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <InlineText
                value={tx("em12Basin", "West Lake Basin · 2.4 km")}
                onCommit={setTx("em12Basin")}
                canEdit={canEdit}
                className={`pointer-events-auto font-editorial italic text-[11px] ${inkHeading}`}
              />
            </div>
          </div>

          <div className="grid h-[27%] min-h-0 grid-cols-2 gap-3">
            {waypoints.slice(2, 4).map((w) => (
              <div key={w.code} className="flex flex-col min-h-0">
                <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                  {renderPhoto(w.idx, "h-full w-full", { dark: isDark })}
                </div>
                <div className="mt-0.5 flex items-baseline justify-between">
                  <span className={`font-mono-meta text-[6.5px] font-semibold ${inkBrick}`}>{w.code}</span>
                  <InlineText
                    value={tx(w.k, w.d)}
                    onCommit={setTx(w.k)}
                    canEdit={canEdit}
                    className="font-mono-meta text-[6.5px] uppercase opacity-75"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em12FootL", "SCALE 1:5000 · MAGNETIC NORTH")}
            onCommit={setTx("em12FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("em12FootR", "4 WAYPOINTS LOGGED")}
            onCommit={setTx("em12FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 13 · Chronological Timeline (P. 13)
  // ---------------------------------------------------------------------------
  if (layout === "em-timeline") {
    const nodes = [
      {
        idx: 0,
        code: "NODE 01",
        timeK: "em13T1",
        timeD: "09:40 AM",
        titleK: "em13H1",
        titleD: "Stone Steps by South Gate",
        noteK: "em13N1",
        noteD: "Pavement already warm; shadows shrinking to thin edges.",
      },
      {
        idx: 1,
        code: "NODE 02",
        timeK: "em13T2",
        timeD: "09:48 AM",
        titleK: "em13H2",
        titleD: "Corner Tailor Window",
        noteK: "em13N2",
        noteD: "Bolts of pale linen stacked beside an open radio.",
      },
      {
        idx: 2,
        code: "NODE 03",
        timeK: "em13T3",
        timeD: "09:56 AM",
        titleK: "em13H3",
        titleD: "Alleyway Bougainvillea",
        noteK: "em13N3",
        noteD: "Dropped petals gathered along the drainage grate.",
      },
      {
        idx: 3,
        code: "NODE 04",
        timeK: "em13T4",
        timeD: "10:05 AM",
        titleK: "em13H4",
        titleD: "Front Door Keys",
        noteK: "em13N4",
        noteD: "Brass key turning twice; quiet coolness of the hallway.",
      },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("em13Chap", "CHAPTER 08 · CHRONOLOGICAL LOG")}
              onCommit={setTx("em13Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
            />
            <InlineText
              value={tx("em13Title", "08. Return Timeline")}
              onCommit={setTx("em13Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[16px]" : "text-[20px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em13Page", "P. 13")}
            onCommit={setTx("em13Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* Vertical Timeline Spine + 4 Nodes */}
        <section className="relative my-3 flex flex-1 min-h-0 flex-col justify-between gap-2.5 pl-4">
          <div className={`pointer-events-none absolute bottom-2 left-[5px] top-2 w-px ${isDark ? "bg-[#F7F5F0]/30" : "bg-[#1D3549]/35"}`} />
          {nodes.map((n) => (
            <div key={n.code} className="relative grid flex-1 min-h-0 grid-cols-12 gap-3 items-center">
              {/* Timeline dot */}
              <span className="absolute -left-4 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-[#A64B3A] bg-[#F7F5F0]" />

              <div className="col-span-3 flex flex-col">
                <InlineText
                  value={tx(n.timeK, n.timeD)}
                  onCommit={setTx(n.timeK)}
                  canEdit={canEdit}
                  className={`font-mono-meta text-[8px] font-semibold tabular-nums ${inkBrick}`}
                />
                {showDetails && (
                  <span className={`font-mono-meta text-[6.5px] uppercase ${inkMuted}`}>
                    {n.code}
                  </span>
                )}
              </div>

              <div className={`col-span-4 h-full min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                {renderPhoto(n.idx, "h-full w-full", { dark: isDark })}
              </div>

              <div className="col-span-5 flex flex-col justify-center">
                <InlineText
                  value={tx(n.titleK, n.titleD)}
                  onCommit={setTx(n.titleK)}
                  canEdit={canEdit}
                  className={`font-editorial font-medium text-[10px] leading-snug ${inkHeading}`}
                />
                <InlineText
                  value={tx(n.noteK, n.noteD)}
                  onCommit={setTx(n.noteK)}
                  canEdit={canEdit}
                  multiline
                  className="mt-0.5 font-editorial text-[8.5px] leading-snug opacity-85"
                />
              </div>
            </div>
          ))}
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em13FootL", "25 MINUTES · 4 CHECKPOINTS")}
            onCommit={setTx("em13FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("em13FootR", "FRAMES 24A–29A")}
            onCommit={setTx("em13FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 14 · Archival Specimen Grid (P. 14)
  // ---------------------------------------------------------------------------
  if (layout === "em-specimen-grid") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("em14Chap", "CHAPTER 09 · 10:10 AM")}
              onCommit={setTx("em14Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
            />
            <InlineText
              value={tx("em14Title", "09. Fragments of the Morning")}
              onCommit={setTx("em14Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[15px]" : "text-[19px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em14Page", "P. 14 · ART-01–06")}
            onCommit={setTx("em14Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tabular-nums"
          />
        </header>

        {/* 2x3 Museum Specimen Catalog */}
        <section className="my-2.5 grid flex-1 min-h-0 grid-cols-2 grid-rows-3 gap-2.5">
          {/* ART-01: Transit Ticket */}
          <article className={`flex flex-col justify-between border p-2 ${borderRule} ${cardBg}`}>
            <div className={`flex justify-between border-b pb-1 ${borderRule}`}>
              <span className={`font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>ART-01 · TRANSIT TICKET</span>
              <span className="font-mono-meta text-[6px] uppercase opacity-65">COAT POCKET</span>
            </div>
            <div className="my-auto flex items-center justify-center py-1">
              <div className="w-[82%] -rotate-2 border border-[#1E2022] bg-[#EAD28B]/45 px-2 py-1.5 text-[#1E2022] font-mono-meta text-[6.5px]">
                <div className="flex justify-between border-b border-dashed border-[#1E2022] pb-0.5">
                  <span>LINE 04 · ZONE A</span>
                  <span className="text-[#A64B3A]">#88412</span>
                </div>
                <div className="py-0.5 text-center font-medium">VALID 06:30 — 09:30</div>
              </div>
            </div>
            <InlineText
              value={tx("em14C1", "Folded fare stub carried unused after deciding to walk.")}
              onCommit={setTx("em14C1")}
              canEdit={canEdit}
              className="font-editorial text-[7.5px] opacity-80 leading-tight"
            />
          </article>

          {/* ART-02: Pressed Willow Leaf */}
          <article className={`flex flex-col justify-between border p-2 ${borderRule} ${cardBg}`}>
            <div className={`flex justify-between border-b pb-1 ${borderRule}`}>
              <span className={`font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>ART-02 · WILLOW LEAF</span>
              <span className="font-mono-meta text-[6px] uppercase opacity-65">08:57 AM</span>
            </div>
            <div className="my-auto flex items-center justify-center py-1">
              <div className={`relative flex h-14 w-[76%] items-center justify-center border ${borderRule} ${tintBg}`}>
                {showDetails && (
                  <div className="absolute -top-1.5 left-1/2 h-2.5 w-8 -translate-x-1/2 rotate-2 border border-[#D8D4CC] bg-[#EAD28B]/60" />
                )}
                <svg className="h-9 w-24" viewBox="0 0 140 80" fill="none">
                  <path
                    d="M12 45 C35 20, 95 18, 128 38 C98 58, 38 60, 12 45 Z"
                    fill="#6E8898"
                    fillOpacity="0.4"
                    stroke="#1D3549"
                    strokeWidth="1.8"
                  />
                  <path d="M12 45 Q70 39 128 38" stroke="#1D3549" strokeWidth="1.2" />
                </svg>
              </div>
            </div>
            <InlineText
              value={tx("em14C2", "Salix babylonica leaf mounted with acid-free tape.")}
              onCommit={setTx("em14C2")}
              canEdit={canEdit}
              className="font-editorial text-[7.5px] opacity-80 leading-tight"
            />
          </article>

          {/* ART-03: Napkin Imprint */}
          <article className={`flex flex-col justify-between border p-2 ${borderRule} ${cardBg}`}>
            <div className={`flex justify-between border-b pb-1 ${borderRule}`}>
              <span className={`font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>ART-03 · NAPKIN IMPRINT</span>
              <span className="font-mono-meta text-[6px] uppercase opacity-65">TABLE 04</span>
            </div>
            <div className="my-auto flex items-center justify-center py-1">
              <div className="flex h-14 w-14 rotate-1 items-center justify-center border border-[#D8D4CC] bg-[#F7F5F0] shadow-xs">
                <svg className="h-11 w-11" viewBox="0 0 120 120" fill="none">
                  <circle cx="60" cy="60" r="40" stroke="#A64B3A" strokeOpacity="0.5" strokeWidth="3.5" strokeDasharray="22 3 34 5" />
                  <circle cx="62" cy="58" r="37" stroke="#1E2022" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="14 8" />
                </svg>
              </div>
            </div>
            <InlineText
              value={tx("em14C3", "Dark roast espresso ring on unbleached cotton napkin.")}
              onCommit={setTx("em14C3")}
              canEdit={canEdit}
              className="font-editorial text-[7.5px] opacity-80 leading-tight"
            />
          </article>

          {/* ART-04: Notebook Fragment */}
          <article className={`flex flex-col justify-between border p-2 ${borderRule} ${cardBg}`}>
            <div className={`flex justify-between border-b pb-1 ${borderRule}`}>
              <span className={`font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>ART-04 · NOTEBOOK SKETCH</span>
              <span className="font-mono-meta text-[6px] uppercase opacity-65">09:18 AM</span>
            </div>
            <div className="my-auto flex items-center justify-center py-1">
              <div className="w-[82%] -rotate-1 border border-[#1E2022]/70 bg-[#F7F5F0] px-2 py-1 text-[#1D3549]">
                <svg className="h-7 w-full" viewBox="0 0 200 80" fill="none">
                  <path d="M10 60 Q60 48 110 56 T190 50" stroke="#1D3549" strokeWidth="2" />
                  <path d="M40 52 L40 22 M40 30 L56 26" stroke="#1D3549" strokeWidth="1.5" />
                  <circle cx="145" cy="24" r="8" stroke="#A64B3A" strokeWidth="1.5" />
                </svg>
                <div className="font-handwriting text-[9px] leading-none">east shore bench + post</div>
              </div>
            </div>
            <InlineText
              value={tx("em14C4", "Torn pocket-book corner with quick horizon elevation sketch.")}
              onCommit={setTx("em14C4")}
              canEdit={canEdit}
              className="font-editorial text-[7.5px] opacity-80 leading-tight"
            />
          </article>

          {/* ART-05: Film Canister Tag */}
          <article className={`flex flex-col justify-between border p-2 ${borderRule} ${cardBg}`}>
            <div className={`flex justify-between border-b pb-1 ${borderRule}`}>
              <span className={`font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>ART-05 · FILM CANISTER</span>
              <span className="font-mono-meta text-[6px] uppercase opacity-65">ROLL 01</span>
            </div>
            <div className="my-auto flex items-center justify-center py-1">
              <div className="w-[82%] border-2 border-[#1E2022] bg-[#EAD28B] px-2 py-1 text-[#1E2022]">
                <div className="flex justify-between border-b border-[#1E2022] pb-0.5 font-mono-meta text-[6.5px] font-semibold">
                  <span>PORTRA 400</span>
                  <span>135-36</span>
                </div>
                <div className="mt-0.5 font-handwriting text-[10px] text-[#1D3549]">Oct 14 · Morning Walk</div>
              </div>
            </div>
            <InlineText
              value={tx("em14C5", "Hand-labeled canister sticker peeled flat at 10:12 AM.")}
              onCommit={setTx("em14C5")}
              canEdit={canEdit}
              className="font-editorial text-[7.5px] opacity-80 leading-tight"
            />
          </article>

          {/* ART-06: Weather Slip */}
          <article className={`flex flex-col justify-between border p-2 ${borderRule} ${cardBg}`}>
            <div className={`flex justify-between border-b pb-1 ${borderRule}`}>
              <span className={`font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>ART-06 · WEATHER SLIP</span>
              <span className="font-mono-meta text-[6px] uppercase opacity-65">10:10 AM</span>
            </div>
            <div className="my-auto flex items-center justify-center py-1">
              <div className={`w-[84%] border px-2 py-1 font-mono-meta text-[6.5px] tabular-nums ${borderStrong} ${tintBg}`}>
                <div className="flex justify-between">
                  <span>06:42 AM</span>
                  <span>19°C · MIST</span>
                </div>
                <div className="mt-0.5 flex justify-between">
                  <span>10:10 AM</span>
                  <span>22°C · CLEAR</span>
                </div>
              </div>
            </div>
            <InlineText
              value={tx("em14C6", "Temperature delta recorded upon returning indoors.")}
              onCommit={setTx("em14C6")}
              canEdit={canEdit}
              className="font-editorial text-[7.5px] opacity-80 leading-tight"
            />
          </article>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em14FootL", "PHYSICAL TRACES · ARCHIVE BOX 01")}
            onCommit={setTx("em14FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("em14FootR", "6 SPECIMENS CATALOGED")}
            onCommit={setTx("em14FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 15 · Overlapping Prints (P. 15)
  // ---------------------------------------------------------------------------
  if (layout === "em-overlapping") {
    const indexItems = [
      { code: "[I]", k: "em15I1", d: "01A · Mist" },
      { code: "[II]", k: "em15I2", d: "06A · Table" },
      { code: "[III]", k: "em15I3", d: "14A · Water" },
      { code: "[IV]", k: "em15I4", d: "22A · Bench" },
      { code: "[V]", k: "em15I5", d: "31A · Keys" },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("em15Chap", "CHAPTER 09 · DARKROOM WORK PRINTS")}
              onCommit={setTx("em15Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
            />
            <InlineText
              value={tx("em15Title", "09. Overlapping Prints")}
              onCommit={setTx("em15Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[16px]" : "text-[20px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em15Page", "P. 15")}
            onCommit={setTx("em15Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* 5 Staggered Overlapping Analog Prints */}
        <section className="relative my-3 flex-1 min-h-0">
          {/* Print I */}
          <div className="absolute left-0 top-1 z-10 h-[42%] w-[46%] -rotate-2 border border-[#D8D4CC] bg-[#F7F5F0] p-1.5 shadow-sm">
            {renderPhoto(0, "h-full w-full", { dark: false })}
            {showDetails && (
              <span className="absolute bottom-2 left-2 bg-[#1E2022]/75 px-1 font-mono-meta text-[6.5px] text-[#F7F5F0]">
                [I]
              </span>
            )}
          </div>

          {/* Print II */}
          <div className="absolute right-1 top-3 z-20 h-[38%] w-[44%] rotate-2 border border-[#D8D4CC] bg-[#F7F5F0] p-1.5 shadow-md">
            {renderPhoto(1, "h-full w-full", { dark: false })}
            {showDetails && (
              <span className="absolute bottom-2 right-2 bg-[#1E2022]/75 px-1 font-mono-meta text-[6.5px] text-[#F7F5F0]">
                [II]
              </span>
            )}
          </div>

          {/* Print III (Center hero) */}
          <div className="absolute left-[22%] top-[28%] z-30 h-[44%] w-[54%] border border-[#1E2022]/30 bg-[#F7F5F0] p-1.5 shadow-lg">
            {renderPhoto(2, "h-full w-full", { dark: false })}
            {showDetails && (
              <span className="absolute top-2 left-2 bg-[#A64B3A] px-1 font-mono-meta text-[6.5px] text-[#F7F5F0]">
                [III]
              </span>
            )}
          </div>

          {/* Print IV */}
          <div className="absolute bottom-1 left-2 z-20 h-[36%] w-[44%] rotate-1 border border-[#D8D4CC] bg-[#F7F5F0] p-1.5 shadow-md">
            {renderPhoto(3, "h-full w-full", { dark: false })}
            {showDetails && (
              <span className="absolute bottom-2 left-2 bg-[#1E2022]/75 px-1 font-mono-meta text-[6.5px] text-[#F7F5F0]">
                [IV]
              </span>
            )}
          </div>

          {/* Print V */}
          <div className="absolute bottom-2 right-0 z-40 h-[35%] w-[42%] -rotate-2 border border-[#D8D4CC] bg-[#F7F5F0] p-1.5 shadow-md">
            {renderPhoto(4, "h-full w-full", { dark: false })}
            {showDetails && (
              <span className="absolute bottom-2 right-2 bg-[#1E2022]/75 px-1 font-mono-meta text-[6.5px] text-[#F7F5F0]">
                [V]
              </span>
            )}
          </div>
        </section>

        {/* 5-Column Monospaced Print Index Footer */}
        <footer className={`grid grid-cols-5 gap-1.5 border-t pt-2 ${borderRule}`}>
          {indexItems.map((it) => (
            <div key={it.code} className="min-w-0">
              <span className={`block font-mono-meta text-[6.5px] font-semibold ${inkBrick}`}>{it.code}</span>
              <InlineText
                value={tx(it.k, it.d)}
                onCommit={setTx(it.k)}
                canEdit={canEdit}
                className="block truncate font-mono-meta text-[6.5px] uppercase opacity-75"
              />
            </div>
          ))}
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 16 · What Remains — Plate 16 (P. 16)
  // ---------------------------------------------------------------------------
  if (layout === "em-still-life") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <InlineText
            value={tx("em16Chap", "CHAPTER 10 · 10:25 — WHAT REMAINS")}
            onCommit={setTx("em16Chap")}
            canEdit={canEdit}
            className={`font-mono-meta text-[7.5px] uppercase tracking-[0.16em] ${inkMuted}`}
          />
          <InlineText
            value={tx("em16Page", "P. 16")}
            onCommit={setTx("em16Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* Centered Quiet Large Plate */}
        <section className="my-4 flex flex-1 min-h-0 items-center justify-center">
          <div className={`h-[92%] w-[86%] border p-2 shadow-xs ${borderRule} ${cardBg}`}>
            {renderPhoto(0, "h-full w-full", { dark: isDark })}
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          {showDetails ? (
            <InlineText
              value={tx("em16Hand", "keys, notebook, one willow leaf.")}
              onCommit={setTx("em16Hand")}
              canEdit={canEdit}
              className={`font-handwriting text-[13px] ${inkHeading}`}
            />
          ) : (
            <span />
          )}
          <InlineText
            value={tx("em16Cap", "PLATE 16 · ENTRYWAY TABLE · 10:25 AM")}
            onCommit={setTx("em16Cap")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tracking-[0.12em] opacity-75 tabular-nums text-right"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 17 · Split Epilogue (P. 17)
  // ---------------------------------------------------------------------------
  if (layout === "em-epilogue") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${inkMain}`}
        style={paperStyle}
      >
        {/* Top 45% Wide Window Photograph */}
        <section className="relative h-[45%] min-h-0 w-full">
          {renderPhoto(0, "h-full w-full", { dark: true })}
          {showDetails && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E2022]/80 to-transparent px-5 py-2.5">
              <InlineText
                value={tx("em17Frame", "FRAME 36A · WINDOW LOOKING EAST · 10:25 AM")}
                onCommit={setTx("em17Frame")}
                canEdit={canEdit}
                className="pointer-events-auto font-mono-meta text-[7.5px] uppercase tracking-[0.14em] text-[#F7F5F0]"
              />
            </div>
          )}
        </section>

        {/* Bottom 55% Closing Reflection */}
        <section className={`flex flex-1 min-h-0 flex-col justify-between ${pad}`}>
          <div className="flex items-baseline justify-between">
            <InlineText
              value={tx("em17Title", "10. What Remains")}
              onCommit={setTx("em17Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[17px]" : "text-[22px]"
              }`}
            />
            <InlineText
              value={tx("em17Page", "P. 17")}
              onCommit={setTx("em17Page")}
              canEdit={canEdit}
              className="font-mono-meta text-[8px] uppercase tabular-nums opacity-75"
            />
          </div>

          <div className="my-2 grid grid-cols-2 gap-4">
            <InlineText
              value={tx(
                "em17Col1",
                "By half past ten the morning had already folded itself into the rest of the day. The kettle cooled, the café filled with lunch reservations, and the mist over the water vanished completely."
              )}
              onCommit={setTx("em17Col1")}
              canEdit={canEdit}
              multiline
              className="font-editorial text-[9.5px] leading-[1.6]"
            />
            <InlineText
              value={tx(
                "em17Col2",
                "What stays behind is smaller than a postcard: a roll of thirty-six exposures, a paper receipt in a coat pocket, and the quiet certainty that paying attention is its own kind of keeping."
              )}
              onCommit={setTx("em17Col2")}
              canEdit={canEdit}
              multiline
              className="font-editorial text-[9.5px] leading-[1.6]"
            />
          </div>

          <div className={`border-t pt-2.5 flex items-baseline justify-between gap-2 ${borderRule}`}>
            <InlineText
              value={tx(
                "em17Sign",
                "“10:25 AM — Nothing extraordinary happened. Everything mattered.”"
              )}
              onCommit={setTx("em17Sign")}
              canEdit={canEdit}
              className={`font-handwriting text-[14px] leading-snug ${inkHeading}`}
            />
          </div>
        </section>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 18 · Master Colophon (P. 18)
  // ---------------------------------------------------------------------------
  const indexRows = [
    { c: "01. FIRST LIGHT", t: "06:42", loc: "North Lake Shore", f: "01A–03A" },
    { c: "02. ARRIVAL", t: "07:12", loc: "Corner Café Facade", f: "04A–05A" },
    { c: "03. TABLE NO. 04", t: "07:28", loc: "Window Seat", f: "06A–08A" },
    { c: "04. BREAKFAST RECORD", t: "07:45", loc: "Café du Lac", f: "09A–10A" },
    { c: "05. PEOPLE PASSING BY", t: "08:15", loc: "Lakeside Promenade", f: "01A–12A" },
    { c: "06. LAKE OBSERVATION", t: "08:50", loc: "East Willow Wall", f: "13A–18A" },
    { c: "07. SMALL CONVERSATIONS", t: "09:15", loc: "Kiosk & Bench No. 12", f: "19A–23A" },
    { c: "08. THE WALK BACK", t: "09:40", loc: "WP-01 → WP-04", f: "24A–29A" },
    { c: "09. FRAGMENTS", t: "10:10", loc: "Archive Box 01", f: "30A–33A" },
    { c: "10. WHAT REMAINS", t: "10:25", loc: "Entryway & Window", f: "34A–36A" },
  ];

  return (
    <div
      className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
      style={paperStyle}
    >
      {/* Top Archive Title */}
      <header className={`flex items-baseline justify-between border-b-2 pb-2 ${borderStrong}`}>
        <div>
          <InlineText
            value={tx("em18Kicker", "MASTER ARCHIVAL COLOPHON · BACK COVER INDEX")}
            onCommit={setTx("em18Kicker")}
            canEdit={canEdit}
            className={`block font-mono-meta text-[7px] uppercase tracking-[0.14em] ${inkBrick}`}
          />
          <InlineText
            value={tx("em18Title", "The Morning We Almost Forgot")}
            onCommit={setTx("em18Title")}
            canEdit={canEdit}
            className={`font-editorial leading-tight ${inkHeading} ${
              isSpreadHalf ? "text-[16px]" : "text-[22px]"
            }`}
          />
          <InlineText
            value={tx("em18Sub", "An ordinary morning, worth remembering.")}
            onCommit={setTx("em18Sub")}
            canEdit={canEdit}
            className="block font-editorial italic text-[9.5px] opacity-80"
          />
        </div>
        <InlineText
          value={tx("em18Page", "P. 18 / FINIS")}
          onCommit={setTx("em18Page")}
          canEdit={canEdit}
          className="shrink-0 font-mono-meta text-[7.5px] uppercase tabular-nums"
        />
      </header>

      {/* Summary Bar + Roll Index Table + Library Archive Stamp Card */}
      <section className="my-2.5 flex flex-1 min-h-0 flex-col justify-between gap-2.5">
        {/* 4-cell Summary Bar */}
        <div className={`grid grid-cols-4 divide-x border ${borderStrong} ${tintBg}`}>
          {[
            { l: "TIME SPAN", k: "em18S1", d: "06:42 — 10:25" },
            { l: "DISTANCE", k: "em18S2", d: "2.4 KM WALKED" },
            { l: "TEMP", k: "em18S3", d: "19°C → 22°C" },
            { l: "FILM STOCK", k: "em18S4", d: "ROLL 01 / 36 EXP" },
          ].map((m) => (
            <div key={m.l} className="p-1.5">
              <span className={`block font-mono-meta text-[6px] uppercase ${inkHeading}`}>{m.l}</span>
              <InlineText
                value={tx(m.k, m.d)}
                onCommit={setTx(m.k)}
                canEdit={canEdit}
                className="mt-0.5 block font-mono-meta text-[7px] uppercase tabular-nums"
              />
            </div>
          ))}
        </div>

        {/* Roll Index Table */}
        <div className={`w-full border-y ${borderStrong}`}>
          <table className="w-full border-collapse text-left font-mono-meta text-[7px] tabular-nums">
            <thead>
              <tr className={`border-b ${borderRule} ${inkHeading}`}>
                <th className="py-1 pr-2 uppercase">Chapter</th>
                <th className="py-1 pr-2 uppercase">Time</th>
                <th className="py-1 pr-2 uppercase">Location</th>
                <th className="py-1 text-right uppercase">Frames</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${borderRule}`}>
              {indexRows.map((row) => (
                <tr key={row.c}>
                  <td className="py-0.5 pr-2">{row.c}</td>
                  <td className="py-0.5 pr-2 opacity-80">{row.t}</td>
                  <td className="py-0.5 pr-2 opacity-85">{row.loc}</td>
                  <td className="py-0.5 text-right opacity-80">{row.f}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stamped Library Archive Card */}
        <article className={`flex items-center justify-between gap-3 border p-2.5 ${borderStrong} ${tintBg}`}>
          <div className="min-w-0 flex-1">
            <InlineText
              value={tx("em18Cat", "PERSONAL FIELD ARCHIVE · CATALOG #2026-1014")}
              onCommit={setTx("em18Cat")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[6.5px] uppercase ${inkHeading}`}
            />
            <InlineText
              value={tx(
                "em18Colophon",
                "Set in Newsreader, Inter, JetBrains Mono, and Caveat on uncoated cotton paper (#F7F5F0). Photographed on 35mm Kodak Portra 400 and Kodak Gold 200."
              )}
              onCommit={setTx("em18Colophon")}
              canEdit={canEdit}
              multiline
              className="mt-1 block font-editorial text-[8.5px] leading-snug opacity-90"
            />
          </div>
          {showDetails && (
            <span className="shrink-0 -rotate-3 rounded-xs border-2 border-[#A64B3A] px-2 py-1 font-mono-meta text-[7px] font-semibold uppercase tracking-[0.08em] text-[#A64B3A]">
              CATALOGED &amp; PRESERVED
            </span>
          )}
        </article>
      </section>

      <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
        <InlineText
          value={tx("em18End", "End of Roll 01.")}
          onCommit={setTx("em18End")}
          canEdit={canEdit}
          className={`font-handwriting text-[13px] ${inkHeading}`}
        />
        <InlineText
          value={tx("em18FootR", "18 PLATES · 10 CHAPTERS · 3:4 EDITORIAL WRAPBOOK")}
          onCommit={setTx("em18FootR")}
          canEdit={canEdit}
          className="font-mono-meta text-[6.5px] uppercase tabular-nums opacity-70"
        />
      </footer>
    </div>
  );
}
