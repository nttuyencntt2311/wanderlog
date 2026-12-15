"use client";

import type React from "react";
import { Check, Heart, ImagePlus, MapPin, Music, Sparkles } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  LOVE_STORY_PAPERS,
  getLoveStoryLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

function PressedFloralCorner({
  className = "",
  color = "#803D50",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 108C26 84 52 54 96 18"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M42 74C30 68 24 58 26 48C36 52 44 60 46 70"
        stroke={color}
        strokeWidth="1.1"
        fill="#F4C8D2"
        fillOpacity="0.35"
      />
      <path
        d="M60 54C72 56 84 50 90 40C78 38 66 42 60 52"
        stroke={color}
        strokeWidth="1.1"
        fill="#D99AA8"
        fillOpacity="0.28"
      />
      <circle cx="96" cy="18" r="5" fill="#F4C8D2" fillOpacity="0.65" stroke={color} strokeWidth="0.9" />
      <circle cx="88" cy="24" r="3" fill="#D99AA8" fillOpacity="0.55" />
      <circle cx="28" cy="92" r="2.5" fill={color} opacity="0.35" />
    </svg>
  );
}

function WashiStrip({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none h-4 w-20 shadow-xs ${className}`}
      style={{
        backgroundColor: "rgba(244, 200, 210, 0.78)",
        borderTop: "1px dashed rgba(128, 61, 80, 0.25)",
        borderBottom: "1px dashed rgba(128, 61, 80, 0.25)",
      }}
    />
  );
}

export function renderLoveStoryPageInner(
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

  const layout = getLoveStoryLayout(pg, pageIndex);
  const paperId = pg.extras?.lsPaper || "cream";
  const paperMeta =
    LOVE_STORY_PAPERS.find((p) => p.id === paperId) || LOVE_STORY_PAPERS[0];
  const showDecor = pg.extras?.lsShowDecor !== "false";
  const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-10";
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const customTitle =
    pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const isDark = paperId === "burgundy";
  const bgColor = paperMeta.bg;

  const inkPrimary = isDark ? "text-[#FFF8F0]" : "text-[#3D272E]";
  const inkBurgundy = isDark ? "text-[#F4C8D2]" : "text-[#803D50]";
  const inkSoft = isDark ? "text-[#F4C8D2]/80" : "text-[#5E453C]";
  const borderRose = isDark ? "border-[#F4C8D2]/28" : "border-[#D99AA8]/45";
  const cardSurface = isDark
    ? "bg-[#FFF8F0]/10 border-[#F4C8D2]/25"
    : "bg-white/85 border-[#D99AA8]/35";
  const cardBlush = isDark
    ? "bg-[#F4C8D2]/14 border-[#F4C8D2]/30"
    : "bg-[#F4C8D2]/30 border-[#D99AA8]/40";

  const watercolorBg: React.CSSProperties = isDark
    ? {
        backgroundColor: bgColor,
        backgroundImage:
          "radial-gradient(circle at 12% 14%, rgba(244, 200, 210, 0.14) 0%, transparent 45%), radial-gradient(circle at 88% 86%, rgba(217, 154, 168, 0.14) 0%, transparent 48%)",
      }
    : {
        backgroundColor: bgColor,
        backgroundImage:
          "radial-gradient(circle at 10% 10%, rgba(244, 200, 210, 0.36) 0%, transparent 42%), radial-gradient(circle at 90% 90%, rgba(217, 154, 168, 0.28) 0%, transparent 46%)",
      };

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
        className={`group relative overflow-hidden ${
          isDark ? "bg-[#3A1923]" : "bg-[#F6E8EC]"
        } ${sizeCls} ${extraClass} ${canEdit ? "cursor-pointer" : ""}`}
      >
        {photo ? (
          <>
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Our Love Story ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(
                pg,
                photo.photoId
              )} transition duration-700 group-hover:scale-[1.03]`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-[#3D272E]/0 transition group-hover:bg-[#3D272E]/30">
                <span className="rounded-full border border-[#F4C8D2] bg-[#803D50]/90 px-2.5 py-1 font-mono-meta text-[8.5px] uppercase tracking-[0.14em] text-[#FFF8F0] opacity-0 transition group-hover:opacity-100">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#803D50]/70">
            <ImagePlus className="h-4 w-4 opacity-75" />
            <span className="font-mono-meta text-[8.5px] uppercase tracking-[0.14em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderFooter = (label: string) => (
    <div
      className={`mt-4 flex items-center justify-between border-t pt-2.5 font-mono-meta text-[8.5px] uppercase tracking-[0.16em] ${borderRose} ${inkSoft}`}
    >
      <span>OUR LOVE STORY · {label}</span>
      <span>PAGE {numStr}</span>
    </div>
  );

  // =========================================================================
  // PAGE 01: COVER — OUR LOVE STORY
  // =========================================================================
  if (layout === "ls-cover") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        {showDecor && (
          <>
            <PressedFloralCorner
              className="absolute -right-2 -top-2 h-28 w-28 opacity-80"
              color={isDark ? "#F4C8D2" : "#803D50"}
            />
            <PressedFloralCorner
              className="absolute -bottom-3 -left-3 h-24 w-24 rotate-180 opacity-65"
              color={isDark ? "#F4C8D2" : "#803D50"}
            />
          </>
        )}

        <div className="relative z-10 flex flex-col items-center text-center">
          <InlineText
            as="div"
            value={pg.extras?.lsVol || "Volume I · Since Forever"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsVol", v)}
            className={`font-hand text-lg ${inkBurgundy}`}
          />
          <InlineText
            as="h1"
            value={customTitle || "Our Love Story"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline ${
              isSpreadHalf ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            } font-normal tracking-tight ${inkPrimary}`}
          />
          <div className="mt-2 flex items-center gap-2">
            <span className={`h-px w-10 ${isDark ? "bg-[#F4C8D2]/40" : "bg-[#D99AA8]"}`} />
            <Heart className={`h-3 w-3 fill-current ${inkBurgundy}`} />
            <span className={`h-px w-10 ${isDark ? "bg-[#F4C8D2]/40" : "bg-[#D99AA8]"}`} />
          </div>
        </div>

        {/* Center tilted Polaroid couple frame */}
        <div className="relative z-10 mx-auto my-4 w-full max-w-[300px]">
          <div className="relative -rotate-1 rounded-[4px] border border-[#D99AA8]/45 bg-[#FFFDFB] p-3 pb-10 shadow-md transition duration-500 hover:rotate-0">
            {showDecor && (
              <WashiStrip className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2" />
            )}
            {renderSlot(0, "aspect-[4/4.3] w-full rounded-[2px]", "Ảnh bìa đôi ta")}
            <div className="mt-3 text-center">
              <InlineText
                as="div"
                value={pg.date || "Est. October 14, 2022"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
                className="font-hand text-base text-[#803D50]"
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <InlineText
            as="div"
            value={pg.extras?.lsCouple || `${authorName || "Minh"} & An`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsCouple", v)}
            className={`font-headline text-xl tracking-wide ${inkBurgundy}`}
          />
          <InlineText
            as="p"
            value={
              pg.story ||
              "“Every chapter with you is my favorite place to return to.”"
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className={`mt-1 max-w-sm font-headline text-xs italic leading-relaxed ${inkSoft}`}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 02: THE DAY WE MET
  // =========================================================================
  if (layout === "ls-met") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <InlineText
              as="div"
              value={pg.extras?.lsChapter || "CHAPTER 01 · THE BEGINNING"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "lsChapter", v)}
              className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${inkBurgundy}`}
            />
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono-meta text-[8.5px] uppercase tracking-wider ${cardBlush} ${inkBurgundy}`}
            >
              <InlineText
                as="span"
                value={pg.date || "14 · 10 · 2022"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
              />
            </span>
          </div>
          <InlineText
            as="h2"
            value={customTitle || "The Day We Met"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1.5 font-headline ${
              isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
            } font-normal ${inkPrimary}`}
          />
        </div>

        <div className="my-3.5 space-y-3.5">
          <div className="relative rounded-xl border border-[#D99AA8]/40 bg-[#FFFDFB] p-2 shadow-xs">
            {showDecor && (
              <WashiStrip className="absolute -right-2 -top-2 rotate-12" />
            )}
            {renderSlot(0, "aspect-[16/10] w-full rounded-lg", "Ảnh ngày đầu gặp nhau")}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className={`rounded-xl border p-3 ${cardSurface}`}>
              <div className={`font-mono-meta text-[8.5px] uppercase tracking-[0.16em] ${inkBurgundy}`}>
                WHERE &amp; WHEN
              </div>
              <InlineText
                as="div"
                value={pg.location || "Quán cà phê góc phố chiều mưa nhẹ"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
                className={`mt-1 text-xs leading-relaxed ${inkPrimary}`}
              />
            </div>
            <div className={`rounded-xl border p-3 ${cardBlush}`}>
              <div className={`font-mono-meta text-[8.5px] uppercase tracking-[0.16em] ${inkBurgundy}`}>
                FIRST THOUGHT
              </div>
              <InlineText
                as="div"
                value={
                  pg.extras?.lsFirstThought ||
                  "“Sao nụ cười này lại thấy quen đến lạ lùng thế nhỉ?”"
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "lsFirstThought", v)}
                className={`mt-1 font-headline text-xs italic leading-relaxed ${inkPrimary}`}
              />
            </div>
          </div>

          <div className={`rounded-xl border p-3.5 ${cardSurface}`}>
            <div className={`font-mono-meta text-[8.5px] uppercase tracking-[0.16em] ${inkBurgundy}`}>
              HOW OUR STORY STARTED
            </div>
            <InlineText
              as="p"
              value={
                pg.story ||
                "Một buổi chiều tình cờ trú mưa dưới mái hiên nhỏ, câu chuyện bắt đầu từ ly trà ấm và kéo dài mãi đến khi đèn đường bật sáng."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className={`mt-1.5 text-xs leading-relaxed ${inkSoft}`}
            />
          </div>
        </div>

        {renderFooter("THE BEGINNING")}
      </div>
    );
  }

  // =========================================================================
  // PAGE 03: OUR FIRST DATE (Asymmetric 3 photos + Keepsake Ticket)
  // =========================================================================
  if (layout === "ls-firstdate") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        {showDecor && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3 w-12 -rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3 w-12 rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#803D50]/25" />
          </>
        )}

        <div>
          <InlineText
            as="div"
            value={pg.extras?.lsSub03 || "CHAPTER 02 · BUTTERFLIES & LAUGHTER"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsSub03", v)}
            className={`font-mono-meta text-[9px] uppercase tracking-[0.18em] ${inkBurgundy}`}
          />
          <InlineText
            as="h2"
            value={customTitle || "Our First Date"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline ${
              isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
            } font-normal ${inkPrimary}`}
          />
        </div>

        <div className="my-3.5 space-y-3">
          {/* Asymmetric 3-photo grid */}
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-7 rounded-xl border border-[#D99AA8]/40 bg-[#FFFDFB] p-1.5 shadow-xs">
              {renderSlot(0, "aspect-[4/3.6] w-full rounded-lg", "Ảnh chính buổi hẹn")}
            </div>
            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="flex-1 rounded-xl border border-[#D99AA8]/40 bg-[#FFFDFB] p-1.5 shadow-xs">
                {renderSlot(1, "h-full min-h-[82px] w-full rounded-lg", "Ảnh nhỏ 1")}
              </div>
              <div className="flex-1 rounded-xl border border-[#D99AA8]/40 bg-[#FFFDFB] p-1.5 shadow-xs">
                {renderSlot(2, "h-full min-h-[82px] w-full rounded-lg", "Ảnh nhỏ 2")}
              </div>
            </div>
          </div>

          {/* Details + Keepsake Ticket */}
          <div className="grid grid-cols-12 gap-2.5">
            <div className={`col-span-7 space-y-2 rounded-xl border p-3 ${cardSurface}`}>
              <div>
                <div className={`font-mono-meta text-[8px] uppercase tracking-[0.16em] ${inkBurgundy}`}>
                  DATE &amp; LOCATION
                </div>
                <InlineText
                  as="div"
                  value={pg.location || "Rạp chiếu phim cũ & tiệm kem bơ cuối tuần"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
                  className={`mt-0.5 text-[11.5px] font-medium ${inkPrimary}`}
                />
              </div>
              <div>
                <div className={`font-mono-meta text-[8px] uppercase tracking-[0.16em] ${inkBurgundy}`}>
                  WHAT WE DID
                </div>
                <InlineText
                  as="div"
                  value={
                    pg.extras?.lsDateDid ||
                    "Xem bộ phim tình cảm cổ điển, đi bộ dọc bờ sông và cười không ngừng."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "lsDateDid", v)}
                  className={`mt-0.5 text-[11px] leading-relaxed ${inkSoft}`}
                />
              </div>
              <div>
                <div className={`font-mono-meta text-[8px] uppercase tracking-[0.16em] ${inkBurgundy}`}>
                  FIRST IMPRESSIONS
                </div>
                <InlineText
                  as="div"
                  value={
                    pg.story || "Ấm áp, tinh tế và khiến thời gian trôi nhanh hơn bao giờ hết."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className={`mt-0.5 text-[11px] italic leading-relaxed ${inkSoft}`}
                />
              </div>
            </div>

            {/* Dashed Keepsake Ticket */}
            <div
              className={`col-span-5 flex flex-col justify-between rounded-xl border-2 border-dashed p-3 ${cardBlush}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`font-mono-meta text-[8px] font-bold uppercase tracking-[0.16em] ${inkBurgundy}`}>
                    KEEPSAKE TICKET
                  </span>
                  <Heart className={`h-3 w-3 ${inkBurgundy}`} />
                </div>
                <div className={`my-2 border-t border-dashed ${borderRose}`} />
                <InlineText
                  as="div"
                  value={pg.extras?.lsTicketTitle || "ADMIT TWO · DATE #01"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "lsTicketTitle", v)}
                  className={`font-headline text-sm font-semibold ${inkPrimary}`}
                />
                <InlineText
                  as="div"
                  value={pg.date || "Sat, Oct 22 · 19:30"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
                  className={`mt-1 font-mono-meta text-[9px] ${inkSoft}`}
                />
              </div>
              <div className={`mt-2 border-t border-dashed pt-2 ${borderRose}`}>
                <InlineText
                  as="div"
                  value={pg.extras?.lsTicketSeat || "ROW ♥ · SEAT 01–02"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "lsTicketSeat", v)}
                  className={`font-mono-meta text-[8.5px] uppercase tracking-wider ${inkBurgundy}`}
                />
              </div>
            </div>
          </div>
        </div>

        {renderFooter("FIRST DATE")}
      </div>
    );
  }

  // =========================================================================
  // PAGE 04: LITTLE THINGS I LOVE ABOUT YOU (10 Numbered Love Notes)
  // =========================================================================
  if (layout === "ls-reasons") {
    const defaultReasons = [
      "Cách bạn luôn nhớ rõ món nước mình thích nhất.",
      "Ánh mắt lấp lánh mỗi khi kể về điều bạn say mê.",
      "Cái nắm tay thật chặt mỗi lần qua đường đông.",
      "Sự kiên nhẫn lắng nghe những câu chuyện vụn vặt cuối ngày.",
      "Nụ cười rạng rỡ khiến mọi mệt mỏi đều tan biến.",
      "Những tin nhắn chúc ngủ ngon chưa bao giờ thiếu.",
      "Cách bạn chụp ảnh mình thật tự nhiên và dịu dàng.",
      "Sự ấm áp bạn mang đến cho cả những ngày mưa gió.",
      "Những kế hoạch nhỏ bé nhưng đầy ắp niềm vui cho cuối tuần.",
      "Vì ở bên bạn, mình luôn được là chính mình.",
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        {showDecor && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3 w-12 -rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3 w-12 rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#803D50]/25" />
          </>
        )}

        <div className="text-center">
          <InlineText
            as="div"
            value={pg.extras?.lsSub04 || "LOVE NOTES · 10 REASONS"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsSub04", v)}
            className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${inkBurgundy}`}
          />
          <InlineText
            as="h2"
            value={customTitle || "Little Things I Love About You"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline ${
              isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
            } font-normal ${inkPrimary}`}
          />
        </div>

        <div className="my-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {defaultReasons.map((fallback, idx) => {
            const key = `lsReason${idx + 1}`;
            const num = String(idx + 1).padStart(2, "0");
            const alt = idx % 2 === 1;
            return (
              <div
                key={key}
                className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 ${
                  alt ? cardBlush : cardSurface
                }`}
              >
                <span className={`font-headline text-base font-semibold leading-none ${inkBurgundy}`}>
                  {num}
                </span>
                <InlineText
                  as="div"
                  value={pg.extras?.[key] || fallback}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, key, v)}
                  className={`flex-1 text-[11px] leading-snug ${inkPrimary}`}
                />
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <InlineText
            as="div"
            value={
              pg.story || "And a thousand more little reasons growing every single day ♥"
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className={`font-hand text-base ${inkBurgundy}`}
          />
          {renderFooter("LOVE NOTES")}
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 05: MOMENTS I NEVER WANT TO FORGET (2x2 Staggered Polaroid Archive)
  // =========================================================================
  if (layout === "ls-memories") {
    const slots = [
      { idx: 0, rot: "-rotate-1", tape: true, defCap: "Hoàng hôn bên biển" },
      { idx: 1, rot: "rotate-1", tape: true, defCap: "Chiều cà phê phố cổ" },
      { idx: 2, rot: "rotate-1", tape: false, defCap: "Đêm pháo hoa đầu năm" },
      { idx: 3, rot: "-rotate-1", tape: false, defCap: "Chuyến đi ngẫu hứng" },
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        <div className="text-center">
          <InlineText
            as="div"
            value={pg.extras?.lsSub05 || "POLAROID ARCHIVE · FAVORITE FRAMES"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsSub05", v)}
            className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${inkBurgundy}`}
          />
          <InlineText
            as="h2"
            value={customTitle || "Moments I Never Want to Forget"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline ${
              isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
            } font-normal ${inkPrimary}`}
          />
        </div>

        <div className="my-4 grid grid-cols-2 gap-3.5 sm:gap-4">
          {slots.map((s) => {
            const capKey = `lsMemCap${s.idx + 1}`;
            return (
              <div
                key={s.idx}
                className={`relative rounded-[4px] border border-[#D99AA8]/45 bg-[#FFFDFB] p-2 pb-5 shadow-sm transition duration-300 hover:rotate-0 ${s.rot}`}
              >
                {showDecor && s.tape && (
                  <WashiStrip className="absolute -top-2 left-1/2 h-3.5 w-14 -translate-x-1/2" />
                )}
                {renderSlot(s.idx, "aspect-[4/3.3] w-full rounded-[2px]", `Khoảnh khắc ${s.idx + 1}`)}
                <InlineText
                  as="div"
                  value={pg.extras?.[capKey] || s.defCap}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, capKey, v)}
                  className="mt-2 text-center font-hand text-sm text-[#803D50]"
                />
              </div>
            );
          })}
        </div>

        <div>
          <div className={`rounded-xl border px-3.5 py-2.5 text-center ${cardBlush}`}>
            <InlineText
              as="p"
              value={
                pg.story ||
                "Những khung hình nhỏ bé nhưng gói trọn cả một bầu trời thương nhớ của hai đứa mình."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className={`font-headline text-xs italic leading-relaxed ${inkPrimary}`}
            />
          </div>
          {renderFooter("MEMORY ARCHIVE")}
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 06: PLACES THAT FEEL LIKE US (4 Horizontal Place Cards)
  // =========================================================================
  if (layout === "ls-places") {
    const places = [
      {
        idx: 0,
        defName: "QUÁN CÀ PHÊ GÓC PHỐ",
        defNote: "Nơi hai đứa luôn chọn bàn cạnh cửa sổ mỗi sáng cuối tuần.",
      },
      {
        idx: 1,
        defName: "BỜ BIỂN HOÀNG HÔN",
        defNote: "Chuyến đi xa đầu tiên cùng nhau, nghe tiếng sóng đến tận tối muộn.",
      },
      {
        idx: 2,
        defName: "HIỆU SÁCH CŨ TRUNG TÂM",
        defNote: "Cả buổi chiều lặng lẽ chọn sách và trao nhau những mẩu giấy note.",
      },
      {
        idx: 3,
        defName: "CON ĐƯỜNG RỢP BÓNG CÂY",
        defNote: "Đoạn đường đi bộ quen thuộc mỗi tối sau khi ăn tối cùng nhau.",
      },
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        {showDecor && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3 w-12 -rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3 w-12 rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#803D50]/25" />
          </>
        )}

        <div>
          <InlineText
            as="div"
            value={pg.extras?.lsSub06 || "OUR ROMANTIC MAP"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsSub06", v)}
            className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${inkBurgundy}`}
          />
          <InlineText
            as="h2"
            value={customTitle || "Places That Feel Like Us"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline ${
              isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
            } font-normal ${inkPrimary}`}
          />
        </div>

        <div className="my-3.5 space-y-2.5">
          {places.map((pl) => {
            const nameKey = `lsPlaceName${pl.idx + 1}`;
            const noteKey = `lsPlaceNote${pl.idx + 1}`;
            return (
              <div
                key={pl.idx}
                className={`grid grid-cols-12 items-center gap-3 rounded-xl border p-2 ${cardSurface}`}
              >
                <div className="col-span-4">
                  {renderSlot(pl.idx, "aspect-[4/3] w-full rounded-lg", `Địa điểm 0${pl.idx + 1}`)}
                </div>
                <div className="col-span-8 pr-1">
                  <div className="flex items-center gap-1.5">
                    <MapPin className={`h-3 w-3 shrink-0 ${inkBurgundy}`} />
                    <InlineText
                      as="div"
                      value={pg.extras?.[nameKey] || pl.defName}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, nameKey, v)}
                      className={`font-mono-meta text-[9.5px] font-semibold uppercase tracking-[0.14em] ${inkBurgundy}`}
                    />
                  </div>
                  <InlineText
                    as="p"
                    value={pg.extras?.[noteKey] || pl.defNote}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, noteKey, v)}
                    className={`mt-1 text-[11px] leading-relaxed ${inkSoft}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {renderFooter("OUR PLACES")}
      </div>
    );
  }

  // =========================================================================
  // PAGE 07: SONGS THAT REMIND ME OF YOU (Mixtape Soundtrack)
  // =========================================================================
  if (layout === "ls-playlist") {
    const tracks = [
      { idx: 1, title: "Lover — Taylor Swift", note: "Bài hát phát lúc mình đi dạo tối đầu tiên", dur: "3:41" },
      { idx: 2, title: "La Vie En Rose — Édith Piaf", note: "Giai điệu nhẹ nhàng cho bữa tối nến ấm", dur: "3:27" },
      { idx: 3, title: "Ánh Nắng Của Anh — Đức Phúc", note: "Khúc nhạc hay ngân nga trên những chuyến xe", dur: "4:24" },
      { idx: 4, title: "Beyond — Leon Bridges", note: "Bản tình ca mỗi sáng Chủ nhật pha cà phê", dur: "4:00" },
      { idx: 5, title: "Có Em Chờ — MIN ft. Mr A", note: "Nhớ những chiều tan làm đợi nhau trước cổng", dur: "3:52" },
      { idx: 6, title: "Perfect — Ed Sheeran", note: "Bản nhạc dành riêng cho những điệu nhảy chậm", dur: "4:23" },
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        {showDecor && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3 w-12 -rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3 w-12 rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#803D50]/25" />
          </>
        )}

        <div>
          <InlineText
            as="div"
            value={pg.extras?.lsSub07 || "SIDE A · OUR SOUNDTRACK"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsSub07", v)}
            className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${inkBurgundy}`}
          />
          <InlineText
            as="h2"
            value={customTitle || "Songs That Remind Me of You"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline ${
              isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
            } font-normal ${inkPrimary}`}
          />
        </div>

        <div className="my-3.5 space-y-3">
          {/* Vintage Burgundy Player Banner */}
          <div className="rounded-2xl bg-[#803D50] p-4 text-[#FFF8F0] shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4C8D2]/20 text-[#F4C8D2]">
                  <Music className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono-meta text-[8px] uppercase tracking-[0.2em] text-[#F4C8D2]">
                    NOW PLAYING · MIXTAPE VOL. 01
                  </div>
                  <InlineText
                    as="div"
                    value={pg.extras?.lsMixTitle || "Late Night Drives & Rainy Mornings"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "lsMixTitle", v)}
                    className="font-headline text-base text-[#FFF8F0]"
                  />
                </div>
              </div>
              <Heart className="h-4 w-4 fill-[#F4C8D2] text-[#F4C8D2]" />
            </div>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#FFF8F0]/20">
              <div className="h-full w-2/3 rounded-full bg-[#F4C8D2]" />
            </div>
          </div>

          {/* 6 Numbered Song Rows */}
          <div className={`divide-y rounded-2xl border ${borderRose} ${cardSurface}`}>
            {tracks.map((tr) => {
              const tKey = `lsSongT${tr.idx}`;
              const nKey = `lsSongN${tr.idx}`;
              const dKey = `lsSongD${tr.idx}`;
              return (
                <div key={tr.idx} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <div className="flex min-w-0 flex-1 items-start gap-2.5">
                    <span className={`font-mono-meta text-[10px] font-bold ${inkBurgundy}`}>
                      0{tr.idx}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <InlineText
                        as="div"
                        value={pg.extras?.[tKey] || tr.title}
                        canEdit={canEdit}
                        onCommit={(v) => updatePageExtra(pageIndex, tKey, v)}
                        className={`text-xs font-semibold ${inkPrimary}`}
                      />
                      <InlineText
                        as="div"
                        value={pg.extras?.[nKey] || tr.note}
                        canEdit={canEdit}
                        onCommit={(v) => updatePageExtra(pageIndex, nKey, v)}
                        className={`text-[10.5px] italic ${inkSoft}`}
                      />
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <InlineText
                      as="span"
                      value={pg.extras?.[dKey] || tr.dur}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, dKey, v)}
                      className={`font-mono-meta text-[9.5px] ${inkSoft}`}
                    />
                    <Heart className={`h-3 w-3 ${inkBurgundy} opacity-75`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {renderFooter("OUR PLAYLIST")}
      </div>
    );
  }

  // =========================================================================
  // PAGE 08: THINGS WE ALWAYS DO (6 Interactive Tradition Cards)
  // =========================================================================
  if (layout === "ls-traditions") {
    const traditions = [
      { idx: 1, tag: "SUNDAY", title: "Cà phê sáng Chủ nhật", desc: "Cùng nhau pha một bình pour-over và nghe nhạc nhẹ suốt buổi sáng." },
      { idx: 2, tag: "EVENING", title: "Đi dạo sau bữa tối", desc: "Tản bộ quanh khu phố, kể nhau nghe đủ chuyện vui buồn trong ngày." },
      { idx: 3, tag: "TRAVEL", title: "Giữ lại vé & bưu thiếp", desc: "Mỗi chuyến đi đều chọn một tấm bưu thiếp viết tay cất vào hộp kỷ niệm." },
      { idx: 4, tag: "MOVIE NIGHT", title: "Đêm phim thứ Sáu", desc: "Tắt đèn, chuẩn bị bắp rang và xem lại những bộ phim kinh điển." },
      { idx: 5, tag: "CELEBRATION", title: "Ảnh chụp mỗi kỷ niệm", desc: "Luôn chụp một tấm ảnh đôi vào đúng ngày kỷ niệm hàng năm." },
      { idx: 6, tag: "EVERYDAY", title: "Lời chúc trước khi ngủ", desc: "Dù bận rộn đến đâu cũng không quên gửi nhau một lời chúc dịu dàng." },
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        {showDecor && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3 w-12 -rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3 w-12 rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#803D50]/25" />
          </>
        )}

        <div>
          <InlineText
            as="div"
            value={pg.extras?.lsSub08 || "OUR RITUALS · LITTLE TRADITIONS"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsSub08", v)}
            className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${inkBurgundy}`}
          />
          <InlineText
            as="h2"
            value={customTitle || "Things We Always Do"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline ${
              isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
            } font-normal ${inkPrimary}`}
          />
        </div>

        <div className="my-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {traditions.map((tr) => {
            const chkKey = `lsChk${tr.idx}`;
            const tagKey = `lsTrTag${tr.idx}`;
            const titKey = `lsTrTit${tr.idx}`;
            const dscKey = `lsTrDsc${tr.idx}`;
            const checked = pg.extras?.[chkKey] !== "false";
            const alt = tr.idx % 2 === 0;
            return (
              <div
                key={tr.idx}
                className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                  alt ? cardBlush : cardSurface
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <InlineText
                    as="span"
                    value={pg.extras?.[tagKey] || tr.tag}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, tagKey, v)}
                    className={`rounded-full border px-2 py-0.5 font-mono-meta text-[8px] uppercase tracking-[0.14em] ${borderRose} ${inkBurgundy}`}
                  />
                  <button
                    type="button"
                    disabled={!canEdit}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!canEdit) return;
                      updatePageExtra(pageIndex, chkKey, checked ? "false" : "true");
                    }}
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition ${
                      checked
                        ? "border-[#803D50] bg-[#803D50] text-[#FFF8F0]"
                        : "border-[#D99AA8] bg-transparent text-transparent"
                    } ${canEdit ? "cursor-pointer" : "cursor-default"}`}
                    title={checked ? "Đánh dấu chưa hoàn thành" : "Đánh dấu thói quen"}
                  >
                    <Check className="h-3 w-3" />
                  </button>
                </div>
                <div className="mt-2.5">
                  <InlineText
                    as="div"
                    value={pg.extras?.[titKey] || tr.title}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, titKey, v)}
                    className={`font-headline text-base font-medium ${inkPrimary}`}
                  />
                  <InlineText
                    as="p"
                    value={pg.extras?.[dscKey] || tr.desc}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, dscKey, v)}
                    className={`mt-1 text-[11px] leading-relaxed ${inkSoft}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {renderFooter("OUR TRADITIONS")}
      </div>
    );
  }

  // =========================================================================
  // PAGE 09: A LETTER TO MY FAVORITE PERSON (Lined Stationery + LOVE POST)
  // =========================================================================
  if (layout === "ls-letter") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between ${padCls} ${inkPrimary}`}
        style={watercolorBg}
      >
        {showDecor && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3 w-12 -rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3 w-12 rotate-6 bg-[#E6B8C2]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#803D50]/25" />
          </>
        )}

        <div className="flex items-start justify-between gap-3">
          <div>
            <InlineText
              as="div"
              value={pg.extras?.lsSub09 || "HANDWRITTEN NOTE · FROM MY HEART"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "lsSub09", v)}
              className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${inkBurgundy}`}
            />
            <InlineText
              as="h2"
              value={customTitle || "A Letter to My Favorite Person"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`mt-1 font-headline ${
                isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
              } font-normal ${inkPrimary}`}
            />
          </div>

          {/* Dashed LOVE POST Postage Stamp */}
          <div
            className={`flex shrink-0 flex-col items-center justify-center rounded-md border-2 border-dashed px-2.5 py-2 text-center ${cardBlush}`}
          >
            <Heart className={`h-3.5 w-3.5 fill-current ${inkBurgundy}`} />
            <span className={`mt-0.5 font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.16em] ${inkBurgundy}`}>
              LOVE POST
            </span>
            <span className={`font-mono-meta text-[7px] ${inkSoft}`}>AIR MAIL</span>
          </div>
        </div>

        {/* Lined Stationery Writing Box */}
        <div
          className={`my-4 flex-1 rounded-2xl border p-5 sm:p-6 ${cardSurface}`}
          style={{
            backgroundImage: isDark
              ? "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(244, 200, 210, 0.16) 31px, rgba(244, 200, 210, 0.16) 32px)"
              : "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(217, 154, 168, 0.32) 31px, rgba(217, 154, 168, 0.32) 32px)",
          }}
        >
          <InlineText
            as="div"
            value={pg.extras?.lsLetterSalute || "Gửi người thương của mình,"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsLetterSalute", v)}
            className={`font-hand text-xl leading-[32px] ${inkBurgundy}`}
          />
          <InlineText
            as="p"
            value={
              pg.story ||
              "Cảm ơn bạn vì đã bước vào cuộc sống của mình một cách thật dịu dàng. Nhờ có bạn, những ngày bình thường nhất cũng trở thành kỷ niệm đáng nhớ. Mong rằng chúng ta sẽ còn đi qua thật nhiều mùa nắng, mùa mưa và viết tiếp cuốn sổ này thật dày nhé."
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className={`mt-2 font-hand text-lg leading-[32px] ${inkPrimary}`}
          />

          <div className="mt-8 text-right">
            <InlineText
              as="div"
              value={pg.extras?.lsLetterSign || "Always, yours. ♥"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "lsLetterSign", v)}
              className={`font-hand text-xl ${inkBurgundy}`}
            />
            <InlineText
              as="div"
              value={pg.date || "Written with love"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
              className={`font-mono-meta text-[9px] uppercase tracking-[0.16em] ${inkSoft}`}
            />
          </div>
        </div>

        {renderFooter("LOVE LETTER")}
      </div>
    );
  }

  // =========================================================================
  // PAGE 10: TO MANY MORE MEMORIES (Closing Page)
  // =========================================================================
  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
      style={watercolorBg}
    >
      {showDecor && (
        <PressedFloralCorner
          className="absolute -right-3 -top-3 h-28 w-28 opacity-75"
          color={isDark ? "#F4C8D2" : "#803D50"}
        />
      )}

      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-1.5">
          <Sparkles className={`h-3 w-3 ${inkBurgundy}`} />
          <InlineText
            as="span"
            value={pg.extras?.lsSub10 || "EPILOGUE · FOREVER TO GO"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "lsSub10", v)}
            className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${inkBurgundy}`}
          />
        </div>
        <InlineText
          as="h2"
          value={customTitle || "To Many More Memories"}
          canEdit={canEdit}
          onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
          className={`mt-1.5 font-headline ${
            isSpreadHalf ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
          } font-normal ${inkPrimary}`}
        />
        <InlineText
          as="div"
          value={pg.extras?.lsClosingSub || "“Our story is still being written.”"}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "lsClosingSub", v)}
          className={`mt-1 font-headline text-sm italic ${inkSoft}`}
        />
      </div>

      {/* Centered large 4:3 framed couple photo */}
      <div className="relative z-10 mx-auto my-4 w-full max-w-[440px]">
        <div className="relative rounded-2xl border border-[#D99AA8]/50 bg-[#FFFDFB] p-2.5 shadow-md">
          {showDecor && (
            <WashiStrip className="absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-1" />
          )}
          {renderSlot(0, "aspect-[4/3] w-full rounded-xl", "Ảnh kết cuốn sổ")}
        </div>
      </div>

      <div className="relative z-10 space-y-2.5">
        <div className={`mx-auto max-w-md rounded-2xl border px-4 py-3.5 text-center ${cardBlush}`}>
          <InlineText
            as="p"
            value={
              pg.story ||
              "Chúc cho hành trình phía trước của hai đứa luôn dịu dàng, đầy ắp tiếng cười và còn thật nhiều trang kỷ niệm đẹp đẽ hơn nữa."
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className={`font-headline text-xs italic leading-relaxed ${inkPrimary}`}
          />
          <div className="mt-2 flex items-center justify-center gap-2">
            <Heart className={`h-3 w-3 fill-current ${inkBurgundy}`} />
            <InlineText
              as="span"
              value={pg.extras?.lsNextAnniv || "Next Anniversary · Coming Soon"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "lsNextAnniv", v)}
              className={`font-mono-meta text-[9px] uppercase tracking-[0.16em] ${inkBurgundy}`}
            />
          </div>
        </div>
        {renderFooter("TO BE CONTINUED")}
      </div>
    </div>
  );
}
