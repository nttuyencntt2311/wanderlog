"use client";

import React from "react";
import type { EverydayOlddaysLayoutId } from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { EverydayOlddaysSharedCtx } from "./everyday-olddays-part1";

export function renderEverydayOlddaysPart2(
  layout: EverydayOlddaysLayoutId,
  s: EverydayOlddaysSharedCtx
): React.ReactNode | null {
  const { canEdit, isSpreadHalf, showDetails, isDark, paperStyle, tx, setTx, renderPhoto } = s;

  const inkMain = isDark ? "text-[#F4EFE6]" : "text-[#242422]";
  const inkGreen = isDark ? "text-[#DFCEB4]" : "text-[#2F483E]";
  const inkTerra = isDark ? "text-[#E69378]" : "text-[#C26D53]";
  const inkMuted = isDark ? "text-[#F4EFE6]/70" : "text-[#2F483E]/70";
  const borderRule = isDark ? "border-[#F4EFE6]/25" : "border-[#2F483E]/25";
  const borderStrong = isDark ? "border-[#F4EFE6]/60" : "border-[#242422]/75";
  const cardBg = isDark ? "bg-[#F4EFE6]/10" : "bg-[#F4EFE6]";
  const pad = isSpreadHalf ? "p-4" : "p-6 sm:p-8";

  // ---------------------------------------------------------------------------
  // 10 · After School Contact Sheet (9 Frames, 14A–22A)
  // ---------------------------------------------------------------------------
  if (layout === "od-contact-sheet") {
    const frames = Array.from({ length: 9 }, (_, i) => {
      const code = `${14 + i}A`;
      const starred = code === "18A" || code === "21A";
      return { idx: i, code, starred };
    });
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("od10Chap", "CHAPTER 06 · 35MM CONTACT SHEET")}
              onCommit={setTx("od10Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7px] uppercase tracking-[0.14em] ${inkTerra}`}
            />
            <InlineText
              value={tx("od10Title", "06. After School Hours")}
              onCommit={setTx("od10Title")}
              canEdit={canEdit}
              className={`font-editorial leading-tight ${inkGreen} ${
                isSpreadHalf ? "text-[16px]" : "text-[20px]"
              }`}
            />
          </div>
          <InlineText
            value={tx("od10Roll", "KODAK COLORPLUS 200 · ROLL #14")}
            onCommit={setTx("od10Roll")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-75"
          />
        </header>

        {/* Centered Dark Charcoal Ink 35mm Contact Sheet */}
        <section className="my-2.5 flex flex-1 min-h-0 flex-col bg-[#242422] p-3 text-[#F4EFE6] shadow-md">
          <div className="mb-1.5 flex justify-between font-mono-meta text-[6.5px] uppercase tracking-[0.16em] text-[#D9B25F]">
            <span>KODAK COLORPLUS 200</span>
            <span>FRAMES 14A — 22A</span>
          </div>
          <div className="grid flex-1 min-h-0 grid-cols-3 grid-rows-3 gap-2">
            {frames.map((f) => (
              <div key={f.code} className="relative flex flex-col min-h-0">
                <div className="mb-0.5 flex justify-between font-mono-meta text-[6px] tabular-nums">
                  <span className={f.starred && showDetails ? "text-[#E69378] font-bold" : "text-[#F4EFE6]/60"}>
                    {f.code} {f.starred && showDetails ? "★" : ""}
                  </span>
                  <span className="text-[#F4EFE6]/35">KODAK 200</span>
                </div>
                <div
                  className={`relative flex-1 min-h-0 overflow-hidden bg-[#161614] ${
                    f.starred && showDetails
                      ? "ring-2 ring-[#C26D53] ring-offset-1 ring-offset-[#242422]"
                      : "border border-[#F4EFE6]/15"
                  }`}
                >
                  {renderPhoto(f.idx, "h-full w-full", { dark: true })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od10FootL", "17:05 — The bell rang and the whole street woke up.")}
            onCommit={setTx("od10FootL")}
            canEdit={canEdit}
            className="font-editorial italic text-[8.5px] opacity-85"
          />
          <InlineText
            value={tx("od10FootR", "11 / CONTACT SHEET")}
            onCommit={setTx("od10FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 11 · Riding Home at Five (Sunlit Keepsake Notebook)
  // ---------------------------------------------------------------------------
  if (layout === "od-riding-home") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <div>
            <InlineText
              value={tx("od11Chap", "CHAPTER 06 · KEEPSAKE NOTEBOOK")}
              onCommit={setTx("od11Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7px] uppercase tracking-[0.14em] ${inkTerra}`}
            />
            <InlineText
              value={tx("od11Title", "Riding Home at Five")}
              onCommit={setTx("od11Title")}
              canEdit={canEdit}
              className={`font-editorial italic leading-tight ${inkGreen} ${
                isSpreadHalf ? "text-[16px]" : "text-[22px]"
              }`}
            />
          </div>

          {/* Minimal Hand-Sketched Bicycle Bell Doodle */}
          {showDetails && (
            <svg className="h-9 w-9 text-[#2F483E]" viewBox="0 0 48 48" fill="none">
              <path d="M12 28 C12 18, 36 18, 36 28 Z" stroke="currentColor" strokeWidth="1.8" />
              <line x1="10" y1="28" x2="38" y2="28" stroke="currentColor" strokeWidth="1.8" />
              <path d="M24 14 V18 M16 12 L19 15 M32 12 L29 15" stroke="#C26D53" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </header>

        {/* 4 Taped Keepsake Snapshots + Handwritten Marginalia */}
        <section className="my-3 grid flex-1 min-h-0 grid-cols-12 grid-rows-2 gap-3">
          {/* Snapshot 1 */}
          <div className="relative col-span-7 flex flex-col min-h-0">
            {showDetails && (
              <div className="pointer-events-none absolute -top-1.5 left-1/2 z-20 h-3 w-12 -translate-x-1/2 -rotate-2 bg-[#DFCEB4]/85" />
            )}
            <div className="flex-1 min-h-0 -rotate-1 border-4 border-white bg-white shadow-sm">
              {renderPhoto(0, "h-full w-full", { dark: false })}
            </div>
            <InlineText
              value={tx("od11N1", "Ringing twice at the corner so nobody misses us.")}
              onCommit={setTx("od11N1")}
              canEdit={canEdit}
              className={`mt-1 font-handwriting text-[12px] ${inkGreen}`}
            />
          </div>

          {/* Snapshot 2 */}
          <div className="relative col-span-5 flex flex-col min-h-0">
            {showDetails && (
              <div className="pointer-events-none absolute -top-1.5 right-4 z-20 h-3 w-10 rotate-3 bg-[#8FA18E]/70" />
            )}
            <div className="flex-1 min-h-0 rotate-1 border-4 border-white bg-white shadow-sm">
              {renderPhoto(1, "h-full w-full", { dark: false })}
            </div>
            <InlineText
              value={tx("od11N2", "Two iced lime teas, 1.500đ each.")}
              onCommit={setTx("od11N2")}
              canEdit={canEdit}
              className={`mt-1 font-handwriting text-[12px] text-right ${inkTerra}`}
            />
          </div>

          {/* Snapshot 3 */}
          <div className="relative col-span-6 flex flex-col min-h-0">
            <div className="flex-1 min-h-0 rotate-1 border-4 border-white bg-white shadow-sm">
              {renderPhoto(2, "h-full w-full", { dark: false })}
            </div>
          </div>

          {/* Snapshot 4 */}
          <div className="relative col-span-6 flex flex-col min-h-0">
            <div className="flex-1 min-h-0 -rotate-1 border-4 border-white bg-white shadow-sm">
              {renderPhoto(3, "h-full w-full", { dark: false })}
            </div>
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od11FootL", "SUNLIT NOTEBOOK · 5:00 PM")}
            onCommit={setTx("od11FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od11FootR", "12 / AFTER SCHOOL HOURS")}
            onCommit={setTx("od11FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 12 · Radio Afternoons (Newsprint Strip & Cassette J-Card)
  // ---------------------------------------------------------------------------
  if (layout === "od-radio-afternoon") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Vertical Torn Strip of Warm Sand Vintage Newsprint on Right */}
        {showDetails && (
          <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-0 w-[34%] border-l border-dashed border-[#2F483E]/30 bg-[#DFCEB4]/65 p-4 text-[#242422]/65">
            <div className="font-mono-meta text-[6.5px] uppercase tracking-[0.14em] border-b border-[#242422]/25 pb-1">
              TIN TỨC BUỔI CHIỀU · 1999
            </div>
            <p className="mt-2 font-editorial text-[8px] leading-[1.6]">
              Nắng chiều tháng Tám trải dài trên những mái ngói cũ. Tiếng radio phát từ hiên nhà hòa cùng tiếng quạt máy quay đều. Những buổi trưa hè yên ả trôi qua chậm rãi, không vội vã, như thể thời gian dừng lại bên tách trà đá và đĩa bưởi mới gọt.
            </p>
          </div>
        )}

        <header className="relative z-10 flex items-baseline justify-between">
          <div>
            <InlineText
              value={tx("od12Chap", "CHAPTER 05 · INDOOR SOUNDS")}
              onCommit={setTx("od12Chap")}
              canEdit={canEdit}
              className={`block font-mono-meta text-[7px] uppercase tracking-[0.14em] ${inkTerra}`}
            />
            <InlineText
              value={tx("od12Title", "Radio Afternoons")}
              onCommit={setTx("od12Title")}
              canEdit={canEdit}
              className={`font-editorial italic leading-tight ${inkGreen} ${
                isSpreadHalf ? "text-[17px]" : "text-[23px]"
              }`}
            />
          </div>
        </header>

        {/* 2 Layered Photos + Cassette Tape J-Card */}
        <section className="relative z-10 my-3 grid flex-1 min-h-0 grid-cols-12 gap-3 items-stretch">
          <div className="col-span-7 flex flex-col justify-between gap-3 min-h-0">
            <div className="flex flex-1 min-h-0 flex-col">
              <div className={`flex-1 min-h-0 border p-1.5 shadow-sm ${borderRule} ${cardBg}`}>
                {renderPhoto(0, "h-full w-full", { dark: isDark })}
              </div>
              <InlineText
                value={tx("od12C1", "01 — Afternoon pomelo on the aluminum tray.")}
                onCommit={setTx("od12C1")}
                canEdit={canEdit}
                className="mt-1 font-mono-meta text-[6.5px] opacity-80"
              />
            </div>

            {/* Cassette Tape J-Card */}
            {showDetails && (
              <aside className="border border-[#242422]/60 bg-[#F4EFE6] p-2.5 text-[#242422] shadow-xs">
                <div className="flex justify-between border-b border-[#242422]/30 pb-1 font-mono-meta text-[6.5px] font-bold">
                  <span className="text-[#C26D53]">SIDE A · C-60</span>
                  <span>CASSETTE MIX</span>
                </div>
                <div className="mt-1 space-y-0.5 font-handwriting text-[11px] text-[#2F483E]">
                  <div>01. Mưa Hồng — Radio FM</div>
                  <div>02. Diễm Xưa — Băng từ cũ</div>
                  <div>03. Bản tin chiều 16:00</div>
                </div>
              </aside>
            )}
          </div>

          <div className="col-span-5 flex flex-col justify-center min-h-0 pt-6">
            <div className={`h-[78%] min-h-0 border p-1.5 shadow-md ${borderRule} ${cardBg}`}>
              {renderPhoto(1, "h-full w-full", { dark: isDark })}
            </div>
            <InlineText
              value={tx("od12C2", "02 — Standing fan humming against the sheer curtain.")}
              onCommit={setTx("od12C2")}
              canEdit={canEdit}
              className="mt-1 font-mono-meta text-[6.5px] opacity-80"
            />
          </div>
        </section>

        <footer className={`relative z-10 flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od12FootL", "TORN NEWSPRINT & CASSETTE ARCHIVE")}
            onCommit={setTx("od12FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od12FootR", "12 / RADIO AFTERNOONS")}
            onCommit={setTx("od12FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 13 · Rainy Afternoon (Quiet Minimalist Rain Study)
  // ---------------------------------------------------------------------------
  if (layout === "od-rainy-study") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className="flex justify-end">
          <InlineText
            value={tx("od13Title", "07. RAINY AFTERNOON")}
            onCommit={setTx("od13Title")}
            canEdit={canEdit}
            className={`font-editorial tracking-[0.06em] ${inkGreen} ${
              isSpreadHalf ? "text-[14px]" : "text-[19px]"
            }`}
          />
        </header>

        {/* Single Centered-Left Vertical Photograph */}
        <section className="my-4 flex flex-1 min-h-0 items-center justify-start pl-[10%]">
          <div className={`h-[88%] w-[64%] border p-2 shadow-sm ${borderRule} ${cardBg}`}>
            {renderPhoto(0, "h-full w-full", { dark: isDark })}
          </div>
        </section>

        <footer className="flex items-end justify-between gap-4">
          <InlineText
            value={tx("od13FootL", "13 / RAIN STUDY")}
            onCommit={setTx("od13FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tracking-[0.14em] opacity-70"
          />
          <div className="max-w-[58%] text-right">
            <InlineText
              value={tx(
                "od13Note",
                "16:20 — Sudden August rain.\nThe smell of wet brick and hot jasmine tea."
              )}
              onCommit={setTx("od13Note")}
              canEdit={canEdit}
              multiline
              className="font-mono-meta text-[8px] leading-[1.6] opacity-85"
            />
          </div>
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 14 · Dusk After Rain Postcard (Bưu Thiếp 90s)
  // ---------------------------------------------------------------------------
  if (layout === "od-rainy-postcard") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between gap-3 ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Top Half: Wide Atmospheric Rain-Slicked Alley Photo */}
        <section className="flex h-[48%] min-h-0 flex-col">
          <div className="mb-1.5 flex items-baseline justify-between">
            <InlineText
              value={tx("od14Chap", "CHAPTER 07 · DUSK AFTER RAIN")}
              onCommit={setTx("od14Chap")}
              canEdit={canEdit}
              className={`font-mono-meta text-[7px] uppercase tracking-[0.14em] ${inkTerra}`}
            />
            <InlineText
              value={tx("od14Month", "AUGUST 1999")}
              onCommit={setTx("od14Month")}
              canEdit={canEdit}
              className="font-mono-meta text-[7px] uppercase opacity-75"
            />
          </div>
          <div className={`flex-1 min-h-0 border p-1.5 ${borderRule} ${cardBg}`}>
            {renderPhoto(0, "h-full w-full", { dark: isDark })}
          </div>
        </section>

        {/* Bottom Half: Classic 90s Postcard Reverse */}
        <section className={`flex flex-1 min-h-0 flex-col justify-between border p-3.5 ${borderStrong} ${cardBg}`}>
          <div className="text-center font-mono-meta text-[7px] uppercase tracking-[0.24em] opacity-75">
            BƯU THIẾP · POST CARD
          </div>

          <div className="my-2 grid flex-1 grid-cols-12 gap-3 items-stretch">
            {/* Left Note */}
            <div className={`col-span-7 flex flex-col justify-center border-r pr-3 ${borderRule}`}>
              <InlineText
                value={tx(
                  "od14Note",
                  "Dear 1999,\nwe stayed dry under the awning until the street turned gold. The rain stopped just in time for dinner, leaving every puddle reflecting the doorway lamps."
                )}
                onCommit={setTx("od14Note")}
                canEdit={canEdit}
                multiline
                className={`font-handwriting text-[13px] leading-[1.4] ${inkGreen}`}
              />
            </div>

            {/* Right Stamp Box & 3 Dashed Address Lines */}
            <div className="col-span-5 flex flex-col justify-between">
              <div className="flex items-start justify-end gap-1.5">
                {showDetails && (
                  <svg className="mt-2 h-5 w-10 opacity-50" viewBox="0 0 48 20" fill="none">
                    <path d="M2 5 Q12 1, 22 5 T44 5 M2 11 Q12 7, 22 11 T44 11 M2 17 Q12 13, 22 17 T44 17" stroke="#C26D53" strokeWidth="1.2" />
                  </svg>
                )}
                <div className={`flex h-12 w-10 flex-col items-center justify-center border border-dashed text-center font-mono-meta text-[5.5px] uppercase leading-tight ${borderRule}`}>
                  <span>TEM THƯ</span>
                  <span className={inkTerra}>VIỆT NAM</span>
                </div>
              </div>

              <div className="space-y-1.5 font-editorial text-[8.5px]">
                <div className={`border-b border-dashed pb-0.5 ${borderRule}`}>
                  <InlineText value={tx("od14A1", "Số 14, Hẻm nhỏ")} onCommit={setTx("od14A1")} canEdit={canEdit} />
                </div>
                <div className={`border-b border-dashed pb-0.5 ${borderRule}`}>
                  <InlineText value={tx("od14A2", "Phường Tân Định, Quận 1")} onCommit={setTx("od14A2")} canEdit={canEdit} />
                </div>
                <div className={`border-b border-dashed pb-0.5 ${borderRule}`}>
                  <InlineText value={tx("od14A3", "Thành phố Hồ Chí Minh")} onCommit={setTx("od14A3")} canEdit={canEdit} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between font-mono-meta text-[6.5px] uppercase opacity-65">
            <span>PRINTED IN VIETNAM</span>
            <span>14 / RAINY POSTCARD</span>
          </div>
        </section>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 15 · Things We Used to Keep (2x3 Museum Specimen Archive)
  // ---------------------------------------------------------------------------
  if (layout === "od-specimens") {
    const items = [
      { idx: 0, k: "od15O1", d: "OBJ.01 — DAILY CALENDAR", y: "1998" },
      { idx: 1, k: "od15O2", d: "OBJ.02 — STEEL WRISTWATCH", y: "1999" },
      { idx: 2, k: "od15O3", d: "OBJ.03 — GLASS TUMBLER", y: "1998" },
      { idx: 3, k: "od15O4", d: "OBJ.04 — FOUNTAIN PEN & INK", y: "2000" },
      { idx: 4, k: "od15O5", d: "OBJ.05 — AIRMAIL ENVELOPE", y: "1999" },
      { idx: 5, k: "od15O6", d: "OBJ.06 — BALM TIN & KEYS", y: "2001" },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`border-b pb-2 text-center ${borderRule}`}>
          <InlineText
            value={tx("od15Chap", "CHAPTER 08 · MUSEUM SPECIMEN ARCHIVE")}
            onCommit={setTx("od15Chap")}
            canEdit={canEdit}
            className={`block font-mono-meta text-[7px] uppercase tracking-[0.18em] ${inkTerra}`}
          />
          <InlineText
            value={tx("od15Title", "08. THINGS WE USED TO KEEP")}
            onCommit={setTx("od15Title")}
            canEdit={canEdit}
            className={`mt-0.5 block font-editorial font-semibold tracking-[0.04em] ${inkGreen} ${
              isSpreadHalf ? "text-[14px]" : "text-[19px]"
            }`}
          />
        </header>

        <section className="my-2.5 grid flex-1 min-h-0 grid-cols-2 grid-rows-3 gap-2.5">
          {items.map((it) => (
            <article key={it.k} className={`flex flex-col justify-between border p-1.5 ${borderRule} ${cardBg}`}>
              <div className="flex-1 min-h-0">
                {renderPhoto(it.idx, "h-full w-full", { dark: isDark })}
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-1">
                <InlineText
                  value={tx(it.k, it.d)}
                  onCommit={setTx(it.k)}
                  canEdit={canEdit}
                  className="truncate font-mono-meta text-[6.5px] uppercase"
                />
                {showDetails && (
                  <span className={`shrink-0 font-mono-meta text-[6.5px] tabular-nums ${inkTerra}`}>
                    {it.y}
                  </span>
                )}
              </div>
            </article>
          ))}
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od15FootL", "ALL ITEMS FROM FAMILY DRAWER")}
            onCommit={setTx("od15FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od15FootR", "15 / SPECIMEN CATALOG")}
            onCommit={setTx("od15FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 16 · The Neighborhood Chronicle (3-Col Broadsheet)
  // ---------------------------------------------------------------------------
  if (layout === "od-chronicle") {
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        {/* Classic Newspaper Masthead */}
        <header className={`border-y-2 py-2 text-center ${borderStrong}`}>
          <div className="flex justify-between font-mono-meta text-[6.5px] uppercase opacity-75">
            <span>NO. 09 · ORDINARY EDITION</span>
            <span>TUESDAY, OCTOBER 12, 1999</span>
            <span>PRICE: 1.000Đ</span>
          </div>
          <InlineText
            value={tx("od16Mast", "THE NEIGHBORHOOD CHRONICLE")}
            onCommit={setTx("od16Mast")}
            canEdit={canEdit}
            className={`mt-1 block font-editorial font-bold tracking-[0.04em] ${inkGreen} ${
              isSpreadHalf ? "text-[15px]" : "text-[21px]"
            }`}
          />
        </header>

        {/* 3-Column Broadsheet Body */}
        <section className="my-2.5 grid flex-1 min-h-0 grid-cols-12 gap-3 items-stretch">
          {/* Cols 1-8: Top Documentary Photo + Two Vignette Sub-Columns */}
          <div className={`col-span-8 flex flex-col justify-between gap-2.5 border-r pr-2.5 min-h-0 ${borderRule}`}>
            <div className="flex h-[46%] min-h-0 flex-col">
              <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
                {renderPhoto(0, "h-full w-full", { dark: isDark })}
              </div>
              <InlineText
                value={tx("od16FigA", "FIG. A — MORNING CALLS ALONG THE ALLEYWAY AT 08:45 AM.")}
                onCommit={setTx("od16FigA")}
                canEdit={canEdit}
                className="mt-1 font-mono-meta text-[6px] uppercase opacity-75"
              />
            </div>

            <div className="grid flex-1 min-h-0 grid-cols-2 gap-2.5">
              <div>
                <InlineText
                  value={tx("od16H1", "The Rhythm of Shoulder Poles")}
                  onCommit={setTx("od16H1")}
                  canEdit={canEdit}
                  className={`block font-editorial font-bold text-[10px] leading-snug ${inkGreen}`}
                />
                <InlineText
                  value={tx(
                    "od16P1",
                    "You never needed a watch in our alley. At half past eight, the sweet-soup vendor's call echoed past the green shutters. By noon, the knife-sharpener's bicycle bell announced lunch."
                  )}
                  onCommit={setTx("od16P1")}
                  canEdit={canEdit}
                  multiline
                  className="mt-1 block font-editorial text-[8.5px] leading-[1.45] opacity-90"
                />
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <InlineText
                    value={tx("od16H2", "Quiet Hours Under the Fan")}
                    onCommit={setTx("od16H2")}
                    canEdit={canEdit}
                    className={`block font-editorial font-bold text-[10px] leading-snug ${inkGreen}`}
                  />
                  <InlineText
                    value={tx(
                      "od16P2",
                      "From one to three o'clock, shutters stayed half-closed and everyone traded stories in low voices."
                    )}
                    onCommit={setTx("od16P2")}
                    canEdit={canEdit}
                    multiline
                    className="mt-1 block font-editorial text-[8.5px] leading-[1.45] opacity-90"
                  />
                </div>
                {showDetails && (
                  <div className={`mt-1.5 border p-1.5 font-mono-meta text-[6px] uppercase ${borderStrong}`}>
                    WEATHER: 31°C · BRIEF SHOWER AT 16:00
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Cols 9-12: Side Column + Napping Cat Photo */}
          <div className="col-span-4 flex flex-col justify-between gap-2 min-h-0">
            <InlineText
              value={tx(
                "od16Side",
                "ALLEY DISPATCH — The yellow tabby returned to the warm doorstep tile right after the noon bell."
              )}
              onCommit={setTx("od16Side")}
              canEdit={canEdit}
              multiline
              className="font-editorial italic text-[8.5px] leading-[1.45] opacity-90"
            />
            <div className={`flex-1 min-h-0 border p-1 ${borderRule} ${cardBg}`}>
              {renderPhoto(1, "h-full w-full", { dark: isDark })}
            </div>
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-1.5 ${borderRule}`}>
          <InlineText
            value={tx("od16FootL", "ISSUE NO. 09 / JUST ANOTHER DAY")}
            onCommit={setTx("od16FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od16FootR", "16 / CHRONICLE")}
            onCommit={setTx("od16FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 17 · Just Another Day — Gestures (Deep Muted Green 5-Photo Essay)
  // ---------------------------------------------------------------------------
  if (layout === "od-gestures") {
    const shots = [
      { idx: 0, date: "99 06 11", k: "od17C1", d: "01 — Watering the courtyard ferns at seven." },
      { idx: 1, date: "99 06 14", k: "od17C2", d: "02 — White shirts drying in the breeze." },
      { idx: 2, date: "99 07 02", k: "od17C3", d: "03 — Terracotta roofs at sunset." },
      { idx: 3, date: "99 07 19", k: "od17C4", d: "04 — Warm kitchen light spilling into the yard." },
      { idx: 4, date: "99 08 04", k: "od17C5", d: "05 — Porch lamps lit as the alley settles." },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between ${pad} ${inkMain}`}
        style={paperStyle}
      >
        <header className={`flex items-baseline justify-between border-b pb-2 ${borderRule}`}>
          <InlineText
            value={tx("od17Title", "09. Just Another Day — Gestures")}
            onCommit={setTx("od17Title")}
            canEdit={canEdit}
            className={`font-editorial italic ${inkGreen} ${isSpreadHalf ? "text-[15px]" : "text-[20px]"}`}
          />
          <InlineText
            value={tx("od17Tag", "DATE-STAMPED ESSAY")}
            onCommit={setTx("od17Tag")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tracking-[0.14em] opacity-75"
          />
        </header>

        {/* Staggered 5-Photo Editorial Essay */}
        <section className="my-2.5 grid flex-1 min-h-0 grid-cols-12 grid-rows-3 gap-2.5">
          {/* 1. Top-Left Wide */}
          <div className="col-span-7 row-span-1 flex flex-col min-h-0">
            <div className="relative flex-1 min-h-0 overflow-hidden border border-[#F4EFE6]/20">
              {renderPhoto(0, "h-full w-full", { dark: true })}
              {showDetails && (
                <span className="pointer-events-none absolute bottom-1 right-1.5 font-mono-meta text-[7.5px] font-bold tracking-[0.14em] text-[#F26A3E]">
                  {shots[0].date}
                </span>
              )}
            </div>
            <InlineText value={tx(shots[0].k, shots[0].d)} onCommit={setTx(shots[0].k)} canEdit={canEdit} className="mt-0.5 font-editorial text-[7.5px] opacity-85" />
          </div>

          {/* 2. Top-Right Tall */}
          <div className="col-span-5 row-span-2 flex flex-col min-h-0">
            <div className="relative flex-1 min-h-0 overflow-hidden border border-[#F4EFE6]/20">
              {renderPhoto(1, "h-full w-full", { dark: true })}
              {showDetails && (
                <span className="pointer-events-none absolute bottom-1 right-1.5 font-mono-meta text-[7.5px] font-bold tracking-[0.14em] text-[#F26A3E]">
                  {shots[1].date}
                </span>
              )}
            </div>
            <InlineText value={tx(shots[1].k, shots[1].d)} onCommit={setTx(shots[1].k)} canEdit={canEdit} className="mt-0.5 font-editorial text-[7.5px] opacity-85" />
          </div>

          {/* 3. Middle-Left Small Square + 4. Middle-Center */}
          <div className="col-span-3 row-span-1 flex flex-col min-h-0">
            <div className="relative flex-1 min-h-0 overflow-hidden border border-[#F4EFE6]/20">
              {renderPhoto(2, "h-full w-full", { dark: true })}
              {showDetails && (
                <span className="pointer-events-none absolute bottom-1 right-1 font-mono-meta text-[6.5px] font-bold text-[#F26A3E]">
                  {shots[2].date}
                </span>
              )}
            </div>
            <InlineText value={tx(shots[2].k, shots[2].d)} onCommit={setTx(shots[2].k)} canEdit={canEdit} className="mt-0.5 truncate font-editorial text-[7px] opacity-85" />
          </div>

          <div className="col-span-4 row-span-1 flex flex-col min-h-0">
            <div className="relative flex-1 min-h-0 overflow-hidden border border-[#F4EFE6]/20">
              {renderPhoto(3, "h-full w-full", { dark: true })}
              {showDetails && (
                <span className="pointer-events-none absolute bottom-1 right-1.5 font-mono-meta text-[7px] font-bold text-[#F26A3E]">
                  {shots[3].date}
                </span>
              )}
            </div>
            <InlineText value={tx(shots[3].k, shots[3].d)} onCommit={setTx(shots[3].k)} canEdit={canEdit} className="mt-0.5 truncate font-editorial text-[7px] opacity-85" />
          </div>

          {/* 5. Bottom Wide */}
          <div className="col-span-12 row-span-1 flex flex-col min-h-0">
            <div className="relative flex-1 min-h-0 overflow-hidden border border-[#F4EFE6]/20">
              {renderPhoto(4, "h-full w-full", { dark: true })}
              {showDetails && (
                <span className="pointer-events-none absolute bottom-1 right-2 font-mono-meta text-[7.5px] font-bold tracking-[0.14em] text-[#F26A3E]">
                  {shots[4].date}
                </span>
              )}
            </div>
            <InlineText value={tx(shots[4].k, shots[4].d)} onCommit={setTx(shots[4].k)} canEdit={canEdit} className="mt-0.5 font-editorial text-[7.5px] opacity-85" />
          </div>
        </section>

        <footer className={`flex items-baseline justify-between border-t pt-2 ${borderRule}`}>
          <InlineText
            value={tx("od17FootL", "SUMMER 1999 · FIVE ORDINARY GESTURES")}
            onCommit={setTx("od17FootL")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase opacity-70"
          />
          <InlineText
            value={tx("od17FootR", "17 / JUST ANOTHER DAY")}
            onCommit={setTx("od17FootR")}
            canEdit={canEdit}
            className="font-mono-meta text-[7px] uppercase tabular-nums opacity-70"
          />
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 18 · A Memory to Keep (Closing Epilogue & Rubber Stamp)
  // ---------------------------------------------------------------------------
  return (
    <div
      className={`relative flex flex-1 h-full min-h-full w-full flex-col justify-between overflow-hidden ${pad} ${inkMain}`}
      style={paperStyle}
    >
      {/* Upper-Left Lined Vintage Letter Paper */}
      <section
        className="relative z-20 w-[64%] border border-[#2F483E]/30 bg-[#FAF6EC] p-4 text-[#242422] shadow-sm"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent 21px, rgba(139,174,194,0.28) 22px)",
          backgroundSize: "100% 22px",
        }}
      >
        <InlineText
          value={tx("od18Chap", "CHAPTER 10 · CLOSING EPILOGUE")}
          onCommit={setTx("od18Chap")}
          canEdit={canEdit}
          className="block font-mono-meta text-[7px] uppercase tracking-[0.16em] text-[#C26D53]"
        />
        <InlineText
          value={tx("od18Title", "10. A MEMORY TO KEEP")}
          onCommit={setTx("od18Title")}
          canEdit={canEdit}
          className={`mt-1 block font-editorial font-semibold text-[#2F483E] ${
            isSpreadHalf ? "text-[14px]" : "text-[18px]"
          }`}
        />
        <InlineText
          value={tx(
            "od18P1",
            "We didn't know we were living inside the days we would later try so hard to remember. Back then, they were just Tuesdays—milk coffee on a low stool, rain on the tin awning, a bicycle bell down the alley."
          )}
          onCommit={setTx("od18P1")}
          canEdit={canEdit}
          multiline
          className="mt-2 block font-editorial text-[9.5px] leading-[1.6]"
        />
        <InlineText
          value={tx(
            "od18P2",
            "Years later, it is never the grand milestones that return first, but the ordinary light falling across familiar tiles."
          )}
          onCommit={setTx("od18P2")}
          canEdit={canEdit}
          multiline
          className="mt-2 block font-editorial italic text-[9.5px] leading-[1.6] text-[#2F483E]"
        />
        <InlineText
          value={tx("od18Sign", "— Kept safe from the old days.")}
          onCommit={setTx("od18Sign")}
          canEdit={canEdit}
          className="mt-2.5 block font-handwriting text-[14px] text-[#C26D53]"
        />
      </section>

      {/* Lower-Right Golden-Hour Threshold Photo */}
      <div className="relative z-10 -mt-12 ml-auto h-[48%] w-[60%] border-4 border-[#F4EFE6] bg-[#F4EFE6] shadow-md">
        {renderPhoto(0, "h-full w-full", { dark: false })}
      </div>

      {/* Bottom-Left Deep Muted Green Archival Rubber Stamp */}
      <footer className="relative z-20 flex items-end justify-between pt-2">
        {showDetails ? (
          <div className="-rotate-2 border-2 border-[#2F483E] px-3 py-1.5 text-[#2F483E]">
            <InlineText
              value={tx("od18Stamp1", "END OF VOLUME 01 · ARCHIVED")}
              onCommit={setTx("od18Stamp1")}
              canEdit={canEdit}
              className="block font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.14em]"
            />
            <span className="block font-mono-meta text-[6px] uppercase tracking-[0.12em] opacity-80">
              1998–2002 · SOMEWHERE IN THE OLD DAYS
            </span>
          </div>
        ) : (
          <span />
        )}
        <InlineText
          value={tx("od18FootR", "18 / FINIS")}
          onCommit={setTx("od18FootR")}
          canEdit={canEdit}
          className="font-mono-meta text-[7.5px] uppercase tabular-nums opacity-75"
        />
      </footer>
    </div>
  );
}
