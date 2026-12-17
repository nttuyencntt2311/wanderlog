"use client";

import React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  EVERYDAY_DEAR_PAPERS,
  getEverydayDearLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";
import { renderEverydayDearExtra1 } from "./everyday-dear-extra-1";
import { renderEverydayDearExtra2 } from "./everyday-dear-extra-2";

const TORN_TALL_CLIP =
  "polygon(0% 1%, 6% 0%, 14% 1.2%, 23% 0.2%, 34% 1%, 45% 0%, 58% 1.1%, 69% 0.3%, 81% 1.2%, 92% 0.1%, 100% 0.8%, 99% 12%, 100% 24%, 98.8% 36%, 99.8% 49%, 98.5% 63%, 100% 76%, 99% 89%, 99.6% 99%, 90% 98.8%, 78% 100%, 66% 99%, 54% 99.8%, 41% 98.7%, 28% 100%, 16% 99.1%, 5% 99.7%, 0.5% 98.5%, 1.2% 86%, 0% 73%, 1.1% 60%, 0.2% 46%, 1.3% 32%, 0% 18%, 0.8% 8%)";

const TORN_SCRAP_A_CLIP =
  "polygon(1% 3%, 12% 0%, 26% 2.5%, 42% 0.5%, 60% 3%, 78% 0.8%, 94% 2.5%, 100% 1%, 98.5% 22%, 100% 45%, 98% 68%, 99.5% 94%, 86% 99%, 70% 96.5%, 52% 99.5%, 35% 97%, 18% 100%, 2% 97%, 0% 76%, 2% 52%, 0.5% 28%)";

const TORN_SCRAP_B_CLIP =
  "polygon(0% 2%, 18% 0.5%, 36% 3%, 55% 0%, 74% 2.5%, 92% 0.4%, 99% 3%, 97% 30%, 100% 55%, 97.5% 82%, 99% 98%, 80% 96%, 61% 99.5%, 40% 96.8%, 22% 99.5%, 4% 97.5%, 1.5% 74%, 0% 48%, 2% 24%)";

const TORN_RECEIPT_CLIP =
  "polygon(0% 2%, 5% 0%, 10% 2%, 15% 0%, 20% 2%, 25% 0%, 30% 2%, 35% 0%, 40% 2%, 45% 0%, 50% 2%, 55% 0%, 60% 2%, 65% 0%, 70% 2%, 75% 0%, 80% 2%, 85% 0%, 90% 2%, 95% 0%, 100% 2%, 99% 30%, 100% 62%, 99% 98%, 95% 100%, 90% 98%, 85% 100%, 80% 98%, 75% 100%, 70% 98%, 65% 100%, 60% 98%, 55% 100%, 50% 98%, 45% 100%, 40% 98%, 35% 100%, 30% 98%, 25% 100%, 20% 98%, 15% 100%, 10% 98%, 5% 100%, 0% 98%, 1% 65%, 0% 35%)";

const TAPE_CLIP =
  "polygon(0% 8%, 3% 2%, 0% 28%, 2% 52%, 0% 78%, 3% 96%, 97% 95%, 100% 74%, 98% 48%, 100% 22%, 97% 4%)";

function getPaperStyle(stock: string): React.CSSProperties {
  switch (stock) {
    case "botanical":
      return {
        backgroundColor: "#FAF7F0",
      };
    case "ivory":
      return {
        backgroundColor: "#F4EBDD",
        backgroundImage:
          "radial-gradient(rgba(73,68,61,0.06) 1px, transparent 0), radial-gradient(rgba(199,125,103,0.05) 1px, transparent 0)",
        backgroundSize: "24px 24px, 38px 38px",
        backgroundPosition: "0 0, 11px 15px",
      };
    case "dotgrid":
      return {
        backgroundColor: "#E9DDC8",
        backgroundImage:
          "radial-gradient(rgba(73,68,61,0.22) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      };
    case "sage":
      return {
        backgroundColor: "#B7C3A5",
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 2px, transparent 2px, transparent 7px), radial-gradient(ellipse at 30% 25%, rgba(244,235,221,0.25), transparent 60%)",
      };
    case "kraft":
      return {
        backgroundColor: "#E3D3B8",
        backgroundImage:
          "radial-gradient(rgba(73,68,61,0.08) 0.8px, transparent 0), linear-gradient(90deg, rgba(73,68,61,0.03) 49.8%, rgba(255,255,255,0.16) 50%, rgba(73,68,61,0.04) 50.4%, transparent 52%)",
        backgroundSize: "16px 16px, 100% 100%",
      };
    case "watercolor":
      return {
        backgroundColor: "#F4EBDD",
        backgroundImage:
          "radial-gradient(circle at 18% 72%, rgba(213,184,92,0.12), transparent 45%), radial-gradient(circle at 82% 24%, rgba(199,125,103,0.10), transparent 45%)",
      };
    case "ledger":
      return {
        backgroundColor: "#E9DDC8",
        backgroundImage:
          "linear-gradient(to bottom, transparent 23px, rgba(120,146,165,0.24) 24px), linear-gradient(to right, transparent 58px, rgba(199,125,103,0.3) 59px, transparent 60px)",
        backgroundSize: "100% 24px, 100% 100%",
      };
    case "dustyblue":
      return {
        backgroundColor: "#7892A5",
        backgroundImage:
          "radial-gradient(ellipse at 25% 20%, rgba(244,235,221,0.16), transparent 60%), radial-gradient(ellipse at 80% 85%, rgba(35,45,55,0.24), transparent 65%)",
      };
    case "graph":
      return {
        backgroundColor: "#F4EBDD",
        backgroundImage:
          "linear-gradient(to right, rgba(120,146,165,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,146,165,0.18) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      };
    default:
      return {
        backgroundColor: "#E9DDC8",
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(73,68,61,0.025) 0px, rgba(73,68,61,0.025) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(73,68,61,0.025) 0px, rgba(73,68,61,0.025) 1px, transparent 1px, transparent 4px), radial-gradient(ellipse at 25% 20%, rgba(255,250,240,0.45), transparent 65%)",
      };
  }
}

const RULED_STYLE: React.CSSProperties = {
  backgroundColor: "#F9F4EA",
  backgroundImage:
    "linear-gradient(to bottom, transparent 23px, rgba(120,146,165,0.28) 24px), linear-gradient(to right, transparent 34px, rgba(199,125,103,0.34) 35px, transparent 36px)",
  backgroundSize: "100% 24px, 100% 100%",
};

export function renderEverydayDearPageInner(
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

  const layout = getEverydayDearLayout(pg, pageIndex);
  const paperId = pg.extras?.dePaper || "auto";
  const showEphemera = pg.extras?.deShowEphemera !== "false";

  const defaultStockByLayout: Record<string, string> = {
    "de-cover": "linen",
    "de-morning": "ivory",
    "de-transit": "dotgrid",
    "de-bakery": "sage",
    "de-desk": "kraft",
    "de-golden": "watercolor",
    "de-dinner": "ledger",
    "de-roxy": "dustyblue",
    "de-fragments": "graph",
    "de-closing": "linen",
    "de-seed-packet": "botanical",
    "de-greenhouse": "botanical",
    "de-balcony": "botanical",
    "de-two-seasons": "botanical",
    "de-tuesday-crumbs": "botanical",
    "de-botanical-breath": "botanical",
    "de-confessional": "botanical",
    "de-vine-curve": "botanical",
    "de-neighborhood-loop": "botanical",
    "de-daily-times": "botanical",
    "de-pocket-inventory": "botanical",
    "de-half-sunlight": "botanical",
    "de-quiet-eye": "botanical",
    "de-citrus-study": "botanical",
    "de-eight-thoughts": "botanical",
    "de-golden-weight": "botanical",
    "de-timetable": "botanical",
    "de-frosted-vellum": "botanical",
    "de-sunday-table": "botanical",
    "de-tiny-wonders": "botanical",
    "de-rainy-day": "botanical",
  };

  const activeStock =
    paperId === "auto" || !EVERYDAY_DEAR_PAPERS.some((p) => p.id === paperId)
      ? defaultStockByLayout[layout] || "linen"
      : paperId;

  const bgStyle = getPaperStyle(activeStock);
  const isDusty = activeStock === "dustyblue";
  const darkInk = "#49443D";
  const pageHeaderInk = isDusty ? "rgba(244,235,221,0.82)" : "rgba(73,68,61,0.62)";
  const padCls = isSpreadHalf ? "p-4" : "p-5 sm:p-6";

  const ex = (key: string, fallback: string) => pg.extras?.[key] || fallback;
  const setEx = (key: string) => (v: string) => updatePageExtra(pageIndex, key, v);

  const openPicker = (slotIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canEdit) return;
    onSelectPage(pg.id);
    setPhotoTarget({ pageIndex, slotIndex });
    setOpenPopover("photo");
  };

  const Tape = ({
    variant = "masking",
    className = "",
  }: {
    variant?: "masking" | "sage" | "terracotta" | "glossy";
    className?: string;
  }) => {
    if (!showEphemera) return null;
    const bgMap = {
      masking:
        "linear-gradient(180deg, rgba(232,219,194,0.92), rgba(218,202,173,0.86))",
      sage: "linear-gradient(180deg, rgba(183,195,165,0.90), rgba(164,178,146,0.84))",
      terracotta:
        "linear-gradient(180deg, rgba(199,125,103,0.86), rgba(182,108,86,0.80))",
      glossy:
        "linear-gradient(125deg, rgba(255,253,248,0.52) 0%, rgba(245,240,230,0.28) 48%, rgba(255,255,255,0.68) 54%, rgba(240,234,222,0.3) 100%)",
    };
    return (
      <div
        className={`pointer-events-none absolute z-20 h-4 w-16 shadow-xs ${className}`}
        style={{
          background: bgMap[variant],
          clipPath: TAPE_CLIP,
          borderTop:
            variant === "glossy" ? "1px solid rgba(255,255,255,0.6)" : undefined,
        }}
      />
    );
  };

  const PaperClip = ({
    metal = "brass",
    className = "",
  }: {
    metal?: "brass" | "silver";
    className?: string;
  }) => {
    if (!showEphemera) return null;
    const c1 = metal === "brass" ? "#B5924C" : "#9A9E9F";
    const c2 = metal === "brass" ? "#C8A55E" : "#B7BBBC";
    return (
      <div
        className={`pointer-events-none absolute z-30 h-10 w-4 rounded-full ${className}`}
        style={{
          border: `2.5px solid ${c1}`,
          boxShadow: "1px 2px 4px rgba(40,32,20,0.28)",
        }}
      >
        <div
          className="absolute left-[2px] top-[4px] h-6 w-2 rounded-t-full"
          style={{ border: `2px solid ${c2}`, borderBottom: "none" }}
        />
      </div>
    );
  };

  const renderPhoto = (
    slotIndex: number,
    className: string,
    trimmed = true
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const ph = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(slotIndex, e)}
        className={`group relative overflow-hidden ${canEdit ? "cursor-pointer" : ""} ${className}`}
        style={
          trimmed
            ? {
                backgroundColor: "#F9F5EC",
                padding: "4px",
                boxShadow:
                  "3px 6px 14px rgba(40,34,26,0.24), 0 1px 3px rgba(40,34,26,0.14)",
              }
            : {
                boxShadow:
                  "3px 6px 14px rgba(40,34,26,0.24), 0 1px 3px rgba(40,34,26,0.16)",
              }
        }
      >
        <div className="relative h-full w-full overflow-hidden bg-[#DDD1BC]/55">
          {ph ? (
            <>
              <img
                src={ph.imageUrl}
                alt={ph.caption || "Dear Everyday"}
                crossOrigin="anonymous"
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition duration-300 ${
                  canEdit ? "group-hover:scale-[1.03]" : ""
                } ${getPhotoFocalClass(pg, ph.photoId)}`}
              />
              {canEdit && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/25 group-hover:opacity-100">
                  <span className="rounded-full bg-[#F4EBDD]/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#49443D] shadow-sm">
                    Đổi ảnh
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center text-[#49443D]/70">
              <ImagePlus className="h-4 w-4 opacity-60" />
              <span className="font-mono-meta text-[8.5px] font-bold uppercase tracking-wider">
                {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const extraCtx = {
    pg,
    pageIndex,
    layout,
    isSpreadHalf,
    canEdit,
    showEphemera,
    bgStyle,
    isDusty,
    ex,
    setEx,
    openPicker,
    photoMap,
    renderPhoto,
  };
  const extraNode =
    renderEverydayDearExtra1(extraCtx) ?? renderEverydayDearExtra2(extraCtx);
  if (extraNode) return extraNode;

  /* ── 01 · DEAR EVERYDAY (COVER) ── */
  if (layout === "de-cover") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        {/* Left spine crease */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-5"
          style={{
            background:
              "linear-gradient(90deg, rgba(73,68,61,0.14), rgba(255,255,255,0.18) 55%, transparent)",
          }}
        />

        {/* Top-right Terracotta rubber stamp */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute right-5 top-4 z-20 rotate-[6deg] rounded-[3px] border-2 px-2.5 py-1 text-center font-mono-meta text-[9px] font-bold uppercase tracking-[0.14em]"
            style={{
              borderColor: "#C77D67",
              color: "#C77D67",
              opacity: 0.78,
            }}
          >
            <div>
              <InlineText
                value={ex("deStampDate", "DEC 2026")}
                onChange={setEx("deStampDate")}
                editable={canEdit}
              />
            </div>
            <div className="text-[7.5px] tracking-[0.2em]">VOL. 01</div>
          </div>
        )}

        {/* Folded Terracotta tab & Sage scrap behind main sheet */}
        {showEphemera && (
          <>
            <div
              className="pointer-events-none absolute right-3 top-[34%] z-[2] h-24 w-12 rotate-[2deg] p-1.5 flex items-end justify-end shadow-sm"
              style={{
                backgroundColor: "#C77D67",
                clipPath: TORN_SCRAP_B_CLIP,
              }}
            >
              <span className="font-mono-meta text-[7px] uppercase tracking-[0.16em] text-[#F4EBDD]/90 [writing-mode:vertical-rl]">
                ARCHIVE // 2026
              </span>
            </div>
            <div
              className="pointer-events-none absolute bottom-12 left-6 z-[2] h-32 w-48 -rotate-[6deg] shadow-sm"
              style={{
                ...getPaperStyle("sage"),
                clipPath: TORN_SCRAP_A_CLIP,
              }}
            />
          </>
        )}

        {/* Central Torn Speckled Ivory Sheet */}
        <div className="relative z-10 mx-auto my-auto flex w-[84%] flex-1 flex-col justify-between py-3">
          <div className="relative flex flex-1 flex-col justify-between rotate-[0.6deg] drop-shadow-[4px_8px_14px_rgba(40,34,26,0.2)]">
            <PaperClip metal="brass" className="-top-3 left-5 -rotate-[14deg]" />
            <Tape variant="glossy" className="-top-2 right-5 rotate-[24deg]" />

            <div
              className="relative flex flex-1 flex-col justify-between p-6 sm:p-7"
              style={{
                ...getPaperStyle("ivory"),
                clipPath: TORN_TALL_CLIP,
              }}
            >
              {/* Top serif index slip + Hero handwritten title */}
              <div>
                <div
                  className="mb-2.5 inline-block -rotate-[1deg] border-l-2 px-2.5 py-0.5"
                  style={{
                    backgroundColor: "#E9DDC8",
                    borderColor: "#C77D67",
                  }}
                >
                  <InlineText
                    value={ex("deCoverTag", "A LITTLE MESS CALLED LIFE")}
                    onChange={setEx("deCoverTag")}
                    editable={canEdit}
                    className="font-serif text-[9px] uppercase tracking-[0.18em] text-[#49443D]"
                  />
                </div>

                <div className="relative">
                  <InlineText
                    value={pg.title || "DEAR\nEVERYDAY"}
                    onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                    editable={canEdit}
                    multiline
                    className="font-handwriting text-[44px] sm:text-[52px] font-bold leading-[0.92] text-[#49443D] -rotate-[1deg]"
                  />
                  {showEphemera && (
                    <svg
                      width="110"
                      height="60"
                      viewBox="0 0 240 120"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 right-0 opacity-70"
                    >
                      <path
                        d="M28 54 C24 22, 118 12, 168 32 C206 46, 198 88, 134 94 C68 100, 32 82, 28 54 Z"
                        stroke="#49443D"
                        strokeWidth="2.2"
                        strokeDasharray="6 4"
                      />
                      <path
                        d="M188 20 L191 28 L199 28 L193 33 L195 41 L188 36 L181 41 L183 33 L177 28 L185 28 Z"
                        stroke="#C77D67"
                        strokeWidth="2"
                      />
                    </svg>
                  )}
                </div>

                <InlineText
                  value={
                    pg.subtitle ||
                    "a little mess called life — kept in scraps, half-finished thoughts & ordinary afternoons."
                  }
                  onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, subtitle: v }))}
                  editable={canEdit}
                  multiline
                  className="mt-2 max-w-[92%] font-handwriting text-[17px] leading-[1.28] text-[#49443D]"
                />
              </div>

              {/* Middle two tilted candid photos */}
              <div className="relative my-3 grid grid-cols-12 items-end gap-3 flex-1 min-h-0">
                <div className="relative col-span-7 flex h-full flex-col justify-center -rotate-[2.5deg] min-h-0">
                  <Tape variant="masking" className="-top-2 left-1/2 -translate-x-1/2 rotate-[2deg]" />
                  {renderPhoto(0, "h-[155px] sm:h-[175px] w-full", true)}
                  <InlineText
                    value={ex("deCoverCap1", "07:45 am — still half asleep")}
                    onChange={setEx("deCoverCap1")}
                    editable={canEdit}
                    className="mt-1 font-handwriting text-[12px] text-[#49443D]/80"
                  />
                </div>

                <div className="relative col-span-5 flex h-full flex-col justify-end rotate-[3deg] min-h-0">
                  {renderPhoto(1, "h-[160px] sm:h-[180px] w-full", false)}
                  {showEphemera && (
                    <div
                      className="relative z-10 -mt-3 -rotate-[2deg] px-2 py-1 text-center shadow-xs"
                      style={{
                        ...getPaperStyle("ivory"),
                        clipPath: TORN_SCRAP_A_CLIP,
                      }}
                    >
                      <InlineText
                        value={ex("deCoverCap2", "WALK HOME, 3:15 PM")}
                        onChange={setEx("deCoverCap2")}
                        editable={canEdit}
                        className="font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.1em] text-[#49443D]"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom taped note slip + colophon */}
              <div className="flex items-end justify-between gap-3 pt-1">
                <div className="relative max-w-[70%] -rotate-[1.8deg]">
                  <Tape variant="masking" className="-left-2 -top-2 w-10 -rotate-[28deg]" />
                  <div
                    className="px-3.5 py-2 shadow-sm"
                    style={{
                      background: "linear-gradient(155deg, #FBF6EB, #EAE0CE)",
                      clipPath: TORN_SCRAP_B_CLIP,
                    }}
                  >
                    <InlineText
                      value={
                        pg.story || "start anywhere. nothing here has to be neat."
                      }
                      onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                      editable={canEdit}
                      className="font-handwriting text-[15px] leading-tight text-[#49443D]"
                    />
                  </div>
                </div>

                <div className="text-right font-handwriting text-[13px] leading-tight text-[#49443D]/75">
                  <InlineText
                    value={ex("dePagesLabel", "pages 01–10\ncollected Dec '26")}
                    onChange={setEx("dePagesLabel")}
                    editable={canEdit}
                    multiline
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── 02 · TODAY STARTED LIKE THIS ── */
  if (layout === "de-morning") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        <div
          className="flex justify-end font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
          style={{ color: pageHeaderInk }}
        >
          02 / MORNING
        </div>

        {/* Top row: sunlit window photo + tall coffee photo */}
        <section className="grid grid-cols-12 gap-3 items-start flex-[1.05] min-h-0 pt-1">
          <div className="col-span-7 flex flex-col gap-2.5 h-full min-h-0">
            <div className="relative -rotate-[1.8deg]">
              <Tape variant="masking" className="-top-2 left-1/2 -translate-x-1/2 -rotate-[2deg]" />
              {renderPhoto(0, "h-[145px] w-full", true)}
            </div>

            {/* Torn Ruled Notebook Page */}
            <div className="relative flex-1 -rotate-[1deg] drop-shadow-[3px_6px_12px_rgba(40,34,26,0.18)] min-h-0">
              <Tape variant="sage" className="-top-2 left-1/2 -translate-x-1/2 rotate-[3deg]" />
              <div
                className="flex h-full flex-col justify-between py-3 pr-3 pl-10"
                style={{ ...RULED_STYLE, clipPath: TORN_TALL_CLIP }}
              >
                <div>
                  <span className="font-mono-meta text-[8px] font-bold uppercase tracking-[0.12em] text-[#7892A5]">
                    <InlineText
                      value={ex("deMornTime", "TUESDAY // 08:14 AM")}
                      onChange={setEx("deMornTime")}
                      editable={canEdit}
                    />
                  </span>
                  <InlineText
                    value={pg.title || "TODAY STARTED LIKE THIS"}
                    onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                    editable={canEdit}
                    className="mt-0.5 block font-handwriting text-[24px] font-bold leading-none text-[#49443D]"
                  />
                  <InlineText
                    value={
                      pg.story ||
                      "Woke up ten minutes after my alarm again. The light through the blinds looked too good to rush past, so I stood by the window waiting for the kettle. Burnt the first slice of toast (classic), drank the coffee way too hot, and felt completely okay."
                    }
                    onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                    editable={canEdit}
                    multiline
                    className="mt-1.5 font-handwriting text-[15px] leading-[1.32] text-[#49443D]"
                  />
                </div>
                <InlineText
                  value={ex("deMornNote", "(don't forget to water the fern before leaving)")}
                  onChange={setEx("deMornNote")}
                  editable={canEdit}
                  className="font-handwriting text-[12px] text-[#49443D]/75"
                />
              </div>
            </div>
          </div>

          {/* Right 5 cols: Tall Coffee Photo + Thermal Receipt */}
          <div className="col-span-5 flex h-full flex-col justify-between gap-2.5 min-h-0">
            <div className="relative rotate-[2.4deg] flex-1 flex flex-col min-h-0">
              <Tape variant="glossy" className="-top-2 left-3 -rotate-[14deg]" />
              {renderPhoto(1, "flex-1 w-full min-h-0", false)}
              <InlineText
                value={ex("deCoffeeCap", "way too hot, drank it anyway")}
                onChange={setEx("deCoffeeCap")}
                editable={canEdit}
                className="mt-1 text-right font-handwriting text-[12px] text-[#49443D]"
              />
            </div>

            {showEphemera && (
              <div className="relative rotate-[3.5deg] drop-shadow-[2px_5px_10px_rgba(40,34,26,0.18)]">
                <Tape variant="masking" className="-top-2 right-4 -rotate-[8deg] w-12" />
                <div
                  className="px-3 py-2.5 font-mono-meta text-[8.5px] leading-[1.45] text-[#3E3A34]"
                  style={{
                    background:
                      "linear-gradient(180deg, #FAF8F2 0%, #EFEAE0 100%)",
                    clipPath: TORN_RECEIPT_CLIP,
                  }}
                >
                  <div className="mb-1 border-b border-dashed border-[#49443D]/35 pb-1 text-center font-bold">
                    CORNER ROASTERS // 08:14 AM
                  </div>
                  <div className="flex justify-between">
                    <span>1x ICED LATTE</span>
                    <span>$4.75</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1x BUTTER TOAST</span>
                    <span>$3.50</span>
                  </div>
                  <div className="mt-1 flex justify-between border-t border-dashed border-[#49443D]/35 pt-1 font-bold">
                    <span>TOTAL</span>
                    <span>$8.25</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Bottom row: Toast Photo + Mustard Sticky Note */}
        <section className="grid grid-cols-12 gap-3 items-end pt-2.5">
          <div className="relative col-span-5 -rotate-[2.5deg]">
            <PaperClip metal="silver" className="-top-4 left-5 -rotate-[12deg]" />
            {renderPhoto(2, "h-[118px] w-full", true)}
          </div>

          {showEphemera && (
            <div className="col-span-7 flex justify-end">
              <div
                className="w-[88%] -rotate-[2deg] rounded-[2px] rounded-br-[14px] p-3 shadow-md"
                style={{
                  background: "linear-gradient(155deg, #DFC46B, #C9AA4E)",
                }}
              >
                <InlineText
                  value={ex(
                    "deSticky1",
                    "Note to self: buy oat milk + fix the squeaky kitchen chair!"
                  )}
                  onChange={setEx("deSticky1")}
                  editable={canEdit}
                  multiline
                  className="font-handwriting text-[15px] leading-snug text-[#49443D]"
                />
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  /* ── 03 · TRANSIT & IN-BETWEEN ── */
  if (layout === "de-transit") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        {/* Vertical Torn Dusty Blue Cardstock Strip */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute left-4 top-8 bottom-12 z-0 w-[30%] -rotate-[1.2deg] shadow-md"
            style={{ ...getPaperStyle("dustyblue"), clipPath: TORN_TALL_CLIP }}
          />
        )}

        <div
          className="relative z-10 font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
          style={{ color: pageHeaderInk }}
        >
          03 / IN TRANSIT
        </div>

        {/* Top row: Bus window photo + Metro Transit Ticket Stub */}
        <section className="relative z-10 grid grid-cols-12 gap-3 items-start pt-2">
          <div className="relative col-span-7 -rotate-[2deg]">
            <Tape variant="glossy" className="-top-2 left-1/2 -translate-x-1/2 rotate-[2deg]" />
            {renderPhoto(0, "h-[168px] w-full", false)}
          </div>

          {showEphemera && (
            <div className="col-span-5 rotate-[3.5deg] drop-shadow-[3px_6px_12px_rgba(40,34,26,0.2)]">
              <div className="relative border border-dashed border-[#49443D]/40 bg-[#F4EBDD] p-3">
                <div className="mb-1.5 flex items-center justify-between border-b border-[#49443D]/25 pb-1">
                  <span className="font-sans text-[7.5px] font-bold uppercase tracking-[0.14em] text-[#7892A5]">
                    METRO TRANSIT
                  </span>
                  <span className="font-mono-meta text-[8px] font-bold text-[#C77D67]">
                    NO. 48291
                  </span>
                </div>
                <div className="font-mono-meta text-[12px] font-bold text-[#49443D]">
                  <InlineText
                    value={ex("deTicketZone", "ZONE 02 — SINGLE")}
                    onChange={setEx("deTicketZone")}
                    editable={canEdit}
                  />
                </div>
                <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#49443D]/75">
                  <span>VALID 90 MIN</span>
                  <span>09:05 AM</span>
                </div>
                <span className="mt-2 inline-block -rotate-[8deg] border border-[#7892A5] px-1.5 py-0.5 font-mono-meta text-[7px] font-bold uppercase text-[#7892A5]">
                  PUNCHED
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Middle: Torn Ivory Diary Card */}
        <section className="relative z-10 my-2.5 ml-auto w-[86%] rotate-[1deg] drop-shadow-[4px_8px_14px_rgba(40,34,26,0.2)]">
          <Tape variant="masking" className="-top-2 right-10 -rotate-[10deg]" />
          <div
            className="p-5"
            style={{ ...getPaperStyle("ivory"), clipPath: TORN_SCRAP_A_CLIP }}
          >
            <InlineText
              value={pg.title || "TRANSIT & IN-BETWEEN"}
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              editable={canEdit}
              className="font-handwriting text-[28px] font-bold leading-none text-[#49443D]"
            />
            <InlineText
              value={
                pg.story ||
                "Missed the 8:42 bus by thirty seconds — watched its brake lights disappear around the corner while holding a lukewarm cup. Ended up waiting on the cold bench with two strangers. Funny how the twenty minutes you didn't plan for end up being the quietest part of the morning."
              }
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              editable={canEdit}
              multiline
              className="mt-2 font-handwriting text-[16px] leading-[1.34] text-[#49443D]"
            />
            <InlineText
              value={ex("deSeatNote", "↳ seat 4B, foggy glass, someone's umbrella dripping")}
              onChange={setEx("deSeatNote")}
              editable={canEdit}
              className="mt-2 block font-handwriting text-[13px] text-[#7892A5]"
            />
          </div>
        </section>

        {/* Bottom: Sneakers photo + Sage overheard scrap */}
        <section className="relative z-10 grid grid-cols-12 gap-3 items-end">
          <div className="col-span-5 rotate-[2.5deg]">
            {renderPhoto(1, "h-[145px] w-full", true)}
          </div>
          <div className="relative col-span-7 -rotate-[1.8deg] drop-shadow-[2px_4px_8px_rgba(40,34,26,0.16)]">
            <Tape variant="terracotta" className="-top-2 left-6 -rotate-[6deg] w-14" />
            <div
              className="p-3.5"
              style={{ ...getPaperStyle("sage"), clipPath: TORN_SCRAP_B_CLIP }}
            >
              <InlineText
                value={ex(
                  "deOverheard",
                  'overheard on line 14: "no, the good bakery is past the hardware store, not before it."'
                )}
                onChange={setEx("deOverheard")}
                editable={canEdit}
                multiline
                className="font-handwriting text-[14.5px] leading-snug text-[#49443D]"
              />
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ── 04 · THE CORNER BAKERY & ERRANDS ── */
  if (layout === "de-bakery") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        <div
          className="flex justify-end font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
          style={{ color: pageHeaderInk }}
        >
          04 / MIDDAY ERRANDS
        </div>

        {/* Top row: Bakery glassine + Croissant photo & Errand checklist */}
        <section className="grid grid-cols-12 gap-3 items-start flex-1 pt-1 min-h-0">
          <div className="relative col-span-7 flex flex-col gap-2">
            {showEphemera && (
              <div
                className="w-fit -rotate-[3deg] border border-[#C77D67] bg-[#F4EBDD]/70 px-2.5 py-0.5 font-serif text-[8.5px] uppercase tracking-[0.16em] text-[#C77D67]"
              >
                BOULANGERIE DU COIN
              </div>
            )}
            <div className="relative rotate-[1.4deg]">
              <Tape variant="masking" className="-top-2 left-1/2 -translate-x-1/2 -rotate-[2deg]" />
              {renderPhoto(0, "h-[168px] w-full", true)}
            </div>
          </div>

          {/* Errand Checklist */}
          <div className="relative col-span-5 rotate-[2.2deg] drop-shadow-[3px_6px_12px_rgba(40,34,26,0.18)]">
            <PaperClip metal="brass" className="-top-4 right-5 rotate-[8deg]" />
            <div
              className="py-3.5 pr-3 pl-8"
              style={{ ...RULED_STYLE, clipPath: TORN_SCRAP_B_CLIP }}
            >
              <div className="mb-1 font-mono-meta text-[8px] font-bold uppercase tracking-[0.12em] text-[#C77D67]">
                ERRANDS // 12:20 PM
              </div>
              <InlineText
                value={ex(
                  "deErrands",
                  "[x] post office stamps\n[x] sourdough loaf\n[ ] AA batteries\n[x] blood oranges\n[ ] dry cleaning before 5"
                )}
                onChange={setEx("deErrands")}
                editable={canEdit}
                multiline
                className="font-handwriting text-[14px] leading-[1.42] text-[#49443D]"
              />
            </div>
          </div>
        </section>

        {/* Bottom row: Main Diary Entry + Citrus Crates Photo */}
        <section className="grid grid-cols-12 gap-3 items-end pt-2">
          <div className="col-span-7 -rotate-[0.8deg] drop-shadow-[4px_8px_14px_rgba(40,34,26,0.2)]">
            <div
              className="p-4.5"
              style={{ ...getPaperStyle("linen"), clipPath: TORN_TALL_CLIP }}
            >
              <InlineText
                value={pg.title || "THE CORNER BAKERY"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                editable={canEdit}
                className="font-handwriting text-[26px] font-bold leading-none text-[#49443D]"
              />
              <InlineText
                value={
                  pg.story ||
                  "Stood outside for ten minutes eating a warm croissant straight out of the paper bag because it smelled too good to carry home untouched. Picked up three blood oranges cold from the crate and bumped into Maya near the crosswalk."
                }
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                editable={canEdit}
                multiline
                className="mt-2 font-handwriting text-[15.5px] leading-[1.34] text-[#49443D]"
              />
              <InlineText
                value={ex("deBakeryTip", "note: the almond ones sell out before noon!")}
                onChange={setEx("deBakeryTip")}
                editable={canEdit}
                className="mt-2 block font-handwriting text-[12.5px] text-[#C77D67]"
              />
            </div>
          </div>

          <div className="relative col-span-5 -rotate-[2.5deg]">
            <Tape variant="glossy" className="-top-2 right-4 rotate-[12deg]" />
            {renderPhoto(1, "h-[195px] w-full", false)}
            {showEphemera && (
              <span className="mt-1.5 inline-block rotate-[1.5deg] bg-[#F4EBDD] px-2 py-0.5 font-mono-meta text-[7.5px] font-bold uppercase text-[#49443D]">
                2.40 / KG — SWEET ONES
              </span>
            )}
          </div>
        </section>
      </div>
    );
  }

  /* ── 05 · AFTERNOON DESK & HALF-FINISHED THOUGHTS ── */
  if (layout === "de-desk") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        <div
          className="font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
          style={{ color: pageHeaderInk }}
        >
          05 / AFTERNOON DESK
        </div>

        {/* Upper row: Desk photo + Graph scratch sheet */}
        <section className="grid grid-cols-12 gap-3 items-start pt-1.5">
          <div className="relative col-span-5 -rotate-[2.4deg]">
            <Tape variant="masking" className="-top-2 left-1/2 -translate-x-1/2 rotate-[3deg]" />
            {renderPhoto(0, "h-[170px] w-full", true)}
          </div>

          <div className="relative col-span-7 rotate-[1.2deg] drop-shadow-[4px_8px_14px_rgba(40,34,26,0.2)]">
            {showEphemera && (
              <div className="absolute -right-2 top-3 z-20 -rotate-[2deg] bg-[#D5B85C] px-2.5 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.12em] text-[#49443D] shadow-xs">
                3:30 PM
              </div>
            )}
            <div
              className="p-4.5"
              style={{ ...getPaperStyle("graph"), clipPath: TORN_TALL_CLIP }}
            >
              <InlineText
                value={pg.title || "HALF-FINISHED THOUGHTS"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                editable={canEdit}
                className="font-handwriting text-[25px] font-bold leading-none text-[#49443D]"
              />
              <InlineText
                value={
                  pg.story ||
                  "Three o'clock slump hit hard. Opened four tabs, answered two emails, then spent twenty minutes rearranging the mug and stack of paperbacks just to feel like making progress. Sunlight moved across the floorboards while I wasn't looking."
                }
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                editable={canEdit}
                multiline
                className="mt-2 font-handwriting text-[15px] leading-[1.34] text-[#49443D]"
              />
              <div className="mt-2 border-t border-dashed border-[#49443D]/25 pt-1.5 font-handwriting text-[13px] text-[#49443D]/80">
                <InlineText
                  value={ex("deDeskTodo", "→ finish folder tomorrow morning! / call dad after 6pm")}
                  onChange={setEx("deDeskTodo")}
                  editable={canEdit}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom row: Clipped Book Quote + Mustard Sticky Note & Plant Photo */}
        <section className="grid grid-cols-12 gap-3 items-end pt-2">
          <div className="col-span-7 flex flex-col gap-2.5">
            {showEphemera && (
              <div className="-rotate-[1.4deg] drop-shadow-[2px_4px_8px_rgba(40,34,26,0.16)]">
                <div
                  className="p-3.5"
                  style={{ ...getPaperStyle("ivory"), clipPath: TORN_SCRAP_B_CLIP }}
                >
                  <InlineText
                    value={ex(
                      "deBookQuote",
                      '"How we spend our days is, of course, how we spend our lives."'
                    )}
                    onChange={setEx("deBookQuote")}
                    editable={canEdit}
                    multiline
                    className="font-serif text-[12px] italic leading-relaxed text-[#49443D]"
                  />
                  <div className="mt-1 font-mono-meta text-[7.5px] uppercase tracking-[0.12em] text-[#49443D]/65">
                    — CLIPPED FROM CH. 02
                  </div>
                </div>
              </div>
            )}

            <div
              className="rotate-[1.8deg] rounded-[2px] rounded-br-[14px] p-3 shadow-md"
              style={{ background: "linear-gradient(155deg, #DFC46B, #C9AA4E)" }}
            >
              <InlineText
                value={ex(
                  "deDeskHelped",
                  "Things that helped today:\n1. opening the window for fresh air\n2. turning my phone face-down for an hour"
                )}
                onChange={setEx("deDeskHelped")}
                editable={canEdit}
                multiline
                className="font-handwriting text-[14px] leading-snug text-[#49443D]"
              />
            </div>
          </div>

          <div className="relative col-span-5 -rotate-[2.2deg]">
            <Tape variant="sage" className="-top-2 left-1/2 -translate-x-1/2 -rotate-[4deg]" />
            {renderPhoto(1, "h-[205px] w-full", false)}
          </div>
        </section>
      </div>
    );
  }

  /* ── 06 · GOLDEN HOUR WALK ── */
  if (layout === "de-golden") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        {/* Torn Terracotta strip anchoring left edge */}
        {showEphemera && (
          <div
            className="pointer-events-none absolute bottom-6 left-3 top-6 z-0 w-[22%] -rotate-[0.8deg] p-2.5 flex items-end shadow-md"
            style={{ backgroundColor: "#C77D67", clipPath: TORN_TALL_CLIP }}
          >
            <span className="font-mono-meta text-[7.5px] uppercase tracking-[0.14em] text-[#F4EBDD]/90">
              4:48 PM // OAK ST.
            </span>
          </div>
        )}

        <div
          className="relative z-10 flex justify-end font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
          style={{ color: pageHeaderInk }}
        >
          06 / GOLDEN HOUR
        </div>

        {/* Top row: Sidewalk shadows photo + Weather Log */}
        <section className="relative z-10 grid grid-cols-12 gap-3 items-start pt-1.5">
          <div className="relative col-span-7 pl-4 -rotate-[1.6deg]">
            <Tape variant="glossy" className="-top-2 left-1/2 -translate-x-1/2 rotate-[3deg]" />
            {renderPhoto(0, "h-[175px] w-full", false)}
          </div>

          {showEphemera && (
            <div className="col-span-5 rotate-[3.2deg] drop-shadow-[2px_5px_10px_rgba(40,34,26,0.16)]">
              <div
                className="p-3"
                style={{ ...getPaperStyle("sage"), clipPath: TORN_SCRAP_A_CLIP }}
              >
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.14em] text-[#49443D]/75">
                  WEATHER LOG
                </div>
                <InlineText
                  value={ex(
                    "deWeatherLog",
                    "54°F, crisp air, that sudden honey light that lasts maybe twelve minutes."
                  )}
                  onChange={setEx("deWeatherLog")}
                  editable={canEdit}
                  multiline
                  className="font-handwriting text-[14px] leading-snug text-[#49443D]"
                />
              </div>
            </div>
          )}
        </section>

        {/* Bottom row: Diary entry + Brick wall photo */}
        <section className="relative z-10 grid grid-cols-12 gap-3 items-end pt-3 flex-1 min-h-0">
          <div className="col-span-7 pl-4 rotate-[0.8deg] drop-shadow-[4px_8px_14px_rgba(40,34,26,0.2)]">
            <div
              className="relative p-4.5"
              style={{ ...getPaperStyle("linen"), clipPath: TORN_SCRAP_B_CLIP }}
            >
              <InlineText
                value={pg.title || "GOLDEN HOUR WALK"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                editable={canEdit}
                className="font-handwriting text-[27px] font-bold leading-none text-[#49443D]"
              />
              <InlineText
                value={
                  pg.story ||
                  "Took the long way home without headphones for once. Every brick wall on Elm Street turned copper for ten minutes, and the neighborhood dog just sat on his porch watching everybody walk by. Carried two bags of groceries and didn't mind the weight."
                }
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                editable={canEdit}
                multiline
                className="mt-2 font-handwriting text-[15.5px] leading-[1.34] text-[#49443D]"
              />
              {showEphemera && (
                <svg
                  width="46"
                  height="34"
                  viewBox="0 0 78 58"
                  fill="none"
                  aria-hidden="true"
                  className="ml-auto mt-1 opacity-65"
                >
                  <path d="M10 48 Q36 30 68 10" stroke="#49443D" strokeWidth="2" strokeLinecap="round" />
                  <path
                    d="M24 38 C20 26, 32 18, 40 28 C34 36, 28 38, 24 38 Z"
                    stroke="#49443D"
                    strokeWidth="1.8"
                  />
                </svg>
              )}
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-2">
            <div className="relative rotate-[2.2deg]">
              <Tape variant="masking" className="-top-2 right-6 -rotate-[6deg]" />
              {renderPhoto(1, "h-[185px] w-full", true)}
            </div>
            <InlineText
              value={ex(
                "deGoldenNote",
                "↳ walk more before sunset, it resets the whole week."
              )}
              onChange={setEx("deGoldenNote")}
              editable={canEdit}
              multiline
              className="-rotate-[1.5deg] font-handwriting text-[13px] leading-snug text-[#49443D]"
            />
          </div>
        </section>
      </div>
    );
  }

  /* ── 07 · DINNER FOR ONE (OR TWO) ── */
  if (layout === "de-dinner") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        <div
          className="pl-12 font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
          style={{ color: pageHeaderInk }}
        >
          07 / EVENING KITCHEN
        </div>

        {/* Top row: Cutting board photo + Grocer Receipt */}
        <section className="grid grid-cols-12 gap-3 items-start pt-1.5">
          <div className="relative col-span-7 -rotate-[2deg]">
            <Tape variant="masking" className="-top-2 left-1/2 -translate-x-1/2 rotate-[2deg]" />
            {renderPhoto(0, "h-[160px] w-full", true)}
          </div>

          {showEphemera && (
            <div className="col-span-5 rotate-[3deg] drop-shadow-[2px_5px_10px_rgba(40,34,26,0.18)]">
              <div
                className="px-3 py-2.5 font-mono-meta text-[8px] leading-[1.45] text-[#3E3A34]"
                style={{
                  background: "linear-gradient(180deg, #FAF8F2 0%, #EFEAE0 100%)",
                  clipPath: TORN_RECEIPT_CLIP,
                }}
              >
                <div className="mb-1 border-b border-dashed border-[#49443D]/35 pb-1 text-center font-bold">
                  VALLEY GROCER // 06:42 PM
                </div>
                <div className="flex justify-between">
                  <span>RIPE TOMATOES</span>
                  <span>$3.40</span>
                </div>
                <div className="flex justify-between">
                  <span>RIGATONI 500G</span>
                  <span>$2.20</span>
                </div>
                <div className="flex justify-between">
                  <span>FRESH BASIL</span>
                  <span>$1.95</span>
                </div>
                <div className="mt-1 flex justify-between border-t border-dashed border-[#49443D]/35 pt-1 font-bold">
                  <span>SUBTOTAL</span>
                  <span>$8.40</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Middle: Ivory Diary + Sage Recipe Card */}
        <section className="grid grid-cols-12 gap-3 items-center py-2">
          <div className="col-span-7 rotate-[0.8deg] drop-shadow-[4px_8px_14px_rgba(40,34,26,0.18)]">
            <div
              className="p-4"
              style={{ ...getPaperStyle("ivory"), clipPath: TORN_SCRAP_B_CLIP }}
            >
              <InlineText
                value={pg.title || "DINNER FOR ONE (OR TWO)"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                editable={canEdit}
                className="font-handwriting text-[25px] font-bold leading-none text-[#49443D]"
              />
              <InlineText
                value={
                  pg.story ||
                  "Put an old record on while the water boiled and chopped everything slower than usual. Made enough for two just in case, so tomorrow's lunch is already sorted. The kitchen smelled like garlic and warm basil."
                }
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                editable={canEdit}
                multiline
                className="mt-1.5 font-handwriting text-[15px] leading-[1.32] text-[#49443D]"
              />
            </div>
          </div>

          <div className="col-span-5 -rotate-[1.6deg] drop-shadow-[2px_5px_10px_rgba(40,34,26,0.16)]">
            <div
              className="p-3"
              style={{ ...getPaperStyle("sage"), clipPath: TORN_SCRAP_A_CLIP }}
            >
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.12em] text-[#49443D]">
                PANTRY PASTA (15 MIN)
              </div>
              <InlineText
                value={ex(
                  "deRecipe",
                  "— olive oil + 3 crushed garlic\n— burst cherry tomatoes\n— pasta water + torn basil\n— eat straight from the bowl"
                )}
                onChange={setEx("deRecipe")}
                editable={canEdit}
                multiline
                className="font-handwriting text-[13.5px] leading-snug text-[#49443D]"
              />
            </div>
          </div>
        </section>

        {/* Bottom: Sticky note + Dinner plate photo */}
        <section className="grid grid-cols-12 gap-3 items-end">
          <div className="col-span-6 -rotate-[2.4deg]">
            {showEphemera && (
              <div
                className="rounded-[2px] rounded-br-[14px] p-3 shadow-md"
                style={{ background: "linear-gradient(155deg, #DFC46B, #C9AA4E)" }}
              >
                <InlineText
                  value={ex(
                    "deDinnerNote",
                    "remember: buy a new wooden spoon + check if we're out of sea salt!"
                  )}
                  onChange={setEx("deDinnerNote")}
                  editable={canEdit}
                  multiline
                  className="font-handwriting text-[14px] leading-snug text-[#49443D]"
                />
              </div>
            )}
          </div>

          <div className="relative col-span-6 rotate-[2deg]">
            <Tape variant="glossy" className="-top-2 left-1/2 -translate-x-1/2 -rotate-[3deg]" />
            {renderPhoto(1, "h-[155px] w-full", false)}
          </div>
        </section>
      </div>
    );
  }

  /* ── 08 · LATE SHOW AT THE ROXY ── */
  if (layout === "de-roxy") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        <div
          className="flex justify-end font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
          style={{ color: pageHeaderInk }}
        >
          08 / LATE SHOW
        </div>

        {/* Top row: Cinema marquee photo + Vintage Roxy Cinema Ticket */}
        <section className="grid grid-cols-12 gap-3 items-start pt-1.5">
          <div className="relative col-span-7 -rotate-[1.8deg]">
            <Tape variant="glossy" className="-top-2 left-1/2 -translate-x-1/2 rotate-[2deg]" />
            {renderPhoto(0, "h-[168px] w-full", false)}
          </div>

          {showEphemera && (
            <div className="relative col-span-5 rotate-[3.5deg] drop-shadow-[4px_8px_14px_rgba(30,36,44,0.28)]">
              <PaperClip metal="silver" className="-top-4 right-4 rotate-[12deg]" />
              <div className="border-2 border-[#C77D67] bg-[#F4EBDD] p-3">
                <div className="mb-1.5 flex items-center justify-between border-b border-dashed border-[#C77D67] pb-1">
                  <span className="font-serif text-[10px] font-semibold tracking-[0.06em] text-[#C77D67]">
                    THE ROXY
                  </span>
                  <span className="font-mono-meta text-[7.5px] text-[#49443D]">#00941</span>
                </div>
                <div className="font-mono-meta text-[13px] font-bold text-[#49443D]">
                  ADMIT ONE
                </div>
                <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#49443D]">
                  <span>ROW G // 12</span>
                  <span>9:15 PM</span>
                </div>
                <span className="mt-1.5 inline-block -rotate-[8deg] border border-[#C77D67] px-1.5 py-0.5 font-mono-meta text-[7px] font-bold uppercase text-[#C77D67]">
                  TORN
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Bottom: Diary Sheet + Velvet Seats Photo */}
        <section className="grid grid-cols-12 gap-3 items-end pt-3 flex-1 min-h-0">
          <div className="col-span-7 flex flex-col gap-2.5">
            <div className="-rotate-[1deg] drop-shadow-[4px_8px_14px_rgba(30,36,44,0.25)]">
              <div
                className="p-4.5"
                style={{ ...getPaperStyle("ivory"), clipPath: TORN_TALL_CLIP }}
              >
                <InlineText
                  value={pg.title || "LATE SHOW AT THE ROXY"}
                  onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  editable={canEdit}
                  className="font-handwriting text-[26px] font-bold leading-none text-[#49443D]"
                />
                <InlineText
                  value={
                    pg.story ||
                    "Bought a ticket at 9:10 with wet shoes from the drizzle outside. Only seven of us in the whole theater, spaced out in red velvet rows like strangers sharing a living room. Walked out two hours later to empty streets and neon reflections."
                  }
                  onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  editable={canEdit}
                  multiline
                  className="mt-2 font-handwriting text-[15.5px] leading-[1.34] text-[#49443D]"
                />
                <InlineText
                  value={ex("dePopcorn", "note: popcorn was slightly too salty, ate half anyway.")}
                  onChange={setEx("dePopcorn")}
                  editable={canEdit}
                  className="mt-2 block font-handwriting text-[12.5px] text-[#C77D67]"
                />
              </div>
            </div>

            {showEphemera && (
              <div
                className="w-fit rotate-[1.4deg] px-3 py-1.5 shadow-sm"
                style={{ ...getPaperStyle("linen"), clipPath: TORN_SCRAP_A_CLIP }}
              >
                <InlineText
                  value={ex("deSubway", "11:32 PM — WALK BACK TO THE SUBWAY")}
                  onChange={setEx("deSubway")}
                  editable={canEdit}
                  className="font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.1em] text-[#49443D]"
                />
              </div>
            )}
          </div>

          <div className="relative col-span-5 rotate-[2.4deg]">
            <Tape variant="masking" className="-top-2 left-1/2 -translate-x-1/2 -rotate-[4deg]" />
            {renderPhoto(1, "h-[210px] w-full", true)}
          </div>
        </section>
      </div>
    );
  }

  /* ── 09 · SMALL THINGS I DON'T WANT TO FORGET ── */
  if (layout === "de-fragments") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
        style={{ ...bgStyle, color: darkInk }}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <div
              className="font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
              style={{ color: pageHeaderInk }}
            >
              09 / POCKET FRAGMENTS
            </div>
            <InlineText
              value={pg.title || "SMALL THINGS I DON'T WANT TO FORGET"}
              onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              editable={canEdit}
              className="mt-1 block -rotate-[0.8deg] font-handwriting text-[27px] font-bold leading-none text-[#49443D]"
            />
          </div>
          {showEphemera && (
            <span className="shrink-0 rotate-[7deg] border-2 border-[#49443D] px-2.5 py-0.5 font-mono-meta text-[9px] font-bold uppercase tracking-[0.14em] text-[#49443D] opacity-75">
              KEEP
            </span>
          )}
        </div>

        {/* Row 1: Sage scrap + Keys photo */}
        <section className="grid grid-cols-12 gap-3 items-center pt-1.5">
          <div className="relative col-span-6 -rotate-[2deg] drop-shadow-[2px_5px_10px_rgba(40,34,26,0.16)]">
            <Tape variant="masking" className="-top-2 left-1/2 -translate-x-1/2 rotate-[4deg]" />
            <div
              className="p-3.5"
              style={{ ...getPaperStyle("sage"), clipPath: TORN_SCRAP_A_CLIP }}
            >
              <InlineText
                value={ex(
                  "deFrag1",
                  "The way the radiator clicks three times before it finally warms up in the morning."
                )}
                onChange={setEx("deFrag1")}
                editable={canEdit}
                multiline
                className="font-handwriting text-[15px] leading-snug text-[#49443D]"
              />
            </div>
          </div>

          <div className="relative col-span-6 rotate-[2.2deg]">
            <Tape variant="glossy" className="-top-2 right-5 rotate-[14deg]" />
            {renderPhoto(0, "h-[145px] w-full", true)}
          </div>
        </section>

        {/* Row 2: Terracotta scrap + Coffee hands photo */}
        <section className="grid grid-cols-12 gap-3 items-center py-1.5">
          <div className="col-span-6 rotate-[1.4deg] drop-shadow-[3px_6px_12px_rgba(40,34,26,0.18)]">
            <div
              className="p-3.5 text-[#F4EBDD]"
              style={{ backgroundColor: "#C77D67", clipPath: TORN_SCRAP_B_CLIP }}
            >
              <div className="mb-1 font-mono-meta text-[7.5px] uppercase tracking-[0.12em] opacity-85">
                DEC 11 // PARK BENCH
              </div>
              <InlineText
                value={ex(
                  "deFrag2",
                  "Laughing with Sam over two paper cups of decaf until our fingers went numb."
                )}
                onChange={setEx("deFrag2")}
                editable={canEdit}
                multiline
                className="font-handwriting text-[15px] leading-snug text-[#F4EBDD]"
              />
            </div>
          </div>

          <div className="relative col-span-6 -rotate-[2deg]">
            <PaperClip metal="brass" className="-top-4 left-6 -rotate-[10deg]" />
            {renderPhoto(1, "h-[168px] w-full", false)}
          </div>
        </section>

        {/* Row 3: Mustard sticky + Linen reflection slip */}
        <section className="grid grid-cols-12 gap-3 items-end">
          <div className="col-span-5 -rotate-[2.4deg]">
            {showEphemera && (
              <div
                className="rounded-[2px] rounded-br-[14px] p-3 shadow-md"
                style={{ background: "linear-gradient(155deg, #DFC46B, #C9AA4E)" }}
              >
                <InlineText
                  value={ex(
                    "deFrag3",
                    "— thank-you card in coat pocket\n— finding $5 in winter jeans"
                  )}
                  onChange={setEx("deFrag3")}
                  editable={canEdit}
                  multiline
                  className="font-handwriting text-[13.5px] leading-snug text-[#49443D]"
                />
              </div>
            )}
          </div>

          <div className="relative col-span-7 rotate-[1deg] drop-shadow-[2px_4px_8px_rgba(40,34,26,0.16)]">
            <Tape variant="terracotta" className="-top-2 left-6 -rotate-[6deg] w-14" />
            <div
              className="p-3.5"
              style={{ ...getPaperStyle("linen"), clipPath: TORN_SCRAP_A_CLIP }}
            >
              <InlineText
                value={
                  pg.story ||
                  "None of these moments would ever make a highlight reel, which is probably why I want to keep them somewhere safe."
                }
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                editable={canEdit}
                multiline
                className="font-handwriting text-[15px] leading-snug text-[#49443D]"
              />
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ── 10 · STILL HERE, STILL ORDINARY (CLOSING) ── */
  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls}`}
      style={{ ...bgStyle, color: darkInk }}
    >
      <div
        className="relative z-10 font-mono-meta text-[8.5px] uppercase tracking-[0.14em]"
        style={{ color: pageHeaderInk }}
      >
        10 / NIGHT &amp; CLOSING
      </div>

      {/* Large Torn Dusty Blue Evening Sheet */}
      <div className="relative z-10 mx-auto my-2 flex w-[94%] flex-1 flex-col justify-between -rotate-[0.6deg] drop-shadow-[4px_10px_18px_rgba(40,34,26,0.22)]">
        <PaperClip metal="brass" className="-top-3 right-6 rotate-[12deg]" />
        <div
          className="flex flex-1 flex-col justify-between p-4.5 sm:p-5"
          style={{ ...getPaperStyle("dustyblue"), clipPath: TORN_TALL_CLIP }}
        >
          {/* Upper two night photos */}
          <div className="grid grid-cols-12 gap-3 items-start">
            <div className="relative col-span-7 -rotate-[2deg]">
              <Tape variant="masking" className="-top-2 left-1/2 -translate-x-1/2 rotate-[2deg]" />
              {renderPhoto(0, "h-[160px] w-full", true)}
            </div>
            <div className="relative col-span-5 mt-3 rotate-[2.6deg]">
              <Tape variant="glossy" className="-top-2 right-3 rotate-[14deg]" />
              {renderPhoto(1, "h-[175px] w-full", false)}
            </div>
          </div>

          {/* Lower Torn Ivory Closing Diary Card */}
          <div className="relative mt-3 rotate-[0.8deg] drop-shadow-[4px_8px_14px_rgba(25,30,38,0.28)]">
            <div
              className="p-4.5 sm:p-5"
              style={{ ...getPaperStyle("ivory"), clipPath: TORN_SCRAP_A_CLIP }}
            >
              <InlineText
                value={pg.title || "STILL HERE, STILL ORDINARY"}
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                editable={canEdit}
                className="font-handwriting text-[27px] font-bold leading-none text-[#49443D]"
              />
              <InlineText
                value={
                  pg.story ||
                  "Lamp is on, dishes are mostly stacked, and the street outside finally went quiet. Looking back through these ten pages, nothing extraordinary happened — just coffee, buses, warm bread, a late movie, and a few good conversations. Turns out that's more than enough."
                }
                onChange={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                editable={canEdit}
                multiline
                className="mt-2 font-handwriting text-[15.5px] leading-[1.34] text-[#49443D]"
              />

              <div className="mt-3 flex items-end justify-between gap-2">
                {showEphemera ? (
                  <span className="-rotate-[5deg] border-2 border-[#C77D67] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.12em] text-[#C77D67] opacity-80">
                    END OF VOL. 01 // DEC 2026
                  </span>
                ) : (
                  <span />
                )}
                <InlineText
                  value={ex("deSignOff", "— see you in vol. 02.")}
                  onChange={setEx("deSignOff")}
                  editable={canEdit}
                  className="font-handwriting text-[18px] text-[#49443D]"
                />
              </div>
            </div>

            {showEphemera && (
              <div
                className="ml-auto -mt-2 mr-2 w-fit -rotate-[2.5deg] px-3 py-1 shadow-sm"
                style={{ ...getPaperStyle("sage"), clipPath: TORN_SCRAP_B_CLIP }}
              >
                <InlineText
                  value={ex("deGoodnight", "goodnight, 11:58 pm")}
                  onChange={setEx("deGoodnight")}
                  editable={canEdit}
                  className="font-handwriting text-[13px] text-[#49443D]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
