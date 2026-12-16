"use client";

import React from "react";
import type { EverydayOlddaysLayoutId } from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";

export interface EverydayOlddaysSharedCtx {
  canEdit: boolean;
  isSpreadHalf: boolean;
  showDetails: boolean;
  isDark: boolean;
  paperStyle: React.CSSProperties;
  tx: (key: string, fallback: string) => string;
  setTx: (key: string) => (val: string) => void;
  renderPhoto: (
    slotIndex: number,
    className: string,
    opts?: {
      dark?: boolean;
      rounded?: string;
      emptyLabel?: string;
      imgClassName?: string;
    }
  ) => React.ReactNode;
}

export function renderEverydayOlddaysPart1(
  layout: EverydayOlddaysLayoutId,
  s: EverydayOlddaysSharedCtx
): React.ReactNode | null {
  const { canEdit, isSpreadHalf, showDetails, isDark, paperStyle, tx, setTx, renderPhoto } = s;

  const inkMain = isDark ? "text-[#F4EFE6]" : "text-[#242422]";
  const inkGreen = isDark ? "text-[#DFCEB4]" : "text-[#2F483E]";
  const inkTerra = isDark ? "text-[#E69378]" : "text-[#C26D53]";
  const inkMuted = isDark ? "text-[#F4EFE6]/70" : "text-[#2F483E]/70";
  const borderRule = isDark ? "border-[#F4EFE6]/25" : "border-[#2F483E]/25";
  const borderStrong = isDark ? "border-[#F4EFE6]/60" : "border-[#242422]/70";
  const cardBg = isDark ? "bg-[#F4EFE6]/10" : "bg-[#F4EFE6]";
  const pad = isSpreadHalf ? "p-4" : "p-6 sm:p-8";

  // ---------------------------------------------------------------------------
  // 01 · Somewhere in the Old Days — Cover
  // ---------------------------------------------------------------------------
  if (layout === "od-cover") {
    return (
      <div
        className="relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden bg-[#242422]"
        style={paperStyle}
      >
        <div className="absolute inset-0 z-0">
          {renderPhoto(0, "h-full w-full", { dark: true })}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2/5 bg-gradient-to-b from-[#242422]/75 via-[#242422]/30 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/5 bg-gradient-to-t from-[#242422]/75 to-transparent" />

        <header className={`relative z-20 ${pad}`}>
          <InlineText
            value={tx("od01Title", "SOMEWHERE IN\nTHE OLD DAYS")}
            onCommit={setTx("od01Title")}
            canEdit={canEdit}
            multiline
            className={`font-editorial font-semibold uppercase leading-[1.02] tracking-[0.02em] text-[#F4EFE6] drop-shadow-sm ${
              isSpreadHalf ? "text-[20px]" : "text-[30px] sm:text-[34px]"
            }`}
          />
          <InlineText
            value={tx("od01Sub", "LITTLE MOMENTS FROM AN ORDINARY LIFE / 1998–2002")}
            onCommit={setTx("od01Sub")}
            canEdit={canEdit}
            className="mt-2 block font-mono-meta text-[8px] uppercase tracking-[0.18em] text-[#DFCEB4]"
          />
        </header>

        <footer className={`relative z-20 flex items-end justify-between ${pad}`}>
          {showDetails ? (
            <InlineText
              value={tx("od01Vol", "VOL. 01 · 35MM ARCHIVE")}
              onCommit={setTx("od01Vol")}
              canEdit={canEdit}
              className="font-mono-meta text-[7.5px] uppercase tracking-[0.16em] text-[#F4EFE6]/75"
            />
          ) : (
            <span />
          )}
          {showDetails && (
            <InlineText
              value={tx("od01Date", "99 05 14")}
              onCommit={setTx("od01Date")}
              canEdit={canEdit}
              className="font-mono-meta text-[13px] font-bold tracking-[0.22em] text-[#F26A3E] drop-shadow-[0_0_6px_rgba(242,106,62,0.55)] tabular-nums"
            />
          )}
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 02 · Prologue & Postage Stamp
  // ---------------------------------------------------------------------------
  if (layout === "od-prologue") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Top Row: 3-line Epigraph + Tilted Vietnamese Postage Stamp */}
        <header className="flex items-start justify-between gap-4">
          <div className="max-w-[62%]">
            <InlineText
              value={tx(
                "od02Epi",
                "Nothing extraordinary happened here.\nOnly morning coffee, rain on tin roofs,\nand the quiet hum of an ordinary street."
              )}
              onCommit={setTx("od02Epi")}
              canEdit={canEdit}
              multiline
              className={`font-editorial italic leading-[1.55] ${inkGreen} ${
                isSpreadHalf ? "text-[11px]" : "text-[14px]"
              }`}
            />
            <InlineText
              value={tx("od02Meta", "VOL. 01 — PERSONAL MEMORY ARCHIVE")}
              onCommit={setTx("od02Meta")}
              canEdit={canEdit}
              className={`mt-2.5 block font-mono-meta text-[7.5px] uppercase tracking-[0.16em] ${inkMuted}`}
            />
          </div>

          {showDetails && (
            <div className="relative shrink-0 pt-1 pr-1">
              {/* Circular Terracotta Postmark */}
              <div className="pointer-events-none absolute -left-8 top-4 flex h-14 w-14 -rotate-12 flex-col items-center justify-center rounded-full border border-dashed border-[#C26D53]/75 text-center font-mono-meta text-[5px] uppercase leading-tight text-[#C26D53]">
                <span>SAIGON / HANOI</span>
                <span className="font-bold">ARCHIVE</span>
                <span>VOL. 01 · 1999</span>
              </div>
              {/* Perforated Postage Stamp */}
              <div className="rotate-4 border-2 border-dotted border-[#2F483E]/60 bg-[#DFCEB4]/55 p-1.5 text-[#2F483E] shadow-xs">
                <div className="border border-[#2F483E]/50 bg-[#F4EFE6] px-2 py-1.5 text-center">
                  <div className="flex items-center justify-between gap-2 font-mono-meta text-[6px] font-bold">
                    <span>VN</span>
                    <span className="text-[#C26D53]">400đ</span>
                  </div>
                  <div className="my-1 font-editorial text-[10px] font-bold tracking-wider">HẺM</div>
                  <div className="font-mono-meta text-[5px] uppercase tracking-[0.14em] opacity-75">
                    BƯU CHÍNH
                  </div>
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Off-Axis Lower-Right Clean-Cut Photograph */}
        <section className="my-3 flex flex-1 min-h-0 items-end justify-end">
          <div className="flex h-[82%] w-[56%] flex-col min-h-0">
            <div className={`flex-1 min-h-0 border p-1.5 shadow-sm ${borderRule} ${cardBg}`}>
              {renderPhoto(0, "h-full w-full", { dark: isDark })}
            </div>
            <InlineText
              value={tx("od02Fig", "FIG. 01 — DOORSTEP, 08:10 AM")}
              onCommit={setTx("od02Fig")}
              canEdit={canEdit}
              className="mt-1.5 block text-right font-mono-meta text-[7px] uppercase tracking-[0.14em] opacity-75"
            />
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od02FootL", "SOMEWHERE IN THE OLD DAYS")}
            onCommit={setTx("od02FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tracking-[0.14em] opacity-70"
          />
          <InlineText
            value={tx("od02FootR", "01 / PROLOGUE")}
            onCommit={setTx("od02FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tracking-[0.14em] tabular-nums"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 03 · The Little Neighborhood (Hand-Drawn Alley Map)
  // ---------------------------------------------------------------------------
  if (layout === "od-alley-map") {
    const spots = [
      { idx: 0, num: "01 / ĐẦU NGÕ", k: "od03C1", d: "Where every morning begins" },
      { idx: 1, num: "02 / GỐC BÀNG", k: "od03C2", d: "Shade at noon, iced tea at three" },
      { idx: 2, num: "03 / HIÊN NHÀ SỐ 14", k: "od03C3", d: "Doors rarely locked before dark" },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <InlineText
            value={tx("od03Sub", "ALLEYWAY CARTOGRAPHY · 1998–2001")}
            onCommit={setTx("od03Sub")}
            canEdit={canEdit}
            className={`font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkTerra}`}
          />
          <InlineText
            value={tx("od03Title", "02 / THE LITTLE NEIGHBORHOOD")}
            onCommit={setTx("od03Title")}
            canEdit={canEdit}
            className={`font-editorial font-semibold ${inkGreen} ${
              isSpreadHalf ? "text-[12px]" : "text-[16px]"
            }`}
          />
        </header>

        {/* Hand-Drawn Alley Map SVG + 3 Linked Spots */}
        <section className="my-3 flex flex-1 min-h-0 flex-col justify-between gap-3">
          {/* Alley Map Illustration */}
          <div className={`relative h-[44%] min-h-0 border overflow-hidden ${borderRule} ${isDark ? "bg-[#F4EFE6]/8" : "bg-[#DCE6EC]/45"}`}>
            <svg
              className="h-full w-full"
              viewBox="0 0 420 180"
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Main Alleyway Spine & Side Lanes */}
              <path
                d="M20 95 L160 95 L220 75 L395 75"
                stroke="#8BAEC2"
                strokeWidth="18"
                strokeLinecap="round"
              />
              <path
                d="M160 95 L160 20 M255 75 L255 162"
                stroke="#8BAEC2"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Crisp Ink Outlines */}
              <path
                d="M20 95 L160 95 L220 75 L395 75"
                stroke="#2F483E"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              {/* Architectural House Footprints */}
              <rect x="42" y="34" width="66" height="36" fill="#DFCEB4" fillOpacity="0.7" stroke="#2F483E" strokeWidth="1" />
              <rect x="195" y="18" width="76" height="34" fill="#8FA18E" fillOpacity="0.45" stroke="#2F483E" strokeWidth="1" />
              <rect x="64" y="118" width="72" height="38" fill="#D9B25F" fillOpacity="0.45" stroke="#2F483E" strokeWidth="1" />
              <rect x="292" y="102" width="84" height="44" fill="#DFCEB4" fillOpacity="0.7" stroke="#2F483E" strokeWidth="1" />
              {/* 3 Terracotta Map Pins */}
              <circle cx="58" cy="95" r="6" fill="#C26D53" />
              <circle cx="218" cy="75" r="6" fill="#C26D53" />
              <circle cx="348" cy="75" r="6" fill="#C26D53" />
            </svg>
            {showDetails && (
              <div className="pointer-events-none absolute inset-x-3 bottom-2 flex justify-between font-mono-meta text-[6.5px] uppercase text-[#2F483E]">
                <span className="bg-[#F4EFE6]/90 px-1.5 py-0.5">01. Đầu ngõ</span>
                <span className="bg-[#F4EFE6]/90 px-1.5 py-0.5">02. Gốc bàng</span>
                <span className="bg-[#F4EFE6]/90 px-1.5 py-0.5">03. Hiên nhà số 14</span>
              </div>
            )}
          </div>

          {/* 3 Neighborhood Photos */}
          <div className="grid flex-1 min-h-0 grid-cols-3 gap-2.5">
            {spots.map((sp) => (
              <div key={sp.num} className="flex flex-col min-h-0">
                <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                  {renderPhoto(sp.idx, "h-full w-full", { dark: isDark })}
                </div>
                <span className={`mt-1 block font-mono-meta text-[6.5px] font-semibold uppercase ${inkTerra}`}>
                  {sp.num}
                </span>
                <InlineText
                  value={tx(sp.k, sp.d)}
                  onCommit={setTx(sp.k)}
                  canEdit={canEdit}
                  className="font-editorial italic text-[8px] leading-snug opacity-85"
                />
              </div>
            ))}
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od03FootL", "HAND-DRAWN MEMORY MAP")}
            onCommit={setTx("od03FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od03FootR", "03 / THE LITTLE NEIGHBORHOOD")}
            onCommit={setTx("od03FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 04 · Geometric Alley Study ("Narrow walls, wide skies.")
  // ---------------------------------------------------------------------------
  if (layout === "od-alley-study") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Upper Half Dusty Sage Band */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[44%]"
          style={{ backgroundColor: isDark ? "rgba(143,161,142,0.18)" : "#8FA18E" }}
        />

        {/* Oversized Watermark */}
        {showDetails && (
          <div className="pointer-events-none absolute left-4 top-8 z-0 select-none font-editorial text-[52px] font-bold uppercase leading-none tracking-tight text-[#F4EFE6]/20">
            THE ALLEY
          </div>
        )}

        <header className="relative z-10 flex items-baseline justify-between text-[#F4EFE6]">
          <InlineText
            value={tx("od04Chap", "CHAPTER 02 · GEOMETRIC STUDY")}
            onCommit={setTx("od04Chap")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tracking-[0.16em]"
          />
          <InlineText
            value={tx("od04Year", "1999 — CON HẺM NHỎ")}
            onCommit={setTx("od04Year")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tracking-[0.14em]"
          />
        </header>

        {/* Top Ultra-Wide Strip + Bottom Asymmetric Grid */}
        <section className="relative z-10 my-3 flex flex-1 min-h-0 flex-col gap-3">
          {/* Photo 1: Ultra-Wide Strip */}
          <div className="flex h-[28%] min-h-0 flex-col">
            <div className="flex-1 min-h-0 border border-[#F4EFE6]/70 bg-[#F4EFE6] p-1 shadow-sm">
              {renderPhoto(0, "h-full w-full", { dark: false })}
            </div>
            <InlineText
              value={tx("od04C1", "01 — Overhead utility lines cutting across the 7:00 AM sky.")}
              onCommit={setTx("od04C1")}
              canEdit={canEdit}
              className="mt-1 font-mono-meta text-[6.5px] text-[#F4EFE6]/90"
            />
          </div>

          {/* Lower Split: Tall Skinny Vertical Left + Caption & Tile Study Right */}
          <div className="grid flex-1 min-h-0 grid-cols-12 gap-3.5 items-stretch">
            <div className="col-span-4 flex flex-col min-h-0">
              <div className={`flex-1 min-h-0 border p-1 shadow-sm ${borderRule} ${cardBg}`}>
                {renderPhoto(1, "h-full w-full", { dark: isDark })}
              </div>
              <InlineText
                value={tx("od04C2", "02 — Green wooden louvred shutters.")}
                onCommit={setTx("od04C2")}
                canEdit={canEdit}
                className="mt-1 font-mono-meta text-[6.5px] opacity-75"
              />
            </div>

            <div className="col-span-8 flex flex-col justify-between gap-2.5 min-h-0 pt-2">
              <div>
                <InlineText
                  value={tx("od04Title", "Narrow walls, wide skies.")}
                  onCommit={setTx("od04Title")}
                  canEdit={canEdit}
                  className={`font-editorial italic leading-tight ${inkGreen} ${
                    isSpreadHalf ? "text-[16px]" : "text-[22px]"
                  }`}
                />
                <InlineText
                  value={tx(
                    "od04Body",
                    "Every house in the alley shared the same weathered lime-wash yellow, the same tall wooden shutters, and the same afternoon sunlight slipping across cement tiles."
                  )}
                  onCommit={setTx("od04Body")}
                  canEdit={canEdit}
                  multiline
                  className="mt-1.5 block font-editorial text-[9.5px] leading-[1.55] opacity-90"
                />
              </div>

              <div className="flex flex-1 min-h-0 flex-col">
                <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                  {renderPhoto(2, "h-full w-full", { dark: isDark })}
                </div>
                <InlineText
                  value={tx("od04C3", "03 — Encaustic cement tiles (gạch bông) cooled by morning shade.")}
                  onCommit={setTx("od04C3")}
                  canEdit={canEdit}
                  className="mt-1 font-mono-meta text-[6.5px] opacity-75"
                />
              </div>
            </div>
          </div>
        </section>

        <footer className={`relative z-10 flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od04FootL", "ALLEYWAY ARCHITECTURE")}
            onCommit={setTx("od04FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od04FootR", "04 / GEOMETRIC STUDY")}
            onCommit={setTx("od04FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 05 · Morning Routine Axis (Vertical Timeline)
  // ---------------------------------------------------------------------------
  if (layout === "od-morning-axis") {
    const entries = [
      { idx: 0, tk: "od05T1", td: "06:15", ck: "od05C1", cd: "First sunlight hits the glass bánh mì cart at the corner." },
      { idx: 1, tk: "od05T2", td: "06:40", ck: "od05C2", cd: "Aluminum phin dripping slow—condensed milk waiting at the bottom." },
      { idx: 2, tk: "od05T3", td: "07:05", ck: "od05C3", cd: "Mini bicycle ready by the yellow wall before the heat rises." },
      { idx: 3, tk: "od05T4", td: "07:30", ck: "od05C4", cd: "Morning paper folded twice on the low wooden stool." },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Vertically Rotated Margin Chapter Title */}
        {showDetails && (
          <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] font-mono-meta text-[8px] uppercase tracking-[0.26em] opacity-50">
            03. MORNING ROUTINE
          </div>
        )}

        <header className={`flex items-baseline justify-between border-b pb-2 pr-4 ${borderRule}`}>
          <InlineText
            value={tx("od05Title", "03. Morning Routine")}
            onCommit={setTx("od05Title")}
            canEdit={canEdit}
            className={`font-editorial ${inkGreen} ${isSpreadHalf ? "text-[16px]" : "text-[20px]"}`}
          />
          <InlineText
            value={tx("od05Meta", "06:15 — 07:30 AM")}
            onCommit={setTx("od05Meta")}
            canEdit={canEdit}
            className={`font-mono-meta text-[7.5px] uppercase tabular-nums ${inkTerra}`}
          />
        </header>

        {/* 1px Vertical Timeline Axis + 4 Entries */}
        <section className="relative my-3 flex flex-1 min-h-0 flex-col justify-between gap-2.5 pr-4">
          <div className={`pointer-events-none absolute bottom-1 left-[52px] top-1 w-px ${isDark ? "bg-[#F4EFE6]/30" : "bg-[#2F483E]/35"}`} />
          {entries.map((e) => (
            <div key={e.tk} className="grid flex-1 min-h-0 grid-cols-12 items-center gap-3">
              <div className="col-span-2 flex items-center justify-between pr-1">
                <InlineText
                  value={tx(e.tk, e.td)}
                  onCommit={setTx(e.tk)}
                  canEdit={canEdit}
                  className={`font-mono-meta text-[8.5px] font-semibold tabular-nums ${inkTerra}`}
                />
                <span className="h-2 w-2 rounded-full bg-[#2F483E] ring-2 ring-[#F4EFE6]" />
              </div>
              <div className={`col-span-5 h-full min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                {renderPhoto(e.idx, "h-full w-full", { dark: isDark })}
              </div>
              <div className="col-span-5">
                <InlineText
                  value={tx(e.ck, e.cd)}
                  onCommit={setTx(e.ck)}
                  canEdit={canEdit}
                  multiline
                  className="font-editorial text-[9px] leading-[1.45] opacity-90"
                />
              </div>
            </div>
          ))}
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 pr-4 ${borderRule}`}>
          <InlineText
            value={tx("od05FootL", "EVERYDAY SEQUENCE · 1999")}
            onCommit={setTx("od05FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od05FootR", "05 / MORNING ROUTINE")}
            onCommit={setTx("od05FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 06 · Cà Phê Sữa Đá & Vé Giữ Xe (Breakfast Ledger)
  // ---------------------------------------------------------------------------
  if (layout === "od-breakfast-ledger") {
    return (
      <div
        className={`relative grid flex-1 h-full min-h-full w-full grid-cols-12 overflow-hidden ${inkMain}`}
        style={paperStyle}
      >
        {/* Left 8 cols: Hero Still-Life Photo */}
        <section className={`col-span-8 flex flex-col justify-between ${isSpreadHalf ? "p-3.5" : "p-6"}`}>
          <div>
            <InlineText
              value={tx("od06Chap", "CHAPTER 03 · BREAKFAST STUDY")}
              onCommit={setTx("od06Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkTerra}`}
            />
            <InlineText
              value={tx("od06Title", "Cà Phê Sữa Đá & Bánh Mì")}
              onCommit={setTx("od06Title")}
              canEdit={canEdit}
              className={`mt-1 block font-editorial italic leading-tight ${inkGreen} ${
                isSpreadHalf ? "text-[16px]" : "text-[22px]"
              }`}
            />
          </div>

          <div className={`my-3 flex-1 min-h-0 border p-1.5 shadow-sm ${borderRule} ${cardBg}`}>
            {renderPhoto(0, "h-full w-full", { dark: isDark })}
          </div>

          <InlineText
            value={tx("od06Foot", "06 / STILL LIFE & LEDGER")}
            onCommit={setTx("od06Foot")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tracking-[0.14em] opacity-70"
          />
        </section>

        {/* Right 4 cols: Warm Sand Ephemera Sidebar */}
        <aside className="col-span-4 flex flex-col justify-between gap-3 border-l border-[#2F483E]/20 bg-[#DFCEB4]/75 p-3.5 text-[#242422]">
          {/* 1. Paper Parking Ticket */}
          {showDetails ? (
            <div className="-rotate-1 border border-[#242422]/60 bg-[#F7F0DC] p-2 font-mono-meta text-[6.5px] uppercase shadow-xs">
              <div className="flex justify-between border-b border-dashed border-[#242422]/45 pb-1 font-bold text-[#C26D53]">
                <span>VÉ GIỮ XE</span>
                <span>#0482</span>
              </div>
              <div className="mt-1 space-y-0.5 text-center">
                <div>XE ĐẠP · SÁNG</div>
                <div className="font-bold">GIÁ: 500 ĐỒNG</div>
                <div className="text-[5.5px] text-[#2F483E]">ĐÃ THU TIỀN</div>
              </div>
            </div>
          ) : (
            <div />
          )}

          {/* 2. Torn Lined Notebook Morning Tally */}
          <div
            className="border border-[#2F483E]/25 bg-[#F4EFE6] p-2.5 shadow-xs"
            style={{
              backgroundImage: "linear-gradient(to bottom, transparent 15px, rgba(139,174,194,0.35) 16px)",
              backgroundSize: "100% 16px",
            }}
          >
            <InlineText
              value={tx("od06TallyH", "MORNING TALLY")}
              onCommit={setTx("od06TallyH")}
              canEdit={canEdit}
              className="block font-mono-meta text-[6.5px] uppercase tracking-[0.14em] text-[#C26D53]"
            />
            <InlineText
              value={tx(
                "od06TallyB",
                "Bánh mì: 2.000đ\nCà phê sữa đá: 3.000đ\nGửi xe: 500đ\nTổng: 5.500đ"
              )}
              onCommit={setTx("od06TallyB")}
              canEdit={canEdit}
              multiline
              className="mt-1.5 block font-handwriting text-[12px] leading-[1.35] text-[#2F483E]"
            />
          </div>

          {/* 3. Bold Muted Terracotta Date Code Badge */}
          <div className="bg-[#C26D53] px-2.5 py-2 text-center text-[#F4EFE6]">
            <span className="block font-mono-meta text-[5.5px] uppercase tracking-[0.16em] opacity-85">
              ARCHIVE DATE CODE
            </span>
            <InlineText
              value={tx("od06Date", "1999.07.18")}
              onCommit={setTx("od06Date")}
              canEdit={canEdit}
              className="mt-0.5 block font-mono-meta text-[10px] font-bold tracking-[0.14em] tabular-nums"
            />
          </div>
        </aside>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 07 · Tiệm Tạp Hóa Cô Ba (Ruled Paper & Carbon Bill)
  // ---------------------------------------------------------------------------
  if (layout === "od-grocery") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={{
          ...paperStyle,
          backgroundImage: isDark
            ? paperStyle.backgroundImage
            : "linear-gradient(to bottom, transparent 21px, rgba(139,174,194,0.28) 22px)",
          backgroundSize: isDark ? paperStyle.backgroundSize : "100% 22px",
        }}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("od07Chap", "CHAPTER 04 · CORNER SHOP ARCHIVE")}
              onCommit={setTx("od07Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkTerra}`}
            />
            <InlineText
              value={tx("od07Title", "04. The Little Grocery")}
              onCommit={setTx("od07Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkGreen} ${
                isSpreadHalf ? "text-[16px]" : "text-[21px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("od07Page", "07 / TIỆM TẠP HÓA")}
            onCommit={setTx("od07Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tabular-nums opacity-75"
          />
        </header>

        {/* Tilted Snapshots + Carbon-Copy Grocery Bill + Candy Wrapper */}
        <section className="relative my-3 flex-1 min-h-0">
          {/* Photo 1: Upper-Left tilted -2deg */}
          <div className="absolute left-0 top-1 z-10 h-[44%] w-[52%] -rotate-2 border-4 border-white bg-white shadow-md">
            {renderPhoto(0, "h-full w-full", { dark: false })}
          </div>

          {/* Photo 2: Center-Right tilted +1.5deg */}
          <div className="absolute right-0 top-[24%] z-20 h-[50%] w-[46%] rotate-[1.5deg] border-4 border-white bg-white shadow-md">
            {renderPhoto(1, "h-full w-full", { dark: false })}
          </div>

          {/* Carbon-Copy Grocery Bill bottom-left */}
          {showDetails && (
            <aside className="absolute bottom-1 left-1 z-30 w-[50%] rotate-1 border border-[#2F483E]/40 bg-[#FAF6EC] p-2.5 text-[#2F483E] shadow-sm">
              <div className="flex justify-between border-b border-[#2F483E]/30 pb-1 font-mono-meta text-[6.5px] font-bold">
                <span>TIỆM TẠP HÓA CÔ BA</span>
                <span className="text-[#C26D53]">NO. 0194</span>
              </div>
              <div className="mt-1 space-y-0.5 font-handwriting text-[11px] leading-tight">
                <div className="flex justify-between">
                  <span>2 gói dầu gội đầu</span>
                  <span>1.000đ</span>
                </div>
                <div className="flex justify-between">
                  <span>1 hũ kẹo me</span>
                  <span>2.500đ</span>
                </div>
                <div className="flex justify-between">
                  <span>1 chai nước tương</span>
                  <span>4.000đ</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-[#2F483E]/40 pt-0.5 font-bold text-[#C26D53]">
                  <span>Cộng:</span>
                  <span>7.500đ</span>
                </div>
              </div>
            </aside>
          )}

          {/* Retro Soft Mustard Candy Wrapper bottom-right */}
          {showDetails && (
            <div className="absolute bottom-2 right-2 z-30 w-[38%] -rotate-3 border border-[#242422]/40 bg-[#D9B25F] px-2 py-1.5 text-center text-[#242422] shadow-xs">
              <div className="mx-auto -mt-3 mb-1 h-2 w-8 rotate-2 bg-[#F4EFE6]/80 border border-[#242422]/15" />
              <div className="font-mono-meta text-[6.5px] font-bold uppercase tracking-wider">
                KẸO ME CHUA NGỌT
              </div>
              <div className="font-mono-meta text-[6px] opacity-80">200Đ / VIÊN</div>
            </div>
          )}
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od07FootL", "CORNER GROCERY · CARBON RECEIPT")}
            onCommit={setTx("od07FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od07FootR", "1999")}
            onCommit={setTx("od07FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 08 · Stacked on Wooden Shelves (Swiss Modular Grid)
  // ---------------------------------------------------------------------------
  if (layout === "od-shelves") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderStrong}`}>
          <div>
            <InlineText
              value={tx("od08Chap", "CHAPTER 04 · MODULAR SHELF INDEX")}
              onCommit={setTx("od08Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7px] uppercase tracking-[0.14em] ${inkTerra}`}
            />
            <InlineText
              value={tx("od08Title", "Stacked on Wooden Shelves")}
              onCommit={setTx("od08Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkGreen} ${
                isSpreadHalf ? "text-[16px]" : "text-[20px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("od08Page", "NO. 08 / 18")}
            onCommit={setTx("od08Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tabular-nums"
          />
        </header>

        {/* 3-Row Zero-Overlap Swiss Modular Grid */}
        <section className="my-2.5 grid flex-1 min-h-0 grid-rows-3 gap-2">
          {/* Row 1: Mustard Block (3) + Photo 1 (4) + Photo 2 (5) */}
          <div className="grid min-h-0 grid-cols-12 gap-2">
            <div className="col-span-3 flex flex-col justify-between bg-[#D9B25F] p-2 text-[#242422]">
              <span className="font-mono-meta text-[6.5px] font-bold uppercase">SHELF 01</span>
              <InlineText
                value={tx("od08S1", "Glass jars of tamarind candy at eye level.")}
                onCommit={setTx("od08S1")}
                canEdit={canEdit}
                multiline
                className="font-editorial text-[8px] leading-snug"
              />
            </div>
            <div className="col-span-4 min-h-0 overflow-hidden">
              {renderPhoto(0, "h-full w-full", { dark: isDark })}
            </div>
            <div className="col-span-5 min-h-0 overflow-hidden">
              {renderPhoto(1, "h-full w-full", { dark: isDark })}
            </div>
          </div>

          {/* Row 2: Dusty Sage Block (6) + Deep Muted Green Block (6) */}
          <div className="grid min-h-0 grid-cols-12 gap-2">
            <div className="col-span-6 flex flex-col justify-between bg-[#8FA18E] p-3 text-[#F4EFE6]">
              <span className="font-mono-meta text-[6.5px] uppercase tracking-[0.14em]">
                SHELF 02 · COLD DRINKS
              </span>
              <InlineText
                value={tx(
                  "od08S2",
                  "Crates of green glass soda clinking in the back corner, waiting for hot Sunday afternoons."
                )}
                onCommit={setTx("od08S2")}
                canEdit={canEdit}
                multiline
                className="font-editorial text-[9px] leading-snug"
              />
            </div>
            <div className="col-span-6 flex flex-col justify-between bg-[#2F483E] p-3 text-[#F4EFE6]">
              <span className="font-mono-meta text-[6.5px] uppercase tracking-[0.14em] text-[#D9B25F]">
                SHELF 03 · COUNTER
              </span>
              <InlineText
                value={tx(
                  "od08S3",
                  "Small crumpled banknotes counted out by hand, never a receipt printer in sight."
                )}
                onCommit={setTx("od08S3")}
                canEdit={canEdit}
                multiline
                className="font-editorial italic text-[9px] leading-snug"
              />
            </div>
          </div>

          {/* Row 3: Photo 3 (5) + Photo 4 (4) + Warm Sand Block (3) */}
          <div className="grid min-h-0 grid-cols-12 gap-2">
            <div className="col-span-5 min-h-0 overflow-hidden">
              {renderPhoto(2, "h-full w-full", { dark: isDark })}
            </div>
            <div className="col-span-4 min-h-0 overflow-hidden">
              {renderPhoto(3, "h-full w-full", { dark: isDark })}
            </div>
            <div className="col-span-3 flex flex-col justify-between bg-[#DFCEB4] p-2 text-[#242422]">
              <span className="font-mono-meta text-[6.5px] font-bold uppercase text-[#C26D53]">
                SHELF 04
              </span>
              <InlineText
                value={tx("od08S4", "Open daily from 06:00 until the streetlamp flickers on.")}
                onCommit={setTx("od08S4")}
                canEdit={canEdit}
                multiline
                className="font-editorial text-[8px] leading-snug"
              />
            </div>
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od08FootL", "SWISS MODULAR ARCHIVE")}
            onCommit={setTx("od08FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od08FootR", "08 / WOODEN SHELVES")}
            onCommit={setTx("od08FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 09 · Home Is Here (Split Spread)
  // ---------------------------------------------------------------------------
  if (layout === "od-home-spread") {
    return (
      <div
        className={`relative grid flex-1 h-full min-h-full w-full grid-cols-12 overflow-hidden ${inkMain}`}
        style={paperStyle}
      >
        {/* Left 6 cols: Full-Bleed Atmospheric Dining Room */}
        <section className="relative col-span-6 h-full min-h-0">
          {renderPhoto(0, "h-full w-full", { dark: true })}
          {showDetails && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#242422]/80 to-transparent p-3">
              <InlineText
                value={tx("od09CapL", "09A / AFTERNOON LIGHT ON THE TABLE")}
                onCommit={setTx("od09CapL")}
                canEdit={canEdit}
                className="pointer-events-auto font-mono-meta text-[7px] uppercase tracking-[0.14em] text-[#F4EFE6]"
              />
            </div>
          )}
        </section>

        {/* Right 6 cols: Breathing Room + 2 Floating Candid Frames + Quote */}
        <section className={`col-span-6 flex flex-col justify-between gap-2.5 ${isSpreadHalf ? "p-3.5" : "p-5"}`}>
          <div>
            <InlineText
              value={tx("od09Chap", "CHAPTER 05 · LIVING SPACES")}
              onCommit={setTx("od09Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7px] uppercase tracking-[0.14em] ${inkTerra}`}
            />
            <InlineText
              value={tx("od09Title", "05. HOME IS HERE")}
              onCommit={setTx("od09Title")}
              canEdit={canEdit}
              className={`mt-0.5 block font-editorial font-semibold ${inkGreen} ${
                isSpreadHalf ? "text-[14px]" : "text-[18px]"
              }`}
            />
          </div>

          {/* 2 Floating Candid Frames */}
          <div className="grid flex-1 min-h-0 grid-rows-2 gap-2.5">
            <div className="flex flex-col min-h-0">
              <div className="flex-1 min-h-0 w-[88%]">
                {renderPhoto(1, "h-full w-full", { dark: isDark })}
              </div>
              <InlineText
                value={tx("od09C1", "19:00 — Evening news on the 14-inch CRT")}
                onCommit={setTx("od09C1")}
                canEdit={canEdit}
                className="mt-1 font-mono-meta text-[6.5px] opacity-75"
              />
            </div>

            <div className="flex flex-col items-end min-h-0">
              <div className="flex-1 min-h-0 w-[80%]">
                {renderPhoto(2, "h-full w-full", { dark: isDark })}
              </div>
              <InlineText
                value={tx("od09C2", "14:30 — Radio songs by the windowsill")}
                onCommit={setTx("od09C2")}
                canEdit={canEdit}
                className="mt-1 font-mono-meta text-[6.5px] opacity-75 text-right"
              />
            </div>
          </div>

          <InlineText
            value={tx(
              "od09Quote",
              "“Home was never a grand room—just cool ceramic tiles underfoot, the hum of a standing fan, and a pot of iced tea waiting on the table.”"
            )}
            onCommit={setTx("od09Quote")}
            canEdit={canEdit}
            multiline
            className="border-t pt-2 font-editorial italic text-[8.5px] leading-[1.45] opacity-90"
          />
        </section>
      </div>
    );
  }

  return null;
}
