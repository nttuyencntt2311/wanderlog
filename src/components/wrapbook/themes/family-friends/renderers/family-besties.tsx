"use client";

import type React from "react";
import { Check, ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  FAMILY_BESTIES_PAPERS,
  getFamilyBestiesLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const POP_SHADOW: React.CSSProperties = {
  boxShadow: "4px 4px 0px #191919",
};

const POP_SHADOW_SM: React.CSSProperties = {
  boxShadow: "2.5px 2.5px 0px #191919",
};

const POP_SHADOW_YELLOW: React.CSSProperties = {
  boxShadow: "5px 5px 0px #FFE44D",
};

const HALFTONE_BG: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(25, 25, 25, 0.13) 1.4px, transparent 1.4px)",
  backgroundSize: "13px 13px",
};

const ZINE_GRID_BG: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(40, 85, 217, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(40, 85, 217, 0.14) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
};

const TAPE_LIME: React.CSSProperties = {
  background:
    "repeating-linear-gradient(45deg, #B8E65C, #B8E65C 7px, #FFFFFF 7px, #FFFFFF 11px)",
  border: "2px solid #191919",
};

const TAPE_YELLOW: React.CSSProperties = {
  background:
    "repeating-linear-gradient(-45deg, #FFE44D, #FFE44D 7px, #191919 7px, #191919 9px)",
  border: "2px solid #191919",
};

const TAPE_RED: React.CSSProperties = {
  backgroundColor: "#F04452",
  backgroundImage: "radial-gradient(#FFFFFF 1.8px, transparent 1.8px)",
  backgroundSize: "9px 9px",
  border: "2px solid #191919",
};

const TORN_CLIP: React.CSSProperties = {
  clipPath:
    "polygon(0% 2%, 6% 0%, 13% 2%, 20% 0%, 28% 2%, 36% 0%, 44% 2%, 52% 0%, 60% 2%, 68% 0%, 76% 2%, 84% 0%, 92% 2%, 100% 0%, 100% 98%, 93% 100%, 85% 98%, 77% 100%, 69% 98%, 61% 100%, 53% 98%, 45% 100%, 37% 98%, 29% 100%, 21% 98%, 13% 100%, 6% 98%, 0% 100%)",
};

const GENERIC_TITLE_RE = /^(trang|page|khoảnh khắc trang)\s*\d+$/i;

export function renderFamilyBestiesPageInner(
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

  const layout = getFamilyBestiesLayout(pg, pageIndex);
  const paperId = pg.extras?.fbPaper || "auto";
  const showStickers = pg.extras?.fbShowStickers !== "false";

  const customPaperBg =
    paperId !== "auto"
      ? FAMILY_BESTIES_PAPERS.find((p) => p.id === paperId)?.bg
      : undefined;

  const rawTitle = (pg.title || "").trim();
  const safeTitle =
    rawTitle && !GENERIC_TITLE_RE.test(rawTitle) ? rawTitle : "";

  const extra = (key: string, fallback: string) => {
    const v = pg.extras?.[key];
    return v !== undefined && v !== "" ? v : fallback;
  };

  const setExtra = (key: string) => (val: string) => {
    updatePageExtra(pageIndex, key, val);
  };

  const setTitle = (val: string) => {
    updatePageAt(pageIndex, (p) => ({ ...p, title: val }));
  };

  const pageNumStr = String(pageIndex + 1).padStart(2, "0");
  const pad = isSpreadHalf ? "p-3.5 sm:p-4" : "p-5 sm:p-6";

  const openSlotPicker = (slotIndex: number) => {
    if (!canEdit) return;
    onSelectPage?.(pg.id);
    setPhotoTarget({ pageIndex, slotIndex });
    setOpenPopover("photo");
  };

  const renderPhotoSlot = (
    slotIndex: number,
    className: string,
    emptyBg = "bg-[#FFF1B6]"
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const ph = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        key={`fb-slot-${slotIndex}`}
        onClick={(e) => {
          if (!canEdit) return;
          e.stopPropagation();
          openSlotPicker(slotIndex);
        }}
        className={`relative overflow-hidden ${emptyBg} ${
          canEdit ? "cursor-pointer group" : ""
        } ${className}`}
      >
        {ph ? (
          <>
            <img
              src={ph.imageUrl}
              alt={ph.caption || "Besties Club"}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover transition duration-300 ${
                canEdit ? "group-hover:scale-[1.03]" : ""
              } ${getPhotoFocalClass(pg, ph.photoId)}`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
                <span className="rounded-full border-2 border-[#191919] bg-[#FFE44D] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#191919]">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center text-[#191919]/65">
            <ImagePlus className="h-4 w-4 shrink-0" />
            <span className="text-[9px] font-bold uppercase tracking-wider">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderPageBadge = (bg = "bg-[#FFE44D]", text = "text-[#191919]") => (
    <span
      style={POP_SHADOW_SM}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#191919] font-black text-[13px] ${bg} ${text}`}
    >
      {pageNumStr}
    </span>
  );

  // ==================== 01 · COVER — BESTIES CLUB ====================
  if (layout === "fb-cover") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#2855D9" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-white ${pad}`}
      >
        {showStickers && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border-[3px] border-[#191919] bg-[#F04452]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 bottom-16 h-24 w-44 -rotate-6 border-[3px] border-[#191919] bg-[#FFE44D]"
            />
          </>
        )}

        {/* Masthead */}
        <header className="relative z-10 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span
              style={POP_SHADOW_SM}
              className="inline-flex -rotate-2 items-center border-2 border-[#191919] bg-[#FFE44D] px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
            >
              <InlineText
                value={extra("fbIssue", "ISSUE NO. 01 · EST. OUR BEST DAYS")}
                onCommit={setExtra("fbIssue")}
                canEdit={canEdit}
                placeholder="ISSUE NO. 01"
              />
            </span>
            <span
              style={POP_SHADOW_SM}
              className="inline-flex rotate-2 items-center border-2 border-[#191919] bg-white px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
            >
              <InlineText
                value={extra("fbSquad", "THE CHAOS SQUAD · SINCE 2019")}
                onCommit={setExtra("fbSquad")}
                canEdit={canEdit}
                placeholder="THE CHAOS SQUAD"
              />
            </span>
          </div>

          <div className="mt-1">
            <h2
              style={{ textShadow: "4px 4px 0px #191919" }}
              className="font-black uppercase leading-[0.95] tracking-tight text-[#FFE44D] text-[34px] sm:text-[42px]"
            >
              <InlineText
                value={safeTitle || "BESTIES CLUB"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="BESTIES CLUB"
              />
            </h2>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span
                style={POP_SHADOW_SM}
                className="inline-block -rotate-1 border-2 border-[#191919] bg-[#F04452] px-2.5 py-0.5 font-hand text-[14px] font-bold text-[#191919]"
              >
                <InlineText
                  value={extra("fbSub", "FRIENDS FOREVER-ish!")}
                  onCommit={setExtra("fbSub")}
                  canEdit={canEdit}
                  placeholder="FRIENDS FOREVER-ish!"
                />
              </span>
              {showStickers && (
                <div className="flex items-center gap-1.5">
                  <svg
                    className="h-8 w-8 -rotate-12 drop-shadow-[2px_2px_0px_#191919]"
                    viewBox="0 0 48 48"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M26 4L10 26H22L18 44L38 20H25L26 4Z"
                      fill="#FFE44D"
                      stroke="#191919"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg
                    className="h-8 w-8 rotate-6 drop-shadow-[2px_2px_0px_#191919]"
                    viewBox="0 0 48 48"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="#B8E65C"
                      stroke="#191919"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="7"
                      fill="#FFFFFF"
                      stroke="#191919"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M12 14L20 20M28 28L36 34"
                      stroke="#191919"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Center Main Group Photo + 3 Stacked Photobooth Shots */}
        <section className="relative z-10 my-2.5 flex flex-1 items-center justify-center">
          <article
            style={POP_SHADOW_YELLOW}
            className="relative flex h-full w-[92%] -rotate-1 flex-col border-[3px] border-[#191919] bg-white p-2 pb-2.5"
          >
            {showStickers && (
              <div
                style={TAPE_LIME}
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-7 z-20 h-4 w-20 -rotate-6"
              />
            )}
            {renderPhotoSlot(
              0,
              "flex-1 w-full min-h-[165px] border-2 border-[#191919]",
              "bg-[#FFF1B6]"
            )}
            <div className="flex items-center justify-between gap-2 px-0.5 pt-2">
              <p className="font-hand text-[15px] font-bold leading-none text-[#191919]">
                <InlineText
                  value={extra("fbCoverCap", "MAIN CHARACTER ENERGY")}
                  onCommit={setExtra("fbCoverCap")}
                  canEdit={canEdit}
                  placeholder="MAIN CHARACTER ENERGY"
                />
              </p>
              <span className="border-2 border-[#191919] bg-[#B8E65C] px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase text-[#191919]">
                <InlineText
                  value={extra("fbVol", "VOL. 01")}
                  onCommit={setExtra("fbVol")}
                  canEdit={canEdit}
                  placeholder="VOL. 01"
                />
              </span>
            </div>
          </article>

          {/* 3 Stacked Photobooth Shots */}
          <div className="absolute -bottom-2 -right-1 z-30 flex items-end">
            <div
              style={POP_SHADOW_SM}
              className="w-16 -rotate-6 border-2 border-[#191919] bg-white p-1"
            >
              {renderPhotoSlot(1, "h-14 w-full", "bg-[#EFF0FF]")}
            </div>
            <div
              style={POP_SHADOW_SM}
              className="-ml-2.5 w-16 rotate-3 border-2 border-[#191919] bg-white p-1"
            >
              {renderPhotoSlot(2, "h-14 w-full", "bg-[#FFEDEC]")}
            </div>
            <div
              style={POP_SHADOW_SM}
              className="-ml-2.5 w-16 -rotate-2 border-2 border-[#191919] bg-white p-1"
            >
              {renderPhotoSlot(3, "h-14 w-full", "bg-[#D6FF87]")}
            </div>
          </div>

          {showStickers && (
            <svg
              className="pointer-events-none absolute -left-1 top-6 z-30 h-9 w-12 -rotate-12 drop-shadow-[2px_2px_0px_#191919]"
              viewBox="0 0 64 40"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="10"
                width="24"
                height="18"
                rx="4"
                fill="#191919"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <rect
                x="36"
                y="10"
                width="24"
                height="18"
                rx="4"
                fill="#191919"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <path d="M28 16H36" stroke="#FFFFFF" strokeWidth="3" />
            </svg>
          )}
        </section>

        {/* Footer */}
        <footer className="relative z-10 flex items-center justify-between pt-1.5">
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-white px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#191919]"
          >
            <InlineText
              value={extra("fbCoverFoot", "10 PAGES OF PURE CHAOS")}
              onCommit={setExtra("fbCoverFoot")}
              canEdit={canEdit}
              placeholder="10 PAGES OF PURE CHAOS"
            />
          </span>
          {renderPageBadge("bg-[#FFE44D]", "text-[#191919]")}
        </footer>
      </div>
    );
  }

  // ==================== 02 · MEET THE CREW ====================
  if (layout === "fb-crew") {
    const members = [
      {
        num: "#01",
        span: "col-span-7",
        border: "border-[#2855D9]",
        badgeBg: "bg-[#FFE44D] text-[#191919]",
        roleBg: "bg-[#2855D9] text-white",
        rot: "-rotate-1",
        nameKey: "fbCrew1Name",
        nameDef: 'ALEX "SUNNY"',
        roleKey: "fbCrew1Role",
        roleDef: "The funny one",
        descKey: "fbCrew1Desc",
        descDef: "Always brings the chaotic memes & loud laughs.",
        slot: 0,
      },
      {
        num: "#02",
        span: "col-span-5",
        border: "border-[#F04452]",
        badgeBg: "bg-[#B8E65C] text-[#191919]",
        roleBg: "bg-[#F04452] text-[#191919]",
        rot: "rotate-1",
        nameKey: "fbCrew2Name",
        nameDef: 'MAYA "CEO"',
        roleKey: "fbCrew2Role",
        roleDef: "The planner",
        descKey: "fbCrew2Desc",
        descDef: "Google Maps & itinerary queen.",
        slot: 1,
      },
      {
        num: "#03",
        span: "col-span-5",
        border: "border-[#B8E65C]",
        badgeBg: "bg-[#F04452] text-[#191919]",
        roleBg: "bg-[#B8E65C] text-[#191919]",
        rot: "rotate-1",
        nameKey: "fbCrew3Name",
        nameDef: 'SAM "SNACK"',
        roleKey: "fbCrew3Role",
        roleDef: "The foodie",
        descKey: "fbCrew3Desc",
        descDef: "Knows every late-night taco spot.",
        slot: 2,
      },
      {
        num: "#04",
        span: "col-span-7",
        border: "border-[#FFE44D]",
        badgeBg: "bg-[#2855D9] text-white",
        roleBg: "bg-[#FFE44D] text-[#191919]",
        rot: "-rotate-1",
        nameKey: "fbCrew4Name",
        nameDef: 'LEO "OMW"',
        roleKey: "fbCrew4Role",
        roleDef: "The always-late one",
        descKey: "fbCrew4Desc",
        descDef: '"Leaving in 5 mins" actually means 35 mins.',
        slot: 3,
      },
    ];

    return (
      <div
        style={{ ...HALFTONE_BG, backgroundColor: customPaperBg || "#FFFFFF" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#191919] ${pad}`}
      >
        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span
              style={POP_SHADOW_SM}
              className="mb-1 inline-block border-2 border-[#191919] bg-[#2855D9] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-white"
            >
              <InlineText
                value={extra("fbCrewKicker", "OUR LITTLE CHAOS TEAM")}
                onCommit={setExtra("fbCrewKicker")}
                canEdit={canEdit}
                placeholder="OUR LITTLE CHAOS TEAM"
              />
            </span>
            <h2 className="font-black uppercase leading-none tracking-tight text-[24px] sm:text-[28px]">
              <InlineText
                value={safeTitle || "MEET THE CREW"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="MEET THE CREW"
              />
            </h2>
          </div>
          {showStickers && (
            <div className="flex items-center gap-1">
              <svg
                className="h-7 w-7 -rotate-12 drop-shadow-[2px_2px_0px_#191919]"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M24 4L29 17L43 18L32 27L35 41L24 34L13 41L16 27L5 18L19 17L24 4Z"
                  fill="#FFE44D"
                  stroke="#191919"
                  strokeWidth="2.5"
                />
              </svg>
              <svg
                className="h-7 w-7 rotate-6 drop-shadow-[2px_2px_0px_#191919]"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M24 41C24 41 6 29.5 6 17.5C6 11.5 10.6 7.5 16 7.5C19.5 7.5 22.4 9.5 24 12C25.6 9.5 28.5 7.5 32 7.5C37.4 7.5 42 11.5 42 17.5C42 29.5 24 41 24 41Z"
                  fill="#F04452"
                  stroke="#191919"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          )}
        </header>

        <div className="relative z-10 my-2 grid flex-1 grid-cols-12 gap-2.5">
          {members.map((m) => (
            <article
              key={m.num}
              style={POP_SHADOW}
              className={`${m.span} ${m.border} ${m.rot} relative flex flex-col justify-between border-[3px] bg-white p-2`}
            >
              <span
                className={`absolute -top-2.5 ${
                  m.slot % 2 === 0 ? "-left-2" : "-right-2"
                } z-10 border-2 border-[#191919] px-1.5 py-0.5 text-[8px] font-black ${m.badgeBg}`}
              >
                {m.num}
              </span>
              {renderPhotoSlot(
                m.slot,
                "mb-1.5 flex-1 min-h-[78px] w-full border-2 border-[#191919]",
                "bg-[#EFF0FF]"
              )}
              <div>
                <div className="mb-0.5 flex flex-wrap items-center justify-between gap-1">
                  <h3 className="text-[11px] font-black uppercase leading-tight text-[#191919]">
                    <InlineText
                      value={extra(m.nameKey, m.nameDef)}
                      onCommit={setExtra(m.nameKey)}
                      canEdit={canEdit}
                      placeholder={m.nameDef}
                    />
                  </h3>
                  <span
                    className={`border border-[#191919] px-1.5 py-0.2 text-[7.5px] font-extrabold uppercase ${m.roleBg}`}
                  >
                    <InlineText
                      value={extra(m.roleKey, m.roleDef)}
                      onCommit={setExtra(m.roleKey)}
                      canEdit={canEdit}
                      placeholder={m.roleDef}
                    />
                  </span>
                </div>
                <p className="text-[9.5px] leading-snug text-[#474746]">
                  <InlineText
                    value={extra(m.descKey, m.descDef)}
                    onCommit={setExtra(m.descKey)}
                    canEdit={canEdit}
                    placeholder={m.descDef}
                  />
                </p>
              </div>
            </article>
          ))}
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-[#FFE44D] px-2.5 py-0.5 font-hand text-[12px] font-bold text-[#191919]"
          >
            <InlineText
              value={extra("fbCrewFoot", "BESTIES COLLECTIBLE EDITION")}
              onCommit={setExtra("fbCrewFoot")}
              canEdit={canEdit}
              placeholder="BESTIES COLLECTIBLE EDITION"
            />
          </span>
          {renderPageBadge("bg-[#2855D9]", "text-white")}
        </footer>
      </div>
    );
  }

  // ==================== 03 · OUR INSIDE JOKES ====================
  if (layout === "fb-jokes") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFE44D" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#191919] ${pad}`}
      >
        {showStickers && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -right-10 h-44 w-44 rounded-full border-[3px] border-[#191919] bg-[#F04452]"
          />
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span
              style={POP_SHADOW_SM}
              className="mb-1 inline-block border-2 border-[#191919] bg-[#2855D9] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-white"
            >
              <InlineText
                value={extra("fbJokesKicker", "INSIDE JOKES · LOL")}
                onCommit={setExtra("fbJokesKicker")}
                canEdit={canEdit}
                placeholder="INSIDE JOKES · LOL"
              />
            </span>
            <h2 className="font-black uppercase leading-none tracking-tight text-[24px] sm:text-[28px]">
              <InlineText
                value={safeTitle || "YOU HAD TO BE THERE."}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="YOU HAD TO BE THERE."
              />
            </h2>
          </div>
          <span
            style={POP_SHADOW_SM}
            className="rotate-6 border-2 border-[#191919] bg-[#F04452] px-2.5 py-0.5 text-[14px] font-black text-[#191919]"
          >
            LOL!
          </span>
        </header>

        <div className="relative z-10 my-2.5 grid flex-1 grid-cols-12 gap-2.5">
          {/* Bubble 1 */}
          <div
            style={POP_SHADOW}
            className="col-span-7 -rotate-1 flex flex-col justify-center rounded-xl border-[3px] border-[#191919] bg-white p-3"
          >
            <p className="mb-1 text-[8.5px] font-extrabold uppercase text-[#2855D9]">
              QUOTE #01
            </p>
            <p className="font-hand text-[14px] font-bold leading-snug text-[#191919]">
              <InlineText
                value={extra(
                  "fbQuote1",
                  '"We\'re literally just going for one quick drink..." (4 hours later)'
                )}
                onCommit={setExtra("fbQuote1")}
                canEdit={canEdit}
                placeholder="Nhập câu nói bất hủ #01..."
              />
            </p>
          </div>

          {/* Photo 1 */}
          <div
            style={POP_SHADOW}
            className="col-span-5 rotate-2 border-[3px] border-[#191919] bg-white p-1.5"
          >
            {renderPhotoSlot(0, "h-full min-h-[92px] w-full", "bg-[#EFF0FF]")}
          </div>

          {/* Photo 2 */}
          <div
            style={POP_SHADOW}
            className="col-span-4 -rotate-2 border-[3px] border-[#191919] bg-white p-1.5"
          >
            {renderPhotoSlot(1, "h-full min-h-[96px] w-full", "bg-[#FFEDEC]")}
          </div>

          {/* Bubble 2 */}
          <div
            style={POP_SHADOW}
            className="col-span-8 rotate-1 flex flex-col justify-center rounded-xl border-[3px] border-[#191919] bg-[#2855D9] p-3 text-white"
          >
            <p className="mb-1 text-[8.5px] font-extrabold uppercase text-[#FFE44D]">
              QUOTE #02
            </p>
            <p className="font-hand text-[14px] font-bold leading-snug text-white">
              <InlineText
                value={extra(
                  "fbQuote2",
                  "Ghi lại câu thoại mà chỉ nhóm mình mới hiểu..."
                )}
                onCommit={setExtra("fbQuote2")}
                canEdit={canEdit}
                placeholder="Nhập câu nói bất hủ #02..."
              />
            </p>
          </div>

          {/* Bubble 3 */}
          <div
            style={POP_SHADOW}
            className="col-span-6 flex flex-col justify-between rounded-xl border-[3px] border-[#191919] bg-white p-2.5"
          >
            <p className="mb-1 text-[8px] font-extrabold uppercase text-[#F04452]">
              FUNNIEST THING WE&apos;VE EVER SAID
            </p>
            <p className="font-hand text-[13px] font-bold leading-snug text-[#191919]">
              <InlineText
                value={extra("fbJoke3", "Câu nói cười bể bụng nhất...")}
                onCommit={setExtra("fbJoke3")}
                canEdit={canEdit}
                placeholder="Viết ở đây..."
              />
            </p>
          </div>

          {/* Bubble 4 */}
          <div
            style={POP_SHADOW}
            className="col-span-6 flex flex-col justify-between rounded-xl border-[3px] border-[#191919] bg-[#B8E65C] p-2.5"
          >
            <p className="mb-1 text-[8px] font-extrabold uppercase text-[#191919]">
              THE JOKE THAT NEVER GETS OLD
            </p>
            <p className="font-hand text-[13px] font-bold leading-snug text-[#191919]">
              <InlineText
                value={extra("fbJoke4", "Chuyện cũ nhắc lại vẫn cười...")}
                onCommit={setExtra("fbJoke4")}
                canEdit={canEdit}
                placeholder="Viết ở đây..."
              />
            </p>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-white px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
          >
            <InlineText
              value={extra("fbJokesFoot", "NO CONTEXT NEEDED")}
              onCommit={setExtra("fbJokesFoot")}
              canEdit={canEdit}
              placeholder="NO CONTEXT NEEDED"
            />
          </span>
          {renderPageBadge("bg-white", "text-[#191919]")}
        </footer>
      </div>
    );
  }

  // ==================== 04 · PHOTOBOOTH MADNESS ====================
  if (layout === "fb-booth") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F04452" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#191919] ${pad}`}
      >
        {showStickers && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/3 h-32 w-full -rotate-2 border-y-[3px] border-[#191919] bg-[#FFE44D]"
          />
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span
              style={POP_SHADOW_SM}
              className="mb-1 inline-block border-2 border-[#191919] bg-white px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
            >
              PHOTOBOOTH MADNESS
            </span>
            <h2
              style={{ textShadow: "3px 3px 0px #191919" }}
              className="font-black uppercase leading-none tracking-tight text-white text-[24px] sm:text-[28px]"
            >
              <InlineText
                value={safeTitle || "NO BAD PICTURES."}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="NO BAD PICTURES."
              />
            </h2>
          </div>
          <span
            style={POP_SHADOW_SM}
            className="rotate-3 border-2 border-[#191919] bg-[#FFE44D] px-2 py-0.5 text-[8.5px] font-extrabold uppercase text-[#191919]"
          >
            BEST SHOT ★
          </span>
        </header>

        <div className="relative z-10 my-2 grid flex-1 grid-cols-12 items-center gap-2.5">
          {/* Left column */}
          <div className="col-span-3 flex flex-col gap-3">
            <article
              style={POP_SHADOW}
              className="-rotate-6 border-[3px] border-[#191919] bg-white p-1"
            >
              {renderPhotoSlot(4, "mb-1 h-24 w-full", "bg-[#FFF1B6]")}
              <p className="text-center text-[8px] font-extrabold uppercase text-[#191919]">
                TAKE 01
              </p>
            </article>
            <div
              style={POP_SHADOW_SM}
              className="rotate-3 border-2 border-[#191919] bg-[#2855D9] p-1.5 text-center text-white"
            >
              <p className="font-hand text-[12px] font-bold leading-tight">
                SAY CHEESE!
              </p>
            </div>
          </div>

          {/* Center 4-Photo Vertical Photobooth Strip */}
          <div
            style={POP_SHADOW}
            className="relative col-span-6 flex h-full flex-col gap-1.5 border-[3px] border-[#191919] bg-white p-2"
          >
            {showStickers && (
              <div
                style={TAPE_YELLOW}
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/3 z-10 h-4 w-16"
              />
            )}
            {[0, 1, 2, 3].map((slot) =>
              renderPhotoSlot(
                slot,
                "flex-1 min-h-[56px] w-full border-2 border-[#191919]",
                "bg-[#EFF0FF]"
              )
            )}
            <p className="pt-0.5 text-center font-hand text-[12px] font-bold text-[#191919]">
              <InlineText
                value={extra("fbBoothLabel", "BESTIES BOOTH ★ 2025")}
                onCommit={setExtra("fbBoothLabel")}
                canEdit={canEdit}
                placeholder="BESTIES BOOTH ★ 2025"
              />
            </p>
          </div>

          {/* Right column */}
          <div className="col-span-3 flex flex-col gap-3">
            <div
              style={POP_SHADOW_SM}
              className="-rotate-3 border-2 border-[#191919] bg-[#B8E65C] p-1.5 text-center text-[#191919]"
            >
              <p className="text-[8.5px] font-extrabold uppercase">FLASH ON!</p>
            </div>
            <article
              style={POP_SHADOW}
              className="rotate-6 border-[3px] border-[#191919] bg-white p-1"
            >
              {renderPhotoSlot(5, "mb-1 h-24 w-full", "bg-[#D6FF87]")}
              <p className="text-center text-[8px] font-extrabold uppercase text-[#191919]">
                TAKE 02
              </p>
            </article>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-white px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
          >
            100% UNFILTERED
          </span>
          {renderPageBadge("bg-[#FFE44D]", "text-[#191919]")}
        </footer>
      </div>
    );
  }

  // ==================== 05 · THE HANGOUT MAP ====================
  if (layout === "fb-map") {
    const spots = [
      {
        num: "01",
        border: "border-[#2855D9]",
        pinBg: "bg-[#2855D9] text-white",
        rot: "-rotate-1",
        nameKey: "fbSpot1",
        nameDef: "CORNER CAFE",
        noteKey: "fbSpot1Note",
        noteDef: "Fav: Iced oat latte & croissants",
        slot: 0,
      },
      {
        num: "02",
        border: "border-[#F04452]",
        pinBg: "bg-[#F04452] text-[#191919]",
        rot: "rotate-1",
        nameKey: "fbSpot2",
        nameDef: "PIZZA ALLEY",
        noteKey: "fbSpot2Note",
        noteDef: "Memory: Friday midnight slices",
        slot: 1,
      },
      {
        num: "03",
        border: "border-[#FFE44D]",
        pinBg: "bg-[#FFE44D] text-[#191919]",
        rot: "rotate-1",
        nameKey: "fbSpot3",
        nameDef: "SUNSET PIER",
        noteKey: "fbSpot3Note",
        noteDef: "Fav: Barefoot walks at 6 PM",
        slot: 2,
      },
      {
        num: "04",
        border: "border-[#B8E65C]",
        pinBg: "bg-[#B8E65C] text-[#191919]",
        rot: "-rotate-1",
        nameKey: "fbSpot4",
        nameDef: "THE OVERLOOK",
        noteKey: "fbSpot4Note",
        noteDef: "Memory: Singing on the drive up",
        slot: 3,
      },
    ];

    return (
      <div
        style={{ ...ZINE_GRID_BG, backgroundColor: customPaperBg || "#FFFFFF" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#191919] ${pad}`}
      >
        {showStickers && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute right-3 top-2 z-20 h-3.5 w-12 rotate-6 border-2 border-[#191919] bg-[#FFE44D] shadow-[2px_2px_0_#191919]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-3 z-20 h-3 w-10 -rotate-6 border-2 border-[#191919] bg-[#B8E65C] shadow-[2px_2px_0_#191919]" />
          </>
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span
              style={POP_SHADOW_SM}
              className="mb-1 inline-block border-2 border-[#191919] bg-[#FFE44D] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
            >
              THE HANGOUT MAP
            </span>
            <h2 className="font-black uppercase leading-none tracking-tight text-[#2855D9] text-[24px] sm:text-[28px]">
              <InlineText
                value={safeTitle || "WHERE WE ALWAYS GO."}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="WHERE WE ALWAYS GO."
              />
            </h2>
          </div>
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-[#B8E65C] px-2 py-0.5 text-[8.5px] font-extrabold uppercase text-[#191919]"
          >
            4 PINS
          </span>
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2">
          {/* Top 2 spots */}
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            {spots.slice(0, 2).map((s) => (
              <article
                key={s.num}
                style={POP_SHADOW}
                className={`flex flex-col justify-between border-[3px] bg-white p-2 ${s.border} ${s.rot}`}
              >
                <div className="mb-1 flex items-center gap-1.5">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#191919] text-[8px] font-black ${s.pinBg}`}
                  >
                    {s.num}
                  </span>
                  <h3 className="truncate text-[10.5px] font-black uppercase text-[#191919]">
                    <InlineText
                      value={extra(s.nameKey, s.nameDef)}
                      onCommit={setExtra(s.nameKey)}
                      canEdit={canEdit}
                      placeholder={s.nameDef}
                    />
                  </h3>
                </div>
                {renderPhotoSlot(
                  s.slot,
                  "mb-1 flex-1 min-h-[70px] w-full border-2 border-[#191919]",
                  "bg-[#EFF0FF]"
                )}
                <p className="text-[9px] leading-snug text-[#191919]">
                  <InlineText
                    value={extra(s.noteKey, s.noteDef)}
                    onCommit={setExtra(s.noteKey)}
                    canEdit={canEdit}
                    placeholder={s.noteDef}
                  />
                </p>
              </article>
            ))}
          </div>

          {/* Center Doodle Route Strip */}
          <div
            style={POP_SHADOW_SM}
            className="flex items-center justify-around rounded-lg border-[3px] border-[#191919] bg-[#FFF1B6] px-2 py-1.5"
          >
            <span className="font-hand text-[11px] font-bold">01 CAFE</span>
            <span className="font-mono text-[10px] font-black text-[#2855D9]">
              ---&gt;
            </span>
            <span className="font-hand text-[11px] font-bold">02 PIZZA</span>
            <span className="font-mono text-[10px] font-black text-[#F04452]">
              ---&gt;
            </span>
            <span className="font-hand text-[11px] font-bold">03 BEACH</span>
            <span className="font-mono text-[10px] font-black text-[#2855D9]">
              ---&gt;
            </span>
            <span className="font-hand text-[11px] font-bold">04 RIDGE</span>
          </div>

          {/* Bottom 2 spots */}
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            {spots.slice(2, 4).map((s) => (
              <article
                key={s.num}
                style={POP_SHADOW}
                className={`flex flex-col justify-between border-[3px] bg-white p-2 ${s.border} ${s.rot}`}
              >
                <div className="mb-1 flex items-center gap-1.5">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#191919] text-[8px] font-black ${s.pinBg}`}
                  >
                    {s.num}
                  </span>
                  <h3 className="truncate text-[10.5px] font-black uppercase text-[#191919]">
                    <InlineText
                      value={extra(s.nameKey, s.nameDef)}
                      onCommit={setExtra(s.nameKey)}
                      canEdit={canEdit}
                      placeholder={s.nameDef}
                    />
                  </h3>
                </div>
                {renderPhotoSlot(
                  s.slot,
                  "mb-1 flex-1 min-h-[70px] w-full border-2 border-[#191919]",
                  "bg-[#FFF1B6]"
                )}
                <p className="text-[9px] leading-snug text-[#191919]">
                  <InlineText
                    value={extra(s.noteKey, s.noteDef)}
                    onCommit={setExtra(s.noteKey)}
                    canEdit={canEdit}
                    placeholder={s.noteDef}
                  />
                </p>
              </article>
            ))}
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-[#2855D9] px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-white"
          >
            LOCAL LEGENDS ONLY
          </span>
          {renderPageBadge("bg-[#FFE44D]", "text-[#191919]")}
        </footer>
      </div>
    );
  }

  // ==================== 06 · RANDOM ADVENTURES ====================
  if (layout === "fb-adventures") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#B8E65C" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#191919] ${pad}`}
      >
        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span
              style={POP_SHADOW_SM}
              className="mb-1 inline-block border-2 border-[#191919] bg-[#2855D9] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-white"
            >
              RANDOM ADVENTURES
            </span>
            <h2 className="font-black uppercase leading-none tracking-tight text-[24px] sm:text-[28px]">
              <InlineText
                value={safeTitle || "NO PLAN, JUST GO."}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="NO PLAN, JUST GO."
              />
            </h2>
          </div>
          <div className="rotate-3 border-2 border-dashed border-[#191919] bg-white px-2.5 py-1 text-[8.5px] font-extrabold uppercase">
            ONE-WAY TICKET ✈
          </div>
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          {/* Large Top Hero Photo */}
          <article
            style={POP_SHADOW}
            className="relative flex-[1.35] border-[3px] border-[#191919] bg-white p-1.5"
          >
            {showStickers && (
              <div
                style={TAPE_YELLOW}
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-8 h-4 w-20 -rotate-3"
              />
            )}
            {renderPhotoSlot(
              0,
              "h-full min-h-[125px] w-full border-2 border-[#191919]",
              "bg-[#EFF0FF]"
            )}
          </article>

          {/* 3 Collage Photos */}
          <div className="grid flex-[0.8] grid-cols-3 gap-2">
            {[
              { slot: 1, rot: "-rotate-2" },
              { slot: 2, rot: "rotate-2" },
              { slot: 3, rot: "-rotate-1" },
            ].map((item) => (
              <div
                key={item.slot}
                style={POP_SHADOW_SM}
                className={`border-[3px] border-[#191919] bg-white p-1 ${item.rot}`}
              >
                {renderPhotoSlot(
                  item.slot,
                  "h-full min-h-[68px] w-full",
                  "bg-[#FFF1B6]"
                )}
              </div>
            ))}
          </div>

          {/* 3 Prompt Boxes */}
          <div className="grid grid-cols-3 gap-2">
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-white p-2"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase text-[#2855D9]">
                Where did we go?
              </p>
              <p className="font-hand text-[12px] font-bold leading-snug text-[#191919]">
                <InlineText
                  value={extra("fbAdv1", "Up the coast!")}
                  onCommit={setExtra("fbAdv1")}
                  canEdit={canEdit}
                  placeholder="Up the coast!"
                />
              </p>
            </div>
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-white p-2"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase text-[#2855D9]">
                What happened?
              </p>
              <p className="font-hand text-[12px] font-bold leading-snug text-[#191919]">
                <InlineText
                  value={extra(
                    "fbAdv2",
                    "Missed the turn & found a hidden view."
                  )}
                  onCommit={setExtra("fbAdv2")}
                  canEdit={canEdit}
                  placeholder="What happened?"
                />
              </p>
            </div>
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-[#2855D9] p-2 text-white"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase text-[#FFE44D]">
                The unexpected moment
              </p>
              <p className="font-hand text-[12px] font-bold leading-snug text-white">
                <InlineText
                  value={extra("fbAdv3", "Double rainbow!")}
                  onCommit={setExtra("fbAdv3")}
                  canEdit={canEdit}
                  placeholder="Double rainbow!"
                />
              </p>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-white px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
          >
            SPONTANEOUS ENERGY
          </span>
          {renderPageBadge("bg-[#2855D9]", "text-white")}
        </footer>
      </div>
    );
  }

  // ==================== 07 · THE GROUP CHAT ====================
  if (layout === "fb-chat") {
    const bubbles = [
      {
        align: "self-start",
        bg: "bg-[#FFE44D]",
        whoKey: "fbChat1Who",
        whoDef: "MAYA:",
        msgKey: "fbChat1Msg",
        msgDef: "Are we actually going out tonight or staying in pajamas?",
      },
      {
        align: "self-end",
        bg: "bg-[#B8E65C]",
        whoKey: "fbChat2Who",
        whoDef: "ALEX:",
        msgKey: "fbChat2Msg",
        msgDef: "I'm already dressed... in my hoodie lol",
      },
      {
        align: "self-start",
        bg: "bg-[#FFEDEC]",
        whoKey: "fbChat3Who",
        whoDef: "SAM:",
        msgKey: "fbChat3Msg",
        msgDef: "Bringing iced coffee for everyone in 10!",
      },
      {
        align: "self-end",
        bg: "bg-[#EFF0FF]",
        whoKey: "fbChat4Who",
        whoDef: "LEO:",
        msgKey: "fbChat4Msg",
        msgDef: "On my way! (actually just woke up)",
      },
    ];

    return (
      <div
        style={{ backgroundColor: customPaperBg || "#2855D9" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-white ${pad}`}
      >
        {showStickers && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute right-3 top-2 z-20 h-3.5 w-12 rotate-6 border-2 border-[#191919] bg-[#FFE44D] shadow-[2px_2px_0_#191919]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-3 z-20 h-3 w-10 -rotate-6 border-2 border-[#191919] bg-[#B8E65C] shadow-[2px_2px_0_#191919]" />
          </>
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span
              style={POP_SHADOW_SM}
              className="mb-1 inline-block border-2 border-[#191919] bg-[#B8E65C] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
            >
              99+ UNREAD MESSAGES
            </span>
            <h2
              style={{ textShadow: "3px 3px 0px #191919" }}
              className="font-black uppercase leading-none tracking-tight text-[#FFE44D] text-[24px] sm:text-[28px]"
            >
              <InlineText
                value={safeTitle || "THE GROUP CHAT."}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="THE GROUP CHAT."
              />
            </h2>
          </div>
          <div
            style={POP_SHADOW}
            className="w-20 rotate-3 border-[3px] border-[#191919] bg-white p-1"
          >
            {renderPhotoSlot(0, "h-12 w-full", "bg-[#FFF1B6]")}
          </div>
        </header>

        {/* Phone Conversation Mockup */}
        <div
          style={POP_SHADOW_YELLOW}
          className="relative z-10 my-2 flex flex-1 flex-col justify-between rounded-xl border-[3px] border-[#191919] bg-white p-3 text-[#191919]"
        >
          <div className="mb-2 flex items-center justify-between border-b-2 border-[#191919] pb-1.5">
            <span className="text-[12px] font-black uppercase">
              <InlineText
                value={extra("fbChatTitle", "BESTIES ONLY ♥")}
                onCommit={setExtra("fbChatTitle")}
                canEdit={canEdit}
                placeholder="BESTIES ONLY ♥"
              />
            </span>
            <span className="rounded-full border-2 border-[#191919] bg-[#F04452] px-2 py-0.5 text-[8px] font-extrabold uppercase text-[#191919]">
              ONLINE
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-around gap-1.5">
            {bubbles.map((b, i) => (
              <div
                key={i}
                style={POP_SHADOW_SM}
                className={`${b.align} ${b.bg} max-w-[85%] rounded-xl border-2 border-[#191919] px-2.5 py-1.5`}
              >
                <p className="text-[8px] font-extrabold uppercase text-[#191919]">
                  <InlineText
                    value={extra(b.whoKey, b.whoDef)}
                    onCommit={setExtra(b.whoKey)}
                    canEdit={canEdit}
                    placeholder={b.whoDef}
                  />
                </p>
                <p className="text-[10.5px] leading-snug text-[#191919]">
                  <InlineText
                    value={extra(b.msgKey, b.msgDef)}
                    onCommit={setExtra(b.msgKey)}
                    canEdit={canEdit}
                    placeholder={b.msgDef}
                  />
                </p>
              </div>
            ))}
            <div
              style={POP_SHADOW_SM}
              className="self-start rounded-xl border-2 border-[#191919] bg-white px-2.5 py-1"
            >
              <p className="font-hand text-[12px] font-bold text-[#191919]">
                <InlineText
                  value={extra("fbChatIconic", "Write your iconic text here...")}
                  onCommit={setExtra("fbChatIconic")}
                  canEdit={canEdit}
                  placeholder="Write your iconic text here..."
                />
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 3 Stats */}
        <div className="relative z-10 mb-1.5 grid grid-cols-3 gap-2 text-[#191919]">
          <div
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-[#FFE44D] p-2"
          >
            <p className="text-[7.5px] font-extrabold uppercase">
              Most used emoji
            </p>
            <p className="font-hand text-[13px] font-bold">
              <InlineText
                value={extra("fbStatEmoji", "😭😭💀✨")}
                onCommit={setExtra("fbStatEmoji")}
                canEdit={canEdit}
                placeholder="😭😭💀✨"
              />
            </p>
          </div>
          <div
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-white p-2"
          >
            <p className="text-[7.5px] font-extrabold uppercase">
              Who texts most?
            </p>
            <p className="font-hand text-[12px] font-bold">
              <InlineText
                value={extra("fbStatMost", "Maya (24/7)")}
                onCommit={setExtra("fbStatMost")}
                canEdit={canEdit}
                placeholder="Maya (24/7)"
              />
            </p>
          </div>
          <div
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-[#B8E65C] p-2"
          >
            <p className="text-[7.5px] font-extrabold uppercase">
              Who disappears?
            </p>
            <p className="font-hand text-[12px] font-bold">
              <InlineText
                value={extra("fbStatGhost", "Leo (always)")}
                onCommit={setExtra("fbStatGhost")}
                canEdit={canEdit}
                placeholder="Leo (always)"
              />
            </p>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-0.5">
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-white px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
          >
            SCREENSHOT ARCHIVE
          </span>
          {renderPageBadge("bg-[#FFE44D]", "text-[#191919]")}
        </footer>
      </div>
    );
  }

  // ==================== 08 · PARTY PEOPLE ====================
  if (layout === "fb-party") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F04452" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#191919] ${pad}`}
      >
        {showStickers && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full border-[3px] border-[#191919] bg-[#FFE44D]"
          />
        )}

        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span
              style={POP_SHADOW_SM}
              className="mb-1 inline-block border-2 border-[#191919] bg-[#FFE44D] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
            >
              PARTY PEOPLE
            </span>
            <h2
              style={{ textShadow: "3px 3px 0px #191919" }}
              className="font-black uppercase leading-none tracking-tight text-white text-[24px] sm:text-[28px]"
            >
              <InlineText
                value={safeTitle || "GOOD TIMES ONLY."}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="GOOD TIMES ONLY."
              />
            </h2>
          </div>
          <span
            style={POP_SHADOW_SM}
            className="-rotate-3 border-2 border-[#191919] bg-[#2855D9] px-2.5 py-0.5 font-hand text-[13px] font-bold text-white"
          >
            YAY!
          </span>
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          {/* Center Large Party Photo */}
          <div className="flex flex-[1.3] justify-center">
            <article
              style={POP_SHADOW_YELLOW}
              className="relative h-full w-[88%] border-[3px] border-[#191919] bg-white p-1.5"
            >
              {showStickers && (
                <div
                  style={TAPE_RED}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 right-6 h-4 w-20 rotate-3"
                />
              )}
              {renderPhotoSlot(
                0,
                "h-full min-h-[120px] w-full border-2 border-[#191919]",
                "bg-[#FFF1B6]"
              )}
            </article>
          </div>

          {/* 3 Small Party Photos */}
          <div className="grid flex-[0.75] grid-cols-3 gap-2">
            {[
              { slot: 1, rot: "-rotate-2" },
              { slot: 2, rot: "rotate-2" },
              { slot: 3, rot: "-rotate-1" },
            ].map((item) => (
              <div
                key={item.slot}
                style={POP_SHADOW_SM}
                className={`border-[3px] border-[#191919] bg-white p-1 ${item.rot}`}
              >
                {renderPhotoSlot(
                  item.slot,
                  "h-full min-h-[64px] w-full",
                  "bg-[#EFF0FF]"
                )}
              </div>
            ))}
          </div>

          {/* 3 Party Prompts */}
          <div className="grid grid-cols-3 gap-2">
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-[#FFE44D] p-2"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase">
                The best celebration
              </p>
              <p className="font-hand text-[12px] font-bold">
                <InlineText
                  value={extra("fbParty1", "Rooftop NYE!")}
                  onCommit={setExtra("fbParty1")}
                  canEdit={canEdit}
                  placeholder="Rooftop NYE!"
                />
              </p>
            </div>
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-white p-2"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase">
                The funniest moment
              </p>
              <p className="font-hand text-[12px] font-bold">
                <InlineText
                  value={extra("fbParty2", "Karaoke battle")}
                  onCommit={setExtra("fbParty2")}
                  canEdit={canEdit}
                  placeholder="Karaoke battle"
                />
              </p>
            </div>
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-[#2855D9] p-2 text-white"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase text-[#FFE44D]">
                Who danced most?
              </p>
              <p className="font-hand text-[12px] font-bold text-white">
                <InlineText
                  value={extra("fbParty3", "Alex & Sam!")}
                  onCommit={setExtra("fbParty3")}
                  canEdit={canEdit}
                  placeholder="Alex & Sam!"
                />
              </p>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <span
            style={POP_SHADOW_SM}
            className="border-2 border-[#191919] bg-white px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
          >
            CONFETTI EVERYWHERE
          </span>
          {renderPageBadge("bg-[#FFE44D]", "text-[#191919]")}
        </footer>
      </div>
    );
  }

  // ==================== 09 · BEST FRIEND ENERGY ====================
  if (layout === "fb-energy") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FFFFFF" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#191919] ${pad}`}
      >
        <header className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <span
              style={POP_SHADOW_SM}
              className="mb-1 inline-block border-2 border-[#191919] bg-[#F04452] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#191919]"
            >
              BEST FRIEND ENERGY
            </span>
            <h2 className="font-black uppercase leading-none tracking-tight text-[#2855D9] text-[24px] sm:text-[28px]">
              <InlineText
                value={safeTitle || "GLAD I FOUND YOU."}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="GLAD I FOUND YOU."
              />
            </h2>
          </div>
          {showStickers && (
            <svg
              className="h-9 w-9 rotate-6 drop-shadow-[2px_2px_0px_#191919]"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M24 41C24 41 6 29.5 6 17.5C6 11.5 10.6 7.5 16 7.5C19.5 7.5 22.4 9.5 24 12C25.6 9.5 28.5 7.5 32 7.5C37.4 7.5 42 11.5 42 17.5C42 29.5 24 41 24 41Z"
                fill="#F04452"
                stroke="#191919"
                strokeWidth="2.5"
              />
            </svg>
          )}
        </header>

        <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
          {/* Large Duo/Group Photo */}
          <article
            style={POP_SHADOW}
            className="flex-[1.15] border-[3px] border-[#2855D9] bg-white p-1.5"
          >
            {renderPhotoSlot(
              0,
              "h-full min-h-[115px] w-full border-2 border-[#191919]",
              "bg-[#EFF0FF]"
            )}
          </article>

          {/* 2 Torn-Paper Note Areas */}
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            <div
              style={TORN_CLIP}
              className="flex flex-col justify-between border-2 border-[#191919] bg-[#EFF0FF] p-3"
            >
              <h3 className="mb-1 text-[11px] font-black leading-tight text-[#2855D9]">
                Things I appreciate about you
              </h3>
              <p className="flex-1 font-hand text-[12.5px] font-bold leading-relaxed text-[#191919]">
                <InlineText
                  value={extra(
                    "fbApprec",
                    "Luôn lắng nghe, luôn có mặt đúng lúc và chẳng bao giờ phán xét..."
                  )}
                  onCommit={setExtra("fbApprec")}
                  canEdit={canEdit}
                  placeholder="Viết những điều bạn trân trọng..."
                />
              </p>
            </div>
            <div
              style={TORN_CLIP}
              className="flex flex-col justify-between border-2 border-[#191919] bg-[#FFEDEC] p-3"
            >
              <h3 className="mb-1 text-[11px] font-black leading-tight text-[#F04452]">
                My favorite memory with you
              </h3>
              <p className="flex-1 font-hand text-[12.5px] font-bold leading-relaxed text-[#191919]">
                <InlineText
                  value={extra(
                    "fbFavMem",
                    "Đêm ngồi nói chuyện xuyên sáng và cười đến quên cả giờ về..."
                  )}
                  onCommit={setExtra("fbFavMem")}
                  canEdit={canEdit}
                  placeholder="Viết kỷ niệm bạn thích nhất..."
                />
              </p>
            </div>
          </div>

          {/* 3 Small Fill-in Boxes */}
          <div className="grid grid-cols-3 gap-2">
            <div
              style={POP_SHADOW_SM}
              className="border-2 border-[#191919] bg-white p-2"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase text-[#2855D9]">
                You always make me...
              </p>
              <p className="font-hand text-[11.5px] font-bold text-[#191919]">
                <InlineText
                  value={extra("fbFill1", "cười quên hết mệt mỏi")}
                  onCommit={setExtra("fbFill1")}
                  canEdit={canEdit}
                  placeholder="..."
                />
              </p>
            </div>
            <div
              style={POP_SHADOW_SM}
              className="border-2 border-[#191919] bg-white p-2"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase text-[#F04452]">
                I will never forget...
              </p>
              <p className="font-hand text-[11.5px] font-bold text-[#191919]">
                <InlineText
                  value={extra("fbFill2", "chuyến đi ngẫu hứng năm ấy")}
                  onCommit={setExtra("fbFill2")}
                  canEdit={canEdit}
                  placeholder="..."
                />
              </p>
            </div>
            <div
              style={POP_SHADOW_SM}
              className="border-2 border-[#191919] bg-white p-2"
            >
              <p className="mb-0.5 text-[7.5px] font-extrabold uppercase text-[#191919]">
                Let&apos;s never stop...
              </p>
              <p className="font-hand text-[11.5px] font-bold text-[#191919]">
                <InlineText
                  value={extra("fbFill3", "đồng hành cùng nhau!")}
                  onCommit={setExtra("fbFill3")}
                  canEdit={canEdit}
                  placeholder="..."
                />
              </p>
            </div>
          </div>
        </div>

        <footer className="relative z-10 flex items-center justify-between pt-1">
          <span className="font-hand text-[13px] font-bold text-[#2855D9]">
            MEMORIES FOR LIFE ♥
          </span>
          {renderPageBadge("bg-[#2855D9]", "text-white")}
        </footer>
      </div>
    );
  }

  // ==================== 10 · MORE TO COME... (FINALE) ====================
  const bucketItems = [
    {
      checkKey: "fbCheck1",
      textKey: "fbBucket1",
      defText: "Road trip ngắm bình minh biển",
      boxBg: "bg-[#B8E65C]",
    },
    {
      checkKey: "fbCheck2",
      textKey: "fbBucket2",
      defText: "Chụp một bộ photobooth mỗi năm",
      boxBg: "bg-[#FFE44D]",
    },
    {
      checkKey: "fbCheck3",
      textKey: "fbBucket3",
      defText: "Đi concert của nhóm nhạc yêu thích",
      boxBg: "bg-[#F04452]",
    },
    {
      checkKey: "fbCheck4",
      textKey: "fbBucket4",
      defText: "Cùng nhau đón giao thừa trên rooftop",
      boxBg: "bg-[#2855D9]",
    },
  ];

  return (
    <div
      style={{ backgroundColor: customPaperBg || "#FFE44D" }}
      className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#191919] ${pad}`}
    >
      <header className="relative z-10 flex items-center justify-between gap-2">
        <div>
          <span
            style={POP_SHADOW_SM}
            className="mb-1 inline-block border-2 border-[#191919] bg-[#2855D9] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-white"
          >
            PAGE {pageNumStr} · FINALE
          </span>
          <h2 className="font-black uppercase leading-[0.95] tracking-tight text-[26px] sm:text-[32px]">
            <InlineText
              value={safeTitle || "MORE TO COME..."}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="MORE TO COME..."
            />
          </h2>
        </div>
        {showStickers && (
          <svg
            className="h-9 w-9 rotate-12 drop-shadow-[2px_2px_0px_#191919]"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M26 4L10 26H22L18 44L38 20H25L26 4Z"
              fill="#2855D9"
              stroke="#191919"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </header>

      <div className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2.5">
        {/* Top Large Group Photo */}
        <article
          style={POP_SHADOW}
          className="flex-[1.15] border-[3px] border-[#191919] bg-white p-1.5"
        >
          {renderPhotoSlot(
            0,
            "h-full min-h-[120px] w-full border-2 border-[#191919]",
            "bg-[#FFF1B6]"
          )}
        </article>

        {/* Future Prompts + Bucket List */}
        <div className="grid flex-1 grid-cols-12 gap-2.5">
          <div className="col-span-6 flex flex-col justify-between gap-1.5">
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-white p-2"
            >
              <p className="text-[7.5px] font-extrabold uppercase text-[#2855D9]">
                Places we want to visit
              </p>
              <p className="font-hand text-[12px] font-bold text-[#191919]">
                <InlineText
                  value={extra("fbFuture1", "Seoul, Bali, Tokyo...")}
                  onCommit={setExtra("fbFuture1")}
                  canEdit={canEdit}
                  placeholder="Seoul, Bali, Tokyo..."
                />
              </p>
            </div>
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-white p-2"
            >
              <p className="text-[7.5px] font-extrabold uppercase text-[#F04452]">
                Things we want to try
              </p>
              <p className="font-hand text-[12px] font-bold text-[#191919]">
                <InlineText
                  value={extra("fbFuture2", "Pottery class & surfing")}
                  onCommit={setExtra("fbFuture2")}
                  canEdit={canEdit}
                  placeholder="Pottery class & surfing"
                />
              </p>
            </div>
            <div
              style={POP_SHADOW_SM}
              className="border-[3px] border-[#191919] bg-[#2855D9] p-2 text-white"
            >
              <p className="text-[7.5px] font-extrabold uppercase text-[#FFE44D]">
                Memories not made yet
              </p>
              <p className="font-hand text-[12px] font-bold text-white">
                <InlineText
                  value={extra("fbFuture3", "So many more!")}
                  onCommit={setExtra("fbFuture3")}
                  canEdit={canEdit}
                  placeholder="So many more!"
                />
              </p>
            </div>
          </div>

          {/* 4-Item Interactive Bucket List */}
          <div
            style={POP_SHADOW}
            className="col-span-6 flex flex-col justify-between border-[3px] border-[#191919] bg-white p-2.5"
          >
            <div>
              <h3 className="mb-1.5 text-[11px] font-black uppercase text-[#191919]">
                BUCKET LIST ★
              </h3>
              <ul className="flex flex-col gap-1.5">
                {bucketItems.map((item) => {
                  const checked = pg.extras?.[item.checkKey] === "true";
                  return (
                    <li
                      key={item.checkKey}
                      className="flex items-center gap-1.5"
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          if (!canEdit) return;
                          e.stopPropagation();
                          updatePageExtra(
                            pageIndex,
                            item.checkKey,
                            checked ? "false" : "true"
                          );
                        }}
                        className={`flex h-4 w-4 shrink-0 items-center justify-center border-2 border-[#191919] transition ${
                          item.boxBg
                        } ${canEdit ? "cursor-pointer hover:scale-105" : ""}`}
                        aria-label={item.defText}
                      >
                        {checked && (
                          <Check className="h-3 w-3 stroke-[3] text-[#191919]" />
                        )}
                      </button>
                      <span
                        className={`flex-1 border-b border-[#191919]/40 pb-0.5 text-[9.5px] leading-tight ${
                          checked ? "line-through opacity-60" : ""
                        }`}
                      >
                        <InlineText
                          value={extra(item.textKey, item.defText)}
                          onCommit={setExtra(item.textKey)}
                          canEdit={canEdit}
                          placeholder={item.defText}
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mt-2 border-t-2 border-[#191919] pt-1.5">
              <p className="text-[8px] font-extrabold uppercase text-[#2855D9]">
                NEXT MEETUP:{" "}
                <InlineText
                  value={extra("fbNextMeet", "____ / ____ / 2026")}
                  onCommit={setExtra("fbNextMeet")}
                  canEdit={canEdit}
                  placeholder="__ / __ / 2026"
                />
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="relative z-10 flex items-center justify-between pt-1">
        <span
          style={POP_SHADOW_SM}
          className="border-2 border-[#191919] bg-[#2855D9] px-2.5 py-0.5 text-[10px] font-black uppercase text-white"
        >
          <InlineText
            value={extra("fbFinaleFoot", "SAME PEOPLE, NEW STORIES.")}
            onCommit={setExtra("fbFinaleFoot")}
            canEdit={canEdit}
            placeholder="SAME PEOPLE, NEW STORIES."
          />
        </span>
        {renderPageBadge("bg-white", "text-[#191919]")}
      </footer>
    </div>
  );
}
