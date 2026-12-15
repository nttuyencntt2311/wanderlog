"use client";

import type React from "react";
import { ImagePlus, Leaf, Sparkles } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  PET_WILD_PAPERS,
  getPetWildLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const WATERCOLOR_PAPER_BG: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 12% 16%, rgba(184, 188, 162, 0.28) 0%, transparent 44%), radial-gradient(circle at 88% 84%, rgba(217, 185, 165, 0.28) 0%, transparent 46%)",
};

const MOSS_WASH_BG: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 16% 20%, rgba(120, 134, 107, 0.2) 0%, transparent 48%), radial-gradient(circle at 85% 78%, rgba(184, 188, 162, 0.25) 0%, transparent 46%)",
};

const ROSE_WASH_BG: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 14% 18%, rgba(217, 185, 165, 0.34) 0%, transparent 46%), radial-gradient(circle at 86% 84%, rgba(196, 123, 96, 0.16) 0%, transparent 44%)",
};

const FIELD_DOT_GRID_BG: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(53, 58, 50, 0.17) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
};

const TORN_CLIP: React.CSSProperties = {
  clipPath: "polygon(1% 2%, 98% 0%, 100% 97%, 96% 99%, 3% 98%, 0% 95%)",
};

export function renderPetWildPageInner(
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

  const layout = getPetWildLayout(pg, pageIndex);
  const paperId = pg.extras?.wwPaper || "ivory";
  const paperMeta =
    PET_WILD_PAPERS.find((p) => p.id === paperId) || PET_WILD_PAPERS[0];
  const showBotanicals = pg.extras?.wwShowBotanicals !== "false";
  const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-10";
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const resolvedBg = paperMeta.bg;
  const surfaceStyle: React.CSSProperties = {
    backgroundColor: resolvedBg,
    ...(layout === "ww-fieldnotes" || paperId === "field"
      ? FIELD_DOT_GRID_BG
      : paperId === "moss"
      ? MOSS_WASH_BG
      : paperId === "rose"
      ? ROSE_WASH_BG
      : WATERCOLOR_PAPER_BG),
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
    _placeholderLabel = "Chọn ảnh",
    extraClass = "",
    extraStyle?: React.CSSProperties
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(e, slotIdx)}
        style={extraStyle}
        className={`group relative overflow-hidden bg-[#E5DEC9] ${sizeCls} ${extraClass} ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {photo ? (
          <>
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Wild & Wonder ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(
                pg,
                photo.photoId
              )} transition duration-500 group-hover:scale-[1.03]`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/22">
                <span className="rounded-full border border-[#B8BCA2] bg-[#F3EFE3]/92 px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider text-[#344C3B] opacity-0 transition group-hover:opacity-100">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-1 text-[#63705B]">
            <ImagePlus className="h-4 w-4 opacity-70" />
            <span className="font-mono-meta text-[8.5px] uppercase tracking-[0.14em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // PAGE 01: WILD & WONDER (Nature Magazine Cover)
  // =========================================================================
  if (layout === "ww-cover") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        {showBotanicals && (
          <svg
            className="pointer-events-none absolute right-3 top-3 h-24 w-24 text-[#78866B] opacity-45"
            viewBox="0 0 120 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <path d="M105 15 C85 35, 65 55, 35 95" />
            <path d="M75 45 C90 40, 102 48, 108 60 C92 62, 82 56, 75 45 Z" />
            <path d="M58 66 C42 58, 30 64, 24 76 C40 78, 50 72, 58 66 Z" />
            <path d="M88 30 C84 18, 92 10, 102 8 C100 20, 95 26, 88 30 Z" />
          </svg>
        )}

        {/* Top Editorial Meta */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#B8BCA2] pb-3">
          <InlineText as="div"
            value={pg.extras?.wwVol || "VOLUME IV · BOTANICAL & WILDLIFE JOURNAL"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwVol", v)}
            className="font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#344C3B]"
          />
          <InlineText as="div"
            value={pg.date || "AUTUMN / WINTER EDITION"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
            className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#353A32]/75"
          />
        </div>

        {/* Cover Composition */}
        <div
          className={`relative z-10 my-4 grid flex-1 items-center gap-6 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 sm:grid-cols-12"
          }`}
        >
          <div className={isSpreadHalf ? "col-span-5 space-y-4" : "sm:col-span-5 space-y-5"}>
            <InlineText
            as="div"
              value={pg.extras?.wwKicker || "Field Journal & Natural Observations"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "wwKicker", v)}
              className="font-hand text-xl text-[#964B32]"
            />
            <div>
              <InlineText as="div"
                value={customTitle || "Wild &"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`font-headline font-semibold leading-[0.95] tracking-tight text-[#344C3B] ${
                  isSpreadHalf ? "text-4xl" : "text-5xl sm:text-6xl"
                }`}
              />
              <InlineText as="div"
                value={pg.extras?.wwTitleSub || "Wonder"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwTitleSub", v)}
                className={`font-headline italic font-normal leading-[0.98] text-[#344C3B] ${
                  isSpreadHalf ? "text-4xl" : "text-5xl sm:text-6xl"
                }`}
              />
            </div>
            <InlineText
            as="div"
              value={
                pg.story ||
                "Tuyển tập những khoảnh khắc tĩnh lặng giữa thiên nhiên, nét vẽ thực vật mỏng nhẹ và sợi dây gắn kết dịu êm giữa muôn loài với mặt đất."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[12.5px] leading-relaxed text-[#353A32]/85"
            />
            <div className="flex items-center justify-between border-t border-[#B8BCA2] pt-3 font-mono-meta text-[8.5px] uppercase tracking-[0.14em] text-[#353A32]/75">
              <InlineText as="div"
                value={pg.extras?.wwMetaLeft || "10 CURATED PLATES"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwMetaLeft", v)}
              />
              <InlineText as="div"
                value={pg.extras?.wwMetaRight || authorName || "NATURAL ARCHIVE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwMetaRight", v)}
              />
            </div>
          </div>

          <div className={isSpreadHalf ? "col-span-7 flex justify-center" : "sm:col-span-7 flex justify-center"}>
            {renderSlot(
              0,
              `w-full max-w-[330px] aspect-[3/4] rounded-t-full rounded-b-xl border border-[#B8BCA2] shadow-md`,
              "Ảnh bìa thiên nhiên"
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 02: SPECIES PORTRAIT (Natural History Specimen Profile)
  // =========================================================================
  if (layout === "ww-species") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        <div className="flex items-center justify-between border-b border-[#353A32]/70 pb-2.5">
          <InlineText as="div"
            value={pg.extras?.wwPlate || `PLATE ${numStr} · SPECIMEN PROFILE`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwPlate", v)}
            className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#353A32]"
          />
          <InlineText as="div"
            value={pg.extras?.wwClass || "CLASS: AVES / MAMMALIA"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwClass", v)}
            className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#344C3B]"
          />
        </div>

        <div
          className={`my-4 grid flex-1 items-center gap-6 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 md:grid-cols-12"
          }`}
        >
          {/* Left: Specimen Portrait */}
          <div className={isSpreadHalf ? "col-span-6" : "md:col-span-6"}>
            {renderSlot(
              0,
              "w-full aspect-[3/4] rounded-xl border border-[#B8BCA2]",
              "Ảnh chân dung loài"
            )}
            <InlineText
            as="div"
              value={
                pg.extras?.wwFigCaption ||
                "FIG 1.1 — Quan sát bên dòng suối rợp bóng rêu lúc bình minh."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "wwFigCaption", v)}
              className="mt-2 font-mono-meta text-[9.5px] text-[#353A32]/80"
            />
          </div>

          {/* Right: Scientific Ledger + Botanical Study */}
          <div className={isSpreadHalf ? "col-span-6 space-y-4" : "md:col-span-6 space-y-5"}>
            <div>
              <InlineText
            as="div"
                value={pg.extras?.wwLatin || "Alcedo atthis"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwLatin", v)}
                className="font-headline italic text-lg text-[#964B32]"
              />
              <InlineText as="div"
                value={customTitle || "River Kingfisher"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`mt-0.5 font-headline font-semibold leading-tight text-[#344C3B] ${
                  isSpreadHalf ? "text-3xl" : "text-4xl"
                }`}
              />
            </div>

            <div className="divide-y divide-[#B8BCA2] border-y border-[#B8BCA2] text-[11.5px]">
              {[
                {
                  key: "wwCommon",
                  label: "COMMON NAME",
                  fallback: "Bói cá sông Á-Âu",
                },
                {
                  key: "wwHabitat",
                  label: "HABITAT",
                  fallback: "Dòng suối êm, bờ rêu xanh & bãi sậy ven hồ",
                },
                {
                  key: "wwChar",
                  label: "CHARACTERISTICS",
                  fallback: "Bộ lông ánh xanh coban, ức nâu đất nung, mỏ sắc nhọn",
                },
                {
                  key: "wwBehavior",
                  label: "BEHAVIOR",
                  fallback: "Lơ lửng tĩnh lặng trước khi lao nhanh xuống mặt nước",
                },
              ].map((row) => (
                <div key={row.key} className="grid grid-cols-12 gap-2 py-2.5">
                  <span className="col-span-4 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#344C3B]">
                    {row.label}
                  </span>
                  <div className="col-span-8">
                    <InlineText
            as="div"
                      value={pg.extras?.[row.key] || row.fallback}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, row.key, v)}
                      className="text-[11.5px] leading-snug text-[#353A32]"
                    />
                  </div>
                </div>
              ))}
            </div>

            {showBotanicals && (
              <div className="flex items-center gap-3 rounded-xl border border-[#B8BCA2] bg-[#B8BCA2]/25 p-3">
                <svg
                  className="h-12 w-12 shrink-0 text-[#344C3B]"
                  viewBox="0 0 80 80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  aria-hidden="true"
                >
                  <path d="M12 65 C30 50, 50 30, 68 12" />
                  <path d="M25 54 C20 38, 35 28, 45 36" />
                  <path d="M40 40 C38 24, 52 18, 60 25" />
                  <line x1="18" y1="68" x2="66" y2="68" strokeDasharray="2 3" />
                </svg>
                <div className="min-w-0 flex-1">
                  <InlineText as="div"
                    value={pg.extras?.wwStudyLabel || "FEATHER & FERN STUDY"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "wwStudyLabel", v)}
                    className="font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#344C3B]"
                  />
                  <InlineText
            as="div"
                    value={
                      pg.story ||
                      "Lớp lông vũ không thấm nước giúp cất cánh tức thì sau mỗi cú lặn."
                    }
                    canEdit={canEdit}
                    onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                    className="mt-0.5 font-hand text-[16px] leading-snug text-[#353A32]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 03: THE SECRET GARDEN (Organic Botanical Collage)
  // =========================================================================
  if (layout === "ww-garden") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        <div className="mx-auto mb-4 max-w-lg text-center">
          <InlineText as="div"
            value={pg.extras?.wwPlate || `PLATE ${numStr} · PRESSED & COLLECTED`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwPlate", v)}
            className="font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#344C3B]"
          />
          <InlineText as="div"
            value={customTitle || "The Secret Garden"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline font-semibold text-[#344C3B] ${
              isSpreadHalf ? "text-3xl" : "text-4xl"
            }`}
          />
          <InlineText
            as="div"
            value={
              pg.extras?.wwSubtitle ||
              "Những buổi chiều ấm áp giữa cỏ ba lá, vạt nắng và bước chân êm"
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwSubtitle", v)}
            className="mt-0.5 font-hand text-xl text-[#964B32]"
          />
        </div>

        <div
          className={`grid flex-1 items-center gap-5 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 md:grid-cols-12"
          }`}
        >
          {/* Left: Tilted Torn-Edge Hero Frame */}
          <div className={isSpreadHalf ? "col-span-5" : "md:col-span-5"}>
            <div className="-rotate-1 rounded-lg border border-[#B8BCA2] bg-white/90 p-2.5 shadow-sm">
              {renderSlot(
                0,
                "w-full aspect-[4/5]",
                "Ảnh khu vườn",
                "",
                TORN_CLIP
              )}
              <InlineText
            as="div"
                value={
                  pg.extras?.wwNote1 ||
                  "Dạo quanh luống oải hương ngay sau cơn mưa sớm."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwNote1", v)}
                className="mt-2 px-1 font-hand text-[17px] leading-snug text-[#353A32]"
              />
            </div>
          </div>

          {/* Right: Staggered Botanical Cards + Herbarium Note */}
          <div className={isSpreadHalf ? "col-span-7 space-y-4" : "md:col-span-7 space-y-5"}>
            <div className="grid grid-cols-2 items-end gap-4">
              <div className="rounded-xl border border-[#B8BCA2] bg-[#D9B9A5]/40 p-2.5">
                {renderSlot(1, "w-full aspect-square rounded-lg", "Ảnh hoa lá")}
                <InlineText
            as="div"
                  value={pg.extras?.wwCap1 || "CHAMOMILE & SWALLOWTAIL"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwCap1", v)}
                  className="mt-2 block font-mono-meta text-[8.5px] uppercase tracking-wider text-[#353A32]"
                />
              </div>
              <div className="translate-y-2 rounded-xl border border-[#B8BCA2] bg-[#B8BCA2]/35 p-2.5">
                {renderSlot(2, "w-full aspect-square rounded-lg", "Ảnh nắng sớm")}
                <InlineText
            as="div"
                  value={pg.extras?.wwCap2 || "SUNLIT GARDEN SILL"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwCap2", v)}
                  className="mt-2 block font-mono-meta text-[8.5px] uppercase tracking-wider text-[#353A32]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#B8BCA2] bg-white/85 p-4">
              <div className="min-w-0 flex-1">
                <InlineText as="div"
                  value={pg.extras?.wwHerbLabel || "HERBARIUM NOTE #14"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwHerbLabel", v)}
                  className="font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#344C3B]"
                />
                <InlineText
            as="div"
                  value={
                    pg.story ||
                    "Lá xô thơm ép khô, hoa cúc La Mã và lớp rêu mềm gom dọc lối đá trong vườn."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="mt-1 text-[11.5px] leading-relaxed text-[#353A32]"
                />
              </div>
              {showBotanicals && (
                <svg
                  className="h-12 w-12 shrink-0 text-[#78866B]"
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  aria-hidden="true"
                >
                  <path d="M32 56 V14" />
                  <path d="M32 42 C20 38, 16 28, 22 22 C28 24, 32 32, 32 42 Z" />
                  <path d="M32 34 C44 30, 48 20, 42 14 C36 16, 32 24, 32 34 Z" />
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 04: A WORLD OF WINGS (Bird & Butterfly Study)
  // =========================================================================
  if (layout === "ww-wings") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[#B8BCA2] pb-3">
          <div>
            <InlineText as="div"
              value={pg.extras?.wwPlate || `PLATE ${numStr} · NATURAL HISTORY MUSEUM`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "wwPlate", v)}
              className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#344C3B]"
            />
            <InlineText as="div"
              value={customTitle || "A World of Wings"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`mt-0.5 font-headline font-semibold text-[#344C3B] ${
                isSpreadHalf ? "text-3xl" : "text-4xl"
              }`}
            />
          </div>
          <InlineText
            as="div"
            value={pg.extras?.wwSubtitle || "Lông vũ, phấn cánh & những đường bay tự do"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwSubtitle", v)}
            className="font-headline italic text-base text-[#353A32]/85"
          />
        </div>

        <div
          className={`grid flex-1 gap-4 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {/* Main Large Wing Study */}
          <div className={isSpreadHalf ? "col-span-6 space-y-2.5" : "lg:col-span-6 space-y-3"}>
            {renderSlot(
              0,
              "w-full aspect-square rounded-xl border border-[#B8BCA2]",
              "Ảnh cánh chim / bướm"
            )}
            <div className="flex items-center justify-between font-mono-meta text-[9px] uppercase tracking-wider text-[#353A32]">
              <InlineText as="div"
                value={pg.extras?.wwSpecies || "PAPILIO MACHAON"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwSpecies", v)}
              />
              <InlineText as="div"
                value={pg.extras?.wwSpan || "WINGSPAN: 65–85 MM"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwSpan", v)}
              />
            </div>
            <InlineText
            as="div"
              value={
                pg.story ||
                "Những lớp vảy siêu nhỏ xếp chồng khúc xạ ánh nắng sớm thành sắc kem và than dịu, dẫn lối cho các loài thụ phấn trên đồng cỏ."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[11.5px] leading-relaxed text-[#353A32]/85"
            />
          </div>

          {/* Museum Specimen Columns */}
          <div
            className={`${
              isSpreadHalf ? "col-span-6" : "lg:col-span-6"
            } grid grid-cols-2 gap-3.5`}
          >
            <div className="flex flex-col justify-between rounded-xl border border-[#B8BCA2] bg-white/85 p-3">
              {renderSlot(1, "mb-2.5 w-full aspect-[3/4] rounded-lg", "Mẫu A-02")}
              <div>
                <InlineText as="div"
                  value={pg.extras?.wwSpecA || "SPECIMEN A-02"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwSpecA", v)}
                  className="font-mono-meta text-[8.5px] font-bold text-[#344C3B]"
                />
                <InlineText
            as="div"
                  value={pg.extras?.wwSpecATitle || "River Plumage"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwSpecATitle", v)}
                  className="font-headline text-lg font-semibold text-[#353A32]"
                />
                <InlineText as="div"
                  value={
                    pg.extras?.wwSpecADesc ||
                    "Sắc xanh cấu trúc lấp lánh dưới nắng mai."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwSpecADesc", v)}
                  className="mt-0.5 text-[10.5px] text-[#353A32]/80"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="rounded-xl border border-[#B8BCA2] bg-white/85 p-3">
                {renderSlot(2, "mb-2 w-full aspect-[4/3] rounded-lg", "Mẫu B-04")}
                <InlineText as="div"
                  value={pg.extras?.wwSpecB || "SPECIMEN B-04"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwSpecB", v)}
                  className="font-mono-meta text-[8.5px] font-bold text-[#344C3B]"
                />
                <InlineText
            as="div"
                  value={pg.extras?.wwSpecBTitle || "Flight & Motion"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwSpecBTitle", v)}
                  className="font-headline text-base font-semibold text-[#353A32]"
                />
              </div>

              {showBotanicals && (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-[#B8BCA2] bg-[#B8BCA2]/30 p-3 text-center">
                  <svg
                    className="mb-1.5 h-12 w-20 text-[#344C3B]"
                    viewBox="0 0 100 56"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    aria-hidden="true"
                  >
                    <path d="M50 48 C30 42, 10 24, 14 10 C28 8, 44 22, 50 48 Z" />
                    <path d="M50 48 C70 42, 90 24, 86 10 C72 8, 56 22, 50 48 Z" />
                    <line x1="50" y1="48" x2="26" y2="18" strokeDasharray="2 2" />
                    <line x1="50" y1="48" x2="74" y2="18" strokeDasharray="2 2" />
                  </svg>
                  <InlineText as="div"
                    value={pg.extras?.wwWingNote || "Gân cánh đối xứng"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "wwWingNote", v)}
                    className="font-hand text-base text-[#353A32]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 05: LITTLE DETAILS OF NATURE (Macro Collection)
  // =========================================================================
  if (layout === "ww-macro") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#344C3B]/35" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#344C3B]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#344C3B]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#344C3B]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#344C3B]/60" />
          </>
        )}

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <InlineText as="div"
              value={pg.extras?.wwPlate || `PLATE ${numStr} · MACRO TEXTURE STUDY`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "wwPlate", v)}
              className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#964B32]"
            />
            <InlineText as="div"
              value={customTitle || "Little Details of Nature"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-headline font-semibold text-[#344C3B] ${
                isSpreadHalf ? "text-3xl" : "text-4xl"
              }`}
            />
          </div>
          <InlineText as="div"
            value={pg.extras?.wwBadge || "1:1 CLOSE-UP"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwBadge", v)}
            className="rounded-full border border-[#B8BCA2] px-3 py-1 font-mono-meta text-[9px] uppercase tracking-wider text-[#353A32]"
          />
        </div>

        <div
          className={`grid flex-1 gap-4 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {/* Dominant Macro Photo */}
          <div
            className={`${
              isSpreadHalf ? "col-span-7" : "lg:col-span-7"
            } flex flex-col justify-between rounded-2xl border border-[#B8BCA2] bg-white/85 p-3`}
          >
            {renderSlot(0, "w-full flex-1 min-h-[210px] aspect-[4/3] rounded-xl", "Ảnh cận cảnh chính")}
            <div className="flex items-center justify-between px-1 pt-2.5">
              <InlineText
            as="div"
                value={pg.extras?.wwMacro1 || "Amber Iris & Sensory Whiskers"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwMacro1", v)}
                className="font-headline text-lg font-semibold text-[#344C3B]"
              />
              <span className="font-mono-meta text-[8.5px] uppercase text-[#353A32]/70">
                MACRO 01
              </span>
            </div>
          </div>

          {/* Varied-Proportion Macro Grid */}
          <div
            className={`${
              isSpreadHalf ? "col-span-5" : "lg:col-span-5"
            } grid grid-cols-2 gap-3`}
          >
            <div className="col-span-2 flex items-center gap-3 rounded-xl border border-[#B8BCA2] bg-white/85 p-2.5">
              {renderSlot(1, "h-20 w-24 shrink-0 rounded-lg", "Bàn chân")}
              <div className="min-w-0 flex-1">
                <InlineText as="div"
                  value={pg.extras?.wwMacro2Tag || "MACRO 02 · PAWS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwMacro2Tag", v)}
                  className="font-mono-meta text-[8.5px] font-bold text-[#344C3B]"
                />
                <InlineText
            as="div"
                  value={pg.extras?.wwMacro2Title || "Velvet Cushions"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwMacro2Title", v)}
                  className="font-headline text-base font-semibold text-[#353A32]"
                />
                <InlineText as="div"
                  value={
                    pg.extras?.wwMacro2Desc || "Bước chân êm ái trên thảm rêu rừng."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwMacro2Desc", v)}
                  className="text-[10.5px] text-[#353A32]/80"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#B8BCA2] bg-white/85 p-2.5">
              {renderSlot(2, "mb-2 w-full aspect-square rounded-lg", "Lá sương")}
              <InlineText
            as="div"
                value={pg.extras?.wwMacro3Tag || "MACRO 03 · LEAF"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwMacro3Tag", v)}
                className="block font-mono-meta text-[8.5px] font-bold text-[#344C3B]"
              />
              <InlineText as="div"
                value={pg.extras?.wwMacro3Desc || "Gân lá đọng sương sớm"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwMacro3Desc", v)}
                className="text-[10.5px] text-[#353A32]/80"
              />
            </div>

            <div className="rounded-xl border border-[#B8BCA2] bg-white/85 p-2.5">
              {renderSlot(3, "mb-2 w-full aspect-square rounded-lg", "Vảy cánh")}
              <InlineText
            as="div"
                value={pg.extras?.wwMacro4Tag || "MACRO 04 · SCALES"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwMacro4Tag", v)}
                className="block font-mono-meta text-[8.5px] font-bold text-[#344C3B]"
              />
              <InlineText as="div"
                value={pg.extras?.wwMacro4Desc || "Phấn hoa & vảy cánh"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwMacro4Desc", v)}
                className="text-[10.5px] text-[#353A32]/80"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 06: WHERE THE WILD THINGS LIVE (Habitats & Ecosystems)
  // =========================================================================
  if (layout === "ww-habitat") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        {showBotanicals && (
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full text-[#78866B] opacity-20"
            viewBox="0 0 800 500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
          >
            <path d="M-20 410 Q180 340 380 400 T820 360" />
            <path d="M-20 445 Q200 375 410 430 T820 395" />
            <path d="M-20 480 Q220 410 440 460 T820 430" />
          </svg>
        )}

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <InlineText as="div"
                value={pg.extras?.wwPlate || `PLATE ${numStr} · BIOMES & SANCTUARIES`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwPlate", v)}
                className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#344C3B]"
              />
              <InlineText as="div"
                value={customTitle || "Where the Wild Things Live"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`mt-0.5 font-headline font-semibold text-[#344C3B] ${
                  isSpreadHalf ? "text-3xl" : "text-4xl"
                }`}
              />
            </div>
            <InlineText as="div"
              value={pg.location || "ELEVATION 1,450 M"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
              className="rounded-full bg-[#344C3B] px-3 py-1 font-mono-meta text-[9px] uppercase tracking-wider text-[#F3EFE3]"
            />
          </div>

          {renderSlot(
            0,
            "w-full aspect-[16/9] max-h-[290px] rounded-2xl border border-[#B8BCA2]",
            "Ảnh toàn cảnh sinh cảnh"
          )}

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#B8BCA2] bg-white/85 p-3">
              {renderSlot(1, "h-16 w-16 shrink-0 rounded-lg", "Rừng thông")}
              <div className="min-w-0 flex-1">
                <InlineText as="div"
                  value={pg.extras?.wwBio1 || "TEMPERATE WOODLAND"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwBio1", v)}
                  className="font-mono-meta text-[8.5px] font-bold text-[#344C3B]"
                />
                <InlineText
            as="div"
                  value={
                    pg.extras?.wwBio1Desc ||
                    "Thảm dương xỉ râm mát dưới tán thông cổ thụ."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwBio1Desc", v)}
                  className="mt-0.5 text-[10.5px] leading-snug text-[#353A32]/85"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#B8BCA2] bg-white/85 p-3">
              {renderSlot(2, "h-16 w-16 shrink-0 rounded-lg", "Hồ sương")}
              <div className="min-w-0 flex-1">
                <InlineText as="div"
                  value={pg.extras?.wwBio2 || "MISTY WETLANDS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwBio2", v)}
                  className="font-mono-meta text-[8.5px] font-bold text-[#344C3B]"
                />
                <InlineText
            as="div"
                  value={
                    pg.extras?.wwBio2Desc ||
                    "Mặt hồ bình minh yên ả che chở chim nước & lau sậy."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwBio2Desc", v)}
                  className="mt-0.5 text-[10.5px] leading-snug text-[#353A32]/85"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-xl border border-[#B8BCA2] bg-[#B8BCA2]/30 p-3.5">
              <InlineText as="div"
                value={pg.extras?.wwBio3 || "ECOSYSTEM BALANCE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwBio3", v)}
                className="font-mono-meta text-[8.5px] font-bold text-[#344C3B]"
              />
              <InlineText
            as="div"
                value={
                  pg.story ||
                  "Mỗi phiến đá phủ rêu đều chở che một thế giới nhỏ tĩnh lặng."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="mt-1 font-hand text-[17px] leading-snug text-[#353A32]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 07: BLOOM & PAWS (Animals & Flowers)
  // =========================================================================
  if (layout === "ww-bloom") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full items-center overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        {showBotanicals && (
          <svg
            className="pointer-events-none absolute bottom-3 left-3 h-24 w-24 text-[#C47B60] opacity-30"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <path d="M15 88 C30 62, 52 44, 82 22" />
            <circle cx="48" cy="48" r="7" />
            <circle cx="65" cy="34" r="5" />
          </svg>
        )}

        <div
          className={`relative z-10 grid w-full items-center gap-6 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          <div className={isSpreadHalf ? "col-span-5 space-y-4" : "lg:col-span-5 space-y-5"}>
            <span className="inline-block rounded-full bg-[#D9B9A5] px-3 py-1 font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#353A32]">
              <InlineText as="div"
                value={pg.extras?.wwPlate || `PLATE ${numStr} · FLORA & COMPANIONS`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwPlate", v)}
              />
            </span>
            <InlineText as="div"
              value={customTitle || "Bloom & Paws"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-headline font-semibold leading-tight text-[#344C3B] ${
                isSpreadHalf ? "text-4xl" : "text-5xl"
              }`}
            />
            <InlineText
            as="div"
              value={
                pg.story ||
                "Những cánh hoa mềm, sắc đất nung ấm áp và chiếc mũi tò mò khẽ chạm vào thảm hoa dại mùa xuân."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[12.5px] leading-relaxed text-[#353A32]/85"
            />

            <div className="flex items-center gap-3.5 rounded-2xl border border-[#B8BCA2] bg-[#D9B9A5]/35 p-3">
              {renderSlot(
                1,
                "h-20 w-20 shrink-0 rounded-full border border-[#B8BCA2]",
                "Ảnh phụ"
              )}
              <div className="min-w-0 flex-1">
                <InlineText
            as="div"
                  value={pg.extras?.wwBloomSub || "Wildflower Nap"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwBloomSub", v)}
                  className="font-headline text-lg font-semibold text-[#344C3B]"
                />
                <InlineText as="div"
                  value={pg.extras?.wwBloomNote || "Bộ lông ấm nắng & cỏ ba lá"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwBloomNote", v)}
                  className="font-hand text-base text-[#353A32]"
                />
              </div>
            </div>
          </div>

          <div
            className={`${
              isSpreadHalf ? "col-span-7" : "lg:col-span-7"
            } flex justify-center`}
          >
            {renderSlot(
              0,
              "w-full max-w-[360px] aspect-square rounded-full border-4 border-[#D9B9A5] shadow-md",
              "Ảnh hoa & thú cưng"
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 08: FIELD NOTES (Naturalist's Observation Notebook)
  // =========================================================================
  if (layout === "ww-fieldnotes") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        {/* Notebook Header */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#B8BCA2] pb-3">
          <div>
            <InlineText as="div"
              value={customTitle || "Field Notes"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-headline font-semibold text-[#344C3B] ${
                isSpreadHalf ? "text-3xl" : "text-4xl"
              }`}
            />
            <InlineText as="div"
              value={pg.extras?.wwSubtitle || "Ghi chép quan sát trên lối mòn sáng sớm"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "wwSubtitle", v)}
              className="font-hand text-lg text-[#964B32]"
            />
          </div>
          <div className="text-right font-mono-meta text-[9.5px] uppercase tracking-wider text-[#353A32]/85">
            <InlineText as="div"
              value={pg.date || "DATE: 14 OCT 2026"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
            />
            <InlineText as="div"
              value={pg.location || "LOC: PINE RIDGE VALLEY"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
            />
          </div>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col gap-3.5 md:col-span-6">
            <div className="rounded-xl border border-[#B8BCA2] bg-white/90 p-2.5">
              {renderSlot(0, "w-full aspect-[4/3] rounded-lg", "Ảnh ghi nhận 01")}
              <div className="mt-2 flex items-center justify-between gap-2">
                <InlineText as="div"
                  value={pg.extras?.wwLog1 || "07:20 AM — Bắt gặp bên bụi cỏ cao"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "wwLog1", v)}
                  className="font-hand text-[17px] text-[#344C3B]"
                />
                <span className="font-mono-meta text-[8.5px] text-[#353A32]/70">
                  LOG #{numStr}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-[#B8BCA2] bg-[#F3EFE3] p-3.5">
              <InlineText as="div"
                value={pg.extras?.wwTrackLabel || "TRACKING NOTE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwTrackLabel", v)}
                className="font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#344C3B]"
              />
              <InlineText
            as="div"
                value={
                  pg.story ||
                  "Dấu chân mới in dọc bờ suối suốt 200 mét trước khi khuất sau bụi dương xỉ."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="mt-1 font-hand text-[17px] leading-snug text-[#353A32]"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-3.5 md:col-span-6">
            {showBotanicals && (
              <div className="flex items-center gap-3 rounded-xl border border-[#B8BCA2] bg-white/90 p-3">
                <svg
                  className="h-14 w-14 shrink-0 text-[#353A32]"
                  viewBox="0 0 80 80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  aria-hidden="true"
                >
                  <ellipse cx="40" cy="50" rx="14" ry="11" />
                  <circle cx="24" cy="30" r="5" />
                  <circle cx="35" cy="22" r="5" />
                  <circle cx="47" cy="22" r="5" />
                  <circle cx="57" cy="30" r="5" />
                </svg>
                <div className="min-w-0 flex-1">
                  <InlineText as="div"
                    value={pg.extras?.wwSketchTitle || "PAWPRINT SKETCH"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "wwSketchTitle", v)}
                    className="font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#344C3B]"
                  />
                  <InlineText
            as="div"
                    value={
                      pg.extras?.wwSketchDesc ||
                      "Bốn đệm ngón cân đối, vết gót mảnh in trên nền đất ẩm ven sông."
                    }
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "wwSketchDesc", v)}
                    className="mt-0.5 text-[10.5px] leading-snug text-[#353A32]/85"
                  />
                </div>
              </div>
            )}

            <div className="flex-1 rounded-xl border border-[#B8BCA2] bg-white/90 p-2.5">
              {renderSlot(1, "w-full aspect-[4/3] rounded-lg", "Ảnh ghi nhận 02")}
              <InlineText
            as="div"
                value={
                  pg.extras?.wwLog2 ||
                  "Lớp lông tơ mềm giữa đệm chân giữ ấm qua những buổi sớm đọng sương."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wwLog2", v)}
                className="mt-2 font-hand text-[17px] leading-snug text-[#353A32]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 09: SEASONS OF LIFE (Four Seasonal Zones)
  // =========================================================================
  if (layout === "ww-seasons") {
    const seasons = [
      {
        idx: 0,
        key: "wwS1",
        tag: "01 · SPRING",
        title: "First Blooms",
        desc: "Chồi non hé nở và những buổi sớm tò mò ngoài vườn.",
        cardCls: "bg-[#B8BCA2] border-[#B8BCA2] text-[#353A32]",
        tagCls: "text-[#353A32]",
        titleCls: "text-[#344C3B]",
      },
      {
        idx: 1,
        key: "wwS2",
        tag: "02 · SUMMER",
        title: "Golden Meadow",
        desc: "Những buổi chiều nắng dài giữa thảo mộc và hoa dại.",
        cardCls: "bg-[#D9B9A5] border-[#B8BCA2] text-[#353A32]",
        tagCls: "text-[#353A32]",
        titleCls: "text-[#353A32]",
      },
      {
        idx: 2,
        key: "wwS3",
        tag: "03 · AUTUMN",
        title: "Amber Trails",
        desc: "Khí trời se lạnh và tiếng lá vàng xào xạc dưới chân.",
        cardCls: "bg-white/90 border-[#B8BCA2] text-[#353A32]",
        tagCls: "text-[#964B32]",
        titleCls: "text-[#344C3B]",
      },
      {
        idx: 3,
        key: "wwS4",
        tag: "04 · WINTER",
        title: "Quiet Mist",
        desc: "Khoảng lặng êm đềm dưới những tán thông xanh thẫm.",
        cardCls: "bg-[#344C3B] border-[#344C3B] text-[#F3EFE3]",
        tagCls: "text-[#B8BCA2]",
        titleCls: "text-[#F3EFE3]",
      },
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#353A32]`}
        style={surfaceStyle}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#344C3B]/35" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#344C3B]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#344C3B]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#344C3B]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#344C3B]/60" />
          </>
        )}

        <div className="mb-4 text-center">
          <InlineText as="div"
            value={pg.extras?.wwPlate || `PLATE ${numStr} · CYCLICAL RHYTHMS`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwPlate", v)}
            className="font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#344C3B]"
          />
          <InlineText as="div"
            value={customTitle || "Seasons of Life"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-0.5 font-headline font-semibold text-[#344C3B] ${
              isSpreadHalf ? "text-3xl" : "text-4xl"
            }`}
          />
        </div>

        <div
          className={`grid flex-1 gap-3 ${
            isSpreadHalf ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {seasons.map((s) => (
            <div
              key={s.key}
              className={`flex flex-col justify-between rounded-2xl border p-3 ${s.cardCls}`}
            >
              <div>
                <span
                  className={`block font-mono-meta text-[8.5px] font-bold uppercase tracking-wider ${s.tagCls}`}
                >
                  {s.tag}
                </span>
                <InlineText as="div"
                  value={pg.extras?.[`${s.key}Title`] || s.title}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, `${s.key}Title`, v)}
                  className={`mb-2 mt-0.5 font-headline text-xl font-semibold leading-tight ${s.titleCls}`}
                />
                {renderSlot(
                  s.idx,
                  "mb-2 w-full aspect-[3/4] rounded-xl",
                  `Ảnh ${s.title}`
                )}
              </div>
              <InlineText
            as="div"
                value={pg.extras?.[`${s.key}Desc`] || s.desc}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, `${s.key}Desc`, v)}
                className="text-[10.5px] leading-snug opacity-90"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 10: A BEAUTIFUL WILD WORLD (Poetic Closing Page)
  // =========================================================================
  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col items-center justify-center overflow-hidden text-center ${padCls} text-[#353A32]`}
      style={surfaceStyle}
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-5">
        <div className="inline-flex items-center gap-1.5 font-mono-meta text-[9.5px] uppercase tracking-[0.2em] text-[#344C3B]">
          <Leaf className="h-3 w-3 text-[#78866B]" />
          <InlineText as="div"
            value={pg.extras?.wwPlate || `PLATE ${numStr} · EPILOGUE`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwPlate", v)}
          />
        </div>

        {renderSlot(
          0,
          "w-full aspect-[16/10] rounded-2xl border border-[#B8BCA2] shadow-md",
          "Ảnh kết bình yên"
        )}

        <div>
          <InlineText as="div"
            value={customTitle || "A Beautiful"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`font-headline font-semibold leading-tight text-[#344C3B] ${
              isSpreadHalf ? "text-3xl" : "text-4xl sm:text-5xl"
            }`}
          />
          <InlineText as="div"
            value={pg.extras?.wwCloseSub || "Wild World"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "wwCloseSub", v)}
            className={`font-headline italic font-normal leading-tight text-[#344C3B] ${
              isSpreadHalf ? "text-3xl" : "text-4xl sm:text-5xl"
            }`}
          />
        </div>

        <InlineText
            as="div"
          value={
            pg.story ||
            "Trong từng dấu chân nhỏ, từng nhành dương xỉ hé mở và đường chân trời dịu dàng, thiên nhiên nhắc ta chậm lại để cảm nhận vẻ đẹp kỳ diệu ngay bên cạnh."
          }
          canEdit={canEdit}
          onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
          className="max-w-md text-[12.5px] leading-relaxed text-[#353A32]/85"
        />

        {showBotanicals && (
          <div className="flex flex-col items-center gap-1 pt-1">
            <svg
              className="h-11 w-11 text-[#78866B]"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              aria-hidden="true"
            >
              <path d="M32 54 V16" />
              <path d="M32 38 C22 34, 18 24, 24 18 C30 22, 32 30, 32 38 Z" />
              <path d="M32 32 C42 28, 46 18, 40 12 C34 16, 32 24, 32 32 Z" />
            </svg>
            <span className="inline-flex items-center gap-1 font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#78866B]">
              <Sparkles className="h-2.5 w-2.5" />
              WILD &amp; WONDER · {authorName || "NATURAL ARCHIVE"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
