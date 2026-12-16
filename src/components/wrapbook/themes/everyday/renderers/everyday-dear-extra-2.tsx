"use client";

import React from "react";
import { InlineText } from "../../../shared/InlineText";
import {
  EucalyptusBranchSvg,
  PressedChamomileSvg,
  PressedFernSvg,
  RosemarySprigSvg,
  YellowWildflowerSvg,
  type DearExtraCtx,
} from "./everyday-dear-botanicals";

const LEFT_CURTAIN_CLIP =
  "polygon(0 0, 92% 0, 84% 12%, 95% 26%, 80% 42%, 92% 58%, 78% 74%, 90% 88%, 82% 100%, 0 100%)";
const BOTTOM_RIGHT_CURTAIN_CLIP =
  "polygon(16% 6%, 48% 0%, 84% 8%, 100% 2%, 100% 100%, 0 100%, 6% 68%, 2% 36%)";
const SWATCH_DAB_CLIP =
  "polygon(4% 6%, 96% 2%, 98% 92%, 6% 96%, 0 48%)";
const TORN_SHELF_CLIP =
  "polygon(0 16%, 18% 4%, 38% 14%, 64% 2%, 86% 12%, 100% 4%, 100% 100%, 0 100%)";
const GRAPH_STRIP_CLIP =
  "polygon(14% 0, 100% 0, 100% 100%, 4% 100%, 10% 72%, 2% 44%, 12% 18%)";
const NAPKIN_CRUMPLE_CLIP =
  "polygon(18% 0, 100% 8%, 100% 100%, 4% 92%, 12% 48%)";
const TORN_SAGE_CORNER_CLIP =
  "polygon(14% 0, 100% 0, 100% 88%, 74% 96%, 44% 82%, 18% 92%, 0 46%)";
const ENVELOPE_MOUTH_CLIP =
  "polygon(0 12%, 18% 4%, 38% 14%, 58% 2%, 78% 12%, 100% 0, 100% 100%, 0 100%)";

export function renderEverydayDearExtra2(
  c: DearExtraCtx
): React.ReactElement | null {
  const {
    layout,
    isSpreadHalf,
    canEdit,
    showEphemera,
    bgStyle,
    isDusty,
    ex,
    setEx,
    renderPhoto,
    pg,
  } = c;

  const ink = isDusty ? "#FAF7F0" : "#1F2421";

  /* ── 22 · HALF-HIDDEN SUNLIGHT ── */
  if (layout === "de-half-sunlight") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Bottom layer: Large vertical photo */}
        <div
          className="absolute z-[1] overflow-hidden"
          style={{ left: "15%", top: "12%", width: "70%", height: "76%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(31,36,33,0.52) 0%, transparent 65%)",
            }}
          />
        </div>

        {/* Left curtain: Jagged hand-torn Sage Green paper */}
        <div
          className="pointer-events-none absolute left-0 top-0 z-[2] h-full bg-[#9FB393]"
          style={{
            width: "35%",
            clipPath: LEFT_CURTAIN_CLIP,
            filter: "drop-shadow(8px 0 14px rgba(31,36,33,0.22))",
          }}
        />

        {/* Bottom-right curtain: Tilted ripped ruled notebook paper */}
        <aside
          className="absolute -bottom-[2.5%] -right-[5%] z-[3] rotate-[11deg] p-5"
          style={{
            width: "54%",
            height: "33%",
            backgroundColor: "#FAF7F0",
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 21px, rgba(24,73,214,0.16) 22px)",
            clipPath: BOTTOM_RIGHT_CURTAIN_CLIP,
            filter: "drop-shadow(-6px -6px 14px rgba(31,36,33,0.22))",
          }}
        >
          <div className="pl-5 pt-4 max-w-[82%]">
            <InlineText
              value={ex(
                "deHalfNote",
                "left the blinds tilted halfway so the oak leaves paint moving water across the pillow all afternoon."
              )}
              onChange={setEx("deHalfNote")}
              editable={canEdit}
              multiline
            className={`whitespace-pre-line font-handwriting leading-[1.3] text-[#1849D6] ${
                isSpreadHalf ? "text-[12px]" : "text-[15px]"
              }`}
            />
          </div>
        </aside>

        {/* Split Editorial Serif title: Charcoal on Sage Green, Butter Yellow on photo */}
        <header className="absolute left-[5.5%] top-[16.5%] z-[4] w-[72%]">
          <div
            className={`font-editorial font-bold leading-[1.03] tracking-tight ${
              isSpreadHalf ? "text-[28px]" : "text-[38px] sm:text-[44px]"
            }`}
          >
            <div>
              <span className="text-[#1F2421]">
                <InlineText
                  value={ex("deHalfT1", "between ")}
                  onChange={setEx("deHalfT1")}
                  editable={canEdit}
                />
              </span>
              <span className="italic text-[#F7DF75] drop-shadow-sm">
                <InlineText
                  value={ex("deHalfT2", "sunlight")}
                  onChange={setEx("deHalfT2")}
                  editable={canEdit}
                />
              </span>
            </div>
            <div>
              <span className="text-[#1F2421]">
                <InlineText
                  value={ex("deHalfT3", "light & ")}
                  onChange={setEx("deHalfT3")}
                  editable={canEdit}
                />
              </span>
              <span className="italic text-[#F7DF75] drop-shadow-sm">
                <InlineText
                  value={ex("deHalfT4", "shadow")}
                  onChange={setEx("deHalfT4")}
                  editable={canEdit}
                />
              </span>
            </div>
          </div>
        </header>

        {/* Tomato Red paperclip clamping upper tear seam */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute z-[5] -rotate-[16deg]"
            style={{ left: "30.5%", top: "9.5%", width: "3.8%", height: "5.2%" }}
            viewBox="0 0 42 74"
            fill="none"
          >
            <path
              d="M12 18 V56 C12 64, 30 64, 30 56 V14 C30 4, 10 4, 10 14 V48 C10 54, 22 54, 22 48 V20"
              stroke="#E03A26"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    );
  }

  /* ── 23 · THE QUIET EYE OF THE DAY ── */
  if (layout === "de-quiet-eye") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* 4 aggressive edge-cropped borderless photos hugging all 4 sides */}
        <div
          className="absolute z-[1] -rotate-[2deg] overflow-hidden"
          style={{ left: "15%", top: "-5.5%", width: "64%", height: "16.5%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>
        <div
          className="absolute z-[1] rotate-[2deg] overflow-hidden"
          style={{ left: "-10%", top: "21%", width: "24%", height: "46%" }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>
        <div
          className="absolute z-[1] -rotate-[6deg] overflow-hidden"
          style={{ right: "-11%", top: "25%", width: "26%", height: "37%" }}
        >
          {renderPhoto(2, "h-full w-full", false)}
        </div>
        <div
          className="absolute z-[1] rotate-[1.5deg] overflow-hidden"
          style={{ left: "10%", bottom: "-6.5%", width: "77%", height: "17.5%" }}
        >
          {renderPhoto(3, "h-full w-full", false)}
        </div>

        {/* Torn corner scraps peeking from outer corners */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute -right-[3%] -top-[2%] z-[2] rotate-[24deg] bg-[#F7DF75]"
              style={{ width: "17%", height: "13%" }}
            />
            <div
              className="pointer-events-none absolute -bottom-[2.5%] -left-[3%] z-[2] rotate-[18deg] bg-[#9FB393]/75"
              style={{ width: "18%", height: "13.5%" }}
            />
          </>
        )}

        {/* Center Sanctuary: Untouched negative space with quiet italic line */}
        <section
          className="absolute z-[3] flex flex-col justify-center"
          style={{ left: "26%", top: "40%", width: "48%" }}
        >
          <InlineText
            value={ex(
              "deEyeQuote",
              "in the middle of all the noise, something quiet is taking root."
            )}
            onChange={setEx("deEyeQuote")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-editorial italic leading-[1.35] text-[#586932] ${
              isSpreadHalf ? "text-[16px]" : "text-[20px] sm:text-[22px]"
            }`}
          />
          {showEphemera && (
            <div className="mt-3 flex items-center gap-3">
              <div className="h-9 w-9">
                <PressedChamomileSvg className="h-full w-full" />
              </div>
              <svg width="18" height="18" viewBox="0 0 28 28" fill="none">
                <path
                  d="M14 2 L16 12 L26 14 L16 16 L14 26 L12 16 L2 14 L12 12 Z"
                  stroke="#1849D6"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </section>
      </div>
    );
  }

  /* ── 24 · FIELD STUDY: WILD CITRUS & LEAF ── */
  if (layout === "de-citrus-study") {
    const swatches = [
      { bg: "#2F7D4A", key: "deCitS1", fb: "3pm leaf", ml: "0px" },
      { bg: "#9FB393", key: "deCitS2", fb: "pale stem", ml: "8px" },
      { bg: "#F7DF75", key: "deCitS3", fb: "rind yellow", ml: "0px" },
      { bg: "#E03A26", key: "deCitS4", fb: "warm pith", ml: "5px" },
      { bg: "#1849D6", key: "deCitS5", fb: "ink sky", ml: "0px" },
    ];

    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Left-edge millimeter ruler tick marks */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute left-0 top-[14%] z-[1] h-[65%] w-[6%]"
            viewBox="0 0 64 1040"
            fill="none"
          >
            <line x1="0" y1="0" x2="0" y2="1040" stroke="#586932" strokeWidth="3" />
            <path
              d="M0 40 H36 M0 80 H18 M0 120 H28 M0 160 H18 M0 200 H36 M0 240 H18 M0 280 H28 M0 320 H18 M0 360 H36 M0 400 H18 M0 440 H28 M0 480 H18 M0 520 H36 M0 560 H18 M0 600 H28 M0 640 H18 M0 680 H36 M0 720 H18 M0 760 H28 M0 800 H18 M0 840 H36 M0 880 H18 M0 920 H28 M0 960 H18 M0 1000 H36"
              stroke="#586932"
              strokeWidth="2.5"
            />
          </svg>
        )}

        {/* Specimen Photo Slot center-left */}
        <div
          className="absolute z-[2] overflow-hidden rounded-sm"
          style={{ left: "12%", top: "19%", width: "44%", height: "48%" }}
        >
          {renderPhoto(0, "h-full w-full", true)}
        </div>

        {/* Modern Sans study title top-right */}
        <header className="absolute right-[7%] top-[6%] z-[3] text-right">
          <InlineText
            value={ex("deCitTitle", "CITRUS & SUNLIGHT")}
            onChange={setEx("deCitTitle")}
            editable={canEdit}
            className={`block font-mono-meta font-bold uppercase tracking-[0.14em] ${
              isSpreadHalf ? "text-[11px]" : "text-[14px]"
            }`}
          />
          <InlineText
            value={ex("deCitStudy", "STUDY NO. 12")}
            onChange={setEx("deCitStudy")}
            editable={canEdit}
            className={`block font-mono-meta font-bold uppercase tracking-[0.14em] text-[#586932] ${
              isSpreadHalf ? "text-[11px]" : "text-[14px]"
            }`}
          />
        </header>

        {/* Right-hand 5 gouache pigment swatches */}
        <aside
          className="absolute right-[6%] top-[18%] z-[3] space-y-2.5"
          style={{ width: "33%" }}
        >
          {swatches.map((sw) => (
            <div
              key={sw.key}
              className="flex items-center gap-2"
              style={{ marginLeft: sw.ml }}
            >
              <div
                className="h-6 w-14 shrink-0"
                style={{ backgroundColor: sw.bg, clipPath: SWATCH_DAB_CLIP }}
              />
              <InlineText
                value={ex(sw.key, sw.fb)}
                onChange={setEx(sw.key)}
                editable={canEdit}
                className={`font-handwriting ${
                  isSpreadHalf ? "text-[11px]" : "text-[13.5px]"
                }`}
              />
            </div>
          ))}
        </aside>

        {/* Pointer lines & handwritten sensory notes */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute inset-0 z-[4] h-full w-full"
            viewBox="0 0 1200 1600"
            preserveAspectRatio="none"
            fill="none"
          >
            <line x1="560" y1="680" x2="720" y2="830" stroke="#1F2421" strokeWidth="2.4" />
            <circle cx="560" cy="680" r="5" fill="#1F2421" />
            <line x1="340" y1="1060" x2="340" y2="1220" stroke="#1F2421" strokeWidth="2.4" />
            <circle cx="340" cy="1060" r="5" fill="#1F2421" />
          </svg>
        )}

        <div className="absolute left-[60%] top-[51%] z-[4] w-[34%]">
          <InlineText
            value={ex("deCitNote1", "smells sharp & bright")}
            onChange={setEx("deCitNote1")}
            editable={canEdit}
            className={`font-handwriting ${
              isSpreadHalf ? "text-[13px]" : "text-[16px]"
            }`}
          />
        </div>
        <div className="absolute left-[19%] top-[77%] z-[4] w-[62%]">
          <InlineText
            value={ex("deCitNote2", "oily citrus skin, picked from low branch")}
            onChange={setEx("deCitNote2")}
            editable={canEdit}
            className={`font-handwriting text-[#586932] ${
              isSpreadHalf ? "text-[13px]" : "text-[16px]"
            }`}
          />
        </div>
      </div>
    );
  }

  /* ── 25 · ONE MOMENT, EIGHT THOUGHTS ── */
  if (layout === "de-eight-thoughts") {
    const thoughts: {
      key: string;
      fb: string;
      cls: string;
      style: React.CSSProperties;
    }[] = [
      {
        key: "deOrb1",
        fb: "1. ice cubes melting fast",
        cls: "",
        style: { left: "60%", top: "15%", transform: "rotate(6deg)" },
      },
      {
        key: "deOrb2",
        fb: "2. 3:20 PM — park lawn",
        cls: "text-[#1849D6]",
        style: { right: "6%", top: "29%", transform: "rotate(9deg)" },
      },
      {
        key: "deOrb3",
        fb: "3. grass stains on denim",
        cls: "",
        style: { right: "6%", top: "48%", transform: "rotate(-4deg)" },
      },
      {
        key: "deOrb4",
        fb: '4. "one more story!"',
        cls: "text-[#E03A26]",
        style: { right: "12%", bottom: "16%", transform: "rotate(5deg)" },
      },
      {
        key: "deOrb5",
        fb: "5. oat milk swirl",
        cls: "",
        style: { left: "34%", bottom: "11%", transform: "rotate(-3deg)" },
      },
      {
        key: "deOrb6",
        fb: "6. forgot the time completely",
        cls: "text-[#1849D6]",
        style: { left: "9%", bottom: "20%", transform: "rotate(8deg)" },
      },
      {
        key: "deOrb7",
        fb: "7. warm sun on shoulders",
        cls: "",
        style: { left: "6%", top: "46%", transform: "rotate(-8deg)" },
      },
      {
        key: "deOrb8",
        fb: "8. best Tuesday yet",
        cls: "text-[#E03A26]",
        style: { left: "8%", top: "33%", transform: "rotate(4deg)" },
      },
    ];

    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Loose Butter Yellow dry-brush circle */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute z-[1] rounded-full"
            style={{
              left: "50%",
              top: "50%",
              width: "56%",
              aspectRatio: "1 / 1",
              transform: "translate(-50%, -50%)",
              border: "14px solid rgba(247,223,117,0.48)",
            }}
          />
        )}

        {/* Single tilted candid center photo with locked Cobalt Blue tape corners */}
        <div
          className="absolute left-1/2 top-1/2 z-[2]"
          style={{
            width: "39%",
            height: "32%",
            transform: "translate(-50%, -50%) rotate(-7deg)",
          }}
        >
          <div className="h-full w-full overflow-hidden shadow-xl">
            {renderPhoto(0, "h-full w-full", false)}
          </div>
          {showEphemera && (
            <>
              <div className="pointer-events-none absolute -left-3 -top-2 z-[3] h-3.5 w-11 -rotate-[32deg] bg-[#1849D6]/75" />
              <div className="pointer-events-none absolute -bottom-2 -right-3 z-[3] h-3.5 w-11 -rotate-[35deg] bg-[#1849D6]/75" />
            </>
          )}
        </div>

        {/* Editorial Serif title arched above photo */}
        <header className="absolute left-[9%] top-[17.5%] z-[3] w-[46%] -rotate-[5deg]">
          <InlineText
            value={ex("deOrbTitle", "remember how loud we laughed?")}
            onChange={setEx("deOrbTitle")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-editorial italic font-semibold leading-[1.06] text-[#2F7D4A] ${
              isSpreadHalf ? "text-[20px]" : "text-[26px]"
            }`}
          />
        </header>

        {/* 8 orbiting handwritten thoughts */}
        {thoughts.map((t) => (
          <div key={t.key} className={`absolute z-[3] ${t.cls}`} style={t.style}>
            <InlineText
              value={ex(t.key, t.fb)}
              onChange={setEx(t.key)}
              editable={canEdit}
              className={`font-handwriting ${
                isSpreadHalf ? "text-[11px]" : "text-[14px]"
              }`}
            />
          </div>
        ))}

        {/* Curved arrows + Airmail stamp + pressed petal */}
        {showEphemera && (
          <>
            <svg
              className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
              viewBox="0 0 1200 1600"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M770 300 C740 370, 710 440, 680 510"
                stroke="#1849D6"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M295 765 C325 760, 345 755, 365 750"
                stroke="#1849D6"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M440 1190 C475 1135, 505 1095, 520 1055"
                stroke="#1849D6"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M110 572 Q 190 582, 275 572"
                stroke="#E03A26"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <div
              className="absolute left-[7%] top-[6%] z-[3] -rotate-[8deg] border-2 border-dotted border-[#FAF7F0] bg-[#2F7D4A] p-1.5 text-[#FAF7F0] shadow-sm"
              style={{ width: "10.5%" }}
            >
              <InlineText
                value={ex("deOrbStampTop", "AIRMAIL")}
                onChange={setEx("deOrbStampTop")}
                editable={canEdit}
                className="block font-mono-meta text-[6.5px] uppercase"
              />
              <InlineText
                value={ex("deOrbStampMon", "JUNE")}
                onChange={setEx("deOrbStampMon")}
                editable={canEdit}
                className="mt-2 block font-mono-meta text-[11px] font-bold uppercase"
              />
            </div>
            <div
              className="pointer-events-none absolute bottom-[6%] right-[7%] z-[3] rotate-[22deg]"
              style={{ width: "12%", height: "10%" }}
            >
              <YellowWildflowerSvg className="h-full w-full" />
            </div>
          </>
        )}
      </div>
    );
  }

  /* ── 26 · WEIGHT OF A GOLDEN AFTERNOON ── */
  if (layout === "de-golden-weight") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Solitary Cobalt Blue timestamp top-right */}
        <div className="absolute right-[7%] top-[5.5%] z-[2]">
          <InlineText
            value={ex("deGwTime", "16:40 — STILLNESS")}
            onChange={setEx("deGwTime")}
            editable={canEdit}
            className="font-mono-meta text-[9px] font-bold uppercase tracking-[0.2em] text-[#1849D6]"
          />
        </div>

        {/* Single tiny pressed petal mid-left */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute left-[13%] top-[35%] z-[2] -rotate-[28deg]"
            style={{ width: "10%", height: "8%" }}
          >
            <YellowWildflowerSvg className="h-full w-full" />
          </div>
        )}

        {/* Heavy Bottom Floor: Butter Yellow tissue & Olive Green scrap */}
        <div
          className="pointer-events-none absolute -left-[1%] top-[66%] z-[1] h-[35%] w-[102%] bg-[#F7DF75]/60"
          style={{ clipPath: TORN_SHELF_CLIP }}
        />
        <div
          className="pointer-events-none absolute -right-[2%] top-[72%] z-[2] h-[29%] w-[46%] bg-[#586932]/75"
          style={{ clipPath: TORN_SHELF_CLIP }}
        />

        {/* Two tightly nested horizontal photos anchored in bottom 30% */}
        <div
          className="absolute bottom-0 left-0 z-[3] overflow-hidden"
          style={{ width: "68%", height: "25%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>
        <div
          className="absolute -right-[2%] bottom-[1.5%] z-[4] rotate-[5deg] overflow-hidden shadow-xl"
          style={{ width: "41%", height: "26.5%" }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>

        {/* Oversized bold title sitting heavily across upper seam */}
        <header className="absolute left-[6%] top-[67.5%] z-[5] w-[88%]">
          <InlineText
            value={ex("deGwTitle", "NOTHING URGENT TODAY")}
            onChange={setEx("deGwTitle")}
            editable={canEdit}
            className={`font-editorial font-bold uppercase leading-none tracking-tight text-[#1F2421] ${
              isSpreadHalf ? "text-[22px]" : "text-[32px] sm:text-[36px]"
            }`}
          />
        </header>

        {/* Tomato Red handwritten postscript bottom-left */}
        <div className="absolute bottom-[2.5%] left-[3.5%] z-[5] -rotate-[2deg] bg-[#FAF7F0] px-2 py-0.5 shadow-xs">
          <InlineText
            value={ex("deGwPostscript", "* let the dust motes dance till 6pm")}
            onChange={setEx("deGwPostscript")}
            editable={canEdit}
            className={`font-handwriting font-semibold text-[#E03A26] ${
              isSpreadHalf ? "text-[11px]" : "text-[14px]"
            }`}
          />
        </div>
      </div>
    );
  }

  /* ── 27 · HOURS THAT STRETCHED & SHRANK (TIMETABLE) ── */
  if (layout === "de-timetable") {
    const stamps = [
      { key: "deTt1", fb: "07:30", top: "7.5%" },
      { key: "deTt2", fb: "08:15", top: "16.5%" },
      { key: "deTt3", fb: "09:00", top: "25%" },
      { key: "deTt4", fb: "14:40", top: "57.5%" },
      { key: "deTt5", fb: "19:20", top: "81%" },
    ];

    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Torn vertical graph memo strip on far-right */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute right-0 top-0 z-[1] h-full"
            style={{
              width: "18.5%",
              backgroundColor: "#FAF7F0",
              backgroundImage:
                "linear-gradient(to right, rgba(24,73,214,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,73,214,0.12) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
              clipPath: GRAPH_STRIP_CLIP,
            }}
          />
        )}

        {/* Rotated vertical title left margin */}
        <div
          className="pointer-events-none absolute left-0 top-0 z-[2] flex h-full items-center justify-center"
          style={{ width: "13%" }}
        >
          <div className="-rotate-90 whitespace-nowrap font-mono-meta font-bold uppercase tracking-[0.2em] text-[#2F7D4A]">
            <InlineText
              value={ex("deTtTitle", "A REALISTIC TIMETABLE")}
              onChange={setEx("deTtTitle")}
              editable={canEdit}
              className={isSpreadHalf ? "text-[14px]" : "text-[19px]"}
            />
          </div>
        </div>

        {/* Shaky Cobalt Blue vertical timeline & Tomato Red highlight circles */}
        {showEphemera && (
          <svg
            className="pointer-events-none absolute left-[18%] top-[3.5%] z-[2] h-[93%] w-[10%]"
            viewBox="0 0 120 1480"
            fill="none"
          >
            <path
              d="M44 20 C40 240, 49 480, 42 740 C37 1000, 48 1240, 44 1460"
              stroke="#1849D6"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line x1="28" y1="80" x2="88" y2="80" stroke="#1849D6" strokeWidth="3.5" />
            <line x1="28" y1="220" x2="88" y2="220" stroke="#1849D6" strokeWidth="3.5" />
            <line x1="28" y1="360" x2="88" y2="360" stroke="#1849D6" strokeWidth="3.5" />
            <line x1="28" y1="880" x2="88" y2="880" stroke="#1849D6" strokeWidth="3.5" />
            <line x1="28" y1="1260" x2="88" y2="1260" stroke="#1849D6" strokeWidth="3.5" />
            <ellipse cx="44" cy="220" rx="36" ry="24" stroke="#E03A26" strokeWidth="3.5" />
            <ellipse cx="44" cy="880" rx="36" ry="24" stroke="#E03A26" strokeWidth="3.5" />
          </svg>
        )}

        {/* Timestamp labels */}
        {stamps.map((st) => (
          <div
            key={st.key}
            className="absolute left-[13%] z-[3]"
            style={{ top: st.top }}
          >
            <InlineText
              value={ex(st.key, st.fb)}
              onChange={setEx(st.key)}
              editable={canEdit}
              className={`font-handwriting font-bold text-[#1849D6] ${
                isSpreadHalf ? "text-[11px]" : "text-[13.5px]"
              }`}
            />
          </div>
        ))}

        {/* 07:30 Photo strip 1 */}
        <div
          className="absolute left-[27.5%] top-[4.8%] z-[3] overflow-hidden shadow-md"
          style={{ width: "39%", height: "11.8%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>
        <div className="absolute left-[68.5%] top-[8.5%] z-[3]">
          <InlineText
            value={ex("deTtN1", "quiet kettle")}
            onChange={setEx("deTtN1")}
            editable={canEdit}
            className={`font-handwriting ${
              isSpreadHalf ? "text-[11px]" : "text-[14px]"
            }`}
          />
        </div>

        {/* 08:15 Torn bakery receipt */}
        <div className="absolute left-[27.5%] top-[17.5%] z-[3] -rotate-[3deg] border border-[#1F2421] bg-[#FAF7F0] px-2.5 py-1.5 shadow-sm">
          <InlineText
            value={ex("deTtRecTop", "BAKERY #02")}
            onChange={setEx("deTtRecTop")}
            editable={canEdit}
            className="block font-mono-meta text-[7px] uppercase text-[#586932]"
          />
          <InlineText
            value={ex("deTtRecVal", "1x FIG SCONE — $3.80")}
            onChange={setEx("deTtRecVal")}
            editable={canEdit}
            className="block font-mono-meta text-[9px] font-bold text-[#1F2421]"
          />
        </div>

        {/* 09:00 Photo strip 2 */}
        <div
          className="absolute left-[27.5%] top-[26%] z-[3] overflow-hidden shadow-md"
          style={{ width: "53%", height: "14%" }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>
        <div className="absolute left-[28%] top-[41%] z-[3] w-[60%]">
          <InlineText
            value={ex(
              "deTtN2",
              "(these five hours disappeared into garden chores & reading)"
            )}
            onChange={setEx("deTtN2")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-handwriting text-[#586932] ${
              isSpreadHalf ? "text-[12px]" : "text-[14.5px]"
            }`}
          />
        </div>

        {/* 14:40 Pressed yellow wildflower + Sage Green washi tape */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute left-[25%] top-[53%] z-[4] rotate-[16deg]"
              style={{ width: "12%", height: "9%" }}
            >
              <YellowWildflowerSvg className="h-full w-full" />
            </div>
            <div
              className="pointer-events-none absolute left-[24.5%] top-[57%] z-[5] -rotate-[18deg] bg-[#9FB393]/85"
              style={{ width: "8.5%", height: "1.7%" }}
            />
          </>
        )}
        <div className="absolute left-[38.5%] top-[57%] z-[4]">
          <InlineText
            value={ex("deTtN3", "slowed down on purpose")}
            onChange={setEx("deTtN3")}
            editable={canEdit}
            className={`font-handwriting ${
              isSpreadHalf ? "text-[12px]" : "text-[15px]"
            }`}
          />
        </div>

        {/* 19:20 Photo strip 3 */}
        <div
          className="absolute left-[27.5%] top-[77.5%] z-[3] overflow-hidden shadow-md"
          style={{ width: "29%", height: "13.5%" }}
        >
          {renderPhoto(2, "h-full w-full", false)}
        </div>
        <div className="absolute left-[58.5%] top-[82.5%] z-[3]">
          <InlineText
            value={ex("deTtN4", "lamp on, pages turning")}
            onChange={setEx("deTtN4")}
            editable={canEdit}
            className={`font-handwriting ${
              isSpreadHalf ? "text-[12px]" : "text-[15px]"
            }`}
          />
        </div>
      </div>
    );
  }

  /* ── 28 · THROUGH FROSTED PAPER (VELLUM) ── */
  if (layout === "de-frosted-vellum") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Two large bottom-layer photos */}
        <div
          className="absolute left-[5.5%] top-[6%] z-[1] overflow-hidden"
          style={{ width: "54%", height: "46%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>
        <div
          className="absolute bottom-[6%] right-[5.5%] z-[1] overflow-hidden"
          style={{ width: "58%", height: "44%" }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>

        {/* Two tilted milky frosted tracing vellum sheets */}
        <div
          className="pointer-events-none absolute left-[11.5%] top-[21%] z-[2] -rotate-[4deg] shadow-md"
          style={{
            width: "64%",
            height: "40%",
            background: "rgba(250,247,240,0.78)",
            border: "1px solid rgba(255,255,255,0.92)",
            backdropFilter: "blur(3px)",
          }}
        />
        <div
          className="pointer-events-none absolute right-[10%] top-[35%] z-[3] rotate-[6deg] shadow-md"
          style={{
            width: "62%",
            height: "39%",
            background: "rgba(250,247,240,0.78)",
            border: "1px solid rgba(255,255,255,0.92)",
            backdropFilter: "blur(3px)",
          }}
        />

        {/* Milky tape & staple */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute left-[40%] top-[19.5%] z-[4] rotate-[12deg] bg-[#FAF7F0]/75"
              style={{
                width: "11%",
                height: "2%",
                border: "1px solid rgba(88,105,50,0.25)",
              }}
            />
            <div
              className="pointer-events-none absolute left-[69%] top-[38%] z-[4] h-[3px] w-4 rotate-45 bg-[#1F2421]"
            />
          </>
        )}

        {/* Opaque top layer text */}
        <header className="absolute left-[17%] top-[29.5%] z-[5] w-[58%]">
          <InlineText
            value={ex("deVelTitle", "soft focus\nmemories")}
            onChange={setEx("deVelTitle")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-editorial italic font-bold leading-[1.02] tracking-tight text-[#1F2421] ${
              isSpreadHalf ? "text-[28px]" : "text-[38px] sm:text-[42px]"
            }`}
          />
        </header>

        <div className="absolute left-[19.5%] top-[43.5%] z-[5] w-[40%]">
          <InlineText
            value={ex(
              "deVelNote",
              "some afternoons feel best when you only remember the warmth, not the exact hour."
            )}
            onChange={setEx("deVelNote")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-handwriting leading-[1.2] text-[#1849D6] ${
              isSpreadHalf ? "text-[13px]" : "text-[17px]"
            }`}
          />
        </div>

        {/* Pressed fern frond & Tomato Red postal stamp */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute right-[13%] top-[32%] z-[6] rotate-[14deg]"
              style={{ width: "26%", height: "30%" }}
            >
              <PressedFernSvg className="h-full w-full drop-shadow-xs" />
            </div>
            <div
              className="absolute bottom-[29%] right-[17%] z-[6] -rotate-[9deg] border-2 border-dotted border-[#FAF7F0] bg-[#E03A26] p-2 text-[#FAF7F0] shadow-md"
              style={{ width: "12%" }}
            >
              <InlineText
                value={ex("deVelPost", "POSTE")}
                onChange={setEx("deVelPost")}
                editable={canEdit}
                className="block font-mono-meta text-[6.5px] font-bold uppercase"
              />
              <InlineText
                value={ex("deVelCent", "07¢")}
                onChange={setEx("deVelCent")}
                editable={canEdit}
                className="my-1.5 block font-mono-meta text-[13px] font-bold"
              />
              <InlineText
                value={ex("deVelSub", "VELLUM")}
                onChange={setEx("deVelSub")}
                editable={canEdit}
                className="block font-mono-meta text-[6.5px] uppercase"
              />
            </div>
          </>
        )}
      </div>
    );
  }

  /* ── 29 · SUNDAY MORNING TABLE ── */
  if (layout === "de-sunday-table") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{
          ...bgStyle,
          backgroundImage:
            "repeating-linear-gradient(to right, rgba(88,105,50,0.035) 0px, rgba(88,105,50,0.035) 1px, transparent 1px, transparent 6px), repeating-linear-gradient(to bottom, rgba(88,105,50,0.035) 0px, rgba(88,105,50,0.035) 1px, transparent 1px, transparent 6px)",
          color: ink,
        }}
      >
        {/* Soft diagonal leaf shadow top-left */}
        <div
          className="pointer-events-none absolute left-0 top-0 z-[1] h-[40%] w-[56%]"
          style={{
            background:
              "radial-gradient(ellipse at top left, rgba(88,105,50,0.14), transparent 70%)",
          }}
        />

        {/* Tabletop props */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute -right-[3%] top-[2.5%] z-[2] -rotate-[22deg]"
              style={{ width: "31%", height: "30%" }}
            >
              <RosemarySprigSvg className="h-full w-full drop-shadow-xs" />
            </div>
            {/* Open mini watercolor pad bottom-left */}
            <div
              className="pointer-events-none absolute -bottom-[2.5%] -left-[5%] z-[2] rotate-[8deg] border-2 border-[#586932] bg-[#FAF7F0] p-4 shadow-md"
              style={{ width: "35%", height: "21%" }}
            >
              <div className="flex gap-1.5">
                <span className="h-4 w-6 rounded-full bg-[#2F7D4A]/75" />
                <span className="h-4 w-6 rounded-full bg-[#F7DF75]/85" />
                <span className="h-4 w-6 rounded-full bg-[#E03A26]/75" />
              </div>
            </div>
            {/* Crumpled Butter Yellow napkin bottom-right */}
            <div
              className="pointer-events-none absolute -bottom-[1.5%] -right-[2.5%] z-[2] bg-[#F7DF75]/80 shadow-sm"
              style={{
                width: "29%",
                height: "20%",
                clipPath: NAPKIN_CRUMPLE_CLIP,
              }}
            />
          </>
        )}

        {/* Print 1 center-right (-14deg) */}
        <div
          className="absolute right-[11%] top-[29%] z-[3] -rotate-[14deg] overflow-hidden shadow-xl"
          style={{ width: "36%", height: "32%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>

        {/* Tomato Red price tag peeking from under Print 1 */}
        {showEphemera && (
          <div
            className="absolute right-[8.5%] top-[47.5%] z-[2] rotate-[18deg] bg-[#E03A26] px-2.5 py-0.5 text-[#FAF7F0]"
          >
            <InlineText
              value={ex("deSunPrice", "$4.50")}
              onChange={setEx("deSunPrice")}
              editable={canEdit}
              className="font-mono-meta text-[8.5px] font-bold uppercase"
            />
          </div>
        )}

        {/* Print 2 lower-left (+9deg) */}
        <div
          className="absolute left-[11.5%] top-[49%] z-[4] rotate-[9deg] overflow-hidden shadow-xl"
          style={{ width: "34%", height: "29%" }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>

        {/* Hybrid Sans + Italic Serif title top-left */}
        <header className="absolute left-[7.5%] top-[8.5%] z-[5] w-[58%] text-[#586932]">
          <InlineText
            value={ex("deSunT1", "STAY AT")}
            onChange={setEx("deSunT1")}
            editable={canEdit}
            className={`block font-mono-meta font-bold uppercase leading-none tracking-[0.08em] ${
              isSpreadHalf ? "text-[24px]" : "text-[34px]"
            }`}
          />
          <InlineText
            value={ex("deSunT2", "the table")}
            onChange={setEx("deSunT2")}
            editable={canEdit}
            className={`block font-editorial italic font-semibold leading-[0.95] tracking-tight ${
              isSpreadHalf ? "text-[30px]" : "text-[42px]"
            }`}
          />
        </header>

        {/* Handwritten notes around props */}
        <div className="absolute left-[9%] top-[27.5%] z-[5] w-[30%] -rotate-[4deg]">
          <InlineText
            value={ex(
              "deSunN1",
              "second pot of coffee, warm linen, no rush to clear the plates."
            )}
            onChange={setEx("deSunN1")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-handwriting leading-[1.2] ${
              isSpreadHalf ? "text-[12px]" : "text-[15.5px]"
            }`}
          />
        </div>
        <div className="absolute bottom-[21%] right-[10%] z-[5] w-[26%] rotate-[5deg]">
          <InlineText
            value={ex("deSunN2", "rosemary from the porch pot")}
            onChange={setEx("deSunN2")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-handwriting leading-[1.2] ${
              isSpreadHalf ? "text-[11.5px]" : "text-[14.5px]"
            }`}
          />
        </div>
      </div>
    );
  }

  /* ── 30 · ZOOMING IN ON TINY WONDERS (FILM STRIP + LOUPE) ── */
  if (layout === "de-tiny-wonders") {
    const hasSlot5 = Boolean(pg.photoIds?.[5]);
    const loupeSlot = hasSlot5 ? 5 : 2;

    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Torn Sage Green corner top-right */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute -right-[1.5%] -top-[1%] z-[1] bg-[#9FB393]/70"
            style={{
              width: "35%",
              height: "24%",
              clipPath: TORN_SAGE_CORNER_CLIP,
            }}
          />
        )}

        {/* Diagonal 35mm contact sheet strip centered through page middle */}
        <section
          className="absolute left-[-16%] top-1/2 z-[2] flex flex-col justify-between bg-[#1F2421] px-3 py-2 shadow-xl"
          style={{
            width: "132%",
            height: "22%",
            transform: "translateY(-50%) rotate(16deg)",
          }}
        >
          <div className="flex justify-around font-mono-meta text-[7.5px] uppercase tracking-widest text-[#F7DF75]">
            <span>21A</span>
            <span>22A</span>
            <span>23A</span>
            <span>24A</span>
            <span>25A</span>
          </div>
          <div className="my-1 grid flex-1 grid-cols-5 gap-2">
            {[0, 1, 2, 3, 4].map((slot) => (
              <div key={slot} className="h-full w-full overflow-hidden opacity-85">
                {renderPhoto(slot, "h-full w-full", false)}
              </div>
            ))}
          </div>
          <div className="flex justify-around font-mono-meta text-[7px] uppercase tracking-widest text-[#F7DF75]">
            <span>KODAK 400</span>
            <span>KODAK 400</span>
            <span>KODAK 400</span>
            <span>KODAK 400</span>
            <span>KODAK 400</span>
          </div>
        </section>

        {/* Hero Loupe Wrapper: Loupe circle + concentric red crop marks + brackets locked together */}
        <div
          className="absolute left-1/2 top-1/2 z-[4]"
          style={{
            width: "44%",
            aspectRatio: "1 / 1",
            transform: "translate(-50%, -50%)",
          }}
        >
          {/* Opaque circular photo loupe */}
          <div className="h-full w-full overflow-hidden rounded-full border-[3px] border-[#586932] bg-[#FAF7F0] shadow-2xl">
            {renderPhoto(loupeSlot, "h-full w-full", false)}
          </div>

          {/* Concentric Tomato Red grease-pencil circle, crosshair & corner brackets */}
          {showEphemera && (
            <svg
              className="pointer-events-none absolute -inset-[10%] h-[120%] w-[120%]"
              viewBox="0 0 240 240"
              fill="none"
            >
              <circle
                cx="120"
                cy="120"
                r="107"
                stroke="#E03A26"
                strokeWidth="1.8"
                strokeDasharray="92 8 60 6"
              />
              <path d="M113 120 H127 M120 113 V127" stroke="#E03A26" strokeWidth="1.8" />
              <path
                d="M14 36 V14 H36"
                stroke="#E03A26"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M226 204 V226 H204"
                stroke="#E03A26"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          )}

          {/* Cobalt Blue curved arrow + handwritten note anchored right above top-right of loupe */}
          {showEphemera && (
            <svg
              className="pointer-events-none absolute -right-[24%] -top-[20%] h-[28%] w-[34%]"
              viewBox="0 0 120 100"
              fill="none"
            >
              <path
                d="M110 14 C75 26, 48 48, 22 82"
                stroke="#1849D6"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M18 66 L21 84 L38 77"
                stroke="#1849D6"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <div className="absolute -right-[58%] -top-[26%] w-[70%] -rotate-[4deg]">
            <InlineText
              value={ex("deLoupeNote", "almost walked right past this!")}
              onChange={setEx("deLoupeNote")}
              editable={canEdit}
              className={`font-handwriting text-[#1849D6] ${
                isSpreadHalf ? "text-[12px]" : "text-[15.5px]"
              }`}
            />
          </div>
        </div>

        {/* Technical film specs bottom-left */}
        <footer className="absolute bottom-[6%] left-[7%] z-[5]">
          <InlineText
            value={ex("deLoupeSpecs", "ISO 400\nMACRO DETAIL\nFRAME 23A")}
            onChange={setEx("deLoupeSpecs")}
            editable={canEdit}
            multiline
            className="whitespace-pre-line font-mono-meta text-[10px] font-bold uppercase leading-[1.45] tracking-[0.16em]"
          />
        </footer>
      </div>
    );
  }

  /* ── 31 · KEPT FOR A RAINY DAY (ENVELOPE POCKET) ── */
  if (layout === "de-rainy-day") {
    return (
      <div
        className="relative flex-1 h-full min-h-full w-full overflow-hidden"
        style={{ ...bgStyle, color: ink }}
      >
        {/* Dried eucalyptus sprig fanning up */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute left-[24%] top-[13%] z-[1] rotate-[14deg]"
            style={{ width: "26%", height: "38%" }}
          >
            <EucalyptusBranchSvg className="h-full w-full opacity-90" />
          </div>
        )}

        {/* Folded Butter Yellow lined letter slip */}
        <div
          className="absolute left-[30%] top-[30%] z-[2] rotate-[16deg] p-3 shadow-md"
          style={{
            width: "28%",
            height: "29%",
            backgroundColor: "#F7DF75",
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 19px, rgba(31,36,33,0.14) 20px)",
          }}
        >
          <InlineText
            value={ex(
              "deRainLetter",
              "remember the warm porch steps & how slow the evening felt..."
            )}
            onChange={setEx("deRainLetter")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-handwriting leading-[1.25] text-[#1F2421] ${
              isSpreadHalf ? "text-[11px]" : "text-[14px]"
            }`}
          />
        </div>

        {/* Candid photo 1 (-11deg) & photo 2 (+6deg) spilling out of envelope */}
        <div
          className="absolute left-[8%] top-[27%] z-[3] -rotate-[11deg] overflow-hidden shadow-xl"
          style={{ width: "27%", height: "34%" }}
        >
          {renderPhoto(0, "h-full w-full", false)}
        </div>
        <div
          className="absolute left-[23.5%] top-[33%] z-[4] rotate-[6deg] overflow-hidden shadow-xl"
          style={{ width: "23%", height: "28%" }}
        >
          {renderPhoto(1, "h-full w-full", false)}
        </div>

        {/* Hero Sage Green Envelope Pocket lower-left */}
        <aside
          className="absolute -bottom-[7%] -left-[7.5%] z-[5] flex rotate-[8deg] flex-col justify-center bg-[#9FB393] p-6 pl-14"
          style={{
            width: "64%",
            height: "46%",
            clipPath: ENVELOPE_MOUTH_CLIP,
            filter: "drop-shadow(6px -10px 18px rgba(31,36,33,0.24))",
          }}
        >
          <div className="pl-3 pt-4">
            <InlineText
              value={ex("deRainEnv", "TO: FUTURE ME\nOPEN WHEN DAYS FEEL FAST")}
              onChange={setEx("deRainEnv")}
              editable={canEdit}
              multiline
            className={`whitespace-pre-line font-handwriting font-bold leading-[1.16] text-[#1F2421] ${
                isSpreadHalf ? "text-[16px]" : "text-[21px]"
              }`}
            />
          </div>
        </aside>

        {/* Top-right postage stamp & wavy postmark */}
        {showEphemera && (
          <>
            <div
              className="absolute right-[7.5%] top-[6%] z-[4] rotate-[5deg] border-2 border-dotted border-[#FAF7F0] bg-[#E03A26] p-2 text-[#FAF7F0] shadow-md"
              style={{ width: "13%" }}
            >
              <InlineText
                value={ex("deRainAir", "AIR MAIL")}
                onChange={setEx("deRainAir")}
                editable={canEdit}
                className="block font-mono-meta text-[6.5px] font-bold uppercase"
              />
              <InlineText
                value={ex("deRainPrice", "30¢")}
                onChange={setEx("deRainPrice")}
                editable={canEdit}
                className="my-1.5 block font-mono-meta text-[14px] font-bold"
              />
              <InlineText
                value={ex("deRainArch", "ARCHIVE")}
                onChange={setEx("deRainArch")}
                editable={canEdit}
                className="block font-mono-meta text-[6.5px] uppercase"
              />
            </div>

            <svg
              className="pointer-events-none absolute right-[12%] top-[7%] z-[5] h-[9%] w-[28%] opacity-85"
              viewBox="0 0 320 140"
              fill="none"
            >
              <circle cx="240" cy="70" r="38" stroke="#1849D6" strokeWidth="3" />
              <text
                x="240"
                y="74"
                textAnchor="middle"
                fill="#1849D6"
                fontSize="12"
                fontWeight="700"
              >
                KEPT SAFE
              </text>
              <path
                d="M0 44 Q 40 34, 80 44 T 160 44 T 195 44"
                stroke="#1849D6"
                strokeWidth="2.6"
              />
              <path
                d="M0 64 Q 40 54, 80 64 T 160 64 T 195 64"
                stroke="#E03A26"
                strokeWidth="2.6"
              />
              <path
                d="M0 84 Q 40 74, 80 84 T 160 84 T 195 84"
                stroke="#1849D6"
                strokeWidth="2.6"
              />
            </svg>
          </>
        )}

        {/* Delicate Editorial Serif headline middle-right */}
        <header className="absolute right-[7.5%] top-[47.5%] z-[5] w-[34%] text-right">
          <InlineText
            value={ex("deRainTitle", "saved in\npaper")}
            onChange={setEx("deRainTitle")}
            editable={canEdit}
            multiline
            className={`whitespace-pre-line font-editorial italic font-semibold leading-[1.03] tracking-tight text-[#586932] ${
              isSpreadHalf ? "text-[24px]" : "text-[34px]"
            }`}
          />
        </header>
      </div>
    );
  }

  return null;
}
