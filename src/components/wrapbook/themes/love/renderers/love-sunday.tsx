"use client";

import type React from "react";
import { Check, ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  LOVE_SUNDAY_PAPERS,
  getLoveSundayLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const MED_STRIPES_STYLE: React.CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(90deg, #8EC9D8 0px, #8EC9D8 18px, #FFFFFF 18px, #FFFFFF 36px)",
};

const MED_CHECKER_STYLE: React.CSSProperties = {
  backgroundColor: "#FFFFFF",
  backgroundImage:
    "linear-gradient(45deg, #8EC9D8 25%, transparent 25%), linear-gradient(-45deg, #8EC9D8 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #8EC9D8 75%), linear-gradient(-45deg, transparent 75%, #8EC9D8 75%)",
  backgroundSize: "16px 16px",
  backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
};

function LemonBadgeSvg({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M24.5 7.5C20.5 3.5 13 4.5 8.5 9C4 13.5 3 21 7 25C11 29 18.5 28 23 23.5C27.5 19 28.5 11.5 24.5 7.5Z"
        fill="#FFFDF5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M24 7C25.5 5.5 27.5 5 29 5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M19 6C19 6 20.5 2.5 24 2C24 2 23.5 5.5 19 6Z"
        fill="#507D78"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function BeachUmbrellaSvg({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M10 34C10 20.7 19.8 10 32 10C44.2 10 54 20.7 54 34H10Z"
        fill="#F5D65E"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M22 34C22 20.7 26.5 10 32 10C37.5 10 42 20.7 42 34H22Z"
        fill="#E98D70"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line
        x1="32"
        y1="34"
        x2="32"
        y2="56"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M16 56C22 53 42 53 48 56"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function renderLoveSundayPageInner(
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

  const layout = getLoveSundayLayout(pg, pageIndex);
  const paperId = pg.extras?.losPaper || "auto";
  const paperMeta =
    LOVE_SUNDAY_PAPERS.find((p) => p.id === paperId) || LOVE_SUNDAY_PAPERS[0];
  const showStripes = pg.extras?.losShowStripes !== "false";
  const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-9";
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const customTitle =
    pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const defaultBg =
    layout === "los-golden"
      ? "#1D3532"
      : layout === "los-sunshine" ||
        layout === "los-littlethings" ||
        layout === "los-finale" ||
        layout === "los-filmroll"
      ? "#FFFFFF"
      : layout === "los-postcards"
      ? "#DCEEF3"
      : "#F5F0DF";

  const resolvedBg = paperId === "auto" ? defaultBg : paperMeta.bg;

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
    __placeholderLabel = "Chọn ảnh",
    extraClass = ""
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(e, slotIdx)}
        className={`group relative overflow-hidden bg-[#E7E3D2] ${sizeCls} ${extraClass} ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {photo ? (
          <>
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Love On Sunday ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(
                pg,
                photo.photoId
              )} transition duration-700 group-hover:scale-[1.03]`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-[#1D3532]/0 transition group-hover:bg-[#1D3532]/30">
                <span className="rounded-full bg-[#F5D65E] px-2.5 py-1 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#1D3532] opacity-0 transition group-hover:opacity-100">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#507D78]">
            <ImagePlus className="h-4 w-4 opacity-75" />
            <span className="font-mono-meta text-[8.5px] font-semibold uppercase tracking-[0.14em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // PAGE 01: LOVE ON SUNDAY (COVER)
  // =========================================================================
  if (layout === "los-cover") {
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#1D3532]"
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <div className="h-3.5 w-full shrink-0 border-b border-[#507D78]/20" style={MED_STRIPES_STYLE} />
        )}

        <div className={`flex flex-1 flex-col justify-between ${padCls}`}>
          <div className="flex items-center justify-between border-b border-[#507D78]/20 pb-2.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.2em] text-[#507D78]">
            <InlineText
              as="span"
              value={pg.extras?.losVol || "VOL. 04 · MEDITERRANEAN SUMMER"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "losVol", v)}
            />
            <span>NO. {numStr} / 14</span>
          </div>

          <div className="my-2 text-center">
            <InlineText
              as="div"
              value={pg.extras?.losKicker || "a sun-drenched love story"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "losKicker", v)}
              className="font-hand text-xl text-[#E98D70] -rotate-1"
            />
            <InlineText
              as="h1"
              value={customTitle || "LOVE ON SUNDAY"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`mt-0.5 font-pop-display font-extrabold uppercase tracking-tight text-[#1D3532] leading-[0.92] ${
                isSpreadHalf ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
              }`}
            />
            <InlineText
              as="div"
              value={
                pg.extras?.losSub01 ||
                "Seaside Afternoons · Lemon Trees · Little Everyday Adventures"
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "losSub01", v)}
              className="mt-1.5 font-mono-meta text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#507D78]"
            />
          </div>

          {/* Arched Hero Frame + Lemon Stamp */}
          <div className="relative mx-auto my-3 w-full max-w-[360px] flex-1 flex items-center justify-center">
            <div className="relative w-full rounded-t-[180px] rounded-b-[20px] border border-[#507D78]/20 bg-white p-2.5 shadow-md">
              {renderSlot(
                0,
                "aspect-[4/4.4] w-full rounded-t-[170px] rounded-b-[14px]",
                "Ảnh bìa mùa hè"
              )}
              <div className="absolute bottom-5 left-5 rounded-full border border-[#507D78]/20 bg-white/95 px-3.5 py-1 shadow-xs">
                <InlineText
                  as="span"
                  value={pg.extras?.losCoverPill || "wish every day felt like this ☀"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losCoverPill", v)}
                  className="font-hand text-sm text-[#1D3532]"
                />
              </div>
            </div>

            {showStripes && (
              <div className="pointer-events-none absolute -right-2 top-5 flex h-20 w-20 rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#1D3532] bg-[#F5D65E] p-2 text-center shadow-md">
                <LemonBadgeSvg className="h-5 w-5 text-[#1D3532]" />
                <span className="mt-0.5 font-mono-meta text-[6.5px] font-extrabold uppercase leading-tight text-[#1D3532]">
                  100% PURE
                  <br />
                  SUNSHINE
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#507D78]/20 pt-2.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#1D3532]">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#E98D70]" />
              CURATED FOR TWO
            </span>
            <InlineText
              as="span"
              value={
                pg.story || "“Good company, warm salt air & nowhere to rush.”"
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-headline text-xs font-normal italic normal-case tracking-normal text-[#507D78]"
            />
            <span>ISSUE 2026</span>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 02: YOU, ME & THE SUNSHINE (Sky Sidebar + Story Column)
  // =========================================================================
  if (layout === "los-sunshine") {
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#1D3532]"
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <>
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            />
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
            />
          </>
        )}

        <div className="grid flex-1 grid-cols-12">
          {/* Left Sky Sidebar */}
          <div className="col-span-5 flex flex-col justify-between border-r border-[#1D3532]/10 bg-[#8EC9D8] p-4 sm:p-6">
            <div>
              <span className="inline-block rounded-full bg-white px-2.5 py-0.5 font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#1D3532]">
                CHAPTER 01
              </span>
              <InlineText
                as="h2"
                value={customTitle || "YOU, ME & THE SUNSHINE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="mt-3 font-pop-display text-xl sm:text-2xl font-extrabold uppercase leading-[0.98] text-[#1D3532]"
              />
              <InlineText
                as="div"
                value={pg.extras?.losSub02 || "how our endless summer began"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "losSub02", v)}
                className="mt-1.5 font-hand text-base text-[#1D3532]/90"
              />
            </div>

            <div className="my-4 space-y-2.5">
              <div className="rounded-xl border border-[#1D3532]/10 bg-[#F5F0DF] p-3">
                <div className="font-mono-meta text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[#507D78]">
                  01 · FIRST MEETING
                </div>
                <InlineText
                  as="div"
                  value={pg.extras?.losFact1 || "Bàn góc nắng chiều tháng Bảy"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losFact1", v)}
                  className="mt-0.5 text-[11px] font-bold text-[#1D3532]"
                />
              </div>
              <div className="rounded-xl border border-[#1D3532]/10 bg-[#F5D65E] p-3">
                <div className="font-mono-meta text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[#1D3532]/75">
                  02 · FIRST DATE
                </div>
                <InlineText
                  as="div"
                  value={pg.extras?.losFact2 || "Đi bộ đến tận khi đèn đường bật sáng"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losFact2", v)}
                  className="mt-0.5 text-[11px] font-bold text-[#1D3532]"
                />
              </div>
              <div className="rounded-xl border border-[#1D3532]/10 bg-white p-3">
                <div className="font-mono-meta text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[#E98D70]">
                  03 · FIRST IMPRESSION
                </div>
                <InlineText
                  as="div"
                  value={pg.extras?.losFact3 || "Ấm áp tự nhiên & nụ cười rạng rỡ"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losFact3", v)}
                  className="mt-0.5 text-[11px] font-bold text-[#1D3532]"
                />
              </div>
            </div>

            <div className="font-mono-meta text-[8px] font-bold uppercase tracking-[0.18em] text-[#1D3532]/75">
              {numStr} / 14 · THE BEGINNING
            </div>
          </div>

          {/* Right Wide Story Column */}
          <div className="col-span-7 flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#507D78]/15 pb-2 font-mono-meta text-[8px] font-bold uppercase tracking-[0.18em] text-[#507D78]">
              <span>ORIGIN STORY</span>
              <span>SUNLIT ARCHIVE</span>
            </div>

            <div className="my-3 rounded-2xl border border-[#1D3532]/10 bg-[#F5F0DF] p-2 shadow-xs">
              {renderSlot(0, "aspect-[4/3] w-full rounded-xl", "Ảnh kỷ niệm đầu")}
              <div className="flex items-center justify-between px-1.5 pt-2">
                <InlineText
                  as="span"
                  value={pg.extras?.losCap02 || "the afternoon everything clicked"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losCap02", v)}
                  className="font-hand text-sm text-[#507D78]"
                />
                <span className="font-mono-meta text-[7.5px] font-bold uppercase tracking-wider text-[#E98D70]">
                  POSTCARD NO. {numStr}
                </span>
              </div>
            </div>

            <blockquote className="border-l-4 border-[#E98D70] pl-3.5 py-0.5">
              <InlineText
                as="div"
                value={
                  pg.extras?.losQuote02 ||
                  "“Suddenly, every ordinary afternoon had a golden glow.”"
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "losQuote02", v)}
                className="font-headline text-lg sm:text-xl italic leading-snug text-[#1D3532]"
              />
            </blockquote>

            <InlineText
              as="p"
              value={
                pg.story ||
                "Không có kế hoạch cầu kỳ nào cả—chỉ hai chiếc ghế dưới bóng râm, hai ly cà phê đá và cuộc trò chuyện kéo dài bất tận như một ngày Chủ nhật mùa hè không hồi kết."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="mt-2 text-xs leading-relaxed text-[#1D3532]/85"
            />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 03: COFFEE FOR TWO
  // =========================================================================
  if (layout === "los-coffee") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#1D3532]`}
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <>
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            />
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
            />
          </>
        )}

        <div className="grid grid-cols-12 items-start gap-4 sm:gap-6">
          <div className="col-span-12 sm:col-span-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#507D78] px-2.5 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.18em] text-white">
                MORNING RITUALS
              </span>
              <span className="font-mono-meta text-[8.5px] font-bold text-[#507D78]">
                {numStr} / 14
              </span>
            </div>
            <InlineText
              as="h2"
              value={customTitle || "COFFEE FOR TWO"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-pop-display text-3xl sm:text-4xl font-extrabold uppercase leading-[0.9] text-[#1D3532]"
            />
            <InlineText
              as="p"
              value={
                pg.story ||
                "Những sáng Chủ nhật chậm rãi, tiếng đá lách tách và chiếc bàn quen góc phố đầy nắng."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-xs leading-relaxed text-[#1D3532]/80"
            />

            <div className="space-y-2.5 rounded-2xl border border-[#507D78]/15 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#507D78]/15 pb-2">
                <span className="font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#507D78]">
                  OUR USUAL ORDERS
                </span>
                <span className="font-hand text-sm text-[#E98D70]">every Sunday 10am</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8EC9D8]/45 font-mono-meta text-[9px] font-bold">
                  01
                </span>
                <div>
                  <InlineText
                    as="div"
                    value={pg.extras?.losDrink1 || "Iced Oat Cortado"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "losDrink1", v)}
                    className="text-xs font-bold text-[#1D3532]"
                  />
                  <InlineText
                    as="div"
                    value={pg.extras?.losDrink1Sub || "Double shot, ít ngọt, luôn uống hết trước."}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "losDrink1Sub", v)}
                    className="text-[10.5px] text-[#1D3532]/70"
                  />
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5D65E] font-mono-meta text-[9px] font-bold">
                  02
                </span>
                <div>
                  <InlineText
                    as="div"
                    value={pg.extras?.losDrink2 || "Espresso Tonic + Lemon Twist"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "losDrink2", v)}
                    className="text-xs font-bold text-[#1D3532]"
                  />
                  <InlineText
                    as="div"
                    value={pg.extras?.losDrink2Sub || "Tươi mát vị chanh vàng kèm bánh sừng bò nóng."}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "losDrink2Sub", v)}
                    className="text-[10.5px] text-[#1D3532]/70"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="relative col-span-12 sm:col-span-6">
            <div className="rounded-3xl border border-[#507D78]/15 bg-white p-2.5 shadow-md">
              {renderSlot(0, "aspect-[3/3.9] w-full rounded-2xl", "Ảnh bàn cà phê sáng")}
            </div>
            <div className="absolute -bottom-3 -left-2 -rotate-2 rounded-full border border-[#1D3532] bg-[#F5D65E] px-3.5 py-1 shadow-xs">
              <InlineText
                as="span"
                value={pg.extras?.losCoffeePill || "table in the sun, please!"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "losCoffeePill", v)}
                className="font-hand text-sm text-[#1D3532]"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-[#507D78]/20 pt-3.5">
          {[
            { k: "losSpot1", tag: "SPOT 01", col: "text-[#E98D70]", bg: "bg-white/85", defT: "Bar del Sole", defD: "Ngồi ghế mây ngắm phố và trò chuyện." },
            { k: "losSpot2", tag: "SPOT 02", col: "text-[#507D78]", bg: "bg-white/85", defT: "Café Limone", defD: "Rợp bóng cây xanh, thơm mùi bơ và chanh." },
            { k: "losSpot3", tag: "ROUTINE", col: "text-[#1D3532]", bg: "bg-[#8EC9D8]/35", defT: "No Phones Rule", defD: "Chỉ có 2 ly cà phê và nhạc nhẹ buổi sáng." },
          ].map((s) => (
            <div key={s.k} className={`rounded-xl border border-[#507D78]/15 p-3 ${s.bg}`}>
              <div className={`font-mono-meta text-[7.5px] font-extrabold uppercase tracking-[0.16em] ${s.col}`}>
                {s.tag}
              </div>
              <InlineText
                as="div"
                value={pg.extras?.[s.k] || s.defT}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, s.k, v)}
                className="mt-0.5 text-xs font-bold text-[#1D3532]"
              />
              <InlineText
                as="div"
                value={pg.extras?.[`${s.k}D`] || s.defD}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, `${s.k}D`, v)}
                className="mt-0.5 text-[10px] leading-snug text-[#1D3532]/75"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 04: OUR KIND OF SUMMER (Sky Band + Umbrella + Dual Staggered Photos)
  // =========================================================================
  if (layout === "los-summer") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#1D3532]`}
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <>
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            />
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
            />
          </>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-[#8EC9D8]" />

        <div className="relative z-10 flex items-end justify-between gap-3">
          <div>
            <span className="inline-block rounded-full bg-white px-2.5 py-0.5 font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#1D3532]">
              {numStr} / 14 · FAVORITE EXPERIENCES
            </span>
            <InlineText
              as="h2"
              value={customTitle || "OUR KIND OF SUMMER"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-2 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.94] text-[#1D3532]"
            />
          </div>
          <div className="flex flex-col items-end">
            <BeachUmbrellaSvg className="h-10 w-10 text-[#1D3532]" />
            <InlineText
              as="span"
              value={pg.extras?.losSumNote || "salt in our hair, nowhere to be"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "losSumNote", v)}
              className="font-hand text-sm text-[#1D3532]"
            />
          </div>
        </div>

        <div className="relative z-10 my-4 grid grid-cols-2 items-start gap-4">
          <div className="rounded-2xl border border-[#1D3532]/10 bg-white p-2.5 shadow-md">
            {renderSlot(0, "aspect-square w-full rounded-xl", "Hoạt động mùa hè 1")}
            <div className="mt-2 flex items-center justify-between px-1">
              <div>
                <div className="font-mono-meta text-[7.5px] font-extrabold uppercase tracking-wider text-[#E98D70]">
                  ACTIVITY 01
                </div>
                <InlineText
                  as="div"
                  value={pg.extras?.losAct1 || "Coastal Scooter Detours"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losAct1", v)}
                  className="text-xs font-bold text-[#1D3532]"
                />
              </div>
              <span className="font-hand text-xs text-[#507D78]">wind &amp; sea</span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#1D3532]/10 bg-white p-2.5 shadow-md">
            {renderSlot(1, "aspect-square w-full rounded-xl", "Hoạt động mùa hè 2")}
            <div className="mt-2 flex items-center justify-between px-1">
              <div>
                <div className="font-mono-meta text-[7.5px] font-extrabold uppercase tracking-wider text-[#507D78]">
                  ACTIVITY 02
                </div>
                <InlineText
                  as="div"
                  value={pg.extras?.losAct2 || "All-Day Beach Lounging"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losAct2", v)}
                  className="text-xs font-bold text-[#1D3532]"
                />
              </div>
              <span className="font-hand text-xs text-[#E98D70]">towels &amp; lemons</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-4 gap-2 border-t border-[#507D78]/20 pt-3">
          {[
            { n: "01", k: "losTag1", bg: "bg-white", c: "text-[#E98D70]", def: "Cliffside Swims" },
            { n: "02", k: "losTag2", bg: "bg-[#F5D65E]", c: "text-[#1D3532]", def: "Open-Air Markets" },
            { n: "03", k: "losTag3", bg: "bg-white", c: "text-[#507D78]", def: "Golden Walks" },
            { n: "04", k: "losTag4", bg: "bg-white", c: "text-[#8EC9D8]", def: "Midnight Gelato" },
          ].map((t) => (
            <div key={t.k} className={`rounded-xl border border-[#1D3532]/10 p-2.5 ${t.bg}`}>
              <div className={`font-mono-meta text-[8px] font-extrabold ${t.c}`}>{t.n}</div>
              <InlineText
                as="div"
                value={pg.extras?.[t.k] || t.def}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, t.k, v)}
                className="mt-0.5 text-[10.5px] font-bold text-[#1D3532]"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 05: LITTLE THINGS, BIG LOVE (2x3 Colorful Grid)
  // =========================================================================
  if (layout === "los-littlethings") {
    const cards = [
      { idx: 1, tag: "MORNING", bg: "bg-[#F5F0DF] border-[#507D78]/15", badge: "bg-[#E98D70] text-white", tagCol: "text-[#507D78]", dark: false, defT: "Chừa miếng ngon nhất", defD: "Không cần nói, bạn luôn đẩy góc bánh giòn nhất sang đĩa của mình." },
      { idx: 2, tag: "STREETS", bg: "bg-[#8EC9D8]/25 border-[#8EC9D8]/45", badge: "bg-[#1D3532] text-white", tagCol: "text-[#1D3532]", dark: false, defT: "Đổi bên vỉa hè", defD: "Tự động bước ra phía ngoài mỗi khi có xe chạy ngang qua." },
      { idx: 3, tag: "SOUNDTRACK", bg: "bg-[#F5D65E]/70 border-[#1D3532]/10", badge: "bg-white text-[#1D3532]", tagCol: "text-[#1D3532]", dark: false, defT: "Chia sẻ tai nghe", defD: "Chỉ định nghe thêm một bài mà thành cả playlist mùa hè trên tàu." },
      { idx: 4, tag: "HABIT", bg: "bg-[#F5F0DF] border-[#507D78]/15", badge: "bg-[#507D78] text-white", tagCol: "text-[#507D78]", dark: false, defT: "Nhớ mang kính râm", defD: "Luôn bỏ sẵn một chiếc dự phòng trong túi vì biết mình hay quên." },
      { idx: 5, tag: "LAUGHTER", bg: "bg-white border-2 border-[#E98D70]/45", badge: "bg-[#E98D70] text-white", tagCol: "text-[#E98D70]", dark: false, defT: "Ánh mắt hiểu ý", defD: "Chỉ cần liếc nhau một cái giữa quán đông là hiểu ngay cùng một câu đùa." },
      { idx: 6, tag: "ALWAYS", bg: "bg-[#507D78] border-[#507D78] text-white", badge: "bg-[#F5D65E] text-[#1D3532]", tagCol: "text-[#F5D65E]", dark: true, defT: "“Về tới nhà nhắn nha”", defD: "Dù đã qua cả trăm ngày Chủ nhật, bạn vẫn luôn lo cho từng chặng nhỏ." },
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#1D3532]`}
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <>
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            />
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
            />
          </>
        )}

        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#507D78]/20 pb-3.5">
          <div>
            <div className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.2em] text-[#507D78]">
              {numStr} / 14 · EVERYDAY DETAILS
            </div>
            <InlineText
              as="h2"
              value={customTitle || "LITTLE THINGS, BIG LOVE."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-1 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.94] text-[#1D3532]"
            />
          </div>
          <InlineText
            as="div"
            value={pg.extras?.losNote05 || "“a hundred tiny gestures”"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "losNote05", v)}
            className="font-hand text-base text-[#507D78]"
          />
        </div>

        <div className="my-3.5 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
          {cards.map((c) => {
            const tKey = `losLtT${c.idx}`;
            const dKey = `losLtD${c.idx}`;
            return (
              <div key={c.idx} className={`flex flex-col justify-between rounded-2xl border p-3.5 ${c.bg}`}>
                <div className="flex items-center justify-between">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full font-mono-meta text-[10px] font-extrabold ${c.badge}`}>
                    0{c.idx}
                  </span>
                  <span className={`font-mono-meta text-[8px] font-bold uppercase tracking-[0.16em] ${c.tagCol}`}>
                    {c.tag}
                  </span>
                </div>
                <div className="mt-2.5">
                  <InlineText
                    as="div"
                    value={pg.extras?.[tKey] || c.defT}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, tKey, v)}
                    className={`text-sm font-bold ${c.dark ? "text-white" : "text-[#1D3532]"}`}
                  />
                  <InlineText
                    as="p"
                    value={pg.extras?.[dKey] || c.defD}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, dKey, v)}
                    className={`mt-1 text-[11px] leading-relaxed ${
                      c.dark ? "text-white/85" : "text-[#1D3532]/75"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-[#507D78]/20 pt-2.5">
          <InlineText
            as="span"
            value={
              pg.story || "“Small kindnesses, repeated every day, become a whole life.”"
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="font-headline text-xs italic text-[#1D3532]"
          />
          <span className="font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#507D78]">
            LOVE ON SUNDAY
          </span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 06: TAKE ME ANYWHERE (Panoramic Coastal Photo + Visited vs Next Map)
  // =========================================================================
  if (layout === "los-anywhere") {
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#1D3532]"
        style={{ backgroundColor: resolvedBg }}
      >
        <div className={`flex flex-1 flex-col justify-between ${padCls}`}>
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.2em] text-[#E98D70]">
                {numStr} / 14 · TRAVEL JOURNAL
              </div>
              <InlineText
                as="h2"
                value={customTitle || "TAKE ME ANYWHERE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="mt-0.5 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.94] text-[#1D3532]"
              />
            </div>
            <div className="rounded-xl border border-[#507D78]/20 bg-white px-3 py-1.5 text-right">
              <div className="font-mono-meta text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[#507D78]">
                AIRMAIL POSTCARD
              </div>
              <div className="font-hand text-sm text-[#E98D70]">pack light, stay late</div>
            </div>
          </div>

          <div className="relative my-3 rounded-2xl border border-[#1D3532]/10 bg-white p-2 shadow-sm">
            {renderSlot(0, "aspect-[16/8.5] w-full rounded-xl", "Ảnh toàn cảnh chuyến đi")}
            <span className="pointer-events-none absolute right-4 top-4 rotate-2 rounded-full bg-[#E98D70] px-3 py-1 font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.16em] text-white shadow-xs">
              POSTCARD FROM THE COAST
            </span>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#507D78]/15 bg-white p-4">
              <div className="mb-2.5 flex items-center justify-between border-b border-[#507D78]/15 pb-1.5">
                <span className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#507D78]">
                  PLACES WE’VE BEEN
                </span>
                <span className="h-2 w-2 rounded-full bg-[#507D78]" />
              </div>
              <div className="space-y-2.5">
                {[
                  { idx: 1, defP: "Amalfi & Ravello", defD: "Vườn chanh & bậc đá nhìn ra biển", defT: "Aug ’24" },
                  { idx: 2, defP: "Mallorca Cove", defD: "Nước trong vắt & đạp xe ven vịnh", defT: "Jun ’25" },
                  { idx: 3, defP: "Nice Promenade", defD: "Ghế xanh hướng vịnh ngắm hoàng hôn", defT: "Sep ’25" },
                ].map((tr) => (
                  <div key={tr.idx} className="flex items-start justify-between gap-2 border-b border-[#F5F0DF] pb-2 last:border-0 last:pb-0">
                    <div>
                      <InlineText
                        as="div"
                        value={pg.extras?.[`losVisP${tr.idx}`] || tr.defP}
                        canEdit={canEdit}
                        onCommit={(v) => updatePageExtra(pageIndex, `losVisP${tr.idx}`, v)}
                        className="text-xs font-bold text-[#1D3532]"
                      />
                      <InlineText
                        as="div"
                        value={pg.extras?.[`losVisD${tr.idx}`] || tr.defD}
                        canEdit={canEdit}
                        onCommit={(v) => updatePageExtra(pageIndex, `losVisD${tr.idx}`, v)}
                        className="text-[10px] text-[#1D3532]/70"
                      />
                    </div>
                    <InlineText
                      as="span"
                      value={pg.extras?.[`losVisT${tr.idx}`] || tr.defT}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, `losVisT${tr.idx}`, v)}
                      className="shrink-0 font-hand text-sm text-[#E98D70]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#1D3532]/10 bg-[#8EC9D8]/30 p-4">
              <div>
                <div className="mb-2.5 flex items-center justify-between border-b border-[#1D3532]/15 pb-1.5">
                  <span className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#1D3532]">
                    NEXT ON OUR MAP
                  </span>
                  <span className="h-2 w-2 rounded-full border border-[#1D3532] bg-[#F5D65E]" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { idx: 1, c: "01 · GREECE", col: "text-[#E98D70]", bg: "bg-white", def: "Milos Island" },
                    { idx: 2, c: "02 · SPAIN", col: "text-[#1D3532]", bg: "bg-[#F5D65E]", def: "Menorca" },
                    { idx: 3, c: "03 · PORTUGAL", col: "text-[#507D78]", bg: "bg-white", def: "Comporta" },
                    { idx: 4, c: "04 · ITALY", col: "text-[#E98D70]", bg: "bg-white", def: "Lake Como" },
                  ].map((d) => (
                    <div key={d.idx} className={`rounded-xl border border-[#1D3532]/10 p-2.5 ${d.bg}`}>
                      <div className={`font-mono-meta text-[7px] font-extrabold uppercase ${d.col}`}>
                        {d.c}
                      </div>
                      <InlineText
                        as="div"
                        value={pg.extras?.[`losDream${d.idx}`] || d.def}
                        canEdit={canEdit}
                        onCommit={(v) => updatePageExtra(pageIndex, `losDream${d.idx}`, v)}
                        className="mt-0.5 text-xs font-bold text-[#1D3532]"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <InlineText
                as="div"
                value={pg.story || "“Anywhere is my favorite place with you.”"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="mt-2 font-headline text-xs italic text-[#1D3532]"
              />
            </div>
          </div>
        </div>

        {showStripes && (
          <div className="h-3.5 w-full shrink-0 border-t border-[#507D78]/20" style={MED_STRIPES_STYLE} />
        )}
      </div>
    );
  }

  // =========================================================================
  // PAGE 07: SWEET LIKE YOU (Lemon Band + Checker + Menu & Arch Gelato Photo)
  // =========================================================================
  if (layout === "los-sweet") {
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#1D3532]"
        style={{ backgroundColor: resolvedBg }}
      >
        <div>
          <div className="bg-[#F5D65E] px-6 py-4 sm:px-8">
            <div className="flex items-end justify-between gap-2">
              <div>
                <div className="font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#1D3532]/75">
                  {numStr} / 14 · FAVORITE THINGS
                </div>
                <InlineText
                  as="h2"
                  value={customTitle || "SWEET LIKE YOU"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  className="mt-0.5 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.92] text-[#1D3532]"
                />
              </div>
              <span className="font-hand text-lg text-[#1D3532]">two scoops, always</span>
            </div>
          </div>
          {showStripes && (
            <div className="h-3 w-full border-y border-[#1D3532]/15" style={MED_CHECKER_STYLE} />
          )}
        </div>

        <div className={`grid flex-1 grid-cols-12 gap-4 sm:gap-6 ${padCls}`}>
          <div className="col-span-12 sm:col-span-6 flex flex-col justify-between gap-3">
            <div className="rounded-2xl border border-[#1D3532]/10 bg-white p-4 shadow-xs">
              <div className="mb-2.5 font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#E98D70]">
                OUR SUMMER MENU
              </div>
              <div className="space-y-2">
                {[
                  { idx: 1, defM: "Lemon & Pistachio Gelato", defS: "shared cone" },
                  { idx: 2, defM: "Wood-Fired Margherita", defS: "extra basil" },
                  { idx: 3, defM: "Fresh White Peaches", defS: "from the market" },
                ].map((m) => (
                  <div key={m.idx} className="flex items-baseline justify-between gap-2 border-b border-[#F5F0DF] pb-1.5 last:border-0 last:pb-0">
                    <InlineText
                      as="span"
                      value={pg.extras?.[`losMenu${m.idx}`] || m.defM}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, `losMenu${m.idx}`, v)}
                      className="text-xs font-bold text-[#1D3532]"
                    />
                    <span className="font-hand text-xs text-[#507D78]">{m.defS}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#1D3532]/10 bg-[#8EC9D8]/30 p-4">
              <div className="mb-2 font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#1D3532]">
                CUTE NICKNAMES
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { k: "losNick1", cls: "bg-white text-[#1D3532] border border-[#1D3532]/10", def: "Sunshine" },
                  { k: "losNick2", cls: "bg-[#F5D65E] text-[#1D3532] border border-[#1D3532]/10", def: "Limoncello" },
                  { k: "losNick3", cls: "bg-white text-[#1D3532] border border-[#1D3532]/10", def: "Captain" },
                  { k: "losNick4", cls: "bg-[#E98D70] text-white", def: "My Favorite" },
                ].map((n) => (
                  <InlineText
                    key={n.k}
                    as="span"
                    value={pg.extras?.[n.k] || n.def}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, n.k, v)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${n.cls}`}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#507D78] p-4 text-white">
              <div className="mb-1.5 font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#F5D65E]">
                INSIDE JOKES
              </div>
              <InlineText
                as="p"
                value={
                  pg.story ||
                  "“Rẽ trái khi bản đồ bảo rẽ phải—và tình cờ tìm thấy góc biển đẹp nhất thị trấn.”"
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-headline text-sm italic leading-snug text-white"
              />
            </div>
          </div>

          <div className="col-span-12 sm:col-span-6 flex flex-col">
            <div className="flex flex-1 flex-col rounded-t-[150px] rounded-b-[24px] border border-[#1D3532]/10 bg-white p-2.5 shadow-md">
              {renderSlot(
                0,
                "min-h-[260px] flex-1 w-full rounded-t-[140px] rounded-b-[16px]",
                "Ảnh kem & đồ ngọt"
              )}
              <div className="flex items-center justify-between px-2 pt-2.5">
                <InlineText
                  as="span"
                  value={pg.extras?.losGelatoCap || "taste of endless July"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losGelatoCap", v)}
                  className="font-hand text-base text-[#E98D70]"
                />
                <span className="font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#507D78]">
                  GELATERIA {numStr}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 08: GOLDEN HOUR WITH YOU (Full-Bleed Cinematic Sunset)
  // =========================================================================
  if (layout === "los-golden") {
    const pid = pg.photoIds?.[0];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(e, 0)}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden bg-[#1D3532] ${padCls} text-white ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {showStripes && (
          <>
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            />
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
            />
          </>
        )}

        {photo && (
          <img
            src={photo.imageUrl}
            alt={photo.caption || "Golden Hour"}
            crossOrigin="anonymous"
            className={`absolute inset-0 h-full w-full object-cover ${getPhotoFocalClass(
              pg,
              photo.photoId
            )}`}
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1D3532]/65 via-[#1D3532]/15 to-[#1D3532]/80" />

        <div className="relative z-10" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.2em] text-[#F5D65E]">
            <span>{numStr} / 14 · CINEMATIC MEMORIES</span>
            <InlineText
              as="span"
              value={pg.date || "19:42 · MEDITERRANEAN SEA"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
            />
          </div>
          <InlineText
            as="h2"
            value={customTitle || "GOLDEN HOUR WITH YOU."}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className="mt-3 font-pop-display text-3xl sm:text-5xl font-extrabold uppercase leading-[0.9] text-white"
          />
          {!photo && canEdit && (
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 font-mono-meta text-[9px] uppercase tracking-wider text-white/90">
              <ImagePlus className="h-3.5 w-3.5" />
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </div>
          )}
        </div>

        <div className="relative z-10 space-y-3" onClick={(e) => e.stopPropagation()}>
          <InlineText
            as="p"
            value={
              pg.story ||
              "“Bầu trời chuyển sang sắc san hô và vàng óng, và trong khoảnh khắc ấy cả bờ biển chỉ thuộc về hai đứa mình.”"
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="max-w-lg font-headline text-lg sm:text-xl italic leading-snug text-white"
          />
          <div className="flex flex-wrap items-center gap-2">
            {[
              { k: "losPill1", cls: "bg-[#F5F0DF] text-[#1D3532]", def: "WARM SEA BREEZE" },
              { k: "losPill2", cls: "bg-[#E98D70] text-white", def: "SALT ON OUR SKIN" },
              { k: "losPill3", cls: "bg-[#F5D65E] text-[#1D3532]", def: "NO FILTER NEEDED" },
            ].map((p) => (
              <InlineText
                key={p.k}
                as="span"
                value={pg.extras?.[p.k] || p.def}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, p.k, v)}
                className={`rounded-full px-3.5 py-1.5 font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.14em] ${p.cls}`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 09: THINGS WE SHOULD DO (Interactive 8-Item Bucket List)
  // =========================================================================
  if (layout === "los-bucket") {
    const items = [
      { idx: 1, tag: "01 · SUMMER", col: "text-[#E98D70]", defChk: true, defT: "Thuê chiếc thuyền gỗ nhỏ đi dạo vịnh", defD: "Mang theo bánh mì, đào tươi và thả neo ở vịnh nước xanh." },
      { idx: 2, tag: "02 · FOOD", col: "text-[#507D78]", defChk: true, defT: "Cùng học làm mì Ý thủ công", defD: "Bột mì khắp bàn, rượu vang ngon và bữa tối Chủ nhật." },
      { idx: 3, tag: "03 · TRAVEL", col: "text-[#E98D70]", defChk: false, defT: "Đón bình minh trên boong phà", defD: "Cà phê sáng sớm khi những hòn đảo dần hiện ra phía chân trời." },
      { idx: 4, tag: "04 · PHOTO", col: "text-[#507D78]", defChk: true, defT: "Chụp hết một cuộn máy ảnh dùng 1 lần", defD: "27 tấm ảnh ngẫu hứng trong một chuyến đi cuối tuần." },
      { idx: 5, tag: "05 · OUTDOORS", col: "text-[#E98D70]", defChk: false, defT: "Xem phim ngoài trời dưới bầu trời sao", defD: "Trải chăn linen, gió đêm ấm và một bộ phim kinh điển." },
      { idx: 6, tag: "06 · SUNDAY", col: "text-[#507D78]", defChk: false, defT: "Picnic giữa vườn chanh vàng", defD: "Bóng mát hương chanh, nước chanh mát lạnh và không lịch trình." },
      { idx: 7, tag: "07 · MUSIC", col: "text-[#E98D70]", defChk: false, defT: "Nghe nhạc jazz sống bên bờ biển", defD: "Đèn lồng ấm áp và điệu nhảy chậm trên sân thượng." },
      { idx: 8, tag: "08 · ALWAYS", col: "text-[#1D3532]", defChk: false, highlight: true, defT: "Có một căn nhà với ban công đầy nắng", defD: "Hai chiếc ghế, chậu ô-liu và cà phê mỗi sáng." },
    ];

    const isChecked = (idx: number, defVal: boolean) => {
      const raw = pg.extras?.[`losChk${idx}`];
      if (raw === "true") return true;
      if (raw === "false") return false;
      return defVal;
    };
    const checkedCount = items.filter((it) => isChecked(it.idx, it.defChk)).length;

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#1D3532]`}
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <>
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            />
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
            />
          </>
        )}

        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#507D78]/20 pb-3.5">
          <div>
            <div className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.2em] text-[#507D78]">
              {numStr} / 14 · VISUAL BUCKET LIST
            </div>
            <InlineText
              as="h2"
              value={customTitle || "THINGS WE SHOULD DO"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-1 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.94] text-[#1D3532]"
            />
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="rounded-full bg-[#507D78] px-3 py-1 font-mono-meta text-[9px] font-extrabold uppercase tracking-[0.16em] text-white">
              {checkedCount} / 8 CHECKED
            </span>
            <span className="font-hand text-sm text-[#1D3532]/75">bấm ô tròn để đánh dấu!</span>
          </div>
        </div>

        <div className="my-3.5 grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
          {items.map((it) => {
            const chk = isChecked(it.idx, it.defChk);
            return (
              <div
                key={it.idx}
                className={`flex items-start gap-2.5 rounded-2xl border p-3 shadow-xs transition ${
                  it.highlight
                    ? "border-[#1D3532]/15 bg-[#F5D65E]/65"
                    : "border-[#507D78]/20 bg-white"
                }`}
              >
                <button
                  type="button"
                  disabled={!canEdit}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!canEdit) return;
                    updatePageExtra(pageIndex, `losChk${it.idx}`, chk ? "false" : "true");
                  }}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                    chk
                      ? "border-[#507D78] bg-[#507D78] text-white"
                      : "border-[#507D78] bg-transparent text-transparent"
                  } ${canEdit ? "cursor-pointer" : "cursor-default"}`}
                >
                  <Check className="h-3 w-3" />
                </button>
                <div className={`min-w-0 flex-1 ${chk ? "opacity-60" : ""}`}>
                  <div className={`font-mono-meta text-[7.5px] font-extrabold uppercase tracking-[0.16em] ${it.col}`}>
                    {it.tag}
                  </div>
                  <InlineText
                    as="div"
                    value={pg.extras?.[`losBkT${it.idx}`] || it.defT}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, `losBkT${it.idx}`, v)}
                    className={`mt-0.5 text-xs font-bold text-[#1D3532] ${chk ? "line-through" : ""}`}
                  />
                  <InlineText
                    as="div"
                    value={pg.extras?.[`losBkD${it.idx}`] || it.defD}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, `losBkD${it.idx}`, v)}
                    className="mt-0.5 text-[10px] leading-snug text-[#1D3532]/75"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-[#507D78]/20 pt-2.5">
          <span className="font-hand text-base text-[#507D78]">so many Sundays left to fill</span>
          <span className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#1D3532]">
            CHAPTER {numStr}
          </span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 10: SEE YOU NEXT SUNDAY (Minimal Closing Page)
  // =========================================================================
  if (layout === "los-finale") {
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#1D3532]"
        style={{ backgroundColor: resolvedBg }}
      >
        <div className={`flex flex-1 flex-col items-center justify-between text-center ${padCls}`}>
          <div className="flex w-full items-center justify-between font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.2em] text-[#507D78]">
            <span>LOVE ON SUNDAY</span>
            <span>{numStr} / 14 · FINALE</span>
          </div>

          <div className="my-4 w-full max-w-[440px] rounded-[24px] border border-[#507D78]/15 bg-[#F5F0DF] p-3 shadow-sm">
            {renderSlot(0, "aspect-[4/3] w-full rounded-[16px]", "Ảnh sân hiên mùa hè")}
          </div>

          <div className="max-w-md space-y-2">
            <InlineText
              as="div"
              value={pg.extras?.losFinKicker || "SEE YOU NEXT SUNDAY"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "losFinKicker", v)}
              className="font-mono-meta text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#E98D70]"
            />
            <InlineText
              as="h2"
              value={customTitle || "“Every day feels better with you.”"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-headline text-2xl sm:text-4xl italic leading-tight text-[#1D3532]"
            />
            <InlineText
              as="div"
              value={pg.story || "here’s to endless sunny afternoons together"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-hand text-lg text-[#507D78]"
            />
          </div>

          <div className="flex w-full items-center justify-between border-t border-[#507D78]/20 pt-2.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.18em] text-[#1D3532]/70">
            <span>WRAPPED WITH SUNSHINE</span>
            <span>VOL. 04 · MEDITERRANEAN SUMMER</span>
          </div>
        </div>

        {showStripes && (
          <div className="h-3.5 w-full shrink-0 border-t border-[#507D78]/20" style={MED_STRIPES_STYLE} />
        )}
      </div>
    );
  }

  // =========================================================================
  // PAGE 11: SUN-DRENCHED GALLERY (4-Photo Asymmetric Grid)
  // =========================================================================
  if (layout === "los-gallery") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#1D3532]`}
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <>
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            />
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
            />
          </>
        )}

        <div className="flex items-end justify-between border-b border-[#507D78]/20 pb-3">
          <div>
            <div className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.2em] text-[#E98D70]">
              {numStr} / 14 · PHOTO ARCHIVE
            </div>
            <InlineText
              as="h2"
              value={customTitle || "SUN-DRENCHED GALLERY"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-0.5 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.94] text-[#1D3532]"
            />
          </div>
          <span className="font-hand text-base text-[#1D3532]/80">four frames of pure summer</span>
        </div>

        <div className="my-3.5 grid flex-1 grid-cols-12 gap-3">
          <div className="col-span-5 flex flex-col rounded-2xl border border-[#507D78]/15 bg-white p-2 shadow-xs">
            {renderSlot(0, "min-h-[220px] flex-1 w-full rounded-xl", "Ảnh dọc 1")}
            <div className="mt-2 flex items-center justify-between px-1">
              <InlineText
                as="span"
                value={pg.extras?.losGal1 || "Morning Fruit Market"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "losGal1", v)}
                className="text-[11px] font-bold text-[#1D3532]"
              />
              <span className="font-hand text-xs text-[#E98D70]">09:30 am</span>
            </div>
          </div>

          <div className="col-span-7 flex flex-col gap-3">
            <div className="flex flex-1 flex-col rounded-2xl border border-[#507D78]/15 bg-white p-2 shadow-xs">
              {renderSlot(1, "aspect-[16/10] w-full flex-1 rounded-xl", "Ảnh ngang 2")}
              <div className="mt-2 flex items-center justify-between px-1">
                <InlineText
                  as="span"
                  value={pg.extras?.losGal2 || "Out on the Open Bay"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losGal2", v)}
                  className="text-[11px] font-bold text-[#1D3532]"
                />
                <span className="font-hand text-xs text-[#507D78]">salt &amp; sunshine</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#507D78]/15 bg-white p-2 shadow-xs">
                {renderSlot(2, "aspect-square w-full rounded-xl", "Ảnh vuông 3")}
                <InlineText
                  as="div"
                  value={pg.extras?.losGal3 || "Side-Street Bicycles"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losGal3", v)}
                  className="mt-1.5 px-0.5 text-[10.5px] font-bold text-[#1D3532]"
                />
              </div>
              <div className="rounded-2xl border border-[#507D78]/15 bg-white p-2 shadow-xs">
                {renderSlot(3, "aspect-square w-full rounded-xl", "Ảnh vuông 4")}
                <InlineText
                  as="div"
                  value={pg.extras?.losGal4 || "Midday Swim Stop"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "losGal4", v)}
                  className="mt-1.5 px-0.5 text-[10.5px] font-bold text-[#1D3532]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#507D78]/20 pt-2.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#507D78]">
          <span>35MM COASTAL ROLL</span>
          <InlineText
            as="span"
            value={pg.story || "“Every corner looked like a postcard.”"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="font-headline text-xs font-normal italic normal-case tracking-normal text-[#1D3532]"
          />
          <span>FRAME 01–04</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 12: POSTCARDS FROM THE COAST (3-Column Coastal Triptych)
  // =========================================================================
  if (layout === "los-postcards") {
    const cards = [
      { idx: 0, bg: "bg-white", shift: "", col: "text-[#E98D70]", defT: "Whitewashed Steps", defD: "Leo lên bậc đá trắng đón gió biển." },
      { idx: 1, bg: "bg-[#F5D65E]", shift: "sm:translate-y-2.5", col: "text-[#1D3532]", defT: "Five O’Clock Spritz", defD: "Ly nước mát lạnh và câu chuyện chiều muộn." },
      { idx: 2, bg: "bg-white", shift: "", col: "text-[#507D78]", defT: "Striped Umbrellas", defD: "Hàng ghế thứ ba ngay cạnh bờ sóng xanh." },
    ];
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#1D3532]"
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <div className="h-3.5 w-full shrink-0 border-b border-[#507D78]/20" style={MED_STRIPES_STYLE} />
        )}

        <div className={`flex flex-1 flex-col justify-between ${padCls}`}>
          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="inline-block rounded-full bg-white px-2.5 py-0.5 font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#1D3532]">
                {numStr} / 14 · COASTAL TRIPTYCH
              </span>
              <InlineText
                as="h2"
                value={customTitle || "POSTCARDS FROM THE COAST"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="mt-1.5 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.94] text-[#1D3532]"
              />
            </div>
            <span className="font-hand text-base text-[#1D3532]">wish you were here</span>
          </div>

          <div className="my-4 grid flex-1 grid-cols-3 gap-3">
            {cards.map((c) => (
              <div
                key={c.idx}
                className={`flex flex-col rounded-2xl border border-[#1D3532]/10 p-2 shadow-md ${c.bg} ${c.shift}`}
              >
                {renderSlot(c.idx, "min-h-[190px] flex-1 w-full rounded-xl", `Bưu thiếp 0${c.idx + 1}`)}
                <div className="px-1 pt-2.5">
                  <div className={`font-mono-meta text-[7.5px] font-extrabold uppercase tracking-[0.16em] ${c.col}`}>
                    POSTCARD 0{c.idx + 1}
                  </div>
                  <InlineText
                    as="div"
                    value={pg.extras?.[`losPcT${c.idx + 1}`] || c.defT}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, `losPcT${c.idx + 1}`, v)}
                    className="mt-0.5 text-xs font-bold text-[#1D3532]"
                  />
                  <InlineText
                    as="div"
                    value={pg.extras?.[`losPcD${c.idx + 1}`] || c.defD}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, `losPcD${c.idx + 1}`, v)}
                    className="mt-0.5 text-[10px] leading-snug text-[#1D3532]/75"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#1D3532]/10 bg-white px-4 py-2.5">
            <InlineText
              as="span"
              value={pg.story || "“Three little snapshots we’ll keep forever.”"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-headline text-sm italic text-[#1D3532]"
            />
            <span className="font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#507D78]">
              MEDITERRANEAN EDITION
            </span>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 13: LATE AFTERNOON FILM ROLL (3 Horizontal Cinema Frames)
  // =========================================================================
  if (layout === "los-filmroll") {
    const frames = [
      { idx: 0, frame: "FRAME 14A", rev: false, bg: "bg-[#F5F0DF] border-[#507D78]/15", col: "text-[#E98D70]", handCol: "text-[#507D78]", defT: "Picked Along the Walk", defD: "Những quả chanh tươi và hoa dại dọc lối về từ vịnh nhỏ.", defH: "warmest light of the day" },
      { idx: 1, frame: "FRAME 15A", rev: true, bg: "bg-[#8EC9D8]/25 border-[#1D3532]/10", col: "text-[#1D3532]", handCol: "text-[#E98D70]", defT: "Seawall Dinner", defD: "Pizza nóng hổi ngay bên bờ kè đá khi mặt biển ánh bạc.", defH: "best seat in town" },
      { idx: 2, frame: "FRAME 16A", rev: false, bg: "bg-[#F5F0DF] border-[#507D78]/15", col: "text-[#507D78]", handCol: "text-[#E98D70]", defT: "Poolside Quiet", defD: "Hai mươi trang sách, nước chanh lạnh và bóng dừa đung đưa.", defH: "zero urgency" },
    ];
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#1D3532]`}
        style={{ backgroundColor: resolvedBg }}
      >
        {showStripes && (
          <>
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            />
            <div
              aria-hidden="true"
              style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(80,125,120,0.28) 0 6px, transparent 6px 14px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5"
            />
          </>
        )}

        <div className="flex items-end justify-between border-b border-[#507D78]/20 pb-3">
          <div>
            <div className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.2em] text-[#507D78]">
              {numStr} / 14 · 35MM FILM ROLL
            </div>
            <InlineText
              as="h2"
              value={customTitle || "LATE AFTERNOON FILM ROLL"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-0.5 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.94] text-[#1D3532]"
            />
          </div>
          <span className="rounded-full border border-[#1D3532]/15 bg-[#F5D65E] px-3 py-1 font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#1D3532]">
            KODAK GOLD 200
          </span>
        </div>

        <div className="my-3.5 flex flex-1 flex-col justify-center gap-3">
          {frames.map((fr) => (
            <div key={fr.idx} className={`grid grid-cols-12 items-center gap-3 rounded-2xl border p-2.5 ${fr.bg}`}>
              <div className={`col-span-7 ${fr.rev ? "order-2" : "order-1"}`}>
                {renderSlot(fr.idx, "aspect-[16/9.5] w-full rounded-xl", `Khung phim ${fr.idx + 1}`)}
              </div>
              <div className={`col-span-5 space-y-1 px-1.5 ${fr.rev ? "order-1" : "order-2"}`}>
                <div className={`font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] ${fr.col}`}>
                  {fr.frame}
                </div>
                <InlineText
                  as="div"
                  value={pg.extras?.[`losFrT${fr.idx + 1}`] || fr.defT}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, `losFrT${fr.idx + 1}`, v)}
                  className="text-sm font-bold leading-tight text-[#1D3532]"
                />
                <InlineText
                  as="p"
                  value={pg.extras?.[`losFrD${fr.idx + 1}`] || fr.defD}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, `losFrD${fr.idx + 1}`, v)}
                  className="text-[10.5px] leading-snug text-[#1D3532]/75"
                />
                <div className={`font-hand text-sm ${fr.handCol}`}>{fr.defH}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#507D78]/20 pt-2.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#1D3532]/70">
          <span>DEVELOPED IN SUMMER</span>
          <span>NO RETAKES · JUST REAL MOMENTS</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 14: SUMMER CONTACT SHEET (8-Photo 4x2 Archive Grid)
  // =========================================================================
  const contactLabels = [
    "01 · Promenade",
    "02 · First Table",
    "03 · Iced Lattes",
    "04 · Scooter Ride",
    "05 · Wooden Boat",
    "06 · Spritz Hour",
    "07 · Seawall Pizza",
    "08 · Golden Hour",
  ];

  return (
    <div
      className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#1D3532]"
      style={{ backgroundColor: resolvedBg }}
    >
      <div className={`flex flex-1 flex-col justify-between ${padCls}`}>
        <div className="flex items-end justify-between border-b border-[#507D78]/20 pb-3">
          <div>
            <div className="font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.2em] text-[#E98D70]">
              {numStr} / 14 · FULL ALBUM INDEX
            </div>
            <InlineText
              as="h2"
              value={customTitle || "OUR ENDLESS CONTACT SHEET"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-0.5 font-pop-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.94] text-[#1D3532]"
            />
          </div>
          <span className="font-hand text-base text-[#1D3532]">all our favorite frames</span>
        </div>

        <div className="my-3.5 grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4">
          {contactLabels.map((defLabel, idx) => (
            <div
              key={idx}
              className="flex flex-col rounded-xl border border-[#1D3532]/10 bg-white p-1.5 shadow-xs"
            >
              {renderSlot(idx, "aspect-[4/4.3] w-full flex-1 rounded-lg", `Ảnh 0${idx + 1}`)}
              <InlineText
                as="div"
                value={pg.extras?.[`losCs${idx + 1}`] || defLabel}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, `losCs${idx + 1}`, v)}
                className="mt-1.5 px-0.5 text-[9.5px] font-bold text-[#1D3532]/85"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#507D78] px-5 py-3.5 text-white">
          <div>
            <div className="font-mono-meta text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#F5D65E]">
              LOVE ON SUNDAY · 14 PAGES
            </div>
            <InlineText
              as="div"
              value={pg.story || "“More photos, more Sundays, more of us.”"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="mt-0.5 font-headline text-base italic text-white"
            />
          </div>
          <span className="rounded-full bg-[#F5D65E] px-3.5 py-1.5 font-mono-meta text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1D3532]">
            ENDLESS SUMMER
          </span>
        </div>
      </div>

      {showStripes && (
        <div className="h-3.5 w-full shrink-0 border-t border-[#507D78]/20" style={MED_STRIPES_STYLE} />
      )}
    </div>
  );
}
