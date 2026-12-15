"use client";

import type React from "react";
import { Check, ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  LOVE_GREEN_PAPERS,
  getLoveGreenLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const WASHI_MIST_STYLE: React.CSSProperties = {
  background: "rgba(203, 233, 229, 0.85)",
  borderLeft: "2px dashed rgba(33, 102, 75, 0.35)",
  borderRight: "2px dashed rgba(33, 102, 75, 0.35)",
};

const WASHI_LIME_STYLE: React.CSSProperties = {
  background: "rgba(215, 235, 121, 0.85)",
  borderLeft: "2px dashed rgba(33, 102, 75, 0.3)",
  borderRight: "2px dashed rgba(33, 102, 75, 0.3)",
};

function LeafHeartSvg({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 20C12 20 5 14.5 5 9C5 6.2 7.2 4 10 4C11.3 4 12 4.8 12 4.8C12 4.8 12.7 4 14 4C16.8 4 19 6.2 19 9C19 14.5 12 20 12 20Z" />
    </svg>
  );
}

function CompassSvg({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="2.5" />
      <polygon points="24,10 29,24 24,38 19,24" fill="#D7EB79" stroke="#21664B" strokeWidth="2" />
      <circle cx="24" cy="24" r="2.5" fill="#21664B" />
    </svg>
  );
}

const DEFAULT_DISCOVERIES: {
  title: string;
  desc: string;
  num: string;
  cardBg: string;
  badgeCls: string;
  defaultChecked: boolean;
}[] = [
  {
    title: "A tiny wildflower",
    desc: "Soft pink petals growing right beside the mossy roots.",
    num: "01",
    cardBg: "bg-[#CBE9E5]/45",
    badgeCls: "bg-[#21664B] text-[#ED9BB7]",
    defaultChecked: true,
  },
  {
    title: "A beautiful butterfly",
    desc: "Landed quietly on your backpack for ten whole seconds.",
    num: "02",
    cardBg: "bg-[#D7EB79]/45",
    badgeCls: "bg-[#FFFDF3] text-[#21664B]",
    defaultChecked: true,
  },
  {
    title: "A giant fern leaf",
    desc: "Almost as big as an umbrella in the shade.",
    num: "03",
    cardBg: "bg-[#8FBF83]/25",
    badgeCls: "bg-[#16866B] text-[#FFFDF3]",
    defaultChecked: true,
  },
  {
    title: "A little forest mushroom",
    desc: "Tucked neatly under a fallen branch.",
    num: "04",
    cardBg: "bg-white",
    badgeCls: "bg-[#FFFDF3] text-[#FF996E] border border-[#FF996E]",
    defaultChecked: false,
  },
  {
    title: "A hidden stream",
    desc: "Heard the gentle splash before we even saw the water.",
    num: "05",
    cardBg: "bg-[#CBE9E5]/45",
    badgeCls: "bg-[#FFFDF3] text-[#16866B]",
    defaultChecked: false,
  },
];

export function renderLoveGreenPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
): React.ReactNode {
  const {
    canEdit,
    onSelectPage,
    photoMap,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;

  void isSpreadHalf;
  const layout = getLoveGreenLayout(pg, pageIndex);
  const paperId = pg.extras?.lgPaper || "auto";
  const paperChoice =
    LOVE_GREEN_PAPERS.find((p) => p.id === paperId) || LOVE_GREEN_PAPERS[0];
  const showWashi = pg.extras?.lgShowWashi !== "false";

  const rawTitle = (pg.title || "").trim();
  const isGenericTitle = /^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(rawTitle);
  const customTitle = isGenericTitle ? "" : rawTitle;

  const pageNum = String(pageIndex + 1).padStart(2, "0");
  const getEx = (key: string, fallback: string) => pg.extras?.[key] ?? fallback;
  const setEx = (key: string) => (v: string) => updatePageExtra(pageIndex, key, v);

  const openPhotoPicker = (e: React.MouseEvent, slotIdx: number) => {
    e.stopPropagation();
    if (!canEdit) return;
    onSelectPage(pg.id);
    setPhotoTarget({ pageIndex, slotIndex: slotIdx });
    setOpenPopover("photo");
  };

  const renderPhoto = (
    slotIdx: number,
    className: string,
    placeholderBg = "bg-[#DCEEE7] text-[#21664B]/80"
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const ph = pid ? photoMap.get(pid) : undefined;
    if (!ph) {
      return (
        <div
          onClick={(e) => openPhotoPicker(e, slotIdx)}
          className={`flex flex-col items-center justify-center gap-1 ${placeholderBg} ${className} ${
            canEdit ? "cursor-pointer hover:opacity-90" : ""
          }`}
        >
          <ImagePlus className="h-4 w-4 opacity-80" />
          <span className="font-mono-meta text-[8px] font-semibold uppercase tracking-[0.14em]">
            {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
          </span>
        </div>
      );
    }
    return (
      <div
        onClick={(e) => openPhotoPicker(e, slotIdx)}
        className={`relative overflow-hidden ${className} ${
          canEdit ? "cursor-pointer group" : ""
        }`}
      >
        <img
          src={ph.imageUrl}
          alt={ph.caption || `Into The Green ${slotIdx + 1}`}
          crossOrigin="anonymous"
          className={`h-full w-full object-cover transition duration-500 ${
            canEdit ? "group-hover:scale-[1.03]" : ""
          } ${getPhotoFocalClass(pg, ph.photoId)}`}
          loading="lazy"
          decoding="async"
        />
        {canEdit && (
          <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0D261D]/0 transition group-hover:bg-[#0D261D]/30">
            <span className="rounded-full bg-[#D7EB79] px-2.5 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.14em] text-[#21664B] opacity-0 transition group-hover:opacity-100">
              Đổi ảnh
            </span>
          </div>
        )}
      </div>
    );
  };

  const resolveBg = (defaultHex: string) =>
    paperId === "auto" ? defaultHex : paperChoice.bg;

  const isDarkHex = (hex: string) => hex.toLowerCase() === "#0d261d";

  // ==================== 01 · COVER — INTO THE GREEN WITH YOU ====================
  if (layout === "lg-cover") {
    const bg = resolveBg("#FFFDF3");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        <div
          className={`flex items-center justify-between border-b pb-2.5 text-[8.5px] font-bold uppercase tracking-[0.18em] ${
            dark ? "border-[#D7EB79]/30 text-[#D7EB79]" : "border-[#21664B]/25 text-[#16866B]"
          }`}
        >
          <InlineText
            as="span"
            value={getEx("lgCovVol", "OUR FOREST DATE · VOL. 04")}
            canEdit={canEdit}
            onCommit={setEx("lgCovVol")}
          />
          <span className="rounded-full bg-[#D7EB79] px-2.5 py-0.5 text-[8px] font-extrabold text-[#21664B]">
            <InlineText
              as="span"
              value={getEx("lgCovBadge", "TROPICAL ESCAPE")}
              canEdit={canEdit}
              onCommit={setEx("lgCovBadge")}
            />
          </span>
          <span>{pageNum} / 10</span>
        </div>

        <div className="relative my-3 flex-1 min-h-0">
          <div className="relative h-full w-full overflow-hidden rounded-[22px] border-2 border-[#21664B]/20 shadow-lg">
            {renderPhoto(0, "h-full w-full", "bg-[#194A37] text-[#D7EB79]/80")}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D261D]/85 via-transparent to-[#0D261D]/30" />

            {showWashi && (
              <div
                className="absolute left-3.5 top-3.5 -rotate-2 px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#21664B]"
                style={WASHI_MIST_STYLE}
              >
                <InlineText
                  as="span"
                  value={getEx("lgCovTape", "SUNDAY IN THE WILD")}
                  canEdit={canEdit}
                  onCommit={setEx("lgCovTape")}
                />
              </div>
            )}

            {showWashi && (
              <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-[#FFFDF3]/95 px-2.5 py-1 text-[#21664B] shadow-md">
                <LeafHeartSvg className="h-3.5 w-3.5 text-[#16866B]" />
                <InlineText
                  as="span"
                  value={getEx("lgCovSticker", "just us & nature")}
                  canEdit={canEdit}
                  onCommit={setEx("lgCovSticker")}
                  className="font-hand text-[13px] leading-none"
                />
              </div>
            )}

            <div className="absolute bottom-5 left-5 right-5 text-[#FFFDF3]">
              <InlineText
                as="p"
                value={getEx("lgCovQuote", "“Somewhere in the wild, I found my favorite place.”")}
                canEdit={canEdit}
                onCommit={setEx("lgCovQuote")}
                className="mb-1 font-hand text-[18px] leading-tight text-[#D7EB79]"
              />
              <InlineText
                as="h1"
                value={customTitle || getEx("lgCovTitle1", "INTO THE GREEN")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lgCovTitle1: v },
                  }))
                }
                className="font-editorial text-[34px] sm:text-[40px] font-extrabold uppercase leading-[0.9] tracking-[-0.02em]"
              />
              <InlineText
                as="div"
                value={getEx("lgCovTitle2", "WITH YOU")}
                canEdit={canEdit}
                onCommit={setEx("lgCovTitle2")}
                className="font-editorial text-[34px] sm:text-[40px] font-extrabold italic uppercase leading-[0.9] tracking-[-0.02em] text-[#D7EB79]"
              />
              <InlineText
                as="p"
                value={getEx("lgCovSub", "A little escape, just us and nature.")}
                canEdit={canEdit}
                onCommit={setEx("lgCovSub")}
                className="mt-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[#CBE9E5]"
              />
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between border-t pt-2 text-[8.5px] font-bold uppercase tracking-[0.18em] ${
            dark ? "border-[#D7EB79]/25 text-[#CBE9E5]" : "border-[#21664B]/20 text-[#21664B]"
          }`}
        >
          <InlineText
            as="span"
            value={getEx("lgCovFootL", "OUR FOREST DATE")}
            canEdit={canEdit}
            onCommit={setEx("lgCovFootL")}
          />
          <InlineText
            as="span"
            value={getEx("lgCovFootR", "VOL. 04 · 10 CHAPTERS")}
            canEdit={canEdit}
            onCommit={setEx("lgCovFootR")}
            className={dark ? "text-[#D7EB79]" : "text-[#16866B]"}
          />
        </div>
      </div>
    );
  }

  // ==================== 02 · LET'S GET LOST ====================
  if (layout === "lg-invite") {
    const bg = resolveBg("#E6F0E2");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#21664B] px-3 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-[#FFFDF3]">
            <InlineText
              as="span"
              value={getEx("lgInvBadgeL", `${pageNum} / 10 · ADVENTURE PASS`)}
              canEdit={canEdit}
              onCommit={setEx("lgInvBadgeL")}
            />
          </span>
          <span className="rotate-2 rounded-full bg-[#FF996E] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#FFFDF3]">
            <InlineText
              as="span"
              value={getEx("lgInvBadgeR", "WILD ESCAPE ★")}
              canEdit={canEdit}
              onCommit={setEx("lgInvBadgeR")}
            />
          </span>
        </div>

        <div className="my-3 flex flex-1 min-h-0 items-center justify-center">
          <div className="relative w-full -rotate-1 rounded-[22px] border-2 border-[#21664B] bg-[#FFFDF3] p-5 text-[#21664B] shadow-[7px_7px_0px_#21664B]">
            {showWashi && (
              <div
                className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2"
                style={WASHI_LIME_STYLE}
              />
            )}

            <div className="mb-4 flex items-end justify-between border-b-2 border-dashed border-[#21664B]/25 pb-3">
              <div>
                <p className="mb-0.5 text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#16866B]">
                  TRAIL INVITATION
                </p>
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <InlineText
                    as="h2"
                    value={customTitle || getEx("lgInvTitle", "Let’s get")}
                    canEdit={canEdit}
                    onCommit={(v) =>
                      updatePageAt(pageIndex, (p) => ({
                        ...p,
                        title: v,
                        extras: { ...(p.extras || {}), lgInvTitle: v },
                      }))
                    }
                    className="font-editorial text-[26px] sm:text-[30px] font-extrabold leading-[0.95]"
                  />
                  <InlineText
                    as="span"
                    value={getEx("lgInvTitle2", "lost together.")}
                    canEdit={canEdit}
                    onCommit={setEx("lgInvTitle2")}
                    className="font-editorial text-[26px] sm:text-[30px] font-extrabold italic leading-[0.95] text-[#16866B]"
                  />
                </div>
              </div>
              {showWashi && <CompassSvg className="h-9 w-9 shrink-0 text-[#FF996E]" />}
            </div>

            <div className="grid grid-cols-12 items-center gap-4">
              <div className="col-span-6 space-y-2 text-[10px]">
                {[
                  ["DESTINATION", "lgInvDest", "The Hidden Forest", ""],
                  ["DATE", "lgInvDate", pg.date || "Our special day", ""],
                  ["EXPLORERS", "lgInvExp", "You + Me", "text-[#FF996E]"],
                  ["MISSION", "lgInvMiss", "Find our little paradise", ""],
                  ["MOOD", "lgInvMood", "Wild & Happy", ""],
                ].map(([label, key, fb, cls], idx) => (
                  <div
                    key={key}
                    className={`flex items-center justify-between gap-2 ${
                      idx < 4 ? "border-b border-[#21664B]/15 pb-1.5" : ""
                    }`}
                  >
                    <span className="text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[#16866B]">
                      {label}
                    </span>
                    <InlineText
                      as="span"
                      value={getEx(key, fb)}
                      canEdit={canEdit}
                      onCommit={setEx(key)}
                      className={`font-bold text-right ${cls}`}
                    />
                  </div>
                ))}
              </div>

              <div className="col-span-6">
                <div className="rotate-1 rounded-xl border border-[#21664B]/20 bg-[#CBE9E5]/55 p-2">
                  {renderPhoto(0, "aspect-[4/3] w-full rounded-lg")}
                  <InlineText
                    as="p"
                    value={getEx("lgInvCap", "follow the wooden bridge →")}
                    canEdit={canEdit}
                    onCommit={setEx("lgInvCap")}
                    className="pt-1.5 text-center font-hand text-[14px] leading-none text-[#21664B]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#21664B]/15 bg-[#CBE9E5]/40 px-3 py-2">
              <span className="text-[7.5px] font-extrabold uppercase tracking-[0.16em] text-[#21664B]">
                TRAIL ROUTE:
              </span>
              <InlineText
                as="span"
                value={getEx(
                  "lgInvRoute",
                  "01 Canopy Walk ··· 02 Stream Picnic ··· 03 Waterfall ··· 04 Fireflies"
                )}
                canEdit={canEdit}
                onCommit={setEx("lgInvRoute")}
                className="font-hand text-[13.5px] leading-none text-[#16866B]"
              />
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between text-[8px] font-bold uppercase tracking-[0.18em] ${
            dark ? "text-[#CBE9E5]/80" : "text-[#21664B]/75"
          }`}
        >
          <InlineText
            as="span"
            value={getEx("lgInvFootL", "NO SIGNAL NEEDED")}
            canEdit={canEdit}
            onCommit={setEx("lgInvFootL")}
          />
          <InlineText
            as="span"
            value={getEx("lgInvFootR", "PACKED: WATER, FILM & SNACKS")}
            canEdit={canEdit}
            onCommit={setEx("lgInvFootR")}
          />
        </div>
      </div>
    );
  }

  // ==================== 03 · UNDER THE GIANT CANOPY ====================
  if (layout === "lg-canopy") {
    const bg = resolveBg("#FFFDF3");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        {showWashi && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-14 -rotate-6 bg-[#A8D5BA]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-14 rotate-6 bg-[#D9E8C8]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#21664B]/20" />
          </>
        )}

        <div
          className={`flex items-end justify-between border-b pb-3 ${
            dark ? "border-[#D7EB79]/25" : "border-[#21664B]/20"
          }`}
        >
          <div>
            <InlineText
              as="span"
              value={getEx("lgCaEyebrow", `${pageNum} / 10 · MORNING TRAIL`)}
              canEdit={canEdit}
              onCommit={setEx("lgCaEyebrow")}
              className={`mb-1 block text-[8px] font-extrabold uppercase tracking-[0.2em] ${
                dark ? "text-[#D7EB79]" : "text-[#16866B]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lgCaTitle", "Under the same")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lgCaTitle: v },
                  }))
                }
                className="font-editorial text-[26px] sm:text-[30px] font-extrabold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lgCaTitle2", "green sky.")}
                canEdit={canEdit}
                onCommit={setEx("lgCaTitle2")}
                className={`font-editorial text-[26px] sm:text-[30px] font-extrabold italic leading-[0.94] underline decoration-[#D7EB79] decoration-2 underline-offset-4 ${
                  dark ? "text-[#D7EB79]" : "text-[#16866B]"
                }`}
              />
            </div>
          </div>
          <InlineText
            as="span"
            value={getEx("lgCaTime", "09:30 am")}
            canEdit={canEdit}
            onCommit={setEx("lgCaTime")}
            className="font-hand text-[18px] text-[#FF996E]"
          />
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 gap-3.5">
          <div className="col-span-7 flex min-h-0 flex-col gap-3">
            <div className="relative flex-1 min-h-0 rounded-[20px] border border-[#21664B]/20 bg-white p-2 shadow-sm">
              {renderPhoto(0, "h-full w-full rounded-[14px]")}
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#21664B]/20 bg-[#D7EB79]/50 p-3 text-[#21664B]">
              <InlineText
                as="p"
                value={
                  pg.story ||
                  "Walking under trees this tall makes every city worry feel tiny. With sunlight filtering through the leaves and your hand in mine, the whole morning felt effortlessly peaceful."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="flex-1 text-[9.5px] leading-[1.55]"
              />
              <div className="shrink-0 space-y-0.5 rounded-xl border border-[#21664B]/15 bg-[#FFFDF3] px-2.5 py-2 text-[8px]">
                <p>
                  <strong className="text-[#16866B]">TIME:</strong>{" "}
                  <InlineText as="span" value={getEx("lgCaMeta1", "09:30 AM")} canEdit={canEdit} onCommit={setEx("lgCaMeta1")} />
                </p>
                <p>
                  <strong className="text-[#16866B]">WEATHER:</strong>{" "}
                  <InlineText as="span" value={getEx("lgCaMeta2", "Warm & breezy")} canEdit={canEdit} onCommit={setEx("lgCaMeta2")} />
                </p>
                <p>
                  <strong className="text-[#16866B]">COMPANY:</strong>{" "}
                  <InlineText as="span" value={getEx("lgCaMeta3", "My favorite")} canEdit={canEdit} onCommit={setEx("lgCaMeta3")} />
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-5 flex min-h-0 flex-col justify-between gap-3 text-[#21664B]">
            <div className="flex flex-1 min-h-0 -rotate-2 flex-col rounded-xl border border-[#21664B]/20 bg-white p-2 pb-3 shadow-sm">
              {renderPhoto(1, "flex-1 min-h-0 w-full rounded-lg")}
              <InlineText
                as="p"
                value={getEx("lgCaCap1", "hand in hand on the path")}
                canEdit={canEdit}
                onCommit={setEx("lgCaCap1")}
                className="pt-1.5 text-center font-hand text-[14px] leading-none"
              />
            </div>

            <div className="flex flex-1 min-h-0 rotate-2 flex-col rounded-xl border border-[#21664B]/20 bg-white p-2 pb-3 shadow-sm">
              {renderPhoto(2, "flex-1 min-h-0 w-full rounded-lg")}
              <InlineText
                as="p"
                value={getEx("lgCaCap2", "sunlight through the ferns")}
                canEdit={canEdit}
                onCommit={setEx("lgCaCap2")}
                className="pt-1.5 text-center font-hand text-[14px] leading-none text-[#16866B]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 04 · A PICNIC IN THE WILD ====================
  if (layout === "lg-picnic") {
    const bg = resolveBg("#F4F8DD");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        <div className="flex items-end justify-between gap-2">
          <div>
            <span className="mb-1.5 inline-block rounded-full bg-[#FF996E] px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#FFFDF3]">
              <InlineText
                as="span"
                value={getEx("lgPiTag", `${pageNum} / 10 · BY THE STREAM`)}
                canEdit={canEdit}
                onCommit={setEx("lgPiTag")}
              />
            </span>
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lgPiTitle", "A little feast")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lgPiTitle: v },
                  }))
                }
                className="font-editorial text-[28px] sm:text-[32px] font-extrabold leading-[0.92]"
              />
              <InlineText
                as="span"
                value={getEx("lgPiTitle2", "for two.")}
                canEdit={canEdit}
                onCommit={setEx("lgPiTitle2")}
                className="font-editorial text-[28px] sm:text-[32px] font-extrabold italic leading-[0.92] text-[#FF996E]"
              />
            </div>
          </div>
          <InlineText
            as="p"
            value={getEx("lgPiQuote", "“Everything feels better when we share.”")}
            canEdit={canEdit}
            onCommit={setEx("lgPiQuote")}
            className="hidden sm:block text-right font-hand text-[16px] leading-tight"
          />
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 gap-3.5 text-[#21664B]">
          <div className="col-span-7 flex min-h-0 flex-col rounded-[22px] border-2 border-[#21664B]/20 bg-[#FFFDF3] p-2.5 shadow-sm">
            {renderPhoto(0, "flex-1 min-h-0 w-full rounded-[14px]")}
            <div className="flex items-center justify-between px-1 pt-2">
              <InlineText
                as="span"
                value={getEx("lgPiCap0", "checkered blanket beside cool water")}
                canEdit={canEdit}
                onCommit={setEx("lgPiCap0")}
                className="font-hand text-[14px] leading-none text-[#16866B]"
              />
              <InlineText
                as="span"
                value={getEx("lgPiTime", "12:15 PM")}
                canEdit={canEdit}
                onCommit={setEx("lgPiTime")}
                className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#FF996E]"
              />
            </div>
          </div>

          <div className="col-span-5 flex min-h-0 flex-col justify-between gap-3">
            <div className="relative flex flex-1 min-h-0 rotate-1 flex-col rounded-2xl border border-[#21664B]/20 bg-[#FFFDF3] p-2 shadow-sm">
              {showWashi && (
                <div
                  className="pointer-events-none absolute -top-2 left-1/2 z-20 h-4 w-16 -translate-x-1/2"
                  style={WASHI_MIST_STYLE}
                />
              )}
              {renderPhoto(1, "flex-1 min-h-0 w-full rounded-xl")}
              <InlineText
                as="p"
                value={getEx("lgPiCap1", "best lunch spot ever")}
                canEdit={canEdit}
                onCommit={setEx("lgPiCap1")}
                className="pt-1.5 text-center font-hand text-[14px] leading-none"
              />
            </div>

            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#FF996E] bg-[#FFFDF3] p-3.5 shadow-sm">
              <div>
                <p className="mb-2 text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#FF996E]">
                  OUR PICNIC MENU
                </p>
                <div className="space-y-1.5 text-[10px] font-semibold">
                  {[
                    ["lgPiM1", "Sweet fruits & strawberries", "bg-[#FF996E]"],
                    ["lgPiM2", "Fresh baguette sandwiches", "bg-[#16866B]"],
                    ["lgPiM3", "Something cold to drink", "bg-[#D7EB79] border border-[#21664B]"],
                    ["lgPiM4", "Your favorite treats", "bg-[#ED9BB7]"],
                  ].map(([k, fb, dot]) => (
                    <div key={k} className="flex items-center gap-2">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
                      <InlineText as="span" value={getEx(k, fb)} canEdit={canEdit} onCommit={setEx(k)} />
                    </div>
                  ))}
                </div>
              </div>
              <InlineText
                as="p"
                value={getEx("lgPiMenuFoot", "zero crumbs left behind")}
                canEdit={canEdit}
                onCommit={setEx("lgPiMenuFoot")}
                className="mt-2 border-t border-[#21664B]/15 pt-1.5 font-hand text-[14px] leading-none text-[#16866B]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 05 · LITTLE FOREST DISCOVERIES ====================
  if (layout === "lg-discoveries") {
    const bg = resolveBg("#FFFDF3");
    const dark = isDarkHex(bg);
    const isChecked = (i: number) => {
      const raw = pg.extras?.[`lgDisc_${i}`];
      if (raw === "true") return true;
      if (raw === "false") return false;
      return DEFAULT_DISCOVERIES[i].defaultChecked;
    };
    const spottedCount = DEFAULT_DISCOVERIES.filter((_, i) => isChecked(i)).length;

    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        {showWashi && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-14 -rotate-6 bg-[#A8D5BA]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-14 rotate-6 bg-[#D9E8C8]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#21664B]/20" />
          </>
        )}

        <div
          className={`flex items-end justify-between border-b pb-3 ${
            dark ? "border-[#D7EB79]/25" : "border-[#21664B]/20"
          }`}
        >
          <div>
            <InlineText
              as="span"
              value={getEx("lgDiEyebrow", `${pageNum} / 10 · NATURE JOURNAL`)}
              canEdit={canEdit}
              onCommit={setEx("lgDiEyebrow")}
              className={`mb-1 block text-[8px] font-extrabold uppercase tracking-[0.2em] ${
                dark ? "text-[#D7EB79]" : "text-[#16866B]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lgDiTitle", "Look what")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lgDiTitle: v },
                  }))
                }
                className="font-editorial text-[26px] sm:text-[30px] font-extrabold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lgDiTitle2", "we found!")}
                canEdit={canEdit}
                onCommit={setEx("lgDiTitle2")}
                className="font-editorial text-[26px] sm:text-[30px] font-extrabold italic leading-[0.94] text-[#FF996E]"
              />
            </div>
          </div>
          <span className="rounded-full border border-[#21664B]/20 bg-[#D7EB79] px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#21664B]">
            {spottedCount} / {DEFAULT_DISCOVERIES.length} SPOTTED
          </span>
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 items-stretch gap-3.5">
          <div className="col-span-7 flex flex-col justify-between gap-2 text-[#21664B]">
            {DEFAULT_DISCOVERIES.map((item, i) => {
              const checked = isChecked(i);
              return (
                <div
                  key={item.num}
                  onClick={() => {
                    if (!canEdit) return;
                    updatePageExtra(pageIndex, `lgDisc_${i}`, checked ? "false" : "true");
                  }}
                  className={`flex items-center gap-2.5 rounded-xl border border-[#21664B]/20 px-3 py-2 transition ${item.cardBg} ${
                    canEdit ? "cursor-pointer hover:border-[#16866B]" : ""
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold transition ${
                      checked
                        ? "border-[#21664B] bg-[#21664B] text-[#FFFDF3]"
                        : "border-[#21664B] bg-transparent"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <div className="min-w-0 flex-1" onClick={(e) => canEdit && e.stopPropagation()}>
                    <InlineText
                      as="p"
                      value={getEx(`lgDiscT_${i}`, item.title)}
                      canEdit={canEdit}
                      onCommit={setEx(`lgDiscT_${i}`)}
                      className="text-[11px] font-bold leading-tight text-[#21664B]"
                    />
                    <InlineText
                      as="p"
                      value={getEx(`lgDiscD_${i}`, item.desc)}
                      canEdit={canEdit}
                      onCommit={setEx(`lgDiscD_${i}`)}
                      className="text-[8.5px] leading-snug text-[#21664B]/75"
                    />
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] ${item.badgeCls}`}
                  >
                    {item.num}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="col-span-5 flex min-h-0 flex-col justify-between gap-3">
            <div className="flex flex-1 min-h-0 rotate-1 flex-col rounded-2xl border border-[#21664B]/20 bg-white p-2 text-[#21664B] shadow-sm">
              {renderPhoto(0, "flex-1 min-h-0 w-full rounded-xl")}
              <InlineText
                as="p"
                value={getEx("lgDiCap", "curious explorers")}
                canEdit={canEdit}
                onCommit={setEx("lgDiCap")}
                className="pt-1.5 text-center font-hand text-[15px] leading-none text-[#16866B]"
              />
            </div>
            <div className="rounded-xl bg-[#21664B] p-3.5 text-[#FFFDF3]">
              <InlineText
                as="p"
                value={getEx("lgDiQuote", "“The best discoveries are the ones we make together.”")}
                canEdit={canEdit}
                onCommit={setEx("lgDiQuote")}
                className="font-editorial italic text-[13px] leading-snug"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 06 · WHERE THE WATER FALLS ====================
  if (layout === "lg-waterfall") {
    const bg = resolveBg("#CBE9E5");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        {showWashi && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-14 -rotate-6 bg-[#A8D5BA]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-14 rotate-6 bg-[#D9E8C8]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#21664B]/20" />
          </>
        )}

        <div className="flex items-end justify-between">
          <div>
            <span className="mb-1.5 inline-block rounded-full bg-[#FFFDF3] px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#16866B]">
              <InlineText
                as="span"
                value={getEx("lgWaTag", "OUR HIDDEN WATERFALL / STOP 02")}
                canEdit={canEdit}
                onCommit={setEx("lgWaTag")}
              />
            </span>
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lgWaTitle", "A little closer to")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lgWaTitle: v },
                  }))
                }
                className="font-editorial text-[26px] sm:text-[30px] font-extrabold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lgWaTitle2", "paradise.")}
                canEdit={canEdit}
                onCommit={setEx("lgWaTitle2")}
                className={`font-editorial text-[26px] sm:text-[30px] font-extrabold italic leading-[0.94] ${
                  dark ? "text-[#D7EB79]" : "text-[#16866B]"
                }`}
              />
            </div>
          </div>
          <span
            className={`text-[8.5px] font-extrabold uppercase tracking-[0.2em] ${
              dark ? "text-[#CBE9E5]" : "text-[#21664B]/70"
            }`}
          >
            {pageNum} / 10
          </span>
        </div>

        <div className="relative my-3 flex-1 min-h-0">
          <div className="h-full w-full rounded-[22px] border border-[#16866B]/25 bg-[#FFFDF3] p-2.5 shadow-md">
            {renderPhoto(0, "h-full w-full rounded-[16px]")}
          </div>

          <div className="absolute bottom-3.5 right-3.5 w-[31%] rotate-2 rounded-xl border border-[#21664B]/20 bg-[#FFFDF3] p-1.5 pb-2.5 text-[#21664B] shadow-xl">
            {renderPhoto(1, "aspect-[4/3] w-full rounded-lg")}
            <InlineText
              as="p"
              value={getEx("lgWaInset", "cool mist & quiet awe")}
              canEdit={canEdit}
              onCommit={setEx("lgWaInset")}
              className="pt-1 text-center font-hand text-[12.5px] leading-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#16866B]/25 bg-[#FFFDF3] px-4 py-3 text-[#21664B]">
          <InlineText
            as="p"
            value={
              pg.story ||
              "“The sound of falling water, the cool air, and your hand in mine. I wish we could stay here a little longer.”"
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="flex-1 text-[10px] leading-[1.55]"
          />
          <InlineText
            as="span"
            value={getEx("lgWaFoot", "stop 02 · paradise")}
            canEdit={canEdit}
            onCommit={setEx("lgWaFoot")}
            className="shrink-0 font-hand text-[16px] text-[#16866B]"
          />
        </div>
      </div>
    );
  }

  // ==================== 07 · PRESSED LEAVES & LITTLE MEMORIES ====================
  if (layout === "lg-specimens") {
    const bg = resolveBg("#FFFDF3");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        <div
          className={`flex items-end justify-between border-b pb-3 ${
            dark ? "border-[#D7EB79]/25" : "border-[#21664B]/20"
          }`}
        >
          <div>
            <span className="mb-1.5 inline-block rounded-full bg-[#21664B] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.2em] text-[#ED9BB7]">
              {pageNum} / 10 · BOTANICAL SPECIMENS
            </span>
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lgSpTitle", "A little piece of")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lgSpTitle: v },
                  }))
                }
                className="font-editorial text-[26px] sm:text-[30px] font-extrabold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lgSpTitle2", "this place.")}
                canEdit={canEdit}
                onCommit={setEx("lgSpTitle2")}
                className={`font-editorial text-[26px] sm:text-[30px] font-extrabold italic leading-[0.94] ${
                  dark ? "text-[#D7EB79]" : "text-[#16866B]"
                }`}
              />
            </div>
          </div>
          <InlineText
            as="span"
            value={getEx("lgSpQuote", "“Some memories deserve to be kept.”")}
            canEdit={canEdit}
            onCommit={setEx("lgSpQuote")}
            className="hidden sm:inline font-hand text-[15px]"
          />
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 grid-rows-[1fr_auto] gap-3 text-[#21664B]">
          <div className="relative col-span-6 flex min-h-0 flex-col rounded-2xl border border-[#21664B]/20 bg-[#CBE9E5]/40 p-3">
            {showWashi && (
              <div
                className="pointer-events-none absolute -top-2 left-1/2 z-20 h-4 w-16 -translate-x-1/2"
                style={WASHI_MIST_STYLE}
              />
            )}
            {renderPhoto(0, "flex-1 min-h-0 w-full rounded-xl")}
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="text-[7px] font-extrabold uppercase tracking-[0.18em] text-[#16866B]">
                  SPECIMEN 01
                </p>
                <InlineText
                  as="p"
                  value={getEx("lgSp1T", "The leaf you picked")}
                  canEdit={canEdit}
                  onCommit={setEx("lgSp1T")}
                  className="text-[11px] font-bold"
                />
              </div>
              <span className="rounded-full bg-[#ED9BB7]/40 px-2 py-0.5 font-hand text-[12px]">
                <InlineText as="span" value={getEx("lgSp1Loc", "trail mile 2")} canEdit={canEdit} onCommit={setEx("lgSp1Loc")} />
              </span>
            </div>
          </div>

          <div className="relative col-span-6 flex min-h-0 flex-col rounded-2xl border border-[#21664B]/20 bg-[#8FBF83]/25 p-3">
            {showWashi && (
              <div
                className="pointer-events-none absolute -top-2 left-1/2 z-20 h-4 w-16 -translate-x-1/2"
                style={WASHI_LIME_STYLE}
              />
            )}
            {renderPhoto(1, "flex-1 min-h-0 w-full rounded-xl")}
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="text-[7px] font-extrabold uppercase tracking-[0.18em] text-[#16866B]">
                  SPECIMEN 02
                </p>
                <InlineText
                  as="p"
                  value={getEx("lgSp2T", "The flower I loved")}
                  canEdit={canEdit}
                  onCommit={setEx("lgSp2T")}
                  className="text-[11px] font-bold"
                />
              </div>
              <span className="rounded-full bg-[#D7EB79]/70 px-2 py-0.5 font-hand text-[12px]">
                <InlineText as="span" value={getEx("lgSp2Loc", "stream bank")} canEdit={canEdit} onCommit={setEx("lgSp2Loc")} />
              </span>
            </div>
          </div>

          <div className="col-span-4 space-y-1.5 rounded-2xl border border-[#21664B]/20 bg-white p-3">
            <p className="text-[7px] font-extrabold uppercase tracking-[0.18em] text-[#16866B]">
              SPECIMEN 03
            </p>
            <InlineText
              as="p"
              value={getEx("lgSp3T", "Our favorite shade of green")}
              canEdit={canEdit}
              onCommit={setEx("lgSp3T")}
              className="font-editorial italic text-[13px] leading-tight"
            />
            <div className="flex gap-1.5 pt-1">
              <span className="h-4 w-4 rounded-full bg-[#21664B]" />
              <span className="h-4 w-4 rounded-full bg-[#16866B]" />
              <span className="h-4 w-4 rounded-full bg-[#8FBF83]" />
              <span className="h-4 w-4 rounded-full bg-[#D7EB79]" />
            </div>
          </div>

          <div className="col-span-4 space-y-1.5 rounded-2xl border border-[#21664B]/20 bg-[#ED9BB7]/30 p-3">
            <p className="text-[7px] font-extrabold uppercase tracking-[0.18em]">SPECIMEN 04</p>
            <InlineText
              as="p"
              value={getEx("lgSp4T", "A memory from the trail")}
              canEdit={canEdit}
              onCommit={setEx("lgSp4T")}
              className="font-editorial italic text-[13px] leading-tight"
            />
            <InlineText
              as="p"
              value={getEx("lgSp4D", "kept flat inside my notebook")}
              canEdit={canEdit}
              onCommit={setEx("lgSp4D")}
              className="font-hand text-[13px] text-[#21664B]/80"
            />
          </div>

          <div className="col-span-4 rotate-1 rounded-xl border border-[#21664B]/20 bg-white p-1.5 pb-2 shadow-sm">
            {renderPhoto(2, "aspect-[16/10] w-full rounded-lg")}
            <InlineText
              as="p"
              value={getEx("lgSp5Cap", "you + me in the green")}
              canEdit={canEdit}
              onCommit={setEx("lgSp5Cap")}
              className="pt-1 text-center font-hand text-[12px] leading-none"
            />
          </div>
        </div>
      </div>
    );
  }

  // ==================== 08 · OUR SECRET CORNER ====================
  if (layout === "lg-secret") {
    const bg = resolveBg("#E9F2E5");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        {showWashi && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-14 -rotate-6 bg-[#A8D5BA]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-14 rotate-6 bg-[#D9E8C8]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#21664B]/20" />
          </>
        )}

        <div className="flex items-end justify-between gap-2">
          <div>
            <span className="mb-1.5 inline-block rounded-full bg-[#ED9BB7] px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#21664B]">
              {pageNum} / 10 · QUIET REST
            </span>
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lgSeTitle", "A place")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lgSeTitle: v },
                  }))
                }
                className="font-editorial text-[28px] sm:text-[32px] font-extrabold leading-[0.92]"
              />
              <InlineText
                as="span"
                value={getEx("lgSeTitle2", "just for us.")}
                canEdit={canEdit}
                onCommit={setEx("lgSeTitle2")}
                className={`font-editorial text-[28px] sm:text-[32px] font-extrabold italic leading-[0.92] ${
                  dark ? "text-[#D7EB79]" : "text-[#16866B]"
                }`}
              />
            </div>
          </div>
          <InlineText
            as="span"
            value={getEx("lgSeQuote", "“I could spend hours here with you.”")}
            canEdit={canEdit}
            onCommit={setEx("lgSeQuote")}
            className="hidden sm:inline font-hand text-[15px]"
          />
        </div>

        <div className="my-3 flex-1 min-h-0 rounded-[22px] border border-[#21664B]/20 bg-[#FFFDF3] p-2.5 shadow-md">
          {renderPhoto(0, "h-full w-full rounded-[15px]")}
        </div>

        <div className="grid grid-cols-12 items-stretch gap-3 text-[#21664B]">
          <div className="col-span-4 -rotate-1 flex flex-col justify-between rounded-2xl border border-[#21664B]/20 bg-[#FFFDF3] p-3">
            <p className="text-[7px] font-extrabold uppercase tracking-[0.18em] text-[#16866B]">
              QUESTION 01
            </p>
            <InlineText
              as="p"
              value={getEx("lgSeQ1", "Where would we go next?")}
              canEdit={canEdit}
              onCommit={setEx("lgSeQ1")}
              className="mt-1 text-[10.5px] font-bold leading-snug"
            />
            <InlineText
              as="p"
              value={getEx("lgSeA1", "“Anywhere with trees & quiet.”")}
              canEdit={canEdit}
              onCommit={setEx("lgSeA1")}
              className="mt-1 font-hand text-[14px] leading-tight text-[#FF996E]"
            />
          </div>

          <div className="col-span-4 rotate-1 flex flex-col justify-between rounded-2xl border border-[#21664B]/20 bg-[#ED9BB7]/45 p-3">
            <p className="text-[7px] font-extrabold uppercase tracking-[0.18em]">QUESTION 02</p>
            <InlineText
              as="p"
              value={getEx("lgSeQ2", "Happiest memory today?")}
              canEdit={canEdit}
              onCommit={setEx("lgSeQ2")}
              className="mt-1 text-[10.5px] font-bold leading-snug"
            />
            <InlineText
              as="p"
              value={getEx("lgSeA2", "“Laughing by the stream.”")}
              canEdit={canEdit}
              onCommit={setEx("lgSeA2")}
              className="mt-1 font-hand text-[14px] leading-tight"
            />
          </div>

          <div className="col-span-4 -rotate-1 flex flex-col justify-between rounded-2xl bg-[#21664B] p-3 text-[#FFFDF3]">
            <p className="text-[7px] font-extrabold uppercase tracking-[0.18em] text-[#D7EB79]">
              OUR SECRET NAME
            </p>
            <InlineText
              as="p"
              value={getEx("lgSeName", "“The Fern Porch”")}
              canEdit={canEdit}
              onCommit={setEx("lgSeName")}
              className="mt-1 font-editorial italic text-[15px] leading-tight"
            />
            <InlineText
              as="p"
              value={getEx("lgSeSub", "No map pin, just ours.")}
              canEdit={canEdit}
              onCommit={setEx("lgSeSub")}
              className="mt-0.5 text-[8.5px] text-[#CBE9E5]"
            />
          </div>
        </div>
      </div>
    );
  }

  // ==================== 09 · WHEN THE FOREST GLOWS ====================
  if (layout === "lg-fireflies") {
    const bg = resolveBg("#0D261D");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
      >
        {showWashi && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-3 top-2 z-20 h-3.5 w-14 -rotate-6 bg-[#A8D5BA]/60" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 z-20 h-3.5 w-14 rotate-6 bg-[#D9E8C8]/75" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#21664B]/20" />
          </>
        )}

        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#D7EB79] px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#0D261D]">
            <InlineText
              as="span"
              value={getEx("lgFiTag", "06:42 PM · FIREFLY HOUR")}
              canEdit={canEdit}
              onCommit={setEx("lgFiTag")}
            />
          </span>
          <span
            className={`text-[8.5px] font-bold uppercase tracking-[0.2em] ${
              dark ? "text-[#CBE9E5]" : "text-[#21664B]/70"
            }`}
          >
            {pageNum} / 10
          </span>
        </div>

        <div className="relative my-3 flex-1 min-h-0">
          <div className="relative h-full w-full overflow-hidden rounded-[22px] border border-[#D7EB79]/30 shadow-xl">
            {renderPhoto(0, "h-full w-full", "bg-[#15382B] text-[#D7EB79]/80")}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D261D] via-transparent to-[#0D261D]/35" />

            <div className="absolute bottom-4 left-4 right-[32%]">
              <InlineText
                as="h2"
                value={customTitle || getEx("lgFiTitle", "When the forest starts to")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lgFiTitle: v },
                  }))
                }
                className="font-editorial text-[24px] sm:text-[28px] font-extrabold leading-[0.96] text-[#FFFDF3]"
              />
              <InlineText
                as="div"
                value={getEx("lgFiTitle2", "glow.")}
                canEdit={canEdit}
                onCommit={setEx("lgFiTitle2")}
                className="font-editorial text-[24px] sm:text-[28px] font-extrabold italic leading-[0.96] text-[#D7EB79]"
              />
            </div>
          </div>

          <div className="absolute -bottom-3 right-3 w-[27%] rotate-3 rounded-xl bg-[#FFFDF3] p-1.5 pb-2.5 text-[#21664B] shadow-xl">
            {renderPhoto(1, "aspect-square w-full rounded-lg")}
            <InlineText
              as="p"
              value={getEx("lgFiInset", "last light · 6:42 pm")}
              canEdit={canEdit}
              onCommit={setEx("lgFiInset")}
              className="pt-1 text-center font-hand text-[12px] leading-none"
            />
          </div>
        </div>

        <div
          className={`mt-2 flex items-center justify-between gap-4 rounded-2xl border p-3.5 ${
            dark
              ? "border-[#D7EB79]/25 bg-white/10 text-[#FFFDF3]/90"
              : "border-[#21664B]/20 bg-[#21664B] text-[#FFFDF3]"
          }`}
        >
          <InlineText
            as="p"
            value={
              pg.story ||
              "As the canopy darkened, tiny golden lights drifted through the ferns like quiet sparks. Neither of us said much—we just leaned close and listened to the evening settle around us."
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="flex-1 text-[9.5px] leading-[1.6]"
          />
          <InlineText
            as="p"
            value={getEx("lgFiQuote", "“You make every place feel like home.”")}
            canEdit={canEdit}
            onCommit={setEx("lgFiQuote")}
            className="max-w-[34%] shrink-0 text-right font-hand text-[15px] leading-tight text-[#D7EB79]"
          />
        </div>
      </div>
    );
  }

  // ==================== 10 · A LITTLE PIECE OF US (ARCHIVE) ====================
  const bg = resolveBg("#FFFDF3");
  const dark = isDarkHex(bg);
  return (
    <div
      className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
      style={{ backgroundColor: bg, color: dark ? "#FFFDF3" : "#21664B" }}
    >
      <div
        className={`flex items-end justify-between border-b pb-3 ${
          dark ? "border-[#D7EB79]/25" : "border-[#21664B]/25"
        }`}
      >
        <div>
          <InlineText
            as="span"
            value={getEx("lgKeEyebrow", `${pageNum} / 10 · MEMORY ARCHIVE`)}
            canEdit={canEdit}
            onCommit={setEx("lgKeEyebrow")}
            className={`mb-1 block text-[8px] font-extrabold uppercase tracking-[0.2em] ${
              dark ? "text-[#D7EB79]" : "text-[#16866B]"
            }`}
          />
          <div className="flex flex-wrap items-baseline gap-1.5">
            <InlineText
              as="h2"
              value={customTitle || getEx("lgKeTitle", "Until our next")}
              canEdit={canEdit}
              onCommit={(v) =>
                updatePageAt(pageIndex, (p) => ({
                  ...p,
                  title: v,
                  extras: { ...(p.extras || {}), lgKeTitle: v },
                }))
              }
              className="font-editorial text-[26px] sm:text-[30px] font-extrabold leading-[0.94]"
            />
            <InlineText
              as="span"
              value={getEx("lgKeTitle2", "wild adventure.")}
              canEdit={canEdit}
              onCommit={setEx("lgKeTitle2")}
              className="font-editorial text-[26px] sm:text-[30px] font-extrabold italic leading-[0.94] text-[#FF996E]"
            />
          </div>
        </div>
        <span className="-rotate-3 shrink-0 rounded-full border border-[#21664B] bg-[#D7EB79] px-2.5 py-1 text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[#21664B]">
          SAVED IN MY HEART
        </span>
      </div>

      <div className="my-3 grid flex-1 min-h-0 grid-cols-12 items-stretch gap-3.5 text-[#21664B]">
        <div className="col-span-5 flex min-h-0 flex-col justify-between gap-2.5">
          <div className="relative flex flex-1 min-h-0 -rotate-2 flex-col rounded-xl border border-[#21664B]/20 bg-white p-2 pb-3 shadow-sm">
            {showWashi && (
              <div
                className="pointer-events-none absolute -top-2 left-1/2 z-20 h-3.5 w-16 -translate-x-1/2"
                style={WASHI_LIME_STYLE}
              />
            )}
            {renderPhoto(0, "flex-1 min-h-0 w-full rounded-lg")}
            <InlineText
              as="p"
              value={getEx("lgKeCap", "end of the best forest day")}
              canEdit={canEdit}
              onCommit={setEx("lgKeCap")}
              className="pt-1.5 text-center font-hand text-[13.5px] leading-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rotate-1 rounded-xl border border-[#21664B]/20 bg-white p-1.5">
              {renderPhoto(1, "aspect-[4/3] w-full rounded-lg")}
            </div>
            <div className="-rotate-2 flex flex-col justify-between rounded-xl border border-[#21664B]/20 bg-[#CBE9E5]/55 p-2.5">
              <span className="text-[7px] font-extrabold uppercase tracking-[0.16em] text-[#16866B]">
                TRAIL PASS
              </span>
              <InlineText
                as="p"
                value={getEx("lgKePass", "VOL. 04 · GREEN")}
                canEdit={canEdit}
                onCommit={setEx("lgKePass")}
                className="text-[10px] font-bold"
              />
              <span className="font-hand text-[12.5px] leading-none text-[#FF996E]">
                kept forever
              </span>
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between rounded-[22px] border-2 border-[#21664B] bg-white p-4 shadow-[6px_6px_0px_#8FBF83]">
          <div>
            <p className="mb-2 text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#16866B]">
              A LETTER FROM THE TRAIL
            </p>
            <InlineText
              as="p"
              value={
                pg.story ||
                "Thank you for leaving the noise of the city behind and spending a whole day getting wonderfully lost with me. From the sunlit canopy and our picnic beside the stream to watching fireflies glow at dusk, every single mile felt effortless because I was walking it beside you. No matter where the next trail leads, my favorite place will always be wherever we are together."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[10.5px] leading-[1.68] text-[#21664B]"
            />
          </div>

          <div className="flex items-end justify-between border-t border-[#21664B]/20 pt-3">
            <div>
              <InlineText
                as="p"
                value={getEx("lgKeSign", "Always, yours.")}
                canEdit={canEdit}
                onCommit={setEx("lgKeSign")}
                className="font-hand text-[20px] leading-none text-[#FF996E]"
              />
              <InlineText
                as="p"
                value={getEx("lgKeFoot", "OUR STORY KEEPS GROWING.")}
                canEdit={canEdit}
                onCommit={setEx("lgKeFoot")}
                className="mt-1 text-[8px] font-bold uppercase tracking-[0.16em] text-[#16866B]"
              />
            </div>
            <span className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#21664B]/70">
              {pageNum} / 10
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
