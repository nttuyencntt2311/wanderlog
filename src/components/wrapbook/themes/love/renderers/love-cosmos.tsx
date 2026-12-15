"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  LOVE_COSMOS_PAPERS,
  getLoveCosmosLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const SILVER_FOIL_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(135deg, #FFF9E9 0%, #DDE6F5 45%, #D9CFF6 75%, #DDE6F5 100%)",
  color: "#111A3A",
};

const TAPE_SILVER_STYLE: React.CSSProperties = {
  background: "rgba(221, 230, 245, 0.55)",
  borderLeft: "1px dashed rgba(17, 26, 58, 0.25)",
  borderRight: "1px dashed rgba(17, 26, 58, 0.25)",
};

function CrescentMoonSvg({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}

function CoverConstellationSvg({ className = "w-36 h-20" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 120" fill="none" aria-hidden="true">
      <polyline
        points="20,90 68,45 125,62 175,24 220,50"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <circle cx="20" cy="90" r="3" fill="#F7E77D" />
      <circle cx="68" cy="45" r="4" fill="#FFF9E9" />
      <circle cx="125" cy="62" r="3" fill="#DDE6F5" />
      <circle cx="175" cy="24" r="4.5" fill="#F7E77D" />
      <circle cx="220" cy="50" r="3" fill="#FFF9E9" />
    </svg>
  );
}

export function renderLoveCosmosPageInner(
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
  const layout = getLoveCosmosLayout(pg, pageIndex);
  const paperId = pg.extras?.lcPaper || "auto";
  const paperChoice =
    LOVE_COSMOS_PAPERS.find((p) => p.id === paperId) || LOVE_COSMOS_PAPERS[0];
  const showStars = pg.extras?.lcShowStars !== "false";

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
    placeholderBg = "bg-[#1A2552] text-[#DDE6F5]/80"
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
          alt={ph.caption || `The Universe Picked Us ${slotIdx + 1}`}
          crossOrigin="anonymous"
          className={`h-full w-full object-cover transition duration-500 ${
            canEdit ? "group-hover:scale-[1.03]" : ""
          } ${getPhotoFocalClass(pg, ph.photoId)}`}
          loading="lazy"
          decoding="async"
        />
        {canEdit && (
          <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-[#111A3A]/0 transition group-hover:bg-[#111A3A]/35">
            <span className="rounded-full bg-[#F7E77D] px-2.5 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.14em] text-[#111A3A] opacity-0 transition group-hover:opacity-100">
              Đổi ảnh
            </span>
          </div>
        )}
      </div>
    );
  };

  const resolveBg = (defaultHex: string) =>
    paperId === "auto" ? defaultHex : paperChoice.bg;

  const isDarkHex = (hex: string) => hex.toLowerCase() === "#111a3a";

  // ==================== 01 · COVER — THE UNIVERSE PICKED US ====================
  if (layout === "lc-cover") {
    const bg = resolveBg("#111A3A");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        <div
          className={`flex items-center justify-between border-b pb-2.5 text-[8.5px] font-bold uppercase tracking-[0.2em] ${
            dark ? "border-[#DDE6F5]/25 text-[#DDE6F5]" : "border-[#111A3A]/20 text-[#425AE8]"
          }`}
        >
          <InlineText
            as="span"
            value={getEx("lcCovVol", "OUR CELESTIAL DATE · VOL. 05")}
            canEdit={canEdit}
            onCommit={setEx("lcCovVol")}
          />
          {showStars && (
            <span
              className="rounded-full px-2.5 py-0.5 text-[8px] font-bold"
              style={SILVER_FOIL_STYLE}
            >
              <InlineText
                as="span"
                value={getEx("lcCovBadge", "OBSERVATORY NIGHT")}
                canEdit={canEdit}
                onCommit={setEx("lcCovBadge")}
              />
            </span>
          )}
          <span>{pageNum} / 10</span>
        </div>

        <div className="relative my-3 flex-1 min-h-0">
          <div className="relative h-full w-full overflow-hidden rounded-[22px] border border-[#DDE6F5]/30 shadow-xl">
            {renderPhoto(0, "h-full w-full")}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111A3A] via-[#111A3A]/20 to-[#111A3A]/45" />

            {showStars && (
              <CoverConstellationSvg className="pointer-events-none absolute left-4 top-4 h-20 w-40 text-[#DDE6F5]/75" />
            )}

            {showStars && (
              <div
                className="absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full px-2.5 py-1 shadow-md"
                style={SILVER_FOIL_STYLE}
              >
                <CrescentMoonSvg className="h-3 w-3 text-[#111A3A]" />
                <InlineText
                  as="span"
                  value={getEx("lcCovStamp", "STARLIGHT ARCHIVE")}
                  canEdit={canEdit}
                  onCommit={setEx("lcCovStamp")}
                  className="text-[8px] font-bold uppercase tracking-[0.14em]"
                />
              </div>
            )}

            <div className="absolute bottom-5 left-5 right-5 text-[#FFF9E9]">
              <InlineText
                as="p"
                value={getEx("lcCovQuote", "“Somewhere between a million stars, I found you.”")}
                canEdit={canEdit}
                onCommit={setEx("lcCovQuote")}
                className="mb-1 font-hand text-[18px] leading-tight text-[#F7E77D]"
              />
              <InlineText
                as="h1"
                value={customTitle || getEx("lcCovTitle1", "THE UNIVERSE")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lcCovTitle1: v },
                  }))
                }
                className="font-headline text-[36px] sm:text-[42px] font-bold uppercase leading-[0.88] tracking-[-0.04em]"
              />
              <InlineText
                as="div"
                value={getEx("lcCovTitle2", "PICKED US")}
                canEdit={canEdit}
                onCommit={setEx("lcCovTitle2")}
                className="font-headline text-[36px] sm:text-[42px] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[#D9CFF6]"
              />
              <InlineText
                as="p"
                value={getEx("lcCovSub", "A little story written in the stars.")}
                canEdit={canEdit}
                onCommit={setEx("lcCovSub")}
                className="mt-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[#DDE6F5]"
              />
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between border-t pt-2 text-[8.5px] font-bold uppercase tracking-[0.2em] ${
            dark ? "border-[#DDE6F5]/25 text-[#DDE6F5]" : "border-[#111A3A]/20 text-[#111A3A]/75"
          }`}
        >
          <InlineText
            as="span"
            value={getEx("lcCovFootL", "OUR CELESTIAL DATE")}
            canEdit={canEdit}
            onCommit={setEx("lcCovFootL")}
          />
          <InlineText
            as="span"
            value={getEx("lcCovFootR", "VOL. 05 · 10 CHAPTERS")}
            canEdit={canEdit}
            onCommit={setEx("lcCovFootR")}
            className={dark ? "text-[#F7E77D]" : "text-[#425AE8]"}
          />
        </div>
      </div>
    );
  }

  // ==================== 02 · YOUR TICKET TO THE STARS ====================
  if (layout === "lc-pass") {
    const bg = resolveBg("#FFF9E9");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#111A3A] px-3 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-[#FFF9E9]">
            <InlineText
              as="span"
              value={getEx("lcPaBadgeL", `${pageNum} / 10 · ADMISSION`)}
              canEdit={canEdit}
              onCommit={setEx("lcPaBadgeL")}
            />
          </span>
          {showStars && (
            <span
              className="rotate-2 rounded-full border border-[#111A3A]/20 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.16em]"
              style={SILVER_FOIL_STYLE}
            >
              <InlineText
                as="span"
                value={getEx("lcPaBadgeR", "ORBIT 001")}
                canEdit={canEdit}
                onCommit={setEx("lcPaBadgeR")}
              />
            </span>
          )}
        </div>

        <div className="my-3 flex flex-1 min-h-0 items-center justify-center">
          <div className="relative w-full -rotate-1 rounded-[22px] border-2 border-[#DDE6F5]/40 bg-[#111A3A] p-5 text-[#FFF9E9] shadow-xl">
            <div
              className="pointer-events-none absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full"
              style={{ backgroundColor: bg }}
            />
            <div
              className="pointer-events-none absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full"
              style={{ backgroundColor: bg }}
            />

            <div className="mb-4 flex items-end justify-between border-b border-dashed border-[#DDE6F5]/35 pb-3">
              <div>
                <p className="mb-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-[#F7E77D]">
                  STAR PASS · ADMIT TWO
                </p>
                <InlineText
                  as="h2"
                  value={customTitle || getEx("lcPaTitle1", "Tonight, we’re going")}
                  canEdit={canEdit}
                  onCommit={(v) =>
                    updatePageAt(pageIndex, (p) => ({
                      ...p,
                      title: v,
                      extras: { ...(p.extras || {}), lcPaTitle1: v },
                    }))
                  }
                  className="font-headline text-[22px] sm:text-[26px] font-bold leading-[1.02]"
                />
                <InlineText
                  as="div"
                  value={getEx("lcPaTitle2", "somewhere magical.")}
                  canEdit={canEdit}
                  onCommit={setEx("lcPaTitle2")}
                  className="font-headline text-[22px] sm:text-[26px] font-bold leading-[1.02] text-[#D9CFF6]"
                />
              </div>
              {showStars && (
                <div className="shrink-0 rounded-xl px-3 py-1.5 text-center" style={SILVER_FOIL_STYLE}>
                  <p className="text-[7px] font-bold uppercase tracking-[0.16em]">STAMP</p>
                  <p className="font-headline text-[10px] font-bold">STAR PASS ★</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-12 items-center gap-4">
              <div className="col-span-7 space-y-2 text-[10px]">
                {[
                  ["DESTINATION", "lcPaDest", "The Observatory", ""],
                  ["DATE", "lcPaDate", pg.date || "Our special night", ""],
                  ["GUESTS", "lcPaGuests", "You + Me", "text-[#F7E77D]"],
                  ["ENTRY TIME", "lcPaTime", "08:00 PM", ""],
                  ["MISSION", "lcPaMiss", "Explore the universe together", "text-[#F3A5C4]"],
                ].map(([label, key, fb, cls], idx) => (
                  <div
                    key={key}
                    className={`flex items-center justify-between gap-2 ${
                      idx < 4 ? "border-b border-white/10 pb-1.5" : ""
                    }`}
                  >
                    <span className="text-[7.5px] font-bold uppercase tracking-[0.16em] text-[#DDE6F5]">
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

              <div className="col-span-5">
                <div className="rotate-2 rounded-xl bg-[#FFF9E9] p-1.5 text-[#111A3A]">
                  {renderPhoto(0, "aspect-[4/3] w-full rounded-lg")}
                  <InlineText
                    as="p"
                    value={getEx("lcPaCap", "hilltop dome · 8:00 pm")}
                    canEdit={canEdit}
                    onCommit={setEx("lcPaCap")}
                    className="pt-1.5 text-center font-hand text-[13.5px] leading-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${
            dark
              ? "border-[#DDE6F5]/25 bg-white/10"
              : "border-[#111A3A]/15 bg-[#D9CFF6]/55"
          }`}
        >
          <InlineText
            as="p"
            value={getEx("lcPaNote", "“Save me a seat next to you.”")}
            canEdit={canEdit}
            onCommit={setEx("lcPaNote")}
            className="font-hand text-[20px] leading-none"
          />
          <InlineText
            as="span"
            value={getEx("lcPaNo", "PASS NO. 001")}
            canEdit={canEdit}
            onCommit={setEx("lcPaNo")}
            className={`text-[8px] font-bold uppercase tracking-[0.2em] ${
              dark ? "text-[#F7E77D]" : "text-[#425AE8]"
            }`}
          />
        </div>
      </div>
    );
  }

  // ==================== 03 · UNDER THE PLANETARIUM SKY ====================
  if (layout === "lc-dome") {
    const bg = resolveBg("#111A3A");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        {showStars && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#F7E77D]/40" />
            <div aria-hidden="true" className="pointer-events-none absolute right-4 top-3 z-20 h-2 w-2 rotate-45 bg-[#F7E77D] shadow-[0_0_8px_#F7E77D]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-4 z-20 h-2 w-2 rotate-45 bg-[#F3A5C4] shadow-[0_0_8px_#F3A5C4]" />
          </>
        )}

        <div
          className={`flex items-end justify-between border-b pb-3 ${
            dark ? "border-[#DDE6F5]/20" : "border-[#111A3A]/20"
          }`}
        >
          <div>
            <InlineText
              as="span"
              value={getEx("lcDoEyebrow", `${pageNum} / 10 · PLANETARIUM DOME`)}
              canEdit={canEdit}
              onCommit={setEx("lcDoEyebrow")}
              className={`mb-1 block text-[8px] font-bold uppercase tracking-[0.2em] ${
                dark ? "text-[#F7E77D]" : "text-[#425AE8]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lcDoTitle1", "A thousand stars")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lcDoTitle1: v },
                  }))
                }
                className="font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lcDoTitle2", "above us.")}
                canEdit={canEdit}
                onCommit={setEx("lcDoTitle2")}
                className={`font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94] ${
                  dark ? "text-[#D9CFF6]" : "text-[#9276DC]"
                }`}
              />
            </div>
          </div>
          <InlineText
            as="span"
            value={getEx("lcDoTime", "08:35 pm")}
            canEdit={canEdit}
            onCommit={setEx("lcDoTime")}
            className="font-hand text-[18px] text-[#F3A5C4]"
          />
        </div>

        <div className="my-3 flex-1 min-h-0 rounded-[22px] border border-[#DDE6F5]/25 bg-white/10 p-2.5">
          {renderPhoto(0, "h-full w-full rounded-[15px]")}
        </div>

        <div className="grid grid-cols-12 items-stretch gap-3">
          <div className="col-span-5 space-y-1 rounded-2xl border border-[#DDE6F5]/25 bg-[#425AE8]/35 p-3.5 text-[9.5px] text-[#FFF9E9]">
            <p className="mb-1 text-[7.5px] font-bold uppercase tracking-[0.2em] text-[#F7E77D]">
              DOME LOG
            </p>
            <p>
              <strong className="text-[#DDE6F5]">LOCATION:</strong>{" "}
              <InlineText as="span" value={getEx("lcDoLoc", "Planetarium")} canEdit={canEdit} onCommit={setEx("lcDoLoc")} />
            </p>
            <p>
              <strong className="text-[#DDE6F5]">TIME:</strong>{" "}
              <InlineText as="span" value={getEx("lcDoLogT", "08:35 PM")} canEdit={canEdit} onCommit={setEx("lcDoLogT")} />
            </p>
            <p>
              <strong className="text-[#DDE6F5]">VIEW:</strong>{" "}
              <InlineText as="span" value={getEx("lcDoView", "A sky full of dreams")} canEdit={canEdit} onCommit={setEx("lcDoView")} />
            </p>
          </div>

          <div className="col-span-7 flex items-center justify-between gap-3 rounded-2xl bg-[#FFF9E9] p-3.5 text-[#111A3A]">
            <InlineText
              as="p"
              value={
                pg.story ||
                "When the dome lights dimmed, the entire ceiling opened into a quiet ocean of stars. Leaning back beside you, it felt like we had the whole cosmos to ourselves."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="flex-1 text-[9.5px] leading-[1.55]"
            />
            <div className="w-[76px] shrink-0 rotate-2 rounded-lg border border-[#111A3A]/15 bg-white p-1">
              {renderPhoto(1, "aspect-[4/3] w-full rounded")}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 04 · LOOK CLOSER, MY LOVE ====================
  if (layout === "lc-telescope") {
    const bg = resolveBg("#ECE7FA");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        <div
          className={`flex items-end justify-between border-b pb-3 ${
            dark ? "border-[#DDE6F5]/20" : "border-[#111A3A]/20"
          }`}
        >
          <div>
            <InlineText
              as="span"
              value={getEx("lcTeEyebrow", `${pageNum} / 10 · TELESCOPE DECK`)}
              canEdit={canEdit}
              onCommit={setEx("lcTeEyebrow")}
              className={`mb-1 block text-[8px] font-bold uppercase tracking-[0.2em] ${
                dark ? "text-[#F7E77D]" : "text-[#425AE8]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lcTeTitle1", "Let’s look a little")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lcTeTitle1: v },
                  }))
                }
                className="font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lcTeTitle2", "closer.")}
                canEdit={canEdit}
                onCommit={setEx("lcTeTitle2")}
                className={`font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94] ${
                  dark ? "text-[#D9CFF6]" : "text-[#425AE8]"
                }`}
              />
            </div>
          </div>
          <InlineText
            as="span"
            value={getEx("lcTeTime", "09:15 pm")}
            canEdit={canEdit}
            onCommit={setEx("lcTeTime")}
            className="font-hand text-[18px] text-[#9276DC]"
          />
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 gap-3.5">
          <div className="col-span-7 flex min-h-0 flex-col gap-3">
            <div className="flex-1 min-h-0 rounded-[20px] border border-[#111A3A]/15 bg-white p-2 shadow-sm">
              {renderPhoto(0, "h-full w-full rounded-[14px]")}
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#DDE6F5]/30 bg-[#111A3A] p-3.5 text-[9.5px] text-[#FFF9E9]">
              <div>
                <p className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#F7E77D]">
                  OBSERVATION NO. 01
                </p>
                <InlineText
                  as="p"
                  value={getEx("lcTeObj", "OBJECT: The Moon")}
                  canEdit={canEdit}
                  onCommit={setEx("lcTeObj")}
                  className="text-[11px] font-bold"
                />
              </div>
              <div>
                <p className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#DDE6F5]">
                  VIEWING TIME
                </p>
                <InlineText
                  as="p"
                  value={getEx("lcTeTime2", "09:15 PM")}
                  canEdit={canEdit}
                  onCommit={setEx("lcTeTime2")}
                  className="text-[11px] font-bold"
                />
              </div>
              <div className="col-span-2 flex flex-wrap items-center justify-between gap-1 border-t border-white/15 pt-1.5">
                <span className="text-[9px]">
                  <strong>COMPANION:</strong>{" "}
                  <InlineText as="span" value={getEx("lcTeComp", "My favorite human")} canEdit={canEdit} onCommit={setEx("lcTeComp")} />
                </span>
                <InlineText
                  as="span"
                  value={getEx("lcTeQuote", "“Everything looks more beautiful beside you.”")}
                  canEdit={canEdit}
                  onCommit={setEx("lcTeQuote")}
                  className="font-hand text-[13.5px] text-[#F3A5C4]"
                />
              </div>
            </div>
          </div>

          <div className="col-span-5 flex min-h-0 flex-col justify-between gap-3">
            <div className="relative flex flex-1 min-h-0 -rotate-1 flex-col rounded-2xl border border-[#111A3A]/15 bg-white p-2 text-[#111A3A] shadow-sm">
              {showStars && (
                <div
                  className="pointer-events-none absolute -top-2 left-1/2 z-20 h-4 w-16 -translate-x-1/2"
                  style={TAPE_SILVER_STYLE}
                />
              )}
              {renderPhoto(1, "flex-1 min-h-0 w-full rounded-xl")}
              <InlineText
                as="p"
                value={getEx("lcTeCap1", "taking turns at the eyepiece")}
                canEdit={canEdit}
                onCommit={setEx("lcTeCap1")}
                className="pt-1.5 text-center font-hand text-[14px] leading-none"
              />
            </div>

            <div className="rotate-1 flex items-center gap-3 rounded-2xl bg-[#111A3A] p-2.5 text-[#FFF9E9] shadow-md">
              <div className="w-[74px] shrink-0">
                {renderPhoto(2, "aspect-square w-full rounded-xl")}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#F7E77D]">
                  MACRO VIEW
                </p>
                <InlineText
                  as="p"
                  value={getEx("lcTeMacroT", "Silver Craters")}
                  canEdit={canEdit}
                  onCommit={setEx("lcTeMacroT")}
                  className="mt-0.5 font-headline text-[12px] font-bold"
                />
                <InlineText
                  as="p"
                  value={getEx("lcTeMacroD", "So crisp it felt like we could reach out and touch it.")}
                  canEdit={canEdit}
                  onCommit={setEx("lcTeMacroD")}
                  className="mt-0.5 text-[8.5px] leading-snug text-[#DDE6F5]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 05 · OUR VERY OWN CONSTELLATION ====================
  if (layout === "lc-starmap") {
    const bg = resolveBg("#FFF9E9");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        <div className="flex items-end justify-between">
          <div>
            <InlineText
              as="span"
              value={getEx("lcStEyebrow", `${pageNum} / 10 · CUSTOM STAR MAP`)}
              canEdit={canEdit}
              onCommit={setEx("lcStEyebrow")}
              className={`mb-1 block text-[8px] font-bold uppercase tracking-[0.2em] ${
                dark ? "text-[#F7E77D]" : "text-[#425AE8]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lcStTitle1", "A constellation")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lcStTitle1: v },
                  }))
                }
                className="font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lcStTitle2", "only we know.")}
                canEdit={canEdit}
                onCommit={setEx("lcStTitle2")}
                className={`font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94] ${
                  dark ? "text-[#D9CFF6]" : "text-[#9276DC]"
                }`}
              />
            </div>
          </div>
          {showStars && (
            <span
              className="rounded-full border border-[#111A3A]/15 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em]"
              style={SILVER_FOIL_STYLE}
            >
              <InlineText
                as="span"
                value={getEx("lcStChart", "CHART 24°N · 121°E")}
                canEdit={canEdit}
                onCommit={setEx("lcStChart")}
              />
            </span>
          )}
        </div>

        <div className="relative my-3 flex flex-1 min-h-0 items-center justify-center overflow-hidden rounded-[22px] border-2 border-[#DDE6F5]/40 bg-[#111A3A] p-4 shadow-xl">
          <svg className="h-full w-full" viewBox="0 0 840 620" fill="none" aria-hidden="true">
            <circle cx="420" cy="280" r="240" stroke="#DDE6F5" strokeOpacity="0.18" strokeDasharray="4 6" />
            <circle cx="420" cy="280" r="165" stroke="#9276DC" strokeOpacity="0.3" />
            <line x1="80" y1="280" x2="760" y2="280" stroke="#DDE6F5" strokeOpacity="0.12" />
            <line x1="420" y1="30" x2="420" y2="530" stroke="#DDE6F5" strokeOpacity="0.12" />
            <polyline
              points="220,210 310,135 420,205 530,135 620,210 560,335 420,440 280,335 220,210"
              stroke="#DDE6F5"
              strokeWidth="2.2"
              strokeOpacity="0.78"
            />
            <polyline
              points="310,135 420,440"
              stroke="#9276DC"
              strokeWidth="1.4"
              strokeDasharray="5 5"
              strokeOpacity="0.58"
            />
            <circle cx="140" cy="100" r="2.5" fill="#FFF9E9" fillOpacity="0.7" />
            <circle cx="710" cy="120" r="3" fill="#FFF9E9" fillOpacity="0.7" />
            <circle cx="160" cy="440" r="2.5" fill="#DDE6F5" fillOpacity="0.6" />
            <circle cx="690" cy="430" r="3" fill="#F7E77D" fillOpacity="0.85" />
            <circle cx="490" cy="90" r="2.5" fill="#F3A5C4" fillOpacity="0.75" />
            <circle cx="220" cy="210" r="5" fill="#DDE6F5" />
            <circle cx="530" cy="135" r="5" fill="#DDE6F5" />
            <circle cx="620" cy="210" r="5" fill="#DDE6F5" />
            <circle cx="560" cy="335" r="5" fill="#DDE6F5" />
            <circle cx="280" cy="335" r="5" fill="#DDE6F5" />
            <circle cx="420" cy="440" r="6" fill="#F3A5C4" />
            <circle cx="310" cy="135" r="15" fill="#F7E77D" fillOpacity="0.25" />
            <circle cx="310" cy="135" r="7" fill="#F7E77D" />
            <text x="275" y="112" fill="#F7E77D" fontSize="16" fontWeight="700" letterSpacing="2">
              ★ YOU
            </text>
            <circle cx="420" cy="205" r="15" fill="#F3A5C4" fillOpacity="0.25" />
            <circle cx="420" cy="205" r="7" fill="#F3A5C4" />
            <text x="440" y="200" fill="#F3A5C4" fontSize="16" fontWeight="700" letterSpacing="2">
              ★ ME
            </text>
          </svg>

          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#111A3A]/15 bg-[#FFF9E9]/90 px-4 py-2.5 text-[#111A3A] backdrop-blur-sm">
            <div className="flex gap-4 text-[9.5px]">
              <div>
                <span className="block text-[7px] font-bold uppercase tracking-[0.16em] text-[#425AE8]">
                  STAR ONE
                </span>
                <InlineText as="span" className="font-bold" value={getEx("lcSt1", "You")} canEdit={canEdit} onCommit={setEx("lcSt1")} />
              </div>
              <div>
                <span className="block text-[7px] font-bold uppercase tracking-[0.16em] text-[#425AE8]">
                  STAR TWO
                </span>
                <InlineText as="span" className="font-bold" value={getEx("lcSt2", "Me")} canEdit={canEdit} onCommit={setEx("lcSt2")} />
              </div>
              <div>
                <span className="block text-[7px] font-bold uppercase tracking-[0.16em] text-[#425AE8]">
                  CONSTELLATION
                </span>
                <InlineText as="span" className="font-bold" value={getEx("lcSt3", "Us")} canEdit={canEdit} onCommit={setEx("lcSt3")} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[7.5px] font-bold uppercase tracking-[0.16em] text-[#9276DC]">
                NAME:
              </span>
              <InlineText
                as="span"
                value={getEx("lcStName", "Our Little Universe")}
                canEdit={canEdit}
                onCommit={setEx("lcStName")}
                className="rounded-lg border border-[#111A3A]/20 bg-white/80 px-2.5 py-0.5 font-hand text-[15px] text-[#111A3A]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 06 · PHASES OF OUR LITTLE MOON ====================
  if (layout === "lc-moon") {
    const bg = resolveBg("#ECE7FA");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        {showStars && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#F7E77D]/40" />
            <div aria-hidden="true" className="pointer-events-none absolute right-4 top-3 z-20 h-2 w-2 rotate-45 bg-[#F7E77D] shadow-[0_0_8px_#F7E77D]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-4 z-20 h-2 w-2 rotate-45 bg-[#F3A5C4] shadow-[0_0_8px_#F3A5C4]" />
          </>
        )}

        <div
          className={`flex items-end justify-between border-b pb-3 ${
            dark ? "border-[#DDE6F5]/20" : "border-[#111A3A]/20"
          }`}
        >
          <div>
            <InlineText
              as="span"
              value={getEx("lcMoEyebrow", `${pageNum} / 10 · LUNAR DIARY`)}
              canEdit={canEdit}
              onCommit={setEx("lcMoEyebrow")}
              className={`mb-1 block text-[8px] font-bold uppercase tracking-[0.2em] ${
                dark ? "text-[#F7E77D]" : "text-[#425AE8]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lcMoTitle1", "Every phase looks")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lcMoTitle1: v },
                  }))
                }
                className="font-headline text-[25px] sm:text-[29px] font-bold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lcMoTitle2", "better with you.")}
                canEdit={canEdit}
                onCommit={setEx("lcMoTitle2")}
                className={`font-headline text-[25px] sm:text-[29px] font-bold leading-[0.94] ${
                  dark ? "text-[#D9CFF6]" : "text-[#9276DC]"
                }`}
              />
            </div>
          </div>
          <span className="font-hand text-[17px] text-[#425AE8]">our lunar timeline</span>
        </div>

        <div className="my-3 flex flex-1 min-h-0 flex-col justify-between rounded-[22px] bg-[#111A3A] p-5 text-[#FFF9E9]">
          <div className="grid grid-cols-4 items-start gap-2.5 border-b border-[#DDE6F5]/20 pb-4 text-center">
            <div className="flex flex-col items-center">
              <div className="mb-2 h-14 w-14 rounded-full border-2 border-[#DDE6F5]/40 bg-[#111A3A]" />
              <span className="text-[7px] font-bold uppercase tracking-[0.16em] text-[#F7E77D]">
                01 · NEW MOON
              </span>
              <InlineText
                as="p"
                value={getEx("lcMoP1", "Our first little hello")}
                canEdit={canEdit}
                onCommit={setEx("lcMoP1")}
                className="mt-0.5 text-[9.5px] font-bold leading-tight"
              />
            </div>

            <div className="flex flex-col items-center">
              <div className="relative mb-2 h-14 w-14 overflow-hidden rounded-full border-2 border-[#DDE6F5]/30 bg-[#111A3A]">
                <div className="absolute -right-4 top-0 h-14 w-14 rounded-full bg-[#FFF9E9]" />
              </div>
              <span className="text-[7px] font-bold uppercase tracking-[0.16em] text-[#F3A5C4]">
                02 · CRESCENT
              </span>
              <InlineText
                as="p"
                value={getEx("lcMoP2", "Getting closer")}
                canEdit={canEdit}
                onCommit={setEx("lcMoP2")}
                className="mt-0.5 text-[9.5px] font-bold leading-tight"
              />
            </div>

            <div className="flex flex-col items-center">
              <div className="relative mb-2 h-14 w-14 overflow-hidden rounded-full border-2 border-[#DDE6F5]/30 bg-[#111A3A]">
                <div className="absolute right-0 top-0 h-14 w-7 bg-[#FFF9E9]" />
              </div>
              <span className="text-[7px] font-bold uppercase tracking-[0.16em] text-[#D9CFF6]">
                03 · HALF MOON
              </span>
              <InlineText
                as="p"
                value={getEx("lcMoP3", "More stories to share")}
                canEdit={canEdit}
                onCommit={setEx("lcMoP3")}
                className="mt-0.5 text-[9.5px] font-bold leading-tight"
              />
            </div>

            <div className="flex flex-col items-center">
              <div className="mb-2 h-14 w-14 overflow-hidden rounded-full bg-[#FFF9E9] shadow-[0_0_18px_rgba(255,249,233,0.35)]">
                {renderPhoto(1, "h-full w-full", "bg-[#FFF9E9] text-[#111A3A]/70")}
              </div>
              <span className="text-[7px] font-bold uppercase tracking-[0.16em] text-[#F7E77D]">
                04 · FULL MOON
              </span>
              <InlineText
                as="p"
                value={getEx("lcMoP4", "My favorite kind of night")}
                canEdit={canEdit}
                onCommit={setEx("lcMoP4")}
                className="mt-0.5 text-[9.5px] font-bold leading-tight"
              />
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-4 pt-3">
            <div className="col-span-5 -rotate-1 rounded-xl bg-[#FFF9E9] p-1.5">
              {renderPhoto(0, "aspect-[4/3] w-full rounded-lg")}
            </div>
            <div className="col-span-7 space-y-3">
              <InlineText
                as="p"
                value={getEx(
                  "lcMoQuote",
                  "“Just like the moon, we change a little every season—and still shine bright together.”"
                )}
                canEdit={canEdit}
                onCommit={setEx("lcMoQuote")}
                className="font-hand text-[18px] leading-tight text-[#F7E77D]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DDE6F5]/25 bg-white/10 px-3 py-2">
                <span className="text-[7.5px] font-bold uppercase tracking-[0.18em] text-[#DDE6F5]">
                  MEMORABLE NIGHT:
                </span>
                <InlineText
                  as="span"
                  value={getEx("lcMoDate", pg.date || "Oct 18 · Under the full moon")}
                  canEdit={canEdit}
                  onCommit={setEx("lcMoDate")}
                  className="border-b border-[#F7E77D]/60 font-hand text-[15px] text-[#FFF9E9]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 07 · MAKE A WISH WITH ME ====================
  if (layout === "lc-wish") {
    const bg = resolveBg("#111A3A");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        {showStars && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#F7E77D]/40" />
            <div aria-hidden="true" className="pointer-events-none absolute right-4 top-3 z-20 h-2 w-2 rotate-45 bg-[#F7E77D] shadow-[0_0_8px_#F7E77D]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-4 z-20 h-2 w-2 rotate-45 bg-[#F3A5C4] shadow-[0_0_8px_#F3A5C4]" />
          </>
        )}

        <div className="flex items-end justify-between">
          <div>
            <span className="mb-1.5 inline-block rounded-full bg-[#9276DC] px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.18em] text-[#FFF9E9]">
              <InlineText
                as="span"
                value={getEx("lcWiTag", "WISH NO. 001 · METEOR SHOWER")}
                canEdit={canEdit}
                onCommit={setEx("lcWiTag")}
              />
            </span>
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lcWiTitle1", "One shooting star,")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lcWiTitle1: v },
                  }))
                }
                className="font-headline text-[25px] sm:text-[29px] font-bold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lcWiTitle2", "one little wish.")}
                canEdit={canEdit}
                onCommit={setEx("lcWiTitle2")}
                className="font-headline text-[25px] sm:text-[29px] font-bold leading-[0.94] text-[#F7E77D]"
              />
            </div>
          </div>
          <span className="hidden sm:inline font-hand text-[16px] text-[#F3A5C4]">
            tap to edit wishes
          </span>
        </div>

        <div className="my-3 flex-1 min-h-0 rounded-[20px] border border-[#DDE6F5]/25 bg-white/10 p-2">
          {renderPhoto(0, "h-full w-full rounded-[14px]")}
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="flex flex-col justify-between rounded-2xl border-t-4 border-[#F7E77D] bg-[#FFF9E9] p-3 text-[#111A3A]">
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#425AE8]">
              WISH 01 · FOR YOU
            </span>
            <InlineText
              as="p"
              value={getEx(
                "lcWi1",
                "That you always feel as happy and safe as you make me feel."
              )}
              canEdit={canEdit}
              onCommit={setEx("lcWi1")}
              className="mt-1 font-hand text-[14px] leading-snug"
            />
          </div>

          <div className="flex flex-col justify-between rounded-2xl border-t-4 border-[#9276DC] bg-[#D9CFF6] p-3 text-[#111A3A]">
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#425AE8]">
              WISH 02 · FOR US
            </span>
            <InlineText
              as="p"
              value={getEx(
                "lcWi2",
                "More quiet nights, slow mornings, and spontaneous adventures."
              )}
              canEdit={canEdit}
              onCommit={setEx("lcWi2")}
              className="mt-1 font-hand text-[14px] leading-snug"
            />
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#F3A5C4] border-t-4 bg-[#F3A5C4]/25 p-3 text-[#FFF9E9]">
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#F7E77D]">
              WISH 03 · OUR FUTURE
            </span>
            <InlineText
              as="p"
              value={getEx(
                "lcWi3",
                "A home with a balcony big enough for stargazing together."
              )}
              canEdit={canEdit}
              onCommit={setEx("lcWi3")}
              className="mt-1 font-hand text-[14px] leading-snug"
            />
          </div>
        </div>

        <div className="pt-2 text-center">
          <InlineText
            as="p"
            value={getEx(
              "lcWiQuote",
              "“I didn’t wish for a perfect universe. I just wished for more days with you.”"
            )}
            canEdit={canEdit}
            onCommit={setEx("lcWiQuote")}
            className="font-hand text-[16px] leading-tight text-[#F7E77D]"
          />
        </div>
      </div>
    );
  }

  // ==================== 08 · A LITTLE COSMIC CAFÉ ====================
  if (layout === "lc-cafe") {
    const bg = resolveBg("#FFF9E9");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        {showStars && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#F7E77D]/40" />
            <div aria-hidden="true" className="pointer-events-none absolute right-4 top-3 z-20 h-2 w-2 rotate-45 bg-[#F7E77D] shadow-[0_0_8px_#F7E77D]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-4 z-20 h-2 w-2 rotate-45 bg-[#F3A5C4] shadow-[0_0_8px_#F3A5C4]" />
          </>
        )}

        <div
          className={`flex items-end justify-between border-b pb-3 ${
            dark ? "border-[#DDE6F5]/20" : "border-[#111A3A]/20"
          }`}
        >
          <div>
            <span className="mb-1.5 inline-block rounded-full bg-[#F7E77D] px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.18em] text-[#111A3A]">
              <InlineText
                as="span"
                value={getEx("lcCaTag", "10:46 PM · NIGHT CAFÉ")}
                canEdit={canEdit}
                onCommit={setEx("lcCaTag")}
              />
            </span>
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lcCaTitle1", "Midnight tastes")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lcCaTitle1: v },
                  }))
                }
                className="font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94]"
              />
              <InlineText
                as="span"
                value={getEx("lcCaTitle2", "sweeter with you.")}
                canEdit={canEdit}
                onCommit={setEx("lcCaTitle2")}
                className={`font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94] ${
                  dark ? "text-[#D9CFF6]" : "text-[#9276DC]"
                }`}
              />
            </div>
          </div>
          <span className="hidden sm:inline font-hand text-[16px] text-[#425AE8]">
            warm cocoa &amp; star cookies
          </span>
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 gap-3.5">
          <div className="col-span-7 flex min-h-0 flex-col rounded-[20px] bg-[#111A3A] p-2.5 shadow-md">
            {renderPhoto(0, "flex-1 min-h-0 w-full rounded-[14px]")}
            <InlineText
              as="p"
              value={getEx("lcCaQuote", "“We came for the stars, but stayed for the talks.”")}
              canEdit={canEdit}
              onCommit={setEx("lcCaQuote")}
              className="px-1 pt-2 font-hand text-[14.5px] leading-tight text-[#F7E77D]"
            />
          </div>

          <div className="col-span-5 flex min-h-0 flex-col justify-between gap-3 text-[#111A3A]">
            <div className="flex flex-1 min-h-0 rotate-1 flex-col rounded-2xl border border-[#111A3A]/15 bg-white p-2 shadow-sm">
              {renderPhoto(1, "flex-1 min-h-0 w-full rounded-xl")}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#111A3A]/15 bg-[#D9CFF6]/65 p-3.5">
              <div>
                <p className="mb-2 text-[8px] font-bold uppercase tracking-[0.2em] text-[#425AE8]">
                  MENU FOR TWO
                </p>
                <div className="space-y-1.5 text-[10px] font-bold">
                  {[
                    ["lcCaM1", "Moon Cookies", "★", "text-[#9276DC]"],
                    ["lcCaM2", "Star-shaped Treats", "★", "text-[#9276DC]"],
                    ["lcCaM3", "Two Warm Drinks", "♥", "text-[#9276DC]"],
                    ["lcCaM4", "Unlimited Conversations", "∞", "text-[#425AE8]"],
                  ].map(([k, fb, sym, cls], idx) => (
                    <div
                      key={k}
                      className={`flex justify-between ${
                        idx < 3 ? "border-b border-[#111A3A]/10 pb-1" : ""
                      }`}
                    >
                      <InlineText as="span" value={getEx(k, fb)} canEdit={canEdit} onCommit={setEx(k)} />
                      <span className={cls}>{sym}</span>
                    </div>
                  ))}
                </div>
              </div>
              <InlineText
                as="p"
                value={getEx("lcCaFoot", "best midnight table")}
                canEdit={canEdit}
                onCommit={setEx("lcCaFoot")}
                className="pt-2 font-hand text-[14px] leading-none text-[#111A3A]/80"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 09 · UNTIL THE FIRST LIGHT ====================
  if (layout === "lc-dawn") {
    const bg = resolveBg("#FBE1EC");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
      >
        {showStars && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#F7E77D]/40" />
            <div aria-hidden="true" className="pointer-events-none absolute right-4 top-3 z-20 h-2 w-2 rotate-45 bg-[#F7E77D] shadow-[0_0_8px_#F7E77D]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-4 z-20 h-2 w-2 rotate-45 bg-[#F3A5C4] shadow-[0_0_8px_#F3A5C4]" />
          </>
        )}

        <div className="flex items-center justify-between">
          <span className="rounded-full border border-[#111A3A]/15 bg-[#FFF9E9] px-3 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-[#111A3A]">
            <InlineText
              as="span"
              value={getEx("lcDaTag", "05:42 AM · FIRST LIGHT")}
              canEdit={canEdit}
              onCommit={setEx("lcDaTag")}
            />
          </span>
          <span
            className={`text-[8.5px] font-bold uppercase tracking-[0.2em] ${
              dark ? "text-[#DDE6F5]" : "text-[#111A3A]/75"
            }`}
          >
            {pageNum} / 10
          </span>
        </div>

        <div className="relative my-3 flex-1 min-h-0">
          <div className="h-full w-full rounded-[22px] border border-[#111A3A]/15 bg-[#FFF9E9] p-2.5 shadow-md">
            {renderPhoto(0, "h-full w-full rounded-[15px]")}
          </div>

          <div className="absolute bottom-3.5 right-3.5 w-[28%] rotate-3 rounded-xl border border-[#111A3A]/15 bg-[#FFF9E9] p-1.5 pb-2.5 text-[#111A3A] shadow-xl">
            {renderPhoto(1, "aspect-square w-full rounded-lg")}
            <InlineText
              as="p"
              value={getEx("lcDaInset", "05:42 am glow")}
              canEdit={canEdit}
              onCommit={setEx("lcDaInset")}
              className="pt-1 text-center font-hand text-[12.5px] leading-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#111A3A]/15 bg-[#FFF9E9] p-4 text-[#111A3A]">
          <div className="flex-1">
            <div className="mb-1 flex flex-wrap items-baseline gap-1">
              <InlineText
                as="h2"
                value={customTitle || getEx("lcDaTitle1", "And then the")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lcDaTitle1: v },
                  }))
                }
                className="font-headline text-[19px] sm:text-[22px] font-bold leading-none"
              />
              <InlineText
                as="span"
                value={getEx("lcDaTitle2", "morning found us.")}
                canEdit={canEdit}
                onCommit={setEx("lcDaTitle2")}
                className="font-headline text-[19px] sm:text-[22px] font-bold leading-none text-[#9276DC]"
              />
            </div>
            <InlineText
              as="p"
              value={
                pg.story ||
                "We stayed up until the dark navy faded into soft pink and warm cream. Nobody wanted to pack up the blanket yet, because night had turned into one of my favorite mornings."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[9.5px] leading-[1.55] text-[#111A3A]/85"
            />
          </div>
          <InlineText
            as="p"
            value={getEx("lcDaQuote", "“The stars were beautiful, but you were my favorite view.”")}
            canEdit={canEdit}
            onCommit={setEx("lcDaQuote")}
            className="max-w-[32%] shrink-0 text-right font-hand text-[14.5px] leading-tight text-[#425AE8]"
          />
        </div>
      </div>
    );
  }

  // ==================== 10 · THE UNIVERSE IN OUR POCKET ====================
  const bg = resolveBg("#FFF9E9");
  const dark = isDarkHex(bg);
  return (
    <div
      className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
      style={{ backgroundColor: bg, color: dark ? "#FFF9E9" : "#111A3A" }}
    >
      <div
        className={`flex items-end justify-between border-b-2 pb-3 ${
          dark ? "border-[#DDE6F5]/30" : "border-[#111A3A]"
        }`}
      >
        <div>
          <InlineText
            as="span"
            value={getEx("lcPoEyebrow", `${pageNum} / 10 · COSMIC ARCHIVE`)}
            canEdit={canEdit}
            onCommit={setEx("lcPoEyebrow")}
            className={`mb-1 block text-[8px] font-bold uppercase tracking-[0.2em] ${
              dark ? "text-[#F7E77D]" : "text-[#425AE8]"
            }`}
          />
          <div className="flex flex-wrap items-baseline gap-1.5">
            <InlineText
              as="h2"
              value={customTitle || getEx("lcPoTitle1", "A universe")}
              canEdit={canEdit}
              onCommit={(v) =>
                updatePageAt(pageIndex, (p) => ({
                  ...p,
                  title: v,
                  extras: { ...(p.extras || {}), lcPoTitle1: v },
                }))
              }
              className="font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94]"
            />
            <InlineText
              as="span"
              value={getEx("lcPoTitle2", "we can keep.")}
              canEdit={canEdit}
              onCommit={setEx("lcPoTitle2")}
              className={`font-headline text-[26px] sm:text-[30px] font-bold leading-[0.94] ${
                dark ? "text-[#D9CFF6]" : "text-[#9276DC]"
              }`}
            />
          </div>
        </div>
        {showStars && (
          <span
            className="-rotate-3 shrink-0 rounded-full border border-[#111A3A]/20 px-2.5 py-1 text-[7.5px] font-bold uppercase tracking-[0.14em]"
            style={SILVER_FOIL_STYLE}
          >
            SAVED IN OUR STARS
          </span>
        )}
      </div>

      <div className="my-3 grid flex-1 min-h-0 grid-cols-12 items-stretch gap-3.5">
        <div className="col-span-5 flex min-h-0 flex-col justify-between gap-2.5">
          <div className="relative flex flex-1 min-h-0 -rotate-2 flex-col rounded-xl border border-[#111A3A]/15 bg-white p-2 pb-3 text-[#111A3A] shadow-sm">
            {showStars && (
              <div
                className="pointer-events-none absolute -top-2 left-1/2 z-20 h-3.5 w-16 -translate-x-1/2"
                style={TAPE_SILVER_STYLE}
              />
            )}
            {renderPhoto(0, "flex-1 min-h-0 w-full rounded-lg")}
            <InlineText
              as="p"
              value={getEx("lcPoCap", "from dusk till dawn")}
              canEdit={canEdit}
              onCommit={setEx("lcPoCap")}
              className="pt-1.5 text-center font-hand text-[14px] leading-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rotate-1 rounded-xl bg-[#111A3A] p-2.5 text-[#FFF9E9]">
              <p className="text-[7px] font-bold uppercase tracking-[0.16em] text-[#F7E77D]">
                STAR PASS
              </p>
              <InlineText
                as="p"
                value={getEx("lcPoPass", "ORBIT 001")}
                canEdit={canEdit}
                onCommit={setEx("lcPoPass")}
                className="mt-0.5 font-headline text-[11px] font-bold"
              />
              <InlineText
                as="p"
                value={getEx("lcPoSpan", "8:00 PM → 5:42 AM")}
                canEdit={canEdit}
                onCommit={setEx("lcPoSpan")}
                className="mt-0.5 text-[7.5px] text-[#DDE6F5]"
              />
            </div>
            <div className="-rotate-2 rounded-xl border border-[#111A3A]/15 bg-[#D9CFF6] p-2.5 text-[#111A3A]">
              <p className="text-[7px] font-bold uppercase tracking-[0.16em] text-[#425AE8]">
                WISH NO. 001
              </p>
              <InlineText
                as="p"
                value={getEx("lcPoWish", "kept safe")}
                canEdit={canEdit}
                onCommit={setEx("lcPoWish")}
                className="mt-1 font-hand text-[14px] leading-tight"
              />
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between rounded-[22px] border border-[#DDE6F5]/25 bg-[#111A3A] p-4 text-[#FFF9E9] shadow-xl">
          <div>
            <p className="mb-2 text-[8px] font-bold uppercase tracking-[0.2em] text-[#F7E77D]">
              FOR EVERY LIFETIME
            </p>
            <InlineText
              as="p"
              value={
                pg.story ||
                "Out of all the stars in the universe, I’m glad our paths crossed. From sharing a quiet seat inside the planetarium to catching shooting stars over hot cocoa and watching the first pink light of morning appear, tonight proved that magic doesn’t need a telescope—it’s just sitting right beside me."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[10.5px] leading-[1.68] text-[#FFF9E9]/90"
            />
          </div>

          <div className="space-y-1.5 border-t border-white/15 pt-3">
            <InlineText
              as="p"
              value={getEx("lcPoSign", "“Somewhere in every lifetime, I’d still find you.”")}
              canEdit={canEdit}
              onCommit={setEx("lcPoSign")}
              className="font-hand text-[17px] leading-tight text-[#F3A5C4]"
            />
            <div className="flex items-center justify-between pt-1">
              <InlineText
                as="span"
                value={getEx("lcPoFoot", "TO BE CONTINUED UNDER ANOTHER SKY.")}
                canEdit={canEdit}
                onCommit={setEx("lcPoFoot")}
                className="text-[7.5px] font-bold uppercase tracking-[0.16em] text-[#F7E77D]"
              />
              <span className="text-[8px] font-bold text-[#DDE6F5]">{pageNum} / 10</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
