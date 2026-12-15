"use client";

import type React from "react";
import { ImagePlus, PawPrint, Sparkles, Star, Zap } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  PET_CLUB_PAPERS,
  getPetClubLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const POP_DOTS_DARK: React.CSSProperties = {
  backgroundImage: "radial-gradient(rgba(37, 37, 37, 0.22) 1.2px, transparent 1.2px)",
  backgroundSize: "15px 15px",
};

const POP_DOTS_LIGHT: React.CSSProperties = {
  backgroundImage: "radial-gradient(rgba(255, 246, 232, 0.24) 1.35px, transparent 1.35px)",
  backgroundSize: "16px 16px",
};

const POP_CARD_STYLE: React.CSSProperties = {
  border: "2.5px solid #252525",
  boxShadow: "5px 5px 0px #252525",
};

const POP_CARD_SM_STYLE: React.CSSProperties = {
  border: "2px solid #252525",
  boxShadow: "3px 3px 0px #252525",
};

export function renderPetClubPageInner(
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

  const layout = getPetClubLayout(pg, pageIndex);
  const paperId = pg.extras?.pcPaper || "auto";
  const paperMeta =
    PET_CLUB_PAPERS.find((p) => p.id === paperId) || PET_CLUB_PAPERS[0];
  const padCls = isSpreadHalf ? "p-4 sm:p-5" : "p-5 sm:p-8";
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  // Strategic alternating rhythm across the 10 distinct pages
  const defaultLayoutBg =
    layout === "pc-cover" || layout === "pc-bff"
      ? "#3155D9"
      : layout === "pc-moods"
      ? "#B7A0E8"
      : layout === "pc-awards"
      ? "#A8D8BD"
      : layout === "pc-play"
      ? "#F6D85B"
      : layout === "pc-chaos"
      ? "#EF654F"
      : "#FFF6E8";

  const resolvedBg = paperId === "auto" ? defaultLayoutBg : paperMeta.bg;
  const isCobaltBg = resolvedBg.toLowerCase() === "#3155d9";
  const useDotPattern =
    layout === "pc-cover" ||
    layout === "pc-moods" ||
    layout === "pc-play" ||
    layout === "pc-chaos" ||
    layout === "pc-bff";

  const pageSurfaceStyle: React.CSSProperties = {
    backgroundColor: resolvedBg,
    ...(useDotPattern ? (isCobaltBg ? POP_DOTS_LIGHT : POP_DOTS_DARK) : {}),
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
    extraClass = ""
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(e, slotIdx)}
        className={`group relative overflow-hidden bg-[#F3E6D0] ${sizeCls} ${extraClass} ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {photo ? (
          <>
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Pet Club ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(
                pg,
                photo.photoId
              )} transition duration-500 group-hover:scale-[1.04]`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/25">
                <span className="rounded-full border-2 border-[#252525] bg-[#FFF6E8] px-2.5 py-0.5 font-mono-meta text-[9px] font-bold uppercase tracking-wider text-[#252525] opacity-0 transition group-hover:opacity-100">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-1 text-[#252525]/60">
            <ImagePlus className="h-4 w-4" />
            <span className="font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.12em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderSpeechBubble = (
    titleKey: string,
    titleFallback: string,
    quoteKey: string,
    quoteFallback: string
  ) => (
    <div className="relative mb-3 w-full">
      <div
        className="rounded-2xl bg-[#FFF6E8] px-3 py-2 text-[#252525]"
        style={POP_CARD_SM_STYLE}
      >
        <div className="font-pop-display text-[13px] font-extrabold leading-tight text-[#252525]">
          <InlineText as="div"
            value={pg.extras?.[titleKey] || titleFallback}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, titleKey, v)}
            placeholder={titleFallback}
          />
        </div>
        <div className="mt-0.5 text-[10px] font-semibold leading-snug text-[#252525]/85">
          <InlineText as="div"
            value={pg.extras?.[quoteKey] || quoteFallback}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, quoteKey, v)}
            placeholder={quoteFallback}
          />
        </div>
      </div>
      {/* Crisp SVG Speech Tail */}
      <svg
        className="ml-5 -mt-[2px] h-3 w-5"
        viewBox="0 0 20 12"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 0 L10 10 L18 0 Z"
          fill="#FFF6E8"
          stroke="#252525"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="3" y1="0" x2="17" y2="0" stroke="#FFF6E8" strokeWidth="3" />
      </svg>
    </div>
  );

  /* =========================================================================
     PAGE 01 · WELCOME TO PET CLUB (Bold Graphic Magazine Cover)
     ========================================================================= */
  if (layout === "pc-cover") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        {/* Top Club Stamp Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6D85B] px-3 py-1 font-mono-meta text-[9px] font-bold uppercase tracking-wider text-[#252525]"
            style={POP_CARD_SM_STYLE}
          >
            <InlineText as="div"
              value={pg.extras?.pcIssue || "★ ISSUE NO. 01 · OFFICIAL CLUBHOUSE"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "pcIssue", v)}
              placeholder="ISSUE NO. 01"
            />
          </span>
          <span
            className="inline-flex items-center gap-1 rounded-full border-2 border-[#252525] bg-[#FFF6E8] px-3 py-1 font-mono-meta text-[9px] font-bold uppercase tracking-wider text-[#252525]"
          >
            <PawPrint className="h-3 w-3 text-[#3155D9]" />
            <InlineText as="div"
              value={pg.extras?.pcEst || "EST. 2026 · PAWS ALLOWED"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "pcEst", v)}
              placeholder="EST. 2026"
            />
          </span>
        </div>

        {/* Cover Hero Grid */}
        <div className="relative z-10 my-auto grid grid-cols-12 items-center gap-4 py-3">
          {/* Left: Oversized Title + Membership Strip */}
          <div className="col-span-7 flex flex-col items-start gap-3">
            <div
              className="inline-block -rotate-2 rounded-md border-2 border-[#252525] bg-[#EF654F] px-2.5 py-0.5 font-mono-meta text-[9px] font-bold uppercase tracking-[0.18em] text-[#252525]"
            >
              <InlineText as="div"
                value={pg.extras?.pcKicker || "WELCOME TO THE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcKicker", v)}
                placeholder="WELCOME TO THE"
              />
            </div>

            <h1
              className={`font-pop-display font-black uppercase leading-[0.9] tracking-tight ${
                isCobaltBg ? "text-[#F6D85B]" : "text-[#3155D9]"
              } ${isSpreadHalf ? "text-[44px] sm:text-[54px]" : "text-[54px] sm:text-[68px]"}`}
              style={{ textShadow: "4px 4px 0px #252525" }}
            >
              <InlineText as="div"
                value={customTitle || "PET\nCLUB!"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                placeholder="PET CLUB!"
              />
            </h1>

            <p
              className={`max-w-xs text-[11.5px] font-semibold leading-relaxed ${
                isCobaltBg ? "text-[#FFF6E8]" : "text-[#252525]"
              }`}
            >
              <InlineText as="div"
                value={
                  pg.story ||
                  "A joyful celebration of floppy ears, dramatic meows, midnight zoomies, and our favorite furry best friends."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                placeholder="Viết lời giới thiệu câu lạc bộ..."
              />
            </p>

            {/* Membership Card Strip */}
            <div
              className="grid w-full max-w-sm grid-cols-3 gap-2 rounded-2xl bg-[#FFF6E8] p-2.5 text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              <div>
                <div className="font-mono-meta text-[7.5px] font-bold uppercase text-[#252525]/70">
                  MEMBER ID
                </div>
                <div className="font-pop-display text-[12px] font-extrabold text-[#3155D9]">
                  <InlineText as="div"
                    value={pg.extras?.pcMemberId || "#001-PAW"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "pcMemberId", v)}
                    placeholder="#001-PAW"
                  />
                </div>
              </div>
              <div>
                <div className="font-mono-meta text-[7.5px] font-bold uppercase text-[#252525]/70">
                  CLUB RANK
                </div>
                <div className="font-pop-display text-[12px] font-extrabold text-[#252525]">
                  <InlineText as="div"
                    value={pg.extras?.pcRank || "VIP Boss"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "pcRank", v)}
                    placeholder="VIP Boss"
                  />
                </div>
              </div>
              <div>
                <div className="font-mono-meta text-[7.5px] font-bold uppercase text-[#252525]/70">
                  TREATS DUE
                </div>
                <div className="font-pop-display text-[12px] font-extrabold text-[#EF654F]">
                  <InlineText as="div"
                    value={pg.extras?.pcTreats || "Unlimited"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "pcTreats", v)}
                    placeholder="Unlimited"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Hero Arch Photo + Pop Shapes */}
          <div className="relative col-span-5 flex items-center justify-center">
            <div className="pointer-events-none absolute -top-3 -right-2 h-16 w-16 rounded-full border-[2.5px] border-[#252525] bg-[#A8D8BD]" />
            <div className="pointer-events-none absolute -bottom-2 -left-3 h-10 w-24 rotate-12 rounded-full border-[2.5px] border-[#252525] bg-[#B7A0E8]" />

            <div
              className="relative z-10 w-full overflow-hidden rounded-t-full rounded-b-3xl bg-[#F6D85B] p-1.5"
              style={POP_CARD_STYLE}
            >
              {renderSlot(
                0,
                "aspect-[3/4] w-full rounded-t-full rounded-b-2xl border-2 border-[#252525]",
                "Ảnh bìa Pet Club"
              )}
            </div>

            <div
              className="absolute -bottom-3 right-0 z-20 rotate-6 rounded-full bg-[#F6D85B] px-3 py-1 font-pop-display text-[10px] font-extrabold uppercase text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              <InlineText as="div"
                value={pg.extras?.pcBadge || "100% GOOD VIBES"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcBadge", v)}
                placeholder="100% GOOD VIBES"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`relative z-10 flex items-center justify-between font-mono-meta text-[8.5px] font-bold uppercase tracking-widest ${
            isCobaltBg ? "text-[#FFF6E8]/85" : "text-[#252525]/70"
          }`}
        >
          <span>PET CLUB · {authorName || "ARCHIVE"}</span>
          <span>PAGE {numStr}</span>
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 02 · THE MAIN CHARACTER (Character Introduction Poster)
     ========================================================================= */
  if (layout === "pc-character") {
    return (
      <div
        className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        {/* Top Banner */}
        <div className="flex flex-wrap items-end justify-between gap-2 border-b-[2.5px] border-[#252525] pb-3">
          <div>
            <span className="mb-1 inline-block rounded-md border-2 border-[#252525] bg-[#B7A0E8] px-2.5 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#252525]">
              PAGE {numStr} · CHARACTER SPOTLIGHT
            </span>
            <h2
              className={`font-pop-display font-black uppercase leading-none tracking-tight text-[#252525] ${
                isSpreadHalf ? "text-[28px] sm:text-[34px]" : "text-[34px] sm:text-[42px]"
              }`}
            >
              <InlineText as="div"
                value={customTitle || "MEET MOCHI"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                placeholder="MEET MOCHI"
              />
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { key: "pcTrait1", def: "NAP CHAMPION", bg: "#F6D85B" },
              { key: "pcTrait2", def: "SUNBEAM SEEKER", bg: "#A8D8BD" },
              { key: "pcTrait3", def: "SNACK BOSS", bg: "#EF654F" },
            ].map((t) => (
              <span
                key={t.key}
                className="rounded-full border-2 border-[#252525] px-2.5 py-0.5 font-mono-meta text-[8px] font-bold uppercase text-[#252525]"
                style={{ backgroundColor: t.bg }}
              >
                <InlineText as="div"
                  value={pg.extras?.[t.key] || t.def}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, t.key, v)}
                  placeholder={t.def}
                />
              </span>
            ))}
          </div>
        </div>

        {/* Main 12-Col Poster Body */}
        <div className="my-auto grid grid-cols-12 items-stretch gap-4 py-3">
          {/* Left: Tall Portrait in Tomato Frame */}
          <div className="col-span-5">
            <div
              className="h-full rounded-2xl bg-[#EF654F] p-2"
              style={POP_CARD_STYLE}
            >
              {renderSlot(
                0,
                "h-full min-h-[210px] w-full rounded-xl border-2 border-[#252525]",
                "Chân dung nhân vật chính"
              )}
            </div>
          </div>

          {/* Right: 2x2 Info Cards + Cobalt Stats Meter */}
          <div className="col-span-7 flex flex-col justify-between gap-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { key: "pcAge", label: "AGE", def: "3 Years Old", bg: "#F6D85B" },
                { key: "pcBreed", label: "BREED", def: "British Shorthair", bg: "#A8D8BD" },
                { key: "pcFood", label: "FAVORITE FOOD", def: "Salmon & Cheese", bg: "#B7A0E8" },
                { key: "pcHobby", label: "HOBBIES", def: "Box Sitting", bg: "#FFF6E8" },
              ].map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl p-2.5 text-[#252525]"
                  style={{ ...POP_CARD_SM_STYLE, backgroundColor: item.bg }}
                >
                  <div className="font-mono-meta text-[8px] font-bold uppercase opacity-75">
                    {item.label}
                  </div>
                  <div className="mt-0.5 font-pop-display text-[13.5px] font-extrabold leading-tight">
                    <InlineText as="div"
                      value={pg.extras?.[item.key] || item.def}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, item.key, v)}
                      placeholder={item.def}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Power Meters */}
            <div
              className="rounded-2xl bg-[#3155D9] p-3.5 text-[#FFF6E8]"
              style={POP_CARD_STYLE}
            >
              <div className="font-mono-meta text-[8.5px] font-bold uppercase tracking-widest text-[#F6D85B]">
                CHARACTER STATS
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="font-pop-display text-[12px] font-bold uppercase">
                  CUTENESS LEVEL
                </span>
                <div className="flex items-center gap-0.5 text-[#F6D85B]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span className="font-pop-display text-[12px] font-bold uppercase">
                  ZOOMIES ENERGY
                </span>
                <div className="flex items-center gap-0.5 text-[#F6D85B]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Zap
                      key={i}
                      className={`h-3.5 w-3.5 fill-current ${i === 4 ? "opacity-35" : ""}`}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-2.5 border-t border-[#FFF6E8]/25 pt-2 text-[10.5px] font-medium leading-snug text-[#FFF6E8]">
                <InlineText as="div"
                  value={
                    pg.story ||
                    "Signature move: Pretending the food bowl has been empty for three weeks straight."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  placeholder="Ghi chú tính cách đặc trưng..."
                />
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 03 · MOOD OF THE DAY (Expressive Grid + Speech Bubbles)
     ========================================================================= */
  if (layout === "pc-moods") {
    const moods = [
      {
        idx: 0,
        tKey: "pcM1T",
        tDef: "SLEEPY 😴",
        qKey: "pcM1Q",
        qDef: "\"5 more minutes... or 5 hours.\"",
        frameCls: "rounded-full bg-[#F6D85B] p-1",
        imgCls: "rounded-full",
      },
      {
        idx: 1,
        tKey: "pcM2T",
        tDef: "HUNGRY 🦴",
        qKey: "pcM2Q",
        qDef: "\"Is that cheese I hear?\"",
        frameCls: "rotate-2 rounded-2xl bg-[#F6D85B] p-1.5",
        imgCls: "rounded-xl",
      },
      {
        idx: 2,
        tKey: "pcM3T",
        tDef: "DRAMA QUEEN 🎭",
        qKey: "pcM3Q",
        qDef: "\"Nobody pet me for 4 minutes!\"",
        frameCls: "rounded-t-full rounded-b-xl bg-[#EF654F] p-1",
        imgCls: "rounded-t-full rounded-b-lg",
      },
      {
        idx: 3,
        tKey: "pcM4T",
        tDef: "HAPPY ☀️",
        qKey: "pcM4Q",
        qDef: "\"Best day ever! Let's go!\"",
        frameCls: "-rotate-2 rounded-2xl bg-[#A8D8BD] p-1.5",
        imgCls: "rounded-xl",
      },
    ];

    return (
      <div
        className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        <div className="text-center">
          <span className="inline-block rounded-full border-2 border-[#252525] bg-[#FFF6E8] px-3 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#252525]">
            PAGE {numStr} · DAILY EMOTION REPORT
          </span>
          <h2
            className={`mt-1.5 font-pop-display font-black uppercase tracking-tight ${
              isCobaltBg ? "text-[#F6D85B]" : "text-[#252525]"
            } ${isSpreadHalf ? "text-[28px]" : "text-[36px]"}`}
          >
            <InlineText as="div"
              value={customTitle || "MOOD OF THE DAY"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              placeholder="MOOD OF THE DAY"
            />
          </h2>
        </div>

        <div className="my-auto grid grid-cols-2 gap-4 py-2">
          {moods.map((m) => (
            <div key={m.idx} className="flex flex-col items-center">
              {renderSpeechBubble(m.tKey, m.tDef, m.qKey, m.qDef)}
              <div
                className={`w-full max-w-[165px] ${m.frameCls}`}
                style={POP_CARD_STYLE}
              >
                {renderSlot(
                  m.idx,
                  `aspect-square w-full border-2 border-[#252525] ${m.imgCls}`,
                  `Biểu cảm ${m.idx + 1}`
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 04 · THE PET AWARDS (Playful Award Ceremony)
     ========================================================================= */
  if (layout === "pc-awards") {
    return (
      <div
        className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-block rounded-md border-2 border-[#252525] bg-[#F6D85B] px-2.5 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider">
              PAGE {numStr} · ANNUAL GOLDEN PAWS
            </span>
            <h2
              className={`mt-1 font-pop-display font-black uppercase leading-none tracking-tight ${
                isCobaltBg ? "text-[#F6D85B]" : "text-[#252525]"
              } ${isSpreadHalf ? "text-[26px]" : "text-[34px]"}`}
            >
              <InlineText as="div"
                value={customTitle || "THE PET AWARDS"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                placeholder="THE PET AWARDS"
              />
            </h2>
          </div>
          <span
            className="rounded-full bg-[#3155D9] px-3 py-1 font-pop-display text-[10px] font-extrabold uppercase text-[#F6D85B]"
            style={POP_CARD_SM_STYLE}
          >
            ★ 5 WINNERS CROWNED ★
          </span>
        </div>

        {/* Top Podium (3 Awards) */}
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {[
            {
              idx: 0,
              cardBg: "#FFF6E8",
              badgeBg: "#F6D85B",
              bKey: "pcAw1B",
              bDef: "🏆 BEST SLEEPER",
              tKey: "pcAw1T",
              tDef: "18 Hours Straight",
              dKey: "pcAw1D",
              dDef: "Slept through the vacuum & thunder.",
              lift: "",
            },
            {
              idx: 1,
              cardBg: "#F6D85B",
              badgeBg: "#EF654F",
              bKey: "pcAw2B",
              bDef: "🥇 CUTEST FACE",
              tKey: "pcAw2T",
              tDef: "Instant Smile",
              dKey: "pcAw2D",
              dDef: "Melts every stranger on the block.",
              lift: "-translate-y-1",
            },
            {
              idx: 2,
              cardBg: "#FFF6E8",
              badgeBg: "#B7A0E8",
              bKey: "pcAw3B",
              bDef: "🥐 PRO BEGGAR",
              tKey: "pcAw3T",
              tDef: "Puppy Eyes 10/10",
              dKey: "pcAw3D",
              dDef: "Never missed a single fallen crumb.",
              lift: "",
            },
          ].map((aw) => (
            <div
              key={aw.idx}
              className={`flex flex-col rounded-2xl p-2.5 ${aw.lift}`}
              style={{ ...POP_CARD_SM_STYLE, backgroundColor: aw.cardBg }}
            >
              <span
                className="mb-1.5 inline-block self-start rounded-full border-[1.5px] border-[#252525] px-2 py-0.5 font-mono-meta text-[7.5px] font-bold uppercase text-[#252525]"
                style={{ backgroundColor: aw.badgeBg }}
              >
                <InlineText as="div"
                  value={pg.extras?.[aw.bKey] || aw.bDef}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, aw.bKey, v)}
                  placeholder={aw.bDef}
                />
              </span>
              {renderSlot(
                aw.idx,
                "aspect-[4/3] w-full rounded-xl border-2 border-[#252525]",
                `Giải ${aw.idx + 1}`
              )}
              <div className="mt-1.5 font-pop-display text-[12px] font-extrabold leading-tight">
                <InlineText as="div"
                  value={pg.extras?.[aw.tKey] || aw.tDef}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, aw.tKey, v)}
                  placeholder={aw.tDef}
                />
              </div>
              <p className="mt-0.5 text-[9.5px] font-semibold leading-snug text-[#252525]/80">
                <InlineText as="div"
                  value={pg.extras?.[aw.dKey] || aw.dDef}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, aw.dKey, v)}
                  placeholder={aw.dDef}
                />
              </p>
            </div>
          ))}
        </div>

        {/* Bottom 2 Horizontal Awards */}
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {[
            {
              idx: 3,
              badgeBg: "#3155D9",
              badgeTxt: "#FFF6E8",
              bKey: "pcAw4B",
              bDef: "⚡ FASTEST RUNNER",
              tKey: "pcAw4T",
              tDef: "Turbo Zoomies",
              dKey: "pcAw4D",
              dDef: "0 to 40 mph when the leash appears.",
            },
            {
              idx: 4,
              badgeBg: "#EF654F",
              badgeTxt: "#252525",
              bKey: "pcAw5B",
              bDef: "🎬 BIGGEST DRAMA",
              tKey: "pcAw5T",
              tDef: "Oscar Meow",
              dKey: "pcAw5D",
              dDef: "Demands doors open, then walks away.",
            },
          ].map((aw) => (
            <div
              key={aw.idx}
              className="flex items-center gap-2.5 rounded-2xl bg-[#FFF6E8] p-2.5"
              style={POP_CARD_SM_STYLE}
            >
              {renderSlot(
                aw.idx,
                "h-16 w-16 shrink-0 rounded-xl border-2 border-[#252525]",
                `Giải ${aw.idx + 1}`
              )}
              <div className="min-w-0">
                <span
                  className="inline-block rounded-full border border-[#252525] px-2 py-0.5 font-mono-meta text-[7.5px] font-bold uppercase"
                  style={{ backgroundColor: aw.badgeBg, color: aw.badgeTxt }}
                >
                  <InlineText as="div"
                    value={pg.extras?.[aw.bKey] || aw.bDef}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, aw.bKey, v)}
                    placeholder={aw.bDef}
                  />
                </span>
                <div className="mt-1 font-pop-display text-[12.5px] font-extrabold leading-tight">
                  <InlineText as="div"
                    value={pg.extras?.[aw.tKey] || aw.tDef}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, aw.tKey, v)}
                    placeholder={aw.tDef}
                  />
                </div>
                <p className="mt-0.5 text-[9.5px] font-semibold leading-snug text-[#252525]/80">
                  <InlineText as="div"
                    value={pg.extras?.[aw.dKey] || aw.dDef}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, aw.dKey, v)}
                    placeholder={aw.dDef}
                  />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 05 · COLOR MY WORLD (Modern-Art Color Block Study)
     ========================================================================= */
  if (layout === "pc-colorstudy") {
    return (
      <div
        className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            className={`font-pop-display font-black uppercase leading-none tracking-tight ${
              isCobaltBg ? "text-[#F6D85B]" : "text-[#252525]"
            } ${isSpreadHalf ? "text-[26px]" : "text-[34px]"}`}
          >
            <InlineText as="div"
              value={customTitle || "COLOR MY WORLD"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              placeholder="COLOR MY WORLD"
            />
          </h2>
          <span className="rounded-md bg-[#252525] px-2.5 py-1 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#FFF6E8]">
            PAGE {numStr} · POP COLOR STUDY
          </span>
        </div>

        {/* Mondrian-inspired Pop Art Color Grid */}
        <div className="my-auto grid grid-cols-12 gap-3 py-3">
          {/* Left Cobalt Block */}
          <div
            className="col-span-5 flex flex-col justify-between rounded-2xl bg-[#3155D9] p-3 text-[#FFF6E8]"
            style={POP_CARD_STYLE}
          >
            {renderSlot(
              0,
              "aspect-square w-full rounded-xl border-2 border-[#252525]",
              "Ảnh cận mắt / râu"
            )}
            <div className="mt-2.5 flex items-center justify-between gap-1">
              <span className="font-pop-display text-[12px] font-extrabold uppercase">
                <InlineText
                  value={pg.extras?.pcC1 || "COBALT GAZE"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcC1", v)}
                  placeholder="COBALT GAZE"
                />
              </span>
              <span className="rounded bg-[#252525] px-1.5 py-0.5 font-mono-meta text-[8.5px] font-bold text-[#F6D85B]">
                #3155D9
              </span>
            </div>
          </div>

          {/* Center Stack: Butter Yellow Type + Tomato Paws */}
          <div className="col-span-4 flex flex-col gap-3">
            <div
              className="flex flex-1 flex-col justify-between rounded-2xl bg-[#F6D85B] p-3 text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              <span className="font-mono-meta text-[8px] font-bold uppercase">
                <InlineText
                  value={pg.extras?.pcC2K || "SUNSHINE ENERGY"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcC2K", v)}
                  placeholder="SUNSHINE ENERGY"
                />
              </span>
              <div className="my-1 font-pop-display text-[16px] font-black uppercase leading-tight">
                <InlineText as="div"
                  value={pg.extras?.pcC2T || "GOLDEN HOURS & WARM PAWS"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcC2T", v)}
                  placeholder="GOLDEN HOURS"
                />
              </div>
              <span className="font-mono-meta text-[8.5px] font-bold">#F6D85B</span>
            </div>

            <div
              className="rounded-2xl bg-[#EF654F] p-2.5 text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              {renderSlot(
                1,
                "aspect-[4/3] w-full rounded-xl border-2 border-[#252525]",
                "Ảnh cận bàn chân"
              )}
              <div className="mt-1.5 flex items-center justify-between">
                <span className="font-pop-display text-[10.5px] font-extrabold uppercase">
                  <InlineText
                    value={pg.extras?.pcC3 || "TOMATO BEANS"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "pcC3", v)}
                    placeholder="TOMATO BEANS"
                  />
                </span>
                <span className="font-mono-meta text-[8px] font-bold">#EF654F</span>
              </div>
            </div>
          </div>

          {/* Right Stack: Lilac Toys + Mint Fresh */}
          <div className="col-span-3 flex flex-col gap-3">
            <div
              className="rounded-2xl bg-[#B7A0E8] p-2.5 text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              {renderSlot(
                2,
                "aspect-square w-full rounded-xl border-2 border-[#252525]",
                "Ảnh đồ chơi"
              )}
              <div className="mt-1.5 font-mono-meta text-[8px] font-bold uppercase">
                <InlineText as="div"
                  value={pg.extras?.pcC4 || "PLAY #B7A0E8"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcC4", v)}
                  placeholder="PLAY #B7A0E8"
                />
              </div>
            </div>

            <div
              className="flex flex-1 flex-col justify-center rounded-2xl bg-[#A8D8BD] p-3 text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              <span className="font-pop-display text-[14px] font-black uppercase leading-tight">
                <InlineText
                  value={pg.extras?.pcC5 || "MINT FRESH VIBES"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcC5", v)}
                  placeholder="MINT FRESH VIBES"
                />
              </span>
              <span className="mt-1 font-mono-meta text-[8.5px] font-bold">#A8D8BD</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 06 · PAWS & PLAY (Dynamic Action & Movement Collage)
     ========================================================================= */
  if (layout === "pc-play") {
    return (
      <div
        className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            className={`font-pop-display font-black uppercase leading-none tracking-tight ${
              isCobaltBg ? "text-[#F6D85B]" : "text-[#252525]"
            } ${isSpreadHalf ? "text-[28px]" : "text-[36px]"}`}
          >
            <InlineText as="div"
              value={customTitle || "PAWS & PLAY!"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              placeholder="PAWS & PLAY!"
            />
          </h2>
          <span className="rounded-full border-2 border-[#252525] bg-[#3155D9] px-3 py-1 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#FFF6E8]">
            PAGE {numStr} · ACTION LOG
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 items-center gap-4 py-3">
          {/* Left: Central Large Action Shot */}
          <div className="col-span-7 flex flex-col items-start">
            <div
              className="w-full rounded-2xl bg-[#FFF6E8] p-2.5"
              style={POP_CARD_STYLE}
            >
              {renderSlot(
                0,
                "aspect-[4/3] w-full rounded-xl border-2 border-[#252525]",
                "Ảnh nhảy / chạy chơi"
              )}
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <div
                className="-rotate-2 rounded-full bg-[#EF654F] px-3.5 py-1 font-pop-display text-[11px] font-extrabold uppercase text-[#252525]"
                style={POP_CARD_SM_STYLE}
              >
                <InlineText as="div"
                  value={pg.extras?.pcActionCallout || "↗ AIRBORNE AT 4:15 PM!"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcActionCallout", v)}
                  placeholder="↗ AIRBORNE AT 4:15 PM!"
                />
              </div>
              <svg
                className="h-6 w-10 text-[#252525]"
                viewBox="0 0 40 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2 18 C 12 4, 24 4, 35 12" />
                <path d="M29 6 L36 12 L28 16" />
              </svg>
            </div>
          </div>

          {/* Right: 3 Activity Snapshots */}
          <div className="col-span-5 flex flex-col gap-2.5">
            {[
              {
                idx: 1,
                tagBg: "#A8D8BD",
                kKey: "pcPl1K",
                kDef: "01 · SPRINT",
                tKey: "pcPl1T",
                tDef: "Full Speed Ahead",
                dKey: "pcPl1D",
                dDef: "Ears flapping in the breeze.",
              },
              {
                idx: 2,
                tagBg: "#B7A0E8",
                kKey: "pcPl2K",
                kDef: "02 · EXPLORE",
                tKey: "pcPl2T",
                tDef: "Garden Patrol",
                dKey: "pcPl2D",
                dDef: "Inspecting every butterfly.",
              },
              {
                idx: 3,
                tagBg: "#EF654F",
                kKey: "pcPl3K",
                kDef: "03 · SQUEAK",
                tKey: "pcPl3T",
                tDef: "Toy Pile Victory",
                dKey: "pcPl3D",
                dDef: "Every plushie rescued.",
              },
            ].map((act) => (
              <div
                key={act.idx}
                className="flex items-center gap-2.5 rounded-2xl bg-[#FFF6E8] p-2"
                style={POP_CARD_SM_STYLE}
              >
                {renderSlot(
                  act.idx,
                  "h-16 w-16 shrink-0 rounded-xl border-2 border-[#252525]",
                  `Hoạt động ${act.idx}`
                )}
                <div className="min-w-0">
                  <span
                    className="inline-block rounded border border-[#252525] px-1.5 py-0.5 font-mono-meta text-[7.5px] font-bold uppercase"
                    style={{ backgroundColor: act.tagBg }}
                  >
                    <InlineText as="div"
                      value={pg.extras?.[act.kKey] || act.kDef}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, act.kKey, v)}
                      placeholder={act.kDef}
                    />
                  </span>
                  <div className="mt-0.5 font-pop-display text-[12px] font-extrabold leading-tight">
                    <InlineText as="div"
                      value={pg.extras?.[act.tKey] || act.tDef}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, act.tKey, v)}
                      placeholder={act.tDef}
                    />
                  </div>
                  <p className="text-[9.5px] font-semibold leading-snug text-[#252525]/80">
                    <InlineText as="div"
                      value={pg.extras?.[act.dKey] || act.dDef}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, act.dKey, v)}
                      placeholder={act.dDef}
                    />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 07 · PET CLUB MEMBERS (Collectible Directory)
     ========================================================================= */
  if (layout === "pc-members") {
    const members = [
      {
        idx: 0,
        bg: "#F6D85B",
        dark: false,
        shape: "rounded-full",
        idKey: "pcMem1Id",
        idDef: "#001 · CAPTAIN",
        nKey: "pcMem1N",
        nDef: "Sunny",
        bKey: "pcMem1B",
        bDef: "Greets every guest with a tennis ball.",
      },
      {
        idx: 1,
        bg: "#B7A0E8",
        dark: false,
        shape: "rounded-2xl",
        idKey: "pcMem2Id",
        idDef: "#002 · NAP VP",
        nKey: "pcMem2N",
        nDef: "Mochi",
        bKey: "pcMem2B",
        bDef: "Professional sunbeam & keyboard warmer.",
      },
      {
        idx: 2,
        bg: "#A8D8BD",
        dark: false,
        shape: "rounded-t-full rounded-b-lg",
        idKey: "pcMem3Id",
        idDef: "#003 · SNACK CFO",
        nKey: "pcMem3N",
        nDef: "Waffle",
        bKey: "pcMem3B",
        bDef: "Short legs, big appetite, louder bark.",
      },
      {
        idx: 3,
        bg: "#EF654F",
        dark: false,
        shape: "rounded-full",
        idKey: "pcMem4Id",
        idDef: "#004 · DIVA",
        nKey: "pcMem4N",
        nDef: "Pickle",
        bKey: "pcMem4B",
        bDef: "Judges your outfit from the bookshelf.",
      },
      {
        idx: 4,
        bg: "#3155D9",
        dark: true,
        shape: "rounded-2xl",
        idKey: "pcMem5Id",
        idDef: "#005 · SPRINTER",
        nKey: "pcMem5N",
        nDef: "Biscuit",
        bKey: "pcMem5B",
        bDef: "Believes every squirrel is a rival.",
      },
      {
        idx: 5,
        bg: "#FFF6E8",
        dark: false,
        shape: "rounded-3xl",
        idKey: "pcMem6Id",
        idDef: "#006 · LOOKOUT",
        nKey: "pcMem6N",
        nDef: "Nori",
        bKey: "pcMem6B",
        bDef: "Neighborhood bird-watch shift leader.",
      },
    ];

    return (
      <div
        className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        <div className="flex flex-wrap items-end justify-between gap-2 border-b-[2.5px] border-[#252525] pb-3">
          <div>
            <span className="mb-1 inline-block rounded-md border-2 border-[#252525] bg-[#3155D9] px-2.5 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#FFF6E8]">
              PAGE {numStr} · OFFICIAL ROSTER
            </span>
            <h2
              className={`font-pop-display font-black uppercase leading-none tracking-tight ${
                isCobaltBg ? "text-[#F6D85B]" : "text-[#252525]"
              } ${isSpreadHalf ? "text-[26px]" : "text-[34px]"}`}
            >
              <InlineText as="div"
                value={customTitle || "PET CLUB MEMBERS"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                placeholder="PET CLUB MEMBERS"
              />
            </h2>
          </div>
          <span
            className={`font-mono-meta text-[8.5px] font-bold uppercase ${
              isCobaltBg ? "text-[#FFF6E8]" : "text-[#252525]"
            }`}
          >
            6 ACTIVE MEMBERS · ALL WELCOME
          </span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-3 py-3">
          {members.map((m) => (
            <div
              key={m.idx}
              className={`flex items-center gap-2.5 rounded-2xl p-2.5 ${
                m.dark ? "text-[#FFF6E8]" : "text-[#252525]"
              }`}
              style={{ ...POP_CARD_SM_STYLE, backgroundColor: m.bg }}
            >
              {renderSlot(
                m.idx,
                `h-14 w-14 shrink-0 border-2 border-[#252525] ${m.shape}`,
                `#${m.idx + 1}`
              )}
              <div className="min-w-0">
                <div
                  className={`font-mono-meta text-[7.5px] font-bold uppercase ${
                    m.dark ? "text-[#F6D85B]" : "text-[#252525]/80"
                  }`}
                >
                  <InlineText as="div"
                    value={pg.extras?.[m.idKey] || m.idDef}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, m.idKey, v)}
                    placeholder={m.idDef}
                  />
                </div>
                <div className="font-pop-display text-[13.5px] font-extrabold leading-tight">
                  <InlineText as="div"
                    value={pg.extras?.[m.nKey] || m.nDef}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, m.nKey, v)}
                    placeholder={m.nDef}
                  />
                </div>
                <p className="mt-0.5 text-[9.5px] font-semibold leading-snug opacity-85">
                  <InlineText as="div"
                    value={pg.extras?.[m.bKey] || m.bDef}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, m.bKey, v)}
                    placeholder={m.bDef}
                  />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 08 · CHAOS MODE (Humorous Comic Scrapbook)
     ========================================================================= */
  if (layout === "pc-chaos") {
    return (
      <div
        className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="-rotate-1 rounded-2xl bg-[#F6D85B] px-4 py-1.5"
            style={POP_CARD_SM_STYLE}
          >
            <h2
              className={`font-pop-display font-black uppercase leading-none tracking-tight text-[#252525] ${
                isSpreadHalf ? "text-[24px]" : "text-[32px]"
              }`}
            >
              <InlineText as="div"
                value={customTitle || "CHAOS MODE!!"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                placeholder="CHAOS MODE!!"
              />
            </h2>
          </div>
          <span className="rounded-full border-2 border-[#252525] bg-[#FFF6E8] px-3 py-1 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#252525]">
            PAGE {numStr} · UNFILTERED MOMENTS
          </span>
        </div>

        {/* 3-Column Tilted Comic Collage */}
        <div className="my-auto grid grid-cols-12 items-center gap-3 py-3">
          {/* Left */}
          <div className="col-span-4 flex flex-col gap-2">
            {renderSpeechBubble(
              "pcCh1T",
              "\"WHO ATE THE TREATS?!\"",
              "pcCh1Q",
              "Definitely not the one by the jar."
            )}
            <div
              className="-rotate-3 rounded-2xl bg-[#FFF6E8] p-2"
              style={POP_CARD_STYLE}
            >
              {renderSlot(
                0,
                "aspect-square w-full rounded-xl border-2 border-[#252525]",
                "Khoảnh khắc lầy 1"
              )}
            </div>
          </div>

          {/* Center */}
          <div className="col-span-4 flex flex-col items-center">
            <div
              className="w-full rotate-2 rounded-2xl bg-[#F6D85B] p-2"
              style={POP_CARD_STYLE}
            >
              {renderSlot(
                1,
                "aspect-[4/5] w-full rounded-xl border-2 border-[#252525]",
                "Khoảnh khắc lầy 2"
              )}
            </div>
            <div className="relative z-10 -mt-3 rotate-1 rounded-full border-2 border-[#FFF6E8] bg-[#252525] px-3.5 py-1 font-pop-display text-[11px] font-extrabold uppercase text-[#F6D85B] shadow-md">
              <InlineText as="div"
                value={pg.extras?.pcCh2Badge || "3:00 AM CONCERT! 🎤"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcCh2Badge", v)}
                placeholder="3:00 AM CONCERT!"
              />
            </div>
          </div>

          {/* Right */}
          <div className="col-span-4 flex flex-col gap-3">
            <div
              className="rotate-3 rounded-2xl bg-[#A8D8BD] p-2"
              style={POP_CARD_STYLE}
            >
              {renderSlot(
                2,
                "aspect-[4/3] w-full rounded-xl border-2 border-[#252525]",
                "Khoảnh khắc lầy 3"
              )}
            </div>
            <div
              className="rounded-2xl bg-[#FFF6E8] p-3"
              style={POP_CARD_SM_STYLE}
            >
              <div className="font-mono-meta text-[8.5px] font-bold uppercase text-[#EF654F]">
                <InlineText as="div"
                  value={pg.extras?.pcCh3K || "INCIDENT LOG #42"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcCh3K", v)}
                  placeholder="INCIDENT LOG #42"
                />
              </div>
              <p className="mt-1 text-[10px] font-semibold leading-snug text-[#252525]">
                <InlineText as="div"
                  value={
                    pg.story ||
                    "Zero regrets. Would knock over the plant pot again."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  placeholder="Ghi chú vụ quậy phá..."
                />
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 09 · THE GOOD VIBES ARCHIVE (Mixed-Ratio Memory Collage)
     ========================================================================= */
  if (layout === "pc-archive") {
    return (
      <div
        className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
        style={pageSurfaceStyle}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-block rounded-md border-2 border-[#252525] bg-[#A8D8BD] px-2.5 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#252525]">
              PAGE {numStr} · SCRAPBOOK ARCHIVE
            </span>
            <h2
              className={`mt-1 font-pop-display font-black uppercase leading-none tracking-tight ${
                isCobaltBg ? "text-[#F6D85B]" : "text-[#252525]"
              } ${isSpreadHalf ? "text-[24px]" : "text-[32px]"}`}
            >
              <InlineText as="div"
                value={customTitle || "THE GOOD VIBES ARCHIVE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                placeholder="THE GOOD VIBES ARCHIVE"
              />
            </h2>
          </div>
          <span
            className="rounded-full bg-[#F6D85B] px-3 py-1 font-pop-display text-[10px] font-extrabold uppercase text-[#252525]"
            style={POP_CARD_SM_STYLE}
          >
            ✿ EVERYDAY MAGIC ✿
          </span>
        </div>

        {/* Mixed-Ratio Colorful Framed Collage */}
        <div className="my-auto grid grid-cols-12 gap-3 py-3">
          {/* Tall Cobalt Frame */}
          <div
            className="col-span-5 flex flex-col rounded-2xl bg-[#3155D9] p-2.5 text-[#FFF6E8]"
            style={POP_CARD_STYLE}
          >
            {renderSlot(
              0,
              "aspect-[4/5] w-full flex-1 rounded-xl border-2 border-[#252525]",
              "Ảnh nắng sáng"
            )}
            <p className="mt-2 px-0.5 text-[10px] font-bold leading-snug text-[#FFF6E8]">
              <InlineText as="div"
                value={pg.extras?.pcAr1 || "Morning coffee & window watching."}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcAr1", v)}
                placeholder="Chú thích ảnh 1..."
              />
            </p>
          </div>

          {/* Right 7 Cols: 2 Squares + Wide Mint Memory Card */}
          <div className="col-span-7 grid grid-cols-2 gap-3">
            <div
              className="rounded-2xl bg-[#F6D85B] p-2 text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              {renderSlot(
                1,
                "aspect-square w-full rounded-xl border-2 border-[#252525]",
                "Ảnh sân vườn"
              )}
              <p className="mt-1.5 text-[9.5px] font-bold leading-snug">
                <InlineText as="div"
                  value={pg.extras?.pcAr2 || "Spring blossoms in the yard."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcAr2", v)}
                  placeholder="Chú thích ảnh 2..."
                />
              </p>
            </div>

            <div
              className="rounded-2xl bg-[#B7A0E8] p-2 text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              {renderSlot(
                2,
                "aspect-square w-full rounded-xl border-2 border-[#252525]",
                "Ảnh bàn chân"
              )}
              <p className="mt-1.5 text-[9.5px] font-bold leading-snug">
                <InlineText as="div"
                  value={pg.extras?.pcAr3 || "Tiny toe beans on warm linen."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcAr3", v)}
                  placeholder="Chú thích ảnh 3..."
                />
              </p>
            </div>

            <div
              className="col-span-2 flex items-center gap-3 rounded-2xl bg-[#A8D8BD] p-2.5 text-[#252525]"
              style={POP_CARD_SM_STYLE}
            >
              {renderSlot(
                3,
                "h-20 w-24 shrink-0 rounded-xl border-2 border-[#252525]",
                "Ảnh kỷ niệm 4"
              )}
              <div className="min-w-0">
                <span className="inline-block rounded border border-[#252525] bg-[#FFF6E8] px-1.5 py-0.5 font-mono-meta text-[7.5px] font-bold uppercase">
                  MEMORY NOTE
                </span>
                <div className="mt-1 font-pop-display text-[13.5px] font-extrabold leading-tight">
                  <InlineText as="div"
                    value={pg.extras?.pcArTitle || "Simple Days, Big Love"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "pcArTitle", v)}
                    placeholder="Simple Days, Big Love"
                  />
                </div>
                <p className="mt-0.5 text-[9.5px] font-semibold leading-snug text-[#252525]/85">
                  <InlineText as="div"
                    value={
                      pg.story ||
                      "Collected from slow Sundays, messy fur on the couch, and endless tail wags."
                    }
                    canEdit={canEdit}
                    onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                    placeholder="Lời nhắn kỷ niệm..."
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     PAGE 10 · BEST FRIENDS FOREVER (Celebratory Closing Poster)
     ========================================================================= */
  return (
    <div
      className={`flex flex-1 h-full w-full flex-col justify-between ${padCls} text-[#252525]`}
      style={pageSurfaceStyle}
    >
      <div className="my-auto grid grid-cols-12 items-center gap-5 py-2">
        {/* Left: Emotional Sunset Photo in Butter Frame */}
        <div className="relative col-span-6">
          <div
            className="rounded-3xl bg-[#F6D85B] p-2.5"
            style={POP_CARD_STYLE}
          >
            {renderSlot(
              0,
              "aspect-[4/5] w-full rounded-2xl border-2 border-[#252525]",
              "Ảnh kết Best Friends Forever"
            )}
          </div>
          <div
            className="absolute -top-3 -right-2 flex h-10 w-10 rotate-12 items-center justify-center rounded-full bg-[#EF654F] text-[#FFF6E8]"
            style={POP_CARD_SM_STYLE}
          >
            <Sparkles className="h-4 w-4" />
          </div>
        </div>

        {/* Right: Bold Closing Poster Message */}
        <div className="col-span-6 flex flex-col items-start gap-3.5">
          <span
            className="inline-flex items-center gap-1 rounded-full bg-[#EF654F] px-3 py-1 font-mono-meta text-[8.5px] font-bold uppercase tracking-wider text-[#252525]"
            style={POP_CARD_SM_STYLE}
          >
            ♥ PAGE {numStr} · CLUBHOUSE FINALE ♥
          </span>

          <h2
            className={`font-pop-display font-black uppercase leading-[0.92] tracking-tight ${
              isCobaltBg ? "text-[#F6D85B]" : "text-[#3155D9]"
            } ${isSpreadHalf ? "text-[34px] sm:text-[42px]" : "text-[42px] sm:text-[52px]"}`}
            style={{ textShadow: "4px 4px 0px #252525" }}
          >
            <InlineText as="div"
              value={customTitle || "BEST\nFRIENDS\nFOREVER"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              placeholder="BEST FRIENDS FOREVER"
            />
          </h2>

          <div
            className="w-full rounded-2xl bg-[#FFF6E8] p-4 text-[#252525]"
            style={POP_CARD_STYLE}
          >
            <p className="text-[11px] font-semibold leading-relaxed text-[#252525]">
              <InlineText as="div"
                value={
                  pg.story ||
                  "Thank you for every muddy pawprint, every warm greeting at the door, and every quiet evening curled up together. You make every ordinary day feel like a festival."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                placeholder="Viết lời nhắn gửi bạn đồng hành..."
              />
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#252525] pt-2.5">
              <span className="font-mono-meta text-[8.5px] font-bold uppercase text-[#252525]">
                <InlineText
                  value={pg.extras?.pcSigned || `SIGNED: ${authorName || "YOUR HUMAN"}`}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcSigned", v)}
                  placeholder="SIGNED: YOUR HUMAN"
                />
              </span>
              <span className="rounded-full border-2 border-[#252525] bg-[#A8D8BD] px-2.5 py-0.5 font-pop-display text-[9px] font-extrabold uppercase text-[#252525]">
                ★ LIFETIME MEMBER ★
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
