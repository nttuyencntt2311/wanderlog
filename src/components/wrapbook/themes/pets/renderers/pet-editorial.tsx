"use client";

import type React from "react";
import { Compass, ImagePlus, MapPin } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  PET_EDITORIAL_PAPERS,
  getPetEditorialLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderPetEditorialPageInner(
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

  const layout = getPetEditorialLayout(pg, pageIndex);
  const paperId = pg.extras?.petPaper || "ivory";
  const paperMeta =
    PET_EDITORIAL_PAPERS.find((p) => p.id === paperId) || PET_EDITORIAL_PAPERS[0];
  const padCls = isSpreadHalf ? "p-5 sm:p-7" : "p-7 sm:p-11";
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  // Layouts 03 (moments) and 06 (favorites) default to warm soft beige for editorial cadence
  const defaultLayoutBg =
    layout === "pet-moments" || layout === "pet-favorites" ? "#E9E2D7" : "#F7F5EF";
  const resolvedBg = paperId === "ivory" ? defaultLayoutBg : paperMeta.bg;
  const isDarkBg = resolvedBg.toLowerCase() === "#292929";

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
    extraClass = ""
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(e, slotIdx)}
        className={`group relative overflow-hidden bg-[#E5DDD1] ${sizeCls} ${extraClass} ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {photo ? (
          <>
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Pet editorial ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(
                pg,
                photo.photoId
              )} transition duration-500 group-hover:scale-[1.03]`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/25">
                <span className="rounded-full bg-[#292929]/80 px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider text-[#F7F5EF] opacity-0 transition group-hover:opacity-100">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-1.5 text-[#7A7268]">
            <ImagePlus className="h-4 w-4 opacity-70" />
            <span className="font-mono-meta text-[9px] uppercase tracking-[0.14em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  /* ========================================================= */
  /* PAGE 10: FOREVER IN MY HEART (FULL-BLEED CINEMATIC)       */
  /* ========================================================= */
  if (layout === "pet-forever") {
    const pid = pg.photoIds?.[0];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden bg-[#292929] text-[#F7F5EF] ${
          isSpreadHalf ? "min-h-[760px]" : "min-h-[900px]"
        }`}
      >
        {photo ? (
          <img
            src={photo.imageUrl}
            alt={photo.caption || "Forever in my heart"}
            crossOrigin="anonymous"
            className={`absolute inset-0 h-full w-full object-cover ${getPhotoFocalClass(
              pg,
              photo.photoId
            )}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div
            onClick={(e) => openPicker(e, 0)}
            className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#2F2D2A] text-[#CFC7BC] ${
              canEdit ? "cursor-pointer" : ""
            }`}
          >
            <ImagePlus className="h-7 w-7 opacity-60" />
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1917]/85 via-[#1A1917]/30 to-[#1A1917]/15" />

        <div className="relative z-10 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
          <span className="font-mono-meta text-[9.5px] uppercase tracking-[0.22em] text-[#F7F5EF]/80">
            PET LIFE EDITORIAL · CLOSING CHAPTER
          </span>
          {canEdit && (
            <button
              type="button"
              onClick={(e) => openPicker(e, 0)}
              className="no-print inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3 py-1 font-mono-meta text-[9.5px] uppercase tracking-wider text-white backdrop-blur-sm transition hover:bg-black/65 cursor-pointer"
            >
              <ImagePlus className="h-3 w-3" />
              Đổi ảnh nền
            </button>
          )}
        </div>

        <div className="relative z-10 mt-auto space-y-4 px-6 pb-8 sm:px-10 sm:pb-12">
          <InlineText
            value={pg.extras?.petClosingEyebrow || `PAGE ${numStr} / 10 · ALWAYS`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "petClosingEyebrow", v)}
            className="block font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#E9E2D7]/85"
          />
          <InlineText
            as="h2"
            value={customTitle || "FOREVER IN MY HEART"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`block font-editorial uppercase leading-[0.98] tracking-[0.04em] text-[#F7F5EF] ${
              isSpreadHalf ? "text-[34px] sm:text-[42px]" : "text-[40px] sm:text-[52px]"
            }`}
          />
          <InlineText
            as="p"
            value={
              pg.story ||
              "Thank you for turning quiet mornings, small rooms, and ordinary days into a home full of warmth."
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="block max-w-lg text-[13.5px] leading-relaxed text-[#F7F5EF]/90"
          />
          <div className="flex items-center justify-between border-t border-white/20 pt-3 font-mono-meta text-[9.5px] uppercase tracking-[0.2em] text-[#E9E2D7]/75">
            <InlineText
              value={pg.extras?.petColophon || "2023 — ALWAYS · COMPANION ARCHIVE"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "petColophon", v)}
            />
            <span>NO. {numStr}</span>
          </div>
        </div>
      </div>
    );
  }

  const inkMain = isDarkBg ? "text-[#F7F5EF]" : "text-[#292929]";
  const inkMuted = isDarkBg ? "text-[#C5C0B6]" : "text-[#565846]";
  const borderCol = isDarkBg ? "border-white/15" : "border-[#D9CFC0]";

  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between gap-5 ${inkMain} ${padCls}`}
      style={{ backgroundColor: resolvedBg }}
    >
      {/* ========================================================= */}
      {/* PAGE 01: THE COVER (PREMIUM MAGAZINE COVER)               */}
      {/* ========================================================= */}
      {layout === "pet-cover" && (
        <>
          <div
            className={`flex items-center justify-between border-b ${borderCol} pb-2.5 font-mono-meta text-[9.5px] uppercase tracking-[0.22em] ${inkMuted}`}
          >
            <InlineText
              value={pg.extras?.petIssue || "ISSUE NO. 01 · COMPANION ARCHIVE"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "petIssue", v)}
            />
            <InlineText
              value={pg.extras?.petSeason || "AUTUMN / WINTER 2026"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "petSeason", v)}
            />
          </div>

          <div className="space-y-1.5 text-center">
            <InlineText
              as="h1"
              value={customTitle || "PET LIFE"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`block font-editorial uppercase leading-[0.92] tracking-[0.06em] ${
                isSpreadHalf ? "text-[42px] sm:text-[52px]" : "text-[52px] sm:text-[66px]"
              }`}
            />
            <InlineText
              as="p"
              value={pg.extras?.petSub || "A collection of little moments"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "petSub", v)}
              className="block font-editorial text-[19px] sm:text-[23px] italic text-[#A77C5B]"
            />
          </div>

          <div className="my-auto grid grid-cols-12 items-end gap-4 sm:gap-6">
            <div className="col-span-3 hidden space-y-5 sm:block">
              <div className={`border-t ${borderCol} pt-2.5 space-y-1`}>
                <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#92947B]">
                  01 · PROFILE
                </span>
                <InlineText
                  value={pg.extras?.petCoverNote1 || "Afternoon naps & sunbeam rituals"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petCoverNote1", v)}
                  className="block font-editorial text-[13.5px] leading-snug"
                />
              </div>
              <div className={`border-t ${borderCol} pt-2.5 space-y-1`}>
                <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#92947B]">
                  02 · MACRO
                </span>
                <InlineText
                  value={pg.extras?.petCoverNote2 || "Soft paws, amber eyes & quiet mornings"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petCoverNote2", v)}
                  className="block font-editorial text-[13.5px] leading-snug"
                />
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6">
              <div className="bg-[#E9E2D7] p-2 shadow-[0_16px_34px_-14px_rgba(41,41,41,0.22)]">
                {renderSlot(
                  0,
                  isSpreadHalf ? "aspect-[3/4] max-h-[410px] w-full" : "aspect-[3/4] max-h-[500px] w-full",
                  "Ảnh bìa tạp chí"
                )}
              </div>
            </div>

            <div className="col-span-3 hidden space-y-5 sm:block">
              <div className={`border-t ${borderCol} pt-2.5 space-y-1`}>
                <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#92947B]">
                  03 · FILM ROLL
                </span>
                <InlineText
                  value={pg.extras?.petCoverNote3 || "35mm contact strip & garden walks"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petCoverNote3", v)}
                  className="block font-editorial text-[13.5px] leading-snug"
                />
              </div>
              <div className="font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#92947B]">
                PAGE {numStr} / 10
              </div>
            </div>
          </div>

          <div
            className={`flex items-center justify-between border-t ${borderCol} pt-2.5 font-mono-meta text-[9px] uppercase tracking-[0.18em] ${inkMuted}`}
          >
            <span>WANDERLOG · PET LIFE EDITION</span>
            <span>EDITION 01</span>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 02: MEET MY LITTLE COMPANION (EDITORIAL PROFILE)     */}
      {/* ========================================================= */}
      {layout === "pet-profile" && (
        <div className="grid flex-1 grid-cols-12 items-stretch gap-5 sm:gap-7">
          <div className="col-span-12 sm:col-span-6 flex flex-col">
            {renderSlot(
              0,
              "h-full min-h-[340px] w-full flex-1",
              "Chân dung chính"
            )}
            <div className={`mt-2 flex justify-between font-mono-meta text-[9px] uppercase tracking-[0.16em] ${inkMuted}`}>
              <span>FIG 01 · PORTRAIT</span>
              <span>NATURAL LIGHT</span>
            </div>
          </div>

          <div className="col-span-12 sm:col-span-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="block font-mono-meta text-[9.5px] uppercase tracking-[0.22em] text-[#92947B]">
                PAGE {numStr} · MEET MY COMPANION
              </span>
              <InlineText
                as="h2"
                value={customTitle || "Mướp"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[36px] sm:text-[44px] leading-[0.98]"
              />
              <InlineText
                as="p"
                value={
                  pg.story ||
                  "Adopted on a quiet rainy afternoon in October. Claims every patch of sunlight on the wooden floor and supervises morning coffee."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="block text-[12.5px] leading-relaxed opacity-85"
              />
            </div>

            <dl className={`grid grid-cols-2 gap-x-4 gap-y-3 border-y ${borderCol} py-3.5 text-[12px]`}>
              <div>
                <dt className="font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#92947B]">
                  Breed
                </dt>
                <dd className="mt-0.5 font-medium">
                  <InlineText
                    value={pg.extras?.petBreed || "Domestic Shorthair Tabby"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "petBreed", v)}
                  />
                </dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#92947B]">
                  Birthday
                </dt>
                <dd className="mt-0.5 font-medium">
                  <InlineText
                    value={pg.extras?.petBirthday || "October 14, 2023"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "petBirthday", v)}
                  />
                </dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#92947B]">
                  Personality
                </dt>
                <dd className="mt-0.5 font-medium">
                  <InlineText
                    value={pg.extras?.petTrait || "Gentle, curious, sun-seeker"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "petTrait", v)}
                  />
                </dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#92947B]">
                  Favorite Food
                </dt>
                <dd className="mt-0.5 font-medium">
                  <InlineText
                    value={pg.extras?.petFood || "Steamed salmon & tuna"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "petFood", v)}
                  />
                </dd>
              </div>
            </dl>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                {renderSlot(1, "aspect-[4/3] w-full", "Ảnh phụ 1")}
                <InlineText
                  value={pg.extras?.petSubCap1 || "AFTERNOON NAP"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petSubCap1", v)}
                  className={`block font-mono-meta text-[8.5px] uppercase tracking-[0.16em] ${inkMuted}`}
                />
              </div>
              <div className="space-y-1.5 pt-3">
                {renderSlot(2, "aspect-[4/3] w-full", "Ảnh phụ 2")}
                <InlineText
                  value={pg.extras?.petSubCap2 || "PAW DETAIL"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petSubCap2", v)}
                  className={`block font-mono-meta text-[8.5px] uppercase tracking-[0.16em] ${inkMuted}`}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* PAGE 03: LITTLE MOMENTS (FREEFORM ASYMMETRICAL COLLAGE)   */}
      {/* ========================================================= */}
      {layout === "pet-moments" && (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="block font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#565846]">
                PAGE {numStr} · FREEFORM SCRAPBOOK
              </span>
              <InlineText
                as="h2"
                value={customTitle || "Little Moments"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[30px] sm:text-[34px] italic leading-tight"
              />
            </div>
            <InlineText
              value={pg.extras?.petMomSub || "every ordinary day feels softer with you"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "petMomSub", v)}
              className="font-handwriting text-[18px] text-[#A77C5B]"
            />
          </div>

          <div className="my-auto grid grid-cols-12 items-center gap-4 sm:gap-5 py-2">
            <div className="col-span-12 sm:col-span-5 relative -rotate-2 bg-[#F7F5EF] p-2.5 pb-5 shadow-[0_14px_28px_-10px_rgba(41,41,41,0.18)]">
              <span className="pointer-events-none absolute -top-2 left-1/2 h-3 w-12 -translate-x-1/2 rotate-1 bg-[#92947B]/45" />
              {renderSlot(0, "aspect-[3/4] w-full", "Khoảnh khắc 1")}
              <div className="mt-2.5 flex items-baseline justify-between gap-2">
                <InlineText
                  value={pg.extras?.petMom1 || "chasing feather shadows"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petMom1", v)}
                  className="font-handwriting text-[17px] text-[#292929]"
                />
                <InlineText
                  value={pg.extras?.petMomDate1 || "14.12"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petMomDate1", v)}
                  className="font-mono-meta text-[8.5px] text-[#565846]"
                />
              </div>
            </div>

            <div className="col-span-7 sm:col-span-4 space-y-4">
              <div className="rotate-1 bg-[#F7F5EF] p-2 pb-3.5 shadow-[0_12px_24px_-10px_rgba(41,41,41,0.15)]">
                {renderSlot(1, "aspect-[4/3] w-full", "Khoảnh khắc 2")}
                <InlineText
                  value={pg.extras?.petMom2 || "morning watch · 08:10"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petMom2", v)}
                  className="mt-2 block font-handwriting text-[16px] text-[#292929]"
                />
              </div>
              <div className="-rotate-1 sm:-ml-4 bg-[#F7F5EF] p-2 pb-3.5 shadow-[0_12px_24px_-10px_rgba(41,41,41,0.15)]">
                {renderSlot(2, "aspect-square w-full", "Khoảnh khắc 3")}
                <InlineText
                  value={pg.extras?.petMom3 || "tiny velvet paws"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petMom3", v)}
                  className="mt-2 block font-handwriting text-[16px] text-[#292929]"
                />
              </div>
            </div>

            <div className="col-span-5 sm:col-span-3 relative rotate-2 sm:mt-8 bg-[#F7F5EF] p-2 pb-4 shadow-[0_14px_28px_-10px_rgba(41,41,41,0.16)]">
              <span className="pointer-events-none absolute -top-2 right-4 h-3 w-10 -rotate-3 bg-[#A77C5B]/45" />
              {renderSlot(3, "aspect-[2/3] w-full", "Khoảnh khắc 4")}
              <InlineText
                value={pg.extras?.petMom4 || "curled on linen"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "petMom4", v)}
                className="mt-2 block font-handwriting text-[16px] text-[#292929]"
              />
              <InlineText
                value={pg.extras?.petMomDate4 || "09.12.2026"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "petMomDate4", v)}
                className="block font-mono-meta text-[8px] text-[#565846]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#565846]">
            <span>SCRAPBOOK SERIES · VOL. 01</span>
            <span>PAGE {numStr} / 10</span>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 04: A DAY WITH YOU (FLOWING DIAGONAL TIMELINE)       */}
      {/* ========================================================= */}
      {layout === "pet-day" && (
        <>
          <div className={`flex flex-wrap items-end justify-between gap-2 border-b ${borderCol} pb-3`}>
            <div>
              <span className="block font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#92947B]">
                PAGE {numStr} · DAILY RHYTHM
              </span>
              <InlineText
                as="h2"
                value={customTitle || "A Day With You"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[28px] sm:text-[32px] leading-tight"
              />
            </div>
            <InlineText
              value={pg.extras?.petDaySpan || "07:30 AM — 09:00 PM"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "petDaySpan", v)}
              className="font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#A77C5B]"
            />
          </div>

          <div className="my-auto space-y-5">
            <div className="grid grid-cols-12 items-start gap-4 sm:gap-5">
              <div className="col-span-7 space-y-1.5">
                {renderSlot(0, "aspect-[16/10] w-full", "Buổi sáng")}
                <div className="flex items-center justify-between pt-0.5 font-mono-meta text-[9px] uppercase tracking-[0.14em] text-[#565846]">
                  <InlineText
                    value={pg.extras?.petT1 || "07:30 AM · SUNBEAM SEAT"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "petT1", v)}
                  />
                  <span className="text-[#A77C5B]">I</span>
                </div>
                <InlineText
                  value={
                    pg.extras?.petD1 ||
                    "First stop of the day: watching birds from the warm wooden sill."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petD1", v)}
                  className="block text-[11.5px] leading-relaxed opacity-85"
                />
              </div>

              <div className="col-span-5 pt-6 space-y-1.5">
                {renderSlot(1, "aspect-[4/4] w-full", "Buổi trưa")}
                <div className="flex items-center justify-between pt-0.5 font-mono-meta text-[9px] uppercase tracking-[0.14em] text-[#565846]">
                  <InlineText
                    value={pg.extras?.petT2 || "12:00 PM · DEEP NAP"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "petT2", v)}
                  />
                  <span className="text-[#A77C5B]">II</span>
                </div>
                <InlineText
                  value={pg.extras?.petD2 || "Two hours of uninterrupted sleep on linen."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petD2", v)}
                  className="block text-[11.5px] leading-relaxed opacity-85"
                />
              </div>
            </div>

            <div className={`border-t ${borderCol} pt-4 grid grid-cols-12 items-end gap-4 sm:gap-5`}>
              <div className="col-span-5 space-y-1.5">
                {renderSlot(2, "aspect-[4/4] w-full", "Buổi chiều")}
                <div className="flex items-center justify-between pt-0.5 font-mono-meta text-[9px] uppercase tracking-[0.14em] text-[#565846]">
                  <InlineText
                    value={pg.extras?.petT3 || "04:15 PM · PLAYTIME"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "petT3", v)}
                  />
                  <span className="text-[#A77C5B]">III</span>
                </div>
                <InlineText
                  value={pg.extras?.petD3 || "Chasing feather toys across the sunlit rug."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petD3", v)}
                  className="block text-[11.5px] leading-relaxed opacity-85"
                />
              </div>

              <div className="col-span-7 space-y-1.5">
                {renderSlot(3, "aspect-[16/10] w-full", "Buổi tối")}
                <div className="flex items-center justify-between pt-0.5 font-mono-meta text-[9px] uppercase tracking-[0.14em] text-[#565846]">
                  <InlineText
                    value={pg.extras?.petT4 || "08:30 PM · WINDING DOWN"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "petT4", v)}
                  />
                  <span className="text-[#A77C5B]">IV</span>
                </div>
                <InlineText
                  value={
                    pg.extras?.petD4 ||
                    "Quiet purring beside the knit blanket as the house settles."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petD4", v)}
                  className="block text-[11.5px] leading-relaxed opacity-85"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 05: THE DETAILS I LOVE (MACRO PHOTOGRAPHIC STUDY)    */}
      {/* ========================================================= */}
      {layout === "pet-details" && (
        <>
          <div className="flex items-baseline justify-between">
            <InlineText
              as="h2"
              value={customTitle || "The Details I Love"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-editorial text-[28px] sm:text-[34px] leading-tight"
            />
            <span className="font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#92947B]">
              PAGE {numStr} · MACRO STUDY
            </span>
          </div>

          <div className="my-auto grid grid-cols-12 items-start gap-5 sm:gap-7">
            <div className="col-span-12 sm:col-span-7 space-y-2.5">
              {renderSlot(0, "aspect-square w-full", "Cận cảnh bàn chân / mũi")}
              <div className={`flex justify-between border-t ${borderCol} pt-2 font-mono-meta text-[9px] uppercase tracking-[0.16em] ${inkMuted}`}>
                <InlineText
                  value={pg.extras?.petDetLabel1 || "01 · SOFT PAW PADS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petDetLabel1", v)}
                />
                <span>MACRO 50MM</span>
              </div>
              <InlineText
                value={
                  pg.extras?.petDetNote1 ||
                  "Warm pink toe beans tucked neatly against cream linen."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "petDetNote1", v)}
                className="block text-[12px] leading-relaxed opacity-85"
              />
            </div>

            <div className="col-span-12 sm:col-span-5 space-y-5">
              <div className="space-y-1.5">
                {renderSlot(1, "aspect-[4/3] w-full", "Cận cảnh mắt & râu")}
                <InlineText
                  value={pg.extras?.petDetLabel2 || "02 · AMBER EYES & WHISKERS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petDetLabel2", v)}
                  className="block pt-1 font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#92947B]"
                />
                <InlineText
                  value={
                    pg.extras?.petDetNote2 ||
                    "Quiet curiosity catching the afternoon window reflection."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petDetNote2", v)}
                  className="block text-[11.5px] leading-relaxed opacity-85"
                />
              </div>

              <div className={`border-t ${borderCol} pt-4 space-y-1.5`}>
                {renderSlot(2, "aspect-[4/3] w-full", "Cận cảnh bộ lông")}
                <InlineText
                  value={pg.extras?.petDetLabel3 || "03 · STRIPED TABBY COAT"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petDetLabel3", v)}
                  className="block pt-1 font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#92947B]"
                />
                <InlineText
                  value={
                    pg.extras?.petDetNote3 ||
                    "Soft charcoal and warm brown markings along his shoulders."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petDetNote3", v)}
                  className="block text-[11.5px] leading-relaxed opacity-85"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 06: OUR FAVORITE THINGS (CURATED VISUAL CLUSTERS)    */}
      {/* ========================================================= */}
      {layout === "pet-favorites" && (
        <>
          <div className="space-y-1 text-center">
            <span className="block font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#565846]">
              PAGE {numStr} · CURATED OBJECTS &amp; HABITS
            </span>
            <InlineText
              as="h2"
              value={customTitle || "Our Favorite Things"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[30px] sm:text-[34px] leading-tight"
            />
          </div>

          <div className="my-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 items-start py-2">
            {[
              {
                slot: 0,
                num: "01 · PLAY & BOWLS",
                titleKey: "petFavT1",
                titleDef: "Woven Cushion & Linen Mouse",
                descKey: "petFavD1",
                descDef: "His ceramic dish and the linen mouse carried room to room.",
                offset: "",
              },
              {
                slot: 1,
                num: "02 · SLEEPY SPOTS",
                titleKey: "petFavT2",
                titleDef: "The Corner Linen Sofa",
                descKey: "petFavD2",
                descDef: "Where every rainy afternoon turns into a three-hour nap.",
                offset: "sm:mt-7",
              },
              {
                slot: 2,
                num: "03 · RITUALS",
                titleKey: "petFavT3",
                titleDef: "Morning Sunbeam Watch",
                descKey: "petFavD3",
                descDef: "Chattering softly at sparrows outside the garden window.",
                offset: "sm:mt-2",
              },
            ].map((item) => (
              <div
                key={item.slot}
                className={`space-y-2.5 border border-[#D9CFC0] bg-[#F7F5EF] p-3 shadow-[0_10px_22px_-12px_rgba(41,41,41,0.14)] ${item.offset}`}
              >
                {renderSlot(item.slot, "aspect-[4/4] w-full", `Món yêu thích ${item.slot + 1}`)}
                <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.16em] text-[#92947B]">
                  {item.num}
                </span>
                <InlineText
                  as="div"
                  value={pg.extras?.[item.titleKey] || item.titleDef}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, item.titleKey, v)}
                  className="font-editorial text-[16px] font-semibold leading-snug text-[#292929]"
                />
                <InlineText
                  as="p"
                  value={pg.extras?.[item.descKey] || item.descDef}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, item.descKey, v)}
                  className="block text-[11.5px] leading-relaxed text-[#565846]"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-handwriting text-[17px] text-[#A77C5B]">
            <InlineText
              value={pg.extras?.petFavFoot || "small rituals that feel like home"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "petFavFoot", v)}
            />
            <span className="font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#565846]">
              COLLECTION {numStr}
            </span>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 07: OUTSIDE ADVENTURES (PANORAMIC + FIELD NOTES)     */}
      {/* ========================================================= */}
      {layout === "pet-outdoors" && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="block font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#92947B]">
                PAGE {numStr} · OUTDOOR JOURNAL
              </span>
              <InlineText
                as="h2"
                value={customTitle || "Outside Adventures"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[28px] sm:text-[32px] leading-tight"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9CFC0] bg-[#E9E2D7]/70 px-3 py-1 font-mono-meta text-[9.5px] uppercase tracking-[0.12em] text-[#292929]">
              <MapPin className="h-3 w-3 text-[#A77C5B]" />
              <InlineText
                value={pg.extras?.petGps || "11.94° N · GARDEN TRAIL"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "petGps", v)}
              />
            </span>
          </div>

          <div className="my-auto space-y-5">
            {renderSlot(0, "aspect-[16/8] w-full", "Ảnh toàn cảnh ngoài trời")}

            <div className="flex items-center gap-3 text-[#92947B]">
              <Compass className="h-3.5 w-3.5 shrink-0 text-[#A77C5B]" />
              <div className="h-px flex-1 bg-[#D9CFC0]" />
              <InlineText
                value={pg.extras?.petOutDate || "OCT 28 · LATE AFTERNOON"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "petOutDate", v)}
                className="font-mono-meta text-[9px] uppercase tracking-[0.16em]"
              />
            </div>

            <div className="grid grid-cols-12 items-center gap-4 sm:gap-5">
              <div className="col-span-12 sm:col-span-5 space-y-2">
                <InlineText
                  as="p"
                  value={
                    pg.story ||
                    "Ten minutes in the backyard grass—sniffing every wildflower, pausing at each breeze, and staying close to our footsteps."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block text-[12.5px] leading-relaxed opacity-90"
                />
                <InlineText
                  value={pg.extras?.petOutNote || "warm grass & autumn wind"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "petOutNote", v)}
                  className="block font-handwriting text-[17px] text-[#A77C5B]"
                />
              </div>

              <div className="col-span-12 sm:col-span-7 grid grid-cols-2 gap-3.5">
                {renderSlot(1, "aspect-[4/3] w-full", "Góc nhỏ 1")}
                {renderSlot(2, "aspect-[4/3] w-full", "Góc nhỏ 2")}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* PAGE 08: PHOTO BOOTH MEMORIES (VERTICAL 35MM FILM STRIP)  */}
      {/* ========================================================= */}
      {layout === "pet-photobooth" && (
        <div className="grid flex-1 grid-cols-12 items-center gap-5 sm:gap-8">
          <div className="col-span-12 sm:col-span-6 mx-auto w-full max-w-[300px] bg-[#292929] px-4 py-4 text-[#F7F5EF] shadow-[0_18px_36px_-14px_rgba(41,41,41,0.38)]">
            <div className="mb-3 flex items-center justify-between font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#E9E2D7]/75">
              <span>KODAK PORTRA 400</span>
              <span>STRIP {numStr}</span>
            </div>

            <div className="space-y-2.5">
              {[
                { slot: 0, code: "01A · POSE" },
                { slot: 1, code: "02A · REACH" },
                { slot: 2, code: "03A · STARE" },
                { slot: 3, code: "04A · SLEEP" },
              ].map((f) => (
                <div key={f.slot} className="space-y-1">
                  {renderSlot(f.slot, "aspect-[16/9] w-full", `Khung ${f.slot + 1}`)}
                  <div className="flex justify-between font-mono-meta text-[8px] tracking-[0.16em] text-[#E9E2D7]/70">
                    <span>{f.code}</span>
                    <span>35MM</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 sm:col-span-6 space-y-5">
            <span className="block font-mono-meta text-[9.5px] uppercase tracking-[0.22em] text-[#92947B]">
              PAGE {numStr} · ANALOG CONTACT STRIP
            </span>
            <InlineText
              as="h2"
              value={customTitle || "Photo Booth Memories"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[32px] sm:text-[38px] leading-[1.05]"
            />
            <InlineText
              as="p"
              value={
                pg.story ||
                "Four consecutive frames from a single Sunday roll—from sitting politely for the lens to leaping mid-air and curling back asleep ten minutes later."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="block text-[13px] leading-relaxed opacity-85"
            />
            <div className={`border-t ${borderCol} pt-4 space-y-1 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] ${inkMuted}`}>
              <InlineText
                value={pg.extras?.petCamera || "CAMERA · 35MM ANALOG"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "petCamera", v)}
                className="block"
              />
              <InlineText
                value={pg.extras?.petFilmDate || "DATE STAMP · 2026 · 11 · 22"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "petFilmDate", v)}
                className="block text-[#A77C5B]"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* PAGE 09: LITTLE THINGS TO REMEMBER (INTIMATE JOURNAL)     */}
      {/* ========================================================= */}
      {layout === "pet-remember" && (
        <div className="grid flex-1 grid-cols-12 items-start gap-5 sm:gap-7">
          <div className="col-span-12 sm:col-span-5 space-y-2.5">
            <div className="relative">
              {renderSlot(0, "aspect-[3/4] w-full", "Ảnh kỷ niệm chính")}
              <div className="mt-3 sm:absolute sm:-bottom-5 sm:-right-4 sm:w-28 rotate-2 border border-[#D9CFC0] bg-[#F7F5EF] p-1.5 shadow-md">
                {renderSlot(1, "aspect-square w-full", "Ảnh nhỏ")}
              </div>
            </div>
            <InlineText
              value={pg.extras?.petRemCap || "always greeting us at the front door"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "petRemCap", v)}
              className="block pt-5 font-handwriting text-[17px] text-[#A77C5B]"
            />
          </div>

          <div className="col-span-12 sm:col-span-7 flex flex-col justify-between space-y-5">
            <div className={`border-b ${borderCol} pb-3.5`}>
              <span className="block font-mono-meta text-[9px] uppercase tracking-[0.22em] text-[#92947B]">
                PAGE {numStr} · JOURNAL NOTES
              </span>
              <InlineText
                as="h2"
                value={customTitle || "Little Things To Remember"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="mt-0.5 block font-editorial text-[28px] sm:text-[32px] italic leading-tight"
              />
            </div>

            <div className="space-y-4">
              {[
                {
                  num: "NOTE 01 · FUNNY HABIT",
                  key: "petNote1",
                  def: "He taps my elbow gently with one paw whenever I stay at the desk past midnight.",
                  dateKey: "petNoteDate1",
                  dateDef: "OCT 2026",
                },
                {
                  num: "NOTE 02 · FAVORITE SOUND",
                  key: "petNote2",
                  def: "The tiny chirp he makes every time he wakes up and realizes someone is in the room.",
                  dateKey: "petNoteDate2",
                  dateDef: "NOV 2026",
                },
                {
                  num: "NOTE 03 · UNFORGETTABLE MOMENT",
                  key: "petNote3",
                  def: "Falling asleep across my open notebook during the first cold rain of November.",
                  dateKey: "petNoteDate3",
                  dateDef: "DEC 2026",
                },
              ].map((n, idx) => (
                <div
                  key={n.key}
                  className={idx < 2 ? `border-b ${borderCol} pb-4 space-y-1.5` : "space-y-1.5"}
                >
                  <div className="flex items-center justify-between font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#92947B]">
                    <span>{n.num}</span>
                    <InlineText
                      value={pg.extras?.[n.dateKey] || n.dateDef}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, n.dateKey, v)}
                    />
                  </div>
                  <InlineText
                    as="p"
                    value={pg.extras?.[n.key] || n.def}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, n.key, v)}
                    className="block text-[13px] leading-relaxed opacity-90"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
