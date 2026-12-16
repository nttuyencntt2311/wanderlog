"use client";

import React from "react";
import type { EverydayMorningLayoutId } from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";

export interface EverydayMorningSharedCtx {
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

export function renderEverydayMorningPart1(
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
  // 01 · First Light Horizon (P. 01)
  // ---------------------------------------------------------------------------
  if (layout === "em-horizon") {
    return (
      <div
        className="relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden bg-[#1D3549]"
        style={paperStyle}
      >
        {/* Full-bleed dawn photograph */}
        <div className="absolute inset-0 z-0">
          {renderPhoto(0, "h-full w-full", {
            dark: true,
            emptyLabel: canEdit ? "Chọn ảnh" : "Chưa có ảnh",
          })}
        </div>

        {/* Subtle editorial gradient scrims for legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1/3 bg-gradient-to-b from-[#1D3549]/75 via-[#1D3549]/30 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/4 bg-gradient-to-t from-[#1E2022]/85 via-[#1E2022]/35 to-transparent" />

        {/* Top Folio & Title */}
        <header className={`relative z-20 flex items-start justify-between gap-3 ${pad}`}>
          <div className="max-w-[78%]">
            <InlineText
              value={tx("em01Title", "The Morning We Almost Forgot")}
              onCommit={setTx("em01Title")}
              canEdit={canEdit}
              multiline
              className={`font-editorial italic leading-[1.08] tracking-tight text-[#F7F5F0] drop-shadow-sm ${
                isSpreadHalf ? "text-[18px]" : "text-[26px] sm:text-[30px]"
              }`}
            />
            {showDetails && (
              <InlineText
                value={tx("em01Sub", "An ordinary morning, worth remembering.")}
                onCommit={setTx("em01Sub")}
                canEdit={canEdit}
                className="mt-1.5 block font-editorial text-[10px] italic text-[#EAD28B]/95"
              />
            )}
          </div>
          {showDetails && (
            <InlineText
              value={tx("em01Page", "P. 01")}
              onCommit={setTx("em01Page")}
              canEdit={canEdit}
              className="shrink-0 font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#F7F5F0]/85 tabular-nums"
            />
          )}
        </header>

        {/* Bottom-left Monospaced Archival Stamp */}
        <footer className={`relative z-20 flex items-end justify-between gap-2 ${pad}`}>
          <div className="border-l-2 border-[#EAD28B] pl-3">
            <InlineText
              value={tx("em01Chapter", "01 / THE FIRST LIGHT")}
              onCommit={setTx("em01Chapter")}
              canEdit={canEdit}
              className="block font-mono-meta text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#EAD28B]"
            />
            {showDetails && (
              <InlineText
                value={tx(
                  "em01Stamp",
                  "06:42:18 AM | 21.0583° N, 105.8214° E | 19°C"
                )}
                onCommit={setTx("em01Stamp")}
                canEdit={canEdit}
                className="mt-1 block font-mono-meta text-[8px] uppercase tracking-[0.1em] text-[#F7F5F0]/85 tabular-nums"
              />
            )}
          </div>
          {showDetails && (
            <InlineText
              value={tx("em01Film", "KODAK PORTRA 400 · FRAME 01A")}
              onCommit={setTx("em01Film")}
              canEdit={canEdit}
              className="hidden sm:block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] text-[#F7F5F0]/70 tabular-nums"
            />
          )}
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 02 · Telemetry Index (P. 02)
  // ---------------------------------------------------------------------------
  if (layout === "em-telemetry") {
    const telemetryRows = [
      { k: "em02K1", dk: "TEMP", v: "em02V1", dv: "19°C · COOL" },
      { k: "em02K2", dk: "HUMIDITY", v: "em02V2", dv: "78% · MIST" },
      { k: "em02K3", dk: "WIND", v: "em02V3", dv: "6 KM/H NE" },
      { k: "em02K4", dk: "LIGHT", v: "em02V4", dv: "LOW BLUE HOUR" },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Top Folio */}
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <InlineText
            value={tx("em02HeaderL", "CHAPTER 01 · TELEMETRY INDEX")}
            onCommit={setTx("em02HeaderL")}
            canEdit={canEdit}
            className={`font-mono-meta text-[8px] uppercase tracking-[0.16em] ${inkMuted}`}
          />
          <InlineText
            value={tx("em02HeaderR", "P. 02")}
            onCommit={setTx("em02HeaderR")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tracking-[0.16em] tabular-nums"
          />
        </header>

        {/* Main 12-Col Asymmetric Body */}
        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 gap-4 items-stretch">
          {/* Left 5 cols: Chapter + Telemetry + Editorial Note + Handwriting */}
          <div className="col-span-5 flex flex-col justify-between gap-3">
            <div>
              <InlineText
                value={tx("em02ChapNum", "01. First Light")}
                onCommit={setTx("em02ChapNum")}
                canEdit={canEdit}
                className={`font-editorial leading-tight ${inkHeading} ${
                  isSpreadHalf ? "text-[16px]" : "text-[21px]"
                }`}
              />
              <InlineText
                value={tx("em02Time", "06:42 AM · NORTH SHORE")}
                onCommit={setTx("em02Time")}
                canEdit={canEdit}
                className={`mt-1 block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkBrick}`}
              />
            </div>

            {showDetails && (
              <div className={`border-y py-2 ${borderRule}`}>
                {telemetryRows.map((r, i) => (
                  <div
                    key={r.k}
                    className={`flex items-baseline justify-between gap-1 py-1 ${
                      i > 0 ? `border-t ${borderRule}` : ""
                    }`}
                  >
                    <InlineText
                      value={tx(r.k, r.dk)}
                      onCommit={setTx(r.k)}
                      canEdit={canEdit}
                      className={`font-mono-meta text-[7px] uppercase tracking-[0.12em] ${inkMuted}`}
                    />
                    <InlineText
                      value={tx(r.v, r.dv)}
                      onCommit={setTx(r.v)}
                      canEdit={canEdit}
                      className="font-mono-meta text-[7.5px] uppercase tabular-nums text-right"
                    />
                  </div>
                ))}
              </div>
            )}

            <InlineText
              value={tx(
                "em02Note",
                "The pavement still held last night's dampness. Before the traffic began, the whole lake sounded like a slow breath."
              )}
              onCommit={setTx("em02Note")}
              canEdit={canEdit}
              multiline
              className="font-editorial text-[10px] leading-[1.55] opacity-90"
            />

            {showDetails && (
              <InlineText
                value={tx("em02Hand", "50mm f/2.8 · 1/125s · Kodak Portra 400")}
                onCommit={setTx("em02Hand")}
                canEdit={canEdit}
                className={`font-handwriting text-[13px] leading-snug ${inkHeading}`}
              />
            )}
          </div>

          {/* Right 7 cols: Vertical 35mm Framed Photo */}
          <div className="col-span-7 flex flex-col min-h-0">
            <div className={`flex-1 min-h-0 border p-1.5 ${borderRule} ${cardBg}`}>
              {renderPhoto(0, "h-full w-full", { dark: isDark })}
            </div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <InlineText
                value={tx("em02Fig", "Fig. 02 — Morning mist clearing over the north embankment.")}
                onCommit={setTx("em02Fig")}
                canEdit={canEdit}
                className="font-editorial italic text-[8.5px] opacity-80"
              />
              {showDetails && (
                <InlineText
                  value={tx("em02Frame", "02A")}
                  onCommit={setTx("em02Frame")}
                  canEdit={canEdit}
                  className={`font-mono-meta text-[7.5px] uppercase ${inkBrick}`}
                />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em02FootL", "FIELD RECORD · ROLL 01")}
            onCommit={setTx("em02FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tracking-[0.12em] opacity-70"
          />
          <InlineText
            value={tx("em02FootR", "21.0583° N, 105.8214° E")}
            onCommit={setTx("em02FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 03 · Arrival Diptych (P. 03)
  // ---------------------------------------------------------------------------
  if (layout === "em-diptych") {
    return (
      <div
        className={`relative grid flex-1 h-full min-h-full w-full grid-cols-12 overflow-hidden ${inkMain}`}
        style={paperStyle}
      >
        {/* Left 7 cols: Full-height café facade photo */}
        <section className="relative col-span-7 h-full min-h-0">
          {renderPhoto(0, "h-full w-full", { dark: true })}
          {showDetails && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E2022]/80 to-transparent p-3">
              <InlineText
                value={tx("em03FrameL", "FRAME 04A · CORNER CAFÉ FACADE · 07:12 AM")}
                onCommit={setTx("em03FrameL")}
                canEdit={canEdit}
                className="pointer-events-auto font-mono-meta text-[7.5px] uppercase tracking-[0.14em] text-[#F7F5F0]"
              />
            </div>
          )}
        </section>

        {/* Right 5 cols: Editorial text + bottom macro photo */}
        <section className={`col-span-5 flex flex-col justify-between gap-3 ${isSpreadHalf ? "p-3.5" : "p-5"}`}>
          <div className="space-y-2">
            <div className={`flex items-baseline justify-between border-b pb-1.5 ${borderRule}`}>
              <InlineText
                value={tx("em03Chap", "CHAPTER 02")}
                onCommit={setTx("em03Chap")}
                canEdit={canEdit}
                className={`font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkBrick}`}
              />
              <InlineText
                value={tx("em03Page", "P. 03")}
                onCommit={setTx("em03Page")}
                canEdit={canEdit}
                className="font-mono-meta text-[7.5px] uppercase tabular-nums opacity-75"
              />
            </div>

            <InlineText
              value={tx("em03Title", "02. 07:12 — Arrival")}
              onCommit={setTx("em03Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[14px]" : "text-[18px]"
              }`}
            />

            <InlineText
              value={tx(
                "em03Body",
                "The metal shutter rattled up halfway. Inside, the espresso machine was already hissing and the floorboards smelled of roasted beans."
              )}
              onCommit={setTx("em03Body")}
              canEdit={canEdit}
              multiline
              className="font-editorial text-[9.5px] leading-[1.5] opacity-90"
            />

            {showDetails && (
              <InlineText
                value={tx("em03Hand", "first table by the glass, still cold.")}
                onCommit={setTx("em03Hand")}
                canEdit={canEdit}
                className={`block font-handwriting text-[13px] ${inkHeading}`}
              />
            )}
          </div>

          {/* Bottom Macro Photo */}
          <div className="flex flex-1 min-h-0 flex-col justify-end">
            <div className={`aspect-[4/3] w-full border p-1 ${borderRule} ${cardBg}`}>
              {renderPhoto(1, "h-full w-full", { dark: isDark })}
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <InlineText
                value={tx("em03CapR", "Porcelain cup & condensation")}
                onCommit={setTx("em03CapR")}
                canEdit={canEdit}
                className="font-editorial italic text-[8px] opacity-80"
              />
              {showDetails && (
                <InlineText
                  value={tx("em03TimeR", "07:14:05 AM")}
                  onCommit={setTx("em03TimeR")}
                  canEdit={canEdit}
                  className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
                />
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 04 · Table No. 04 (P. 04)
  // ---------------------------------------------------------------------------
  if (layout === "em-table04") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Header */}
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("em04Chap", "CHAPTER 03 · 07:28 AM")}
              onCommit={setTx("em04Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
            />
            <InlineText
              value={tx("em04Title", "03. Table No. 04")}
              onCommit={setTx("em04Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[16px]" : "text-[20px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em04Page", "P. 04")}
            onCommit={setTx("em04Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* Diagonal 3-photo staircase + rotated Café Menu Card */}
        <div className="relative my-3 flex-1 min-h-0">
          {/* Photo 1: top-left (06A) */}
          <div className={`absolute left-0 top-0 z-10 h-[36%] w-[48%] border p-1 shadow-sm ${borderRule} ${cardBg}`}>
            {renderPhoto(0, "h-full w-full", { dark: isDark })}
            {showDetails && (
              <span className="absolute -top-2 left-2 bg-[#F7F5F0] px-1 font-mono-meta text-[6.5px] uppercase text-[#1E2022] border border-[#D8D4CC]">
                06A
              </span>
            )}
          </div>

          {/* Photo 2: middle (07A) */}
          <div className={`absolute left-[26%] top-[31%] z-20 h-[36%] w-[48%] border p-1 shadow-md ${borderRule} ${cardBg}`}>
            {renderPhoto(1, "h-full w-full", { dark: isDark })}
            {showDetails && (
              <span className="absolute -top-2 left-2 bg-[#F7F5F0] px-1 font-mono-meta text-[6.5px] uppercase text-[#1E2022] border border-[#D8D4CC]">
                07A
              </span>
            )}
          </div>

          {/* Photo 3: bottom-right (08A) */}
          <div className={`absolute bottom-0 right-0 z-30 h-[36%] w-[48%] border p-1 shadow-md ${borderRule} ${cardBg}`}>
            {renderPhoto(2, "h-full w-full", { dark: isDark })}
            {showDetails && (
              <span className="absolute -top-2 right-2 bg-[#F7F5F0] px-1 font-mono-meta text-[6.5px] uppercase text-[#1E2022] border border-[#D8D4CC]">
                08A
              </span>
            )}
          </div>

          {/* Rotated Cream Café Menu Card (top-right) */}
          {showDetails && (
            <aside className="absolute right-1 top-3 z-20 w-[44%] rotate-2 border border-[#1E2022]/40 bg-[#FAF6EC] p-2.5 text-[#1E2022] shadow-sm">
              {/* Subtle coffee ring SVG */}
              <svg
                className="pointer-events-none absolute -right-2 -top-2 h-11 w-11 opacity-40"
                viewBox="0 0 60 60"
                fill="none"
              >
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  stroke="#A64B3A"
                  strokeWidth="2"
                  strokeDasharray="16 4 22 3"
                />
              </svg>
              <div className="border-b border-[#D8D4CC] pb-1 text-center">
                <InlineText
                  value={tx("em04MenuHead", "CAFÉ DU LAC · MORNING CARD")}
                  onCommit={setTx("em04MenuHead")}
                  canEdit={canEdit}
                  className="font-mono-meta text-[6.5px] uppercase tracking-[0.14em] text-[#1D3549]"
                />
              </div>
              <div className="mt-1.5 space-y-1 font-mono-meta text-[6.5px] uppercase">
                <div className="flex justify-between opacity-70">
                  <span>ESPRESSO DOUBLE</span>
                  <span>35K</span>
                </div>
                <div className="rounded-full border border-[#A64B3A] px-1.5 py-0.5 flex justify-between text-[#A64B3A] font-medium">
                  <span>SOFT-BOILED EGGS</span>
                  <span>55K</span>
                </div>
                <div className="flex justify-between opacity-70">
                  <span>SOURDOUGH & BUTTER</span>
                  <span>40K</span>
                </div>
              </div>
            </aside>
          )}

          {/* Bottom-left Editorial Margin Note */}
          <div className="absolute bottom-2 left-0 z-20 w-[45%] pr-2">
            <InlineText
              value={tx(
                "em04Note",
                "Sunlight crossed the wooden table at 07:34, illuminating every crumb and the rim of the ceramic mug."
              )}
              onCommit={setTx("em04Note")}
              canEdit={canEdit}
              multiline
              className="font-editorial text-[9px] leading-[1.45] opacity-85"
            />
          </div>
        </div>

        {/* Footer */}
        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em04FootL", "WINDOW SEAT · NATURAL NORTH LIGHT")}
            onCommit={setTx("em04FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase opacity-70"
          />
          <InlineText
            value={tx("em04FootR", "FRAMES 06A–08A")}
            onCommit={setTx("em04FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 05 · Breakfast Record (P. 05)
  // ---------------------------------------------------------------------------
  if (layout === "em-breakfast") {
    const sensoryItems = [
      { k: "em05S1", d: "01. Warm sourdough crust, slightly salted." },
      { k: "em05S2", d: "02. Faint citrus note in the dark roast." },
      { k: "em05S3", d: "03. Spoon clinking twice against porcelain." },
      { k: "em05S4", d: "04. Cool breeze through the propped-open door." },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("em05Chap", "CHAPTER 04 · 07:45 AM")}
              onCommit={setTx("em05Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
            />
            <InlineText
              value={tx("em05Title", "04. Breakfast Record")}
              onCommit={setTx("em05Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[16px]" : "text-[20px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em05Page", "P. 05")}
            onCommit={setTx("em05Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* 55:45 Split Ledger */}
        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 gap-4 items-stretch">
          {/* Left 7 cols: Tall overhead breakfast photo */}
          <div className="col-span-7 flex flex-col min-h-0">
            <div className={`flex-1 min-h-0 border p-1.5 ${borderRule} ${cardBg}`}>
              {renderPhoto(0, "h-full w-full", { dark: isDark })}
            </div>
            {showDetails && (
              <InlineText
                value={tx("em05Frame", "FRAME 09A · 50MM · OVERHEAD STUDY")}
                onCommit={setTx("em05Frame")}
                canEdit={canEdit}
                className="mt-1 font-mono-meta text-[7px] uppercase tracking-[0.12em] opacity-70"
              />
            )}
          </div>

          {/* Right 5 cols: Archival Sensory Index Card + Thermal Receipt */}
          <div className="col-span-5 flex flex-col justify-between gap-3 min-h-0">
            <article className={`border-t-2 border-[#A64B3A] border-x border-b p-2.5 ${borderRule} ${tintBg}`}>
              <InlineText
                value={tx("em05RecHead", "RECORD #04 — SENSORY LOG")}
                onCommit={setTx("em05RecHead")}
                canEdit={canEdit}
                className={`block font-mono-meta text-[7px] uppercase tracking-[0.14em] ${inkBrick}`}
              />
              <div className="mt-2 space-y-1.5">
                {sensoryItems.map((it) => (
                  <InlineText
                    key={it.k}
                    value={tx(it.k, it.d)}
                    onCommit={setTx(it.k)}
                    canEdit={canEdit}
                    className={`block font-handwriting text-[12px] leading-snug ${inkHeading}`}
                  />
                ))}
              </div>
            </article>

            {showDetails && (
              <aside className="border border-dashed border-[#1E2022]/55 bg-[#FAF8F2] p-2.5 text-[#1E2022] font-mono-meta text-[7px] uppercase">
                <div className="flex justify-between border-b border-dashed border-[#1E2022]/40 pb-1">
                  <span>CAFÉ DU LAC</span>
                  <span className="tabular-nums">#00419</span>
                </div>
                <div className="mt-1.5 space-y-0.5 tabular-nums">
                  <div className="flex justify-between">
                    <span>1x BLACK COFFEE</span>
                    <span>35,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1x SOFT EGGS & TOAST</span>
                    <span>55,000</span>
                  </div>
                </div>
                <div className="mt-1.5 flex justify-between border-t border-dashed border-[#1E2022]/40 pt-1 font-semibold tabular-nums">
                  <span>TOTAL PAID</span>
                  <span>90,000 VND</span>
                </div>
              </aside>
            )}
          </div>
        </div>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em05FootL", "CAFÉ DU LAC · TABLE 04")}
            onCommit={setTx("em05FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase opacity-70"
          />
          <InlineText
            value={tx("em05FootR", "07:45 — 08:05 AM")}
            onCommit={setTx("em05FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7.5px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 06 · 35mm Contact Sheet (P. 06)
  // ---------------------------------------------------------------------------
  if (layout === "em-contact-sheet") {
    const frames = Array.from({ length: 12 }, (_, idx) => {
      const code = `${String(idx + 1).padStart(2, "0")}A`;
      const starred = idx === 6 || idx === 10; // 07A & 11A
      return { idx, code, starred };
    });
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} text-[#F7F5F0]`}
        style={paperStyle}
      >
        <header className="flex items-baseline justify-between border-b border-[#F7F5F0]/20 pb-2">
          <div>
            <InlineText
              value={tx("em06Film", "KODAK PORTRA 400 · 5053 · SAFETY FILM")}
              onCommit={setTx("em06Film")}
              canEdit={canEdit}
              className="block font-mono-meta text-[7.5px] uppercase tracking-[0.16em] text-[#EAD28B]"
            />
            <InlineText
              value={tx("em06Title", "05. People Passing By — Contact Sheet")}
              onCommit={setTx("em06Title")}
              canEdit={canEdit}
              className={`font-editorial italic text-[#F7F5F0] ${
                isSpreadHalf ? "text-[14px]" : "text-[18px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em06Page", "P. 06")}
            onCommit={setTx("em06Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase text-[#F7F5F0]/75 tabular-nums"
          />
        </header>

        {/* 3x4 Contact Sheet Grid */}
        <section className="my-2.5 grid flex-1 min-h-0 grid-cols-3 grid-rows-4 gap-2">
          {frames.map((f) => (
            <div key={f.code} className="flex flex-col min-h-0">
              <div className="mb-0.5 flex items-center justify-between px-0.5 font-mono-meta text-[6.5px] uppercase tabular-nums">
                <span className={f.starred && showDetails ? "text-[#EAD28B] font-semibold" : "text-[#F7F5F0]/60"}>
                  {f.code} {f.starred && showDetails ? "★" : ""}
                </span>
                {showDetails && (
                  <span className="text-[#F7F5F0]/40">400</span>
                )}
              </div>
              <div
                className={`relative flex-1 min-h-0 overflow-hidden bg-[#121314] ${
                  f.starred && showDetails
                    ? "ring-2 ring-[#A64B3A] ring-offset-1 ring-offset-[#1E2022]"
                    : "border border-[#F7F5F0]/15"
                }`}
              >
                {renderPhoto(f.idx, "h-full w-full", { dark: true })}
              </div>
            </div>
          ))}
        </section>

        <footer className="flex items-baseline justify-between border-t border-[#F7F5F0]/20 pt-2 font-mono-meta text-[7px] uppercase text-[#F7F5F0]/70">
          <InlineText
            value={tx("em06FootL", "GREASE PENCIL SELECTS: 07A, 11A")}
            onCommit={setTx("em06FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase text-[#EAD28B]/90"
          />
          <InlineText
            value={tx("em06FootR", "08:15 — 08:38 AM · LAKESIDE PROMENADE")}
            onCommit={setTx("em06FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 07 · Film Strips & Notes (P. 07)
  // ---------------------------------------------------------------------------
  if (layout === "em-film-notes") {
    const rows = [
      {
        idx: 0,
        code: "[01]",
        timeK: "em07T1",
        timeD: "08:16:04 AM",
        paceK: "em07P1",
        paceD: "PACE: SLOW",
        obsK: "em07O1",
        obsD: "ELDERLY COUPLE PAUSING BY THE IRON RAILING",
        capK: "em07C1",
        capD: "Both facing east, hands folded behind backs.",
      },
      {
        idx: 1,
        code: "[02]",
        timeK: "em07T2",
        timeD: "08:21:19 AM",
        paceK: "em07P2",
        paceD: "PACE: BRISK",
        obsK: "em07O2",
        obsD: "CYCLIST WITH BASKET OF FRESH WHITE LILIES",
        capK: "em07C2",
        capD: "Coasting downhill without pedaling.",
      },
      {
        idx: 2,
        code: "[03]",
        timeK: "em07T3",
        timeD: "08:27:42 AM",
        paceK: "em07P3",
        paceD: "PACE: STILL",
        obsK: "em07O3",
        obsD: "NEWSPAPER READER ON STONE BENCH NO. 07",
        capK: "em07C3",
        capD: "Paper folded cleanly into quarters.",
      },
      {
        idx: 3,
        code: "[04]",
        timeK: "em07T4",
        timeD: "08:34:11 AM",
        paceK: "em07P4",
        paceD: "PACE: STEADY",
        obsK: "em07O4",
        obsD: "SMALL DOG TROTTING AHEAD OF ITS LEASH",
        capK: "em07C4",
        capD: "Stopping at every tree shadow along the curb.",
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
              value={tx("em07Chap", "CHAPTER 05 · SEQUENTIAL FIELD STRIPS")}
              onCommit={setTx("em07Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
            />
            <InlineText
              value={tx("em07Title", "05. Motion & Posture Study")}
              onCommit={setTx("em07Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[15px]" : "text-[19px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em07Page", "P. 07")}
            onCommit={setTx("em07Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* 4 Stacked Strip Rows */}
        <section className="my-2.5 flex flex-1 min-h-0 flex-col justify-between gap-2">
          {rows.map((r) => (
            <div
              key={r.code}
              className={`grid flex-1 min-h-0 grid-cols-12 gap-3 border-b pb-2 last:border-b-0 last:pb-0 ${borderRule}`}
            >
              <div className={`col-span-7 h-full min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                {renderPhoto(r.idx, "h-full w-full", { dark: isDark })}
              </div>
              <div className="col-span-5 flex flex-col justify-between py-0.5">
                <div className="flex items-baseline justify-between gap-1">
                  <InlineText
                    value={tx(r.timeK, r.timeD)}
                    onCommit={setTx(r.timeK)}
                    canEdit={canEdit}
                    className={`font-mono-meta text-[7px] uppercase tabular-nums ${inkBrick}`}
                  />
                  {showDetails && (
                    <InlineText
                      value={tx(r.paceK, r.paceD)}
                      onCommit={setTx(r.paceK)}
                      canEdit={canEdit}
                      className={`font-mono-meta text-[6.5px] uppercase ${inkMuted}`}
                    />
                  )}
                </div>
                <InlineText
                  value={tx(r.obsK, r.obsD)}
                  onCommit={setTx(r.obsK)}
                  canEdit={canEdit}
                  multiline
                  className="font-mono-meta text-[7.5px] uppercase leading-snug tracking-[0.04em]"
                />
                <InlineText
                  value={tx(r.capK, r.capD)}
                  onCommit={setTx(r.capK)}
                  canEdit={canEdit}
                  className="font-editorial italic text-[8.5px] opacity-80 leading-snug"
                />
              </div>
            </div>
          ))}
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em07FootL", "4 STRIPS · 35MM PANORAMIC CROP")}
            onCommit={setTx("em07FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("em07FootR", "EAST PROMENADE")}
            onCommit={setTx("em07FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 08 · The Lake Observation (P. 08)
  // ---------------------------------------------------------------------------
  if (layout === "em-lake-obs") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("em08Chap", "CHAPTER 06 · 08:50 AM")}
              onCommit={setTx("em08Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkMuted}`}
            />
            <InlineText
              value={tx("em08Title", "06. The Lake Observation")}
              onCommit={setTx("em08Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkHeading} ${
                isSpreadHalf ? "text-[16px]" : "text-[20px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("em08Page", "P. 08")}
            onCommit={setTx("em08Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* Top Wide Horizontal Lake Study + Bottom 3 Staggered Vertical Water Slices */}
        <div className="my-3 flex flex-1 min-h-0 flex-col gap-3">
          {/* Wide Lake Horizon Photo */}
          <div className={`h-[44%] min-h-0 border p-1.5 ${borderRule} ${cardBg}`}>
            {renderPhoto(0, "h-full w-full", { dark: isDark })}
          </div>

          {/* 3 Tall Vertical Water-Color Slices + Italic Note */}
          <div className="grid flex-1 min-h-0 grid-cols-12 gap-2.5 items-stretch">
            <div className="col-span-3 flex flex-col min-h-0">
              {showDetails && (
                <span className={`mb-1 font-mono-meta text-[6.5px] uppercase ${inkMuted}`}>
                  SLICE I · 08:50
                </span>
              )}
              <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                {renderPhoto(1, "h-full w-full", { dark: isDark })}
              </div>
            </div>

            <div className="col-span-3 flex flex-col min-h-0 pt-3">
              {showDetails && (
                <span className={`mb-1 font-mono-meta text-[6.5px] uppercase ${inkBrick}`}>
                  SLICE II · 08:56
                </span>
              )}
              <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                {renderPhoto(2, "h-full w-full", { dark: isDark })}
              </div>
            </div>

            <div className="col-span-3 flex flex-col min-h-0 pb-2">
              {showDetails && (
                <span className={`mb-1 font-mono-meta text-[6.5px] uppercase ${inkMuted}`}>
                  SLICE III · 09:02
                </span>
              )}
              <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                {renderPhoto(3, "h-full w-full", { dark: isDark })}
              </div>
            </div>

            <div className="col-span-3 flex flex-col justify-between pl-1">
              <InlineText
                value={tx(
                  "em08Note",
                  "Three shades of water within twelve minutes: slate, pale pewter, then warm silver as the clouds thinned."
                )}
                onCommit={setTx("em08Note")}
                canEdit={canEdit}
                multiline
                className="font-editorial italic text-[9px] leading-[1.5] opacity-90"
              />
              {showDetails && (
                <div className="flex gap-1 pt-2">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#1D3549]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#6E8898]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#EAD28B]" />
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em08FootL", "East shore, standing still for twelve minutes.")}
            onCommit={setTx("em08FootL")}
            canEdit={canEdit}
            className="font-editorial italic text-[8.5px] opacity-80"
          />
          <InlineText
            value={tx("em08FootR", "SPREAD 08 · KODAK GOLD 200")}
            onCommit={setTx("em08FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tracking-[0.1em] opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 09 · Willow Bokeh & Journal (P. 09)
  // ---------------------------------------------------------------------------
  if (layout === "em-willow-journal") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Atmospheric Soft-Focus Backdrop Photo */}
        <div className="absolute inset-0 z-0 opacity-30">
          {renderPhoto(0, "h-full w-full", { dark: isDark })}
        </div>
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            backgroundColor: isDark ? "rgba(29,53,73,0.72)" : "rgba(247,245,240,0.72)",
          }}
        />

        {/* Header */}
        <header className={`relative z-20 flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <InlineText
            value={tx("em09Chap", "FIELD ENTRY #09 · EAST WILLOW WALL")}
            onCommit={setTx("em09Chap")}
            canEdit={canEdit}
            className={`font-mono-meta text-[7.5px] uppercase tracking-[0.14em] ${inkBrick}`}
          />
          <InlineText
            value={tx("em09Page", "P. 09")}
            onCommit={setTx("em09Page")}
            canEdit={canEdit}
            className="font-mono-meta text-[8px] uppercase tabular-nums"
          />
        </header>

        {/* Left 7 cols Journal + Right 5 cols Paperclipped Sharp Photo */}
        <div className="relative z-20 my-3 grid flex-1 min-h-0 grid-cols-12 gap-4 items-center">
          <div className="col-span-7 flex flex-col justify-center gap-3">
            <InlineText
              value={tx("em09Title", "Beneath the Willow Branches")}
              onCommit={setTx("em09Title")}
              canEdit={canEdit}
              className={`font-editorial italic leading-snug ${inkHeading} ${
                isSpreadHalf ? "text-[16px]" : "text-[22px]"
              }`}
            />
            <InlineText
              value={tx(
                "em09P1",
                "We rarely notice how wind moves through willow leaves until we stop walking. Every narrow leaf turned over at once, flashing pale underside against dark bark."
              )}
              onCommit={setTx("em09P1")}
              canEdit={canEdit}
              multiline
              className="font-editorial text-[10px] leading-[1.6]"
            />
            <InlineText
              value={tx(
                "em09P2",
                "I tucked one fallen leaf between pages 42 and 43 of the pocket notebook. By evening it will smell faintly of lake water and graphite."
              )}
              onCommit={setTx("em09P2")}
              canEdit={canEdit}
              multiline
              className="font-editorial text-[10px] leading-[1.6] opacity-90"
            />
            {showDetails && (
              <InlineText
                value={tx("em09Hand", "note to self: return here next October.")}
                onCommit={setTx("em09Hand")}
                canEdit={canEdit}
                className={`font-handwriting text-[14px] ${inkHeading}`}
              />
            )}
          </div>

          <div className="col-span-5 flex flex-col items-center justify-center">
            <div className={`relative w-full rotate-1 border p-1.5 shadow-md ${borderStrong} bg-[#F7F5F0]`}>
              {/* Metallic Paperclip SVG */}
              {showDetails && (
                <svg
                  className="pointer-events-none absolute -top-3.5 right-4 z-30 h-7 w-5 text-[#1E2022]"
                  viewBox="0 0 24 36"
                  fill="none"
                >
                  <path
                    d="M8 28V10C8 6.686 10.686 4 14 4C17.314 4 20 6.686 20 10V25C20 29.418 16.418 33 12 33C7.582 33 4 29.418 4 25V12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
              <div className="aspect-[3/4] w-full">
                {renderPhoto(1, "h-full w-full", { dark: false })}
              </div>
              <InlineText
                value={tx("em09Cap", "08:57 AM · Salix babylonica")}
                onCommit={setTx("em09Cap")}
                canEdit={canEdit}
                className="mt-1.5 block text-center font-mono-meta text-[7px] uppercase text-[#1E2022]/75"
              />
            </div>
          </div>
        </div>

        <footer className={`relative z-20 flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("em09FootL", "BACKDROP: SOFT FOCUS · INSERT: SHARP 50MM")}
            onCommit={setTx("em09FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-75"
          />
          <InlineText
            value={tx("em09FootR", "08:57 AM")}
            onCommit={setTx("em09FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-75"
          />
        </footer>
      </div>
    );
  }

  return null;
}
