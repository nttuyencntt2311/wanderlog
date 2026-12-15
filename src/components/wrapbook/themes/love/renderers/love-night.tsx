"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  LOVE_NIGHT_PAPERS,
  getLoveNightLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const CHROME_PILL_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(135deg, #F7F5FF 0%, #D8D9E5 48%, #A9E5FF 82%, #D8D9E5 100%)",
  color: "#17152F",
};

const TAPE_STRIP_STYLE: React.CSSProperties = {
  background: "rgba(169, 229, 255, 0.42)",
  borderLeft: "1px dashed rgba(247, 245, 255, 0.45)",
  borderRight: "1px dashed rgba(247, 245, 255, 0.45)",
};

function ChromeStarSvg({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

function PixelHeartSvg({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <rect x="2" y="3" width="4" height="2" />
      <rect x="10" y="3" width="4" height="2" />
      <rect x="1" y="5" width="6" height="3" />
      <rect x="9" y="5" width="6" height="3" />
      <rect x="2" y="8" width="12" height="2" />
      <rect x="4" y="10" width="8" height="2" />
      <rect x="6" y="12" width="4" height="2" />
    </svg>
  );
}

function MetroQrSvg({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm10-2h2v2h-2v-2zm4 0h2v2h-2v-2zm-4 4h2v2h-2v-2zm2-2h2v2h-2v-2zm2 2h2v4h-4v-2h2v-2z" />
    </svg>
  );
}

export function renderLoveNightPageInner(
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
  const layout = getLoveNightLayout(pg, pageIndex);
  const paperId = pg.extras?.lnPaper || "auto";
  const paperChoice =
    LOVE_NIGHT_PAPERS.find((p) => p.id === paperId) || LOVE_NIGHT_PAPERS[0];
  const showChrome = pg.extras?.lnShowChrome !== "false";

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
    placeholderBg = "bg-[#1F1C3D] text-[#A9E5FF]/80"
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
          alt={ph.caption || `After Hours ${slotIdx + 1}`}
          crossOrigin="anonymous"
          className={`h-full w-full object-cover transition duration-500 ${
            canEdit ? "group-hover:scale-[1.03]" : ""
          } ${getPhotoFocalClass(pg, ph.photoId)}`}
          loading="lazy"
          decoding="async"
        />
        {canEdit && (
          <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-[#17152F]/0 transition group-hover:bg-[#17152F]/35">
            <span className="rounded-full bg-[#A9E5FF] px-2.5 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.14em] text-[#17152F] opacity-0 transition group-hover:opacity-100">
              Đổi ảnh
            </span>
          </div>
        )}
      </div>
    );
  };

  const resolveBg = (defaultHex: string) =>
    paperId === "auto" ? defaultHex : paperChoice.bg;

  const isDarkHex = (hex: string) => {
    const h = hex.toLowerCase();
    return h === "#17152f" || h === "#8557f6" || h === "#ff416c";
  };

  // ==================== 01 · COVER — AFTER HOURS, JUST US ====================
  if (layout === "ln-cover") {
    const bg = resolveBg("#17152F");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        <div
          className={`flex items-center justify-between border-b pb-2.5 font-mono-meta text-[8.5px] uppercase tracking-[0.2em] ${
            dark ? "border-[#A9E5FF]/35 text-[#A9E5FF]" : "border-[#17152F]/20 text-[#8557F6]"
          }`}
        >
          <InlineText
            as="span"
            value={getEx("lnCoverVol", "VOL. 02 / OUR CITY DATE")}
            canEdit={canEdit}
            onCommit={setEx("lnCoverVol")}
          />
          {showChrome && (
            <span
              className="rounded-full px-2.5 py-0.5 font-bold text-[8px] tracking-[0.14em]"
              style={CHROME_PILL_STYLE}
            >
              <InlineText
                as="span"
                value={getEx("lnCoverPill", "OUR NIGHT")}
                canEdit={canEdit}
                onCommit={setEx("lnCoverPill")}
              />
            </span>
          )}
          <InlineText
            as="span"
            value={getEx("lnCoverIssue", `NO. 0${pageNum}`)}
            canEdit={canEdit}
            onCommit={setEx("lnCoverIssue")}
          />
        </div>

        <div className="relative my-3 flex-1 min-h-0">
          <div className="relative h-full w-full overflow-hidden rounded-[22px] border border-[#D8D9E5]/25 shadow-[0_18px_40px_rgba(0,0,0,0.4)]">
            {renderPhoto(0, "h-full w-full")}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17152F] via-[#17152F]/25 to-[#17152F]/35" />

            <div className="absolute left-3.5 top-3.5 rounded bg-[#FF416C] px-2.5 py-1 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#F7F5FF] shadow-md">
              <InlineText
                as="span"
                value={getEx("lnCoverRec", "● REC · 19:07 PM")}
                canEdit={canEdit}
                onCommit={setEx("lnCoverRec")}
              />
            </div>

            {showChrome && (
              <div className="pointer-events-none absolute right-3.5 top-3.5 flex items-center gap-2">
                <div
                  className="flex h-8 w-8 rotate-12 items-center justify-center rounded-full shadow-md"
                  style={CHROME_PILL_STYLE}
                >
                  <ChromeStarSvg className="h-4 w-4 text-[#17152F]" />
                </div>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#FF416C] bg-[#17152F]/80 text-[#FF416C]">
                  <PixelHeartSvg className="h-3.5 w-3.5" />
                </div>
              </div>
            )}

            <div className="absolute bottom-5 left-5 right-5">
              <InlineText
                as="p"
                value={getEx("lnCoverSub", "a little love story in the city lights.")}
                canEdit={canEdit}
                onCommit={setEx("lnCoverSub")}
                className="font-hand text-[19px] leading-tight text-[#A9E5FF] mb-1"
              />
              <InlineText
                as="h1"
                value={customTitle || getEx("lnCoverTitle", "AFTER HOURS,")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lnCoverTitle: v },
                  }))
                }
                className="font-headline text-[38px] sm:text-[44px] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[#F7F5FF]"
              />
              <InlineText
                as="div"
                value={getEx("lnCoverTitle2", "JUST US")}
                canEdit={canEdit}
                onCommit={setEx("lnCoverTitle2")}
                className="font-headline text-[38px] sm:text-[44px] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[#FF416C]"
              />
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between border-t pt-2 font-mono-meta text-[8.5px] uppercase tracking-[0.18em] ${
            dark ? "border-[#A9E5FF]/30 text-[#D8D9E5]" : "border-[#17152F]/20 text-[#17152F]/70"
          }`}
        >
          <InlineText
            as="span"
            value={getEx("lnCoverFootL", "MIDNIGHT EDITION")}
            canEdit={canEdit}
            onCommit={setEx("lnCoverFootL")}
          />
          <InlineText
            as="span"
            value={getEx("lnCoverFootR", "10 STORIES AFTER DARK")}
            canEdit={canEdit}
            onCommit={setEx("lnCoverFootR")}
            className={dark ? "text-[#A9E5FF]" : "text-[#8557F6]"}
          />
        </div>
      </div>
    );
  }

  // ==================== 02 · MEET ME AT 7:07 ====================
  if (layout === "ln-invite") {
    const bg = resolveBg("#F7F5FF");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        <div
          className={`flex items-end justify-between border-b-2 pb-3 ${
            dark ? "border-[#A9E5FF]/40" : "border-[#17152F]"
          }`}
        >
          <div>
            <InlineText
              as="span"
              value={getEx("lnInvEyebrow", `PAGE ${pageNum} · THE INVITE`)}
              canEdit={canEdit}
              onCommit={setEx("lnInvEyebrow")}
              className={`block font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.2em] mb-1 ${
                dark ? "text-[#A9E5FF]" : "text-[#8557F6]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lnInvTitle", "MEET ME AT")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lnInvTitle: v },
                  }))
                }
                className="font-headline text-[30px] sm:text-[34px] font-bold uppercase leading-[0.9] tracking-[-0.04em]"
              />
              <InlineText
                as="span"
                value={getEx("lnInvTimeBig", "7:07")}
                canEdit={canEdit}
                onCommit={setEx("lnInvTimeBig")}
                className="font-headline text-[30px] sm:text-[34px] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[#FF416C]"
              />
            </div>
          </div>
          {showChrome && (
            <div
              className="-rotate-2 rounded-full border border-[#17152F]/20 px-2.5 py-1 font-mono-meta text-[8px] font-bold uppercase tracking-[0.14em]"
              style={CHROME_PILL_STYLE}
            >
              <InlineText
                as="span"
                value={getEx("lnInvPass", "DATE NIGHT PASS")}
                canEdit={canEdit}
                onCommit={setEx("lnInvPass")}
              />
            </div>
          )}
        </div>

        <div className="relative my-3 flex-1 min-h-0 flex items-center">
          <div className="relative w-full rounded-[22px] border-2 border-[#17152F] bg-[#17152F] p-5 text-[#F7F5FF] shadow-lg">
            <div
              className="pointer-events-none absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full"
              style={{ backgroundColor: bg }}
            />
            <div
              className="pointer-events-none absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full"
              style={{ backgroundColor: bg }}
            />

            <div className="grid grid-cols-12 items-center gap-4">
              <div className="col-span-7 space-y-3 border-r-2 border-dashed border-[#D8D9E5]/30 pr-4">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#8557F6] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.15em] text-[#F7F5FF]">
                    <InlineText
                      as="span"
                      value={getEx("lnInvVip", "ADMIT TWO · VIP")}
                      canEdit={canEdit}
                      onCommit={setEx("lnInvVip")}
                    />
                  </span>
                  <InlineText
                    as="span"
                    value={getEx("lnInvClock", "07:07")}
                    canEdit={canEdit}
                    onCommit={setEx("lnInvClock")}
                    className="font-headline text-[28px] font-bold leading-none text-[#A9E5FF]"
                  />
                </div>

                <div className="space-y-2 text-[10.5px]">
                  {[
                    ["MEETING POINT", "lnInvPoint", "Our favorite corner", "text-[#F7F5FF]"],
                    ["TIME", "lnInvTime", "7:07 PM Sharp", "text-[#FF416C]"],
                    ["DATE", "lnInvDate", pg.date || "Our special day", "text-[#F7F5FF]"],
                    ["GUESTS", "lnInvGuests", "You + Me", "text-[#A9E5FF]"],
                    ["DRESS CODE", "lnInvDress", "Just be yourself", "text-[#F7F5FF]"],
                  ].map(([label, key, fb, cls], idx) => (
                    <div
                      key={key}
                      className={`flex items-center justify-between gap-2 ${
                        idx < 4 ? "border-b border-white/10 pb-1.5" : ""
                      }`}
                    >
                      <span className="font-mono-meta text-[8px] uppercase tracking-[0.14em] text-[#D8D9E5]">
                        {label}
                      </span>
                      <InlineText
                        as="span"
                        value={getEx(key, fb)}
                        canEdit={canEdit}
                        onCommit={setEx(key)}
                        className={`font-semibold text-right ${cls}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-5 flex flex-col items-center">
                <div className="w-full rotate-2 rounded-xl bg-[#F7F5FF] p-2 shadow-md">
                  {renderPhoto(0, "aspect-[4/5] w-full rounded-lg")}
                  <InlineText
                    as="p"
                    value={getEx("lnInvCap", "our corner, right at dusk")}
                    canEdit={canEdit}
                    onCommit={setEx("lnInvCap")}
                    className="pt-1.5 text-center font-hand text-[14px] leading-none text-[#17152F]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${
            dark
              ? "border-[#A9E5FF]/30 bg-white/10"
              : "border-[#17152F]/15 bg-[#A9E5FF]/30"
          }`}
        >
          <div className="min-w-0 flex-1 pr-2">
            <p
              className={`font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.2em] mb-0.5 ${
                dark ? "text-[#A9E5FF]" : "text-[#8557F6]"
              }`}
            >
              HANDWRITTEN NOTE
            </p>
            <InlineText
              as="p"
              value={getEx("lnInvNote", "“Don’t be late. I’ll be waiting.”")}
              canEdit={canEdit}
              onCommit={setEx("lnInvNote")}
              className="font-hand text-[20px] leading-tight"
            />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF416C] font-mono-meta text-[11px] font-bold text-[#F7F5FF]">
              ★
            </div>
            <div
              className={`text-right font-mono-meta text-[8px] leading-tight ${
                dark ? "text-[#D8D9E5]" : "text-[#17152F]/70"
              }`}
            >
              <InlineText
                as="p"
                value={getEx("lnInvNo", "TICKET NO. 0707")}
                canEdit={canEdit}
                onCommit={setEx("lnInvNo")}
                className="font-bold"
              />
              <p>CITY NIGHTS</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 03 · CITY LIGHTS & YOUR EYES ====================
  if (layout === "ln-lights") {
    const bg = resolveBg("#17152F");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        <div className="flex items-end justify-between">
          <div>
            <span className="mb-1.5 inline-block rounded bg-[#FF416C] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.18em] text-[#F7F5FF]">
              <InlineText
                as="span"
                value={getEx("lnLiTag", "19:07 · FIRST SIGHT")}
                canEdit={canEdit}
                onCommit={setEx("lnLiTag")}
              />
            </span>
            <div className="flex items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lnLiTitle", "There you")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lnLiTitle: v },
                  }))
                }
                className="font-headline text-[30px] sm:text-[34px] font-bold leading-[0.9] tracking-[-0.03em]"
              />
              <InlineText
                as="span"
                value={getEx("lnLiTitle2", "are.")}
                canEdit={canEdit}
                onCommit={setEx("lnLiTitle2")}
                className="font-headline text-[30px] sm:text-[34px] font-bold italic leading-[0.9] tracking-[-0.03em] text-[#A9E5FF]"
              />
            </div>
          </div>
          {showChrome && (
            <div
              className="rounded-full px-2.5 py-1 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.14em]"
              style={CHROME_PILL_STYLE}
            >
              {pageNum} / 10
            </div>
          )}
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 items-stretch gap-4">
          <div className="relative col-span-7 flex flex-col justify-center">
            {showChrome && (
              <div
                className="pointer-events-none absolute -top-2 left-1/2 z-20 h-4 w-16 -translate-x-1/2 -rotate-2"
                style={TAPE_STRIP_STYLE}
              />
            )}
            <div className="relative flex-1 min-h-0 -rotate-1 rounded-2xl bg-[#F7F5FF] p-2 shadow-xl">
              {renderPhoto(0, "h-full w-full rounded-xl")}
              <div className="pointer-events-none absolute -bottom-2.5 -right-2.5 flex h-9 w-9 rotate-12 items-center justify-center rounded-full bg-[#FF416C] text-[14px] text-[#F7F5FF] shadow-lg">
                ♥
              </div>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-2.5">
            <div className="rotate-1 rounded-2xl bg-[#8557F6] p-3 text-[#F7F5FF] shadow-md">
              <InlineText
                as="p"
                value={getEx("lnLiNoteHead", "FIELD NOTES · 19:07")}
                canEdit={canEdit}
                onCommit={setEx("lnLiNoteHead")}
                className="font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.18em] text-[#A9E5FF] mb-1"
              />
              <div className="space-y-0.5 font-hand text-[15px] leading-tight">
                <InlineText
                  as="div"
                  value={getEx("lnLiB1", "• The first smile.")}
                  canEdit={canEdit}
                  onCommit={setEx("lnLiB1")}
                />
                <InlineText
                  as="div"
                  value={getEx("lnLiB2", "• The little wave.")}
                  canEdit={canEdit}
                  onCommit={setEx("lnLiB2")}
                />
                <InlineText
                  as="div"
                  value={getEx("lnLiB3", "• The moment everything felt right.")}
                  canEdit={canEdit}
                  onCommit={setEx("lnLiB3")}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="-rotate-3 rounded-lg bg-[#F7F5FF] p-1.5 pb-2.5 shadow-md">
                {renderPhoto(1, "aspect-square w-full rounded")}
                <InlineText
                  as="p"
                  value={getEx("lnLiSnap1", "streetlights")}
                  canEdit={canEdit}
                  onCommit={setEx("lnLiSnap1")}
                  className="mt-1 text-center font-hand text-[12px] leading-none text-[#17152F]"
                />
              </div>
              <div className="translate-y-1.5 rotate-3 rounded-lg bg-[#F7F5FF] p-1.5 pb-2.5 shadow-md">
                {renderPhoto(2, "aspect-square w-full rounded")}
                <InlineText
                  as="p"
                  value={getEx("lnLiSnap2", "7:07 pm")}
                  canEdit={canEdit}
                  onCommit={setEx("lnLiSnap2")}
                  className="mt-1 text-center font-hand text-[12px] leading-none text-[#17152F]"
                />
              </div>
            </div>

            <div
              className={`rounded-xl border p-2.5 ${
                dark
                  ? "border-[#A9E5FF]/25 bg-white/10 text-[#F7F5FF]/90"
                  : "border-[#17152F]/15 bg-[#17152F]/5 text-[#17152F]/85"
              }`}
            >
              <InlineText
                as="p"
                value={
                  pg.story ||
                  "The crosswalk light turned green and there you were under the warm shopfront glow. Just like that, all the city noise faded into the background."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="text-[10px] leading-[1.5]"
              />
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between border-t pt-2 font-mono-meta text-[8px] uppercase tracking-[0.18em] ${
            dark ? "border-white/15 text-[#D8D9E5]" : "border-[#17152F]/15 text-[#17152F]/65"
          }`}
        >
          <span>CHAPTER {pageNum} · ARRIVAL</span>
          <span className={dark ? "text-[#A9E5FF]" : "text-[#8557F6]"}>
            CITY LIGHTS &amp; YOUR EYES
          </span>
        </div>
      </div>
    );
  }

  // ==================== 04 · TWO TICKETS, ONE DESTINATION ====================
  if (layout === "ln-metro") {
    const bg = resolveBg("#F7F5FF");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        {showChrome && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 border-l-2 border-t-2 border-[#FF416C]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 border-r-2 border-t-2 border-[#7CF3FF]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-[#7CF3FF]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b-2 border-r-2 border-[#FF416C]/80" />
          </>
        )}

        <div>
          <InlineText
            as="span"
            value={getEx("lnMeEyebrow", `${pageNum} / 10 · METRO LINE`)}
            canEdit={canEdit}
            onCommit={setEx("lnMeEyebrow")}
            className={`block font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.2em] mb-1 ${
              dark ? "text-[#A9E5FF]" : "text-[#8557F6]"
            }`}
          />
          <div className="flex flex-wrap items-baseline gap-1.5">
            <InlineText
              as="h2"
              value={customTitle || getEx("lnMeTitle", "Anywhere,")}
              canEdit={canEdit}
              onCommit={(v) =>
                updatePageAt(pageIndex, (p) => ({
                  ...p,
                  title: v,
                  extras: { ...(p.extras || {}), lnMeTitle: v },
                }))
              }
              className="font-headline text-[24px] sm:text-[27px] font-bold leading-[0.98] tracking-[-0.03em]"
            />
            <InlineText
              as="span"
              value={getEx("lnMeTitle2", "as long as it’s with you.")}
              canEdit={canEdit}
              onCommit={setEx("lnMeTitle2")}
              className="font-headline text-[24px] sm:text-[27px] font-bold leading-[0.98] tracking-[-0.03em] text-[#FF416C]"
            />
          </div>
        </div>

        <div className="relative my-3 flex-1 min-h-0">
          <div className="h-full w-full overflow-hidden rounded-[20px] border-2 border-[#17152F] shadow-md">
            {renderPhoto(0, "h-full w-full")}
          </div>
          <div className="absolute -bottom-3 right-3 w-[34%] rotate-3 rounded-xl border-2 border-[#A9E5FF] bg-[#17152F] p-1.5 shadow-xl">
            {renderPhoto(1, "aspect-[4/3] w-full rounded-lg")}
            <InlineText
              as="p"
              value={getEx("lnMeInsetCap", "window seats, shared headphones")}
              canEdit={canEdit}
              onCommit={setEx("lnMeInsetCap")}
              className="pt-1 text-center font-hand text-[11px] leading-tight text-[#A9E5FF]"
            />
          </div>
        </div>

        <div className="my-2.5 rounded-2xl bg-[#17152F] px-4 py-3 text-[#F7F5FF]">
          <div className="relative flex items-center justify-between">
            <div className="absolute left-8 right-8 top-3 h-0.5 bg-[#8557F6]" />
            {[
              ["01", "lnMeS1", "Meet", "lnMeS1Sub", "Central Platform", "bg-[#A9E5FF] text-[#17152F]"],
              ["02", "lnMeS2", "Explore", "lnMeS2Sub", "Downtown Lights", "bg-[#FF416C] text-[#F7F5FF]"],
              ["03", "lnMeS3", "Fall a little more", "lnMeS3Sub", "Final Stop", "bg-[#D8D9E5] text-[#17152F]"],
            ].map(([num, k1, f1, k2, f2, dotCls]) => (
              <div key={num} className="relative z-10 flex w-1/3 flex-col items-center text-center">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#17152F] font-mono-meta text-[9px] font-bold ${dotCls}`}
                >
                  {num}
                </div>
                <InlineText
                  as="p"
                  value={getEx(k1, f1)}
                  canEdit={canEdit}
                  onCommit={setEx(k1)}
                  className="mt-1 text-[10.5px] font-bold leading-tight"
                />
                <InlineText
                  as="p"
                  value={getEx(k2, f2)}
                  canEdit={canEdit}
                  onCommit={setEx(k2)}
                  className="text-[8.5px] text-[#D8D9E5]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-[#17152F]">
          <div className="-rotate-1 flex items-center justify-between rounded-xl border-2 border-[#17152F] bg-white p-2.5 shadow-sm">
            <div>
              <span className="rounded bg-[#8557F6] px-1.5 py-0.5 font-mono-meta text-[7px] font-bold text-white">
                LINE 02 · EXPRESS
              </span>
              <InlineText
                as="p"
                value={getEx("lnMeP1", "PASSENGER 01")}
                canEdit={canEdit}
                onCommit={setEx("lnMeP1")}
                className="mt-1 font-headline text-[12px] font-bold"
              />
              <InlineText
                as="p"
                value={getEx("lnMeP1Sub", "19:24 · CAR 04 · SEAT A")}
                canEdit={canEdit}
                onCommit={setEx("lnMeP1Sub")}
                className="font-mono-meta text-[7.5px] text-[#17152F]/70"
              />
            </div>
            <MetroQrSvg className="h-8 w-8 shrink-0 text-[#17152F]" />
          </div>

          <div className="rotate-1 flex items-center justify-between rounded-xl border-2 border-[#17152F] bg-[#A9E5FF]/45 p-2.5 shadow-sm">
            <div>
              <span className="rounded bg-[#FF416C] px-1.5 py-0.5 font-mono-meta text-[7px] font-bold text-white">
                LINE 02 · EXPRESS
              </span>
              <InlineText
                as="p"
                value={getEx("lnMeP2", "PASSENGER 02")}
                canEdit={canEdit}
                onCommit={setEx("lnMeP2")}
                className="mt-1 font-headline text-[12px] font-bold"
              />
              <InlineText
                as="p"
                value={getEx("lnMeP2Sub", "19:24 · CAR 04 · SEAT B")}
                canEdit={canEdit}
                onCommit={setEx("lnMeP2Sub")}
                className="font-mono-meta text-[7.5px] text-[#17152F]/70"
              />
            </div>
            <MetroQrSvg className="h-8 w-8 shrink-0 text-[#17152F]" />
          </div>
        </div>
      </div>
    );
  }

  // ==================== 05 · MIDNIGHT SNACK CLUB ====================
  if (layout === "ln-snack") {
    const bg = resolveBg("#8557F6");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        {showChrome && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 border-l-2 border-t-2 border-[#FF416C]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 border-r-2 border-t-2 border-[#7CF3FF]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-[#7CF3FF]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b-2 border-r-2 border-[#FF416C]/80" />
          </>
        )}

        <div className="flex items-end justify-between">
          <div>
            <span className="mb-1.5 inline-block rounded-full bg-[#17152F] px-2.5 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.18em] text-[#A9E5FF]">
              <InlineText
                as="span"
                value={getEx("lnSnTag", `${pageNum} / 10 · KONBINI RUN`)}
                canEdit={canEdit}
                onCommit={setEx("lnSnTag")}
              />
            </span>
            <InlineText
              as="h2"
              value={customTitle || getEx("lnSnTitle", "Our midnight")}
              canEdit={canEdit}
              onCommit={(v) =>
                updatePageAt(pageIndex, (p) => ({
                  ...p,
                  title: v,
                  extras: { ...(p.extras || {}), lnSnTitle: v },
                }))
              }
              className="font-headline text-[28px] sm:text-[32px] font-bold leading-[0.94] tracking-[-0.03em]"
            />
            <InlineText
              as="div"
              value={getEx("lnSnTitle2", "snack club")}
              canEdit={canEdit}
              onCommit={setEx("lnSnTitle2")}
              className={`font-headline text-[28px] sm:text-[32px] font-bold leading-[0.94] tracking-[-0.03em] ${
                dark ? "text-[#A9E5FF]" : "text-[#8557F6]"
              }`}
            />
          </div>
          <div className="rotate-2 rounded-xl bg-[#F7F5FF] px-3 py-1.5 font-mono-meta text-[8.5px] font-bold text-[#17152F] shadow-md">
            <InlineText
              as="span"
              value={getEx("lnSnOpen", "OPEN 24 HOURS ★")}
              canEdit={canEdit}
              onCommit={setEx("lnSnOpen")}
            />
          </div>
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 items-stretch gap-3.5">
          <div className="col-span-7 flex flex-col gap-3">
            <div className="flex-1 min-h-0 rounded-2xl bg-[#F7F5FF] p-2 shadow-lg">
              {renderPhoto(0, "h-full w-full rounded-xl")}
            </div>
            <div className="grid grid-cols-2 items-center gap-2.5">
              <div className="-rotate-2 rounded-xl bg-[#F7F5FF] p-1.5 shadow-md">
                {renderPhoto(1, "aspect-[4/3] w-full rounded-lg")}
              </div>
              <div className="rounded-xl border border-[#A9E5FF]/30 bg-[#17152F] p-3 text-[#F7F5FF]">
                <InlineText
                  as="p"
                  value={getEx(
                    "lnSnQuote",
                    "“The food was good, but the company was better.”"
                  )}
                  canEdit={canEdit}
                  onCommit={setEx("lnSnQuote")}
                  className="font-hand text-[15px] leading-tight text-[#A9E5FF]"
                />
              </div>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-xl border-t-4 border-[#FF416C] bg-[#F7F5FF] p-3.5 font-mono-meta text-[#17152F] shadow-xl">
            <div>
              <div className="mb-3 border-b-2 border-dashed border-[#17152F]/25 pb-2.5 text-center">
                <InlineText
                  as="p"
                  value={getEx("lnSnStore", "CITY MART 24/7")}
                  canEdit={canEdit}
                  onCommit={setEx("lnSnStore")}
                  className="text-[11px] font-bold tracking-wider"
                />
                <InlineText
                  as="p"
                  value={getEx("lnSnReg", "21:15 PM · REGISTER #02")}
                  canEdit={canEdit}
                  onCommit={setEx("lnSnReg")}
                  className="text-[7.5px] text-[#17152F]/60"
                />
              </div>

              <div className="space-y-2 text-[9px]">
                {[
                  ["lnSnI1", "02 × ICED DRINKS", "lnSnP1", "$4.50"],
                  ["lnSnI2", "01 × SWEET TREAT", "lnSnP2", "$3.20"],
                  ["lnSnI3", "01 × LATE-NIGHT SNACK", "lnSnP3", "$5.00"],
                ].map(([ki, fi, kp, fp]) => (
                  <div key={ki} className="flex items-start justify-between gap-1">
                    <InlineText as="span" value={getEx(ki, fi)} canEdit={canEdit} onCommit={setEx(ki)} />
                    <InlineText
                      as="span"
                      value={getEx(kp, fp)}
                      canEdit={canEdit}
                      onCommit={setEx(kp)}
                      className="shrink-0 font-bold"
                    />
                  </div>
                ))}
                <div className="flex items-start justify-between gap-1 border-t border-dashed border-[#17152F]/25 pt-1.5 font-bold text-[#FF416C]">
                  <InlineText
                    as="span"
                    value={getEx("lnSnI4", "UNLIMITED CONVERSATIONS")}
                    canEdit={canEdit}
                    onCommit={setEx("lnSnI4")}
                  />
                  <InlineText
                    as="span"
                    value={getEx("lnSnP4", "FREE")}
                    canEdit={canEdit}
                    onCommit={setEx("lnSnP4")}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between border-t-2 border-dashed border-[#17152F]/25 pt-2 text-[10px] font-bold">
                <span>TOTAL MEMORY</span>
                <span className="text-[#8557F6]">100%</span>
              </div>
              <div className="rounded-lg bg-[#A9E5FF]/35 px-2 py-1.5 text-center text-[7.5px] font-bold">
                <InlineText
                  as="span"
                  value={getEx("lnSnThanks", "THANK YOU FOR VISITING TOGETHER ♥")}
                  canEdit={canEdit}
                  onCommit={setEx("lnSnThanks")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 06 · PLAY WITH ME ====================
  if (layout === "ln-arcade") {
    const bg = resolveBg("#FF416C");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        {showChrome && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 border-l-2 border-t-2 border-[#FF416C]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 border-r-2 border-t-2 border-[#7CF3FF]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-[#7CF3FF]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b-2 border-r-2 border-[#FF416C]/80" />
          </>
        )}

        <div className="flex items-end justify-between">
          <div>
            <span className="mb-1.5 inline-block rounded bg-[#17152F] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.18em] text-[#A9E5FF]">
              <InlineText
                as="span"
                value={getEx("lnArTag", `${pageNum} / 10 · ARCADE NIGHT`)}
                canEdit={canEdit}
                onCommit={setEx("lnArTag")}
              />
            </span>
            <InlineText
              as="h2"
              value={customTitle || getEx("lnArTitle", "DATE NIGHT")}
              canEdit={canEdit}
              onCommit={(v) =>
                updatePageAt(pageIndex, (p) => ({
                  ...p,
                  title: v,
                  extras: { ...(p.extras || {}), lnArTitle: v },
                }))
              }
              className="font-headline text-[30px] sm:text-[34px] font-bold uppercase leading-[0.88] tracking-[-0.04em]"
            />
            <InlineText
              as="div"
              value={getEx("lnArTitle2", "HIGH SCORE!")}
              canEdit={canEdit}
              onCommit={setEx("lnArTitle2")}
              className={`font-headline text-[30px] sm:text-[34px] font-bold uppercase leading-[0.88] tracking-[-0.04em] ${
                bg.toLowerCase() === "#ff416c" ? "text-[#17152F]" : "text-[#FF416C]"
              }`}
            />
          </div>

          <div className="rounded-xl border-2 border-[#A9E5FF] bg-[#17152F] px-3 py-2 text-center text-[#F7F5FF]">
            <p className="font-mono-meta text-[7px] uppercase tracking-[0.2em] text-[#A9E5FF]">
              TEAM SCORE
            </p>
            <InlineText
              as="p"
              value={getEx("lnArScore", "100/100")}
              canEdit={canEdit}
              onCommit={setEx("lnArScore")}
              className="mt-0.5 font-headline text-[22px] font-bold leading-none"
            />
          </div>
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 gap-3.5">
          <div className="col-span-8 flex flex-col rounded-[20px] bg-[#17152F] p-2.5 shadow-xl">
            {renderPhoto(0, "flex-1 min-h-0 w-full rounded-[14px]")}
            <div className="flex items-center justify-between px-1 pt-2 font-mono-meta text-[7.5px] text-[#A9E5FF]">
              <InlineText
                as="span"
                value={getEx("lnArCoin", "INSERT COIN · 2 PLAYERS")}
                canEdit={canEdit}
                onCommit={setEx("lnArCoin")}
              />
              <InlineText
                as="span"
                value={getEx("lnArFav", "CLAW MACHINE & AIR HOCKEY")}
                canEdit={canEdit}
                onCommit={setEx("lnArFav")}
                className="text-right"
              />
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-between gap-2.5">
            <div className="space-y-2 rounded-2xl border border-[#A9E5FF]/30 bg-[#17152F] p-3 text-[#F7F5FF]">
              <p className="font-mono-meta text-[8px] font-bold uppercase tracking-[0.18em] text-[#A9E5FF]">
                SCOREBOARD
              </p>
              <div className="space-y-1.5 font-mono-meta text-[9.5px]">
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-[#D8D9E5]">PLAYER 01</span>
                  <InlineText
                    as="span"
                    value={getEx("lnArP1", "YOU")}
                    canEdit={canEdit}
                    onCommit={setEx("lnArP1")}
                    className="font-bold text-[#A9E5FF]"
                  />
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1">
                  <span className="text-[#D8D9E5]">PLAYER 02</span>
                  <InlineText
                    as="span"
                    value={getEx("lnArP2", "ME")}
                    canEdit={canEdit}
                    onCommit={setEx("lnArP2")}
                    className="font-bold text-[#FF416C]"
                  />
                </div>
                <div className="pt-0.5">
                  <span className="block text-[7.5px] text-[#D8D9E5]">WINNER:</span>
                  <InlineText
                    as="span"
                    value={getEx("lnArWin", "The one who stole my heart.")}
                    canEdit={canEdit}
                    onCommit={setEx("lnArWin")}
                    className="font-sans text-[10.5px] font-bold text-[#F7F5FF]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-1 min-h-0 flex-col justify-between rounded-2xl bg-[#F7F5FF] p-2.5 text-[#17152F] shadow-md">
              {renderPhoto(1, "flex-1 min-h-[72px] w-full rounded-xl")}
              <div className="flex items-center justify-between pt-2">
                <InlineText
                  as="span"
                  value={getEx("lnArRematch", "rematch next week!")}
                  canEdit={canEdit}
                  onCommit={setEx("lnArRematch")}
                  className="font-hand text-[14px] leading-none text-[#17152F]"
                />
                <span className="rounded bg-[#8557F6] px-1.5 py-0.5 font-mono-meta text-[7px] font-bold text-white">
                  GAME TICKET
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 07 · FOUR FRAMES, ONE FAVORITE PERSON ====================
  if (layout === "ln-booth") {
    const bg = resolveBg("#F7F5FF");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        <div className="flex items-end justify-between">
          <div>
            <InlineText
              as="span"
              value={getEx("lnBoEyebrow", `${pageNum} / 10 · PHOTOBOOTH`)}
              canEdit={canEdit}
              onCommit={setEx("lnBoEyebrow")}
              className={`block font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.2em] mb-1 ${
                dark ? "text-[#A9E5FF]" : "text-[#8557F6]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lnBoTitle", "Proof that we had")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lnBoTitle: v },
                  }))
                }
                className="font-headline text-[24px] sm:text-[27px] font-bold leading-[0.95] tracking-[-0.03em]"
              />
              <InlineText
                as="span"
                value={getEx("lnBoTitle2", "the best night")}
                canEdit={canEdit}
                onCommit={setEx("lnBoTitle2")}
                className="font-headline text-[24px] sm:text-[27px] font-bold leading-[0.95] tracking-[-0.03em] text-[#FF416C]"
              />
            </div>
          </div>
          {showChrome && (
            <span
              className="shrink-0 rounded-full px-2.5 py-1 font-mono-meta text-[8px] font-bold uppercase"
              style={CHROME_PILL_STYLE}
            >
              FLASH ON ⚡
            </span>
          )}
        </div>

        <div className="my-2.5 grid flex-1 min-h-0 grid-cols-12 items-center gap-3">
          <div className="col-span-3 space-y-3 text-right">
            <div className="-rotate-2 rounded-xl bg-[#17152F] p-2.5 text-[#F7F5FF]">
              <InlineText
                as="p"
                value={getEx("lnBoStripNo", "STRIP NO. 04")}
                canEdit={canEdit}
                onCommit={setEx("lnBoStripNo")}
                className="font-mono-meta text-[7px] uppercase tracking-[0.18em] text-[#A9E5FF] mb-0.5"
              />
              <InlineText
                as="p"
                value={getEx("lnBoLeftNote", "4 poses, 3 seconds each, zero planning")}
                canEdit={canEdit}
                onCommit={setEx("lnBoLeftNote")}
                className="font-hand text-[14px] leading-tight"
              />
            </div>
            <div
              className={`inline-block rounded-full px-2.5 py-1 font-mono-meta text-[7.5px] font-bold ${
                dark ? "bg-white/15 text-[#A9E5FF]" : "bg-[#A9E5FF]/45 text-[#17152F]"
              }`}
            >
              <InlineText
                as="span"
                value={getEx("lnBoBooth", "22:18 · BOOTH #3")}
                canEdit={canEdit}
                onCommit={setEx("lnBoBooth")}
              />
            </div>
          </div>

          <div className="col-span-5 flex h-full flex-col justify-between gap-1.5 rounded-[18px] border-2 border-[#D8D9E5] bg-[#17152F] p-2.5 shadow-xl">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="relative flex-1 min-h-0">
                {renderPhoto(idx, "h-full w-full rounded-lg")}
                <span className="pointer-events-none absolute bottom-1 right-1 rounded bg-[#17152F]/80 px-1.5 py-0.5 font-mono-meta text-[7px] text-[#A9E5FF]">
                  0{idx + 1}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-0.5 font-mono-meta text-[7.5px] uppercase tracking-[0.18em] text-[#F7F5FF]">
              <span>AFTER HOURS</span>
              <span className="text-[#FF416C]">♥ ♥ ♥</span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col items-start gap-3">
            <div className="w-full rotate-3 rounded-xl border border-[#17152F]/15 bg-white p-1.5 text-[#17152F] shadow-md">
              {renderPhoto(3, "aspect-square w-full rounded-lg")}
              <InlineText
                as="p"
                value={getEx("lnBoRightCap", "this one stays on my desk")}
                canEdit={canEdit}
                onCommit={setEx("lnBoRightCap")}
                className="pt-1 text-center font-hand text-[13px] leading-tight"
              />
            </div>
            {showChrome && (
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full text-[14px] shadow-md"
                style={CHROME_PILL_STYLE}
              >
                ♥
              </div>
            )}
          </div>
        </div>

        <div
          className={`border-t pt-2 text-center ${
            dark ? "border-white/15" : "border-[#17152F]/15"
          }`}
        >
          <InlineText
            as="p"
            value={getEx("lnBoQuote", "“My favorite photo is the one with you.”")}
            canEdit={canEdit}
            onCommit={setEx("lnBoQuote")}
            className="font-hand text-[19px] leading-none"
          />
        </div>
      </div>
    );
  }

  // ==================== 08 · OUR LITTLE CITY RITUALS ====================
  if (layout === "ln-rituals") {
    const bg = resolveBg("#17152F");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        <div className="flex items-end justify-between">
          <div>
            <InlineText
              as="span"
              value={getEx("lnRiEyebrow", `${pageNum} / 10 · CITY RITUALS`)}
              canEdit={canEdit}
              onCommit={setEx("lnRiEyebrow")}
              className={`block font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.2em] mb-1 ${
                dark ? "text-[#A9E5FF]" : "text-[#8557F6]"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-1.5">
              <InlineText
                as="h2"
                value={customTitle || getEx("lnRiTitle", "It’s the")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lnRiTitle: v },
                  }))
                }
                className="font-headline text-[30px] sm:text-[34px] font-bold leading-[0.9] tracking-[-0.03em]"
              />
              <InlineText
                as="span"
                value={getEx("lnRiTitleMid", "little")}
                canEdit={canEdit}
                onCommit={setEx("lnRiTitleMid")}
                className="font-headline text-[30px] sm:text-[34px] font-bold leading-[0.9] tracking-[-0.03em] text-[#8557F6]"
              />
              <InlineText
                as="span"
                value={getEx("lnRiTitleEnd", "things.")}
                canEdit={canEdit}
                onCommit={setEx("lnRiTitleEnd")}
                className="font-headline text-[30px] sm:text-[34px] font-bold leading-[0.9] tracking-[-0.03em]"
              />
            </div>
          </div>
          <InlineText
            as="span"
            value={getEx("lnRiSub", "our favorite habits")}
            canEdit={canEdit}
            onCommit={setEx("lnRiSub")}
            className="font-hand text-[17px] text-[#FF416C]"
          />
        </div>

        <div className="my-3 grid flex-1 min-h-0 grid-cols-12 items-center gap-3">
          <div className="col-span-4 space-y-2.5">
            <div className="-rotate-2 rounded-2xl bg-[#8557F6] p-3 text-[#F7F5FF] shadow-md">
              <span className="font-mono-meta text-[7px] uppercase tracking-[0.18em] text-[#A9E5FF]">
                RITUAL 01
              </span>
              <InlineText
                as="p"
                value={getEx("lnRi1T", "Sharing one pair of earphones")}
                canEdit={canEdit}
                onCommit={setEx("lnRi1T")}
                className="mt-0.5 text-[11px] font-bold leading-snug"
              />
              <InlineText
                as="p"
                value={getEx("lnRi1D", "City pop playlist on the late train home.")}
                canEdit={canEdit}
                onCommit={setEx("lnRi1D")}
                className="mt-0.5 text-[9px] text-[#F7F5FF]/85"
              />
            </div>

            <div className="rotate-2 rounded-2xl bg-[#F7F5FF] p-3 text-[#17152F] shadow-md">
              <span className="font-mono-meta text-[7px] uppercase tracking-[0.18em] text-[#FF416C]">
                RITUAL 02
              </span>
              <InlineText
                as="p"
                value={getEx("lnRi2T", "Sending random photos")}
                canEdit={canEdit}
                onCommit={setEx("lnRi2T")}
                className="mt-0.5 text-[11px] font-bold leading-snug"
              />
              <InlineText
                as="p"
                value={getEx("lnRi2D", "Cool neon signs, stray cats, and funny menus.")}
                canEdit={canEdit}
                onCommit={setEx("lnRi2D")}
                className="mt-0.5 text-[9px] text-[#17152F]/75"
              />
            </div>

            <div className="-rotate-1 rounded-2xl bg-[#A9E5FF] p-2.5 text-[#17152F] shadow-md">
              <span className="font-mono-meta text-[7px] uppercase tracking-[0.18em] text-[#17152F]/70">
                RITUAL 03
              </span>
              <InlineText
                as="p"
                value={getEx("lnRi3T", "Choosing snacks for each other")}
                canEdit={canEdit}
                onCommit={setEx("lnRi3T")}
                className="mt-0.5 text-[10.5px] font-bold leading-snug"
              />
            </div>
          </div>

          <div className="col-span-4 flex h-full flex-col justify-center">
            <div className="relative rotate-1 rounded-2xl bg-[#F7F5FF] p-2 text-[#17152F] shadow-xl">
              {showChrome && (
                <div
                  className="pointer-events-none absolute -top-2 left-1/2 z-20 h-4 w-14 -translate-x-1/2"
                  style={TAPE_STRIP_STYLE}
                />
              )}
              {renderPhoto(0, "aspect-[3/4] w-full rounded-xl")}
              <InlineText
                as="p"
                value={getEx("lnRiCap", "no rush at all")}
                canEdit={canEdit}
                onCommit={setEx("lnRiCap")}
                className="pt-1.5 text-center font-hand text-[14px] leading-none"
              />
            </div>
          </div>

          <div className="col-span-4 space-y-2.5">
            <div className="rotate-2 rounded-2xl bg-[#FF416C] p-3 text-[#F7F5FF] shadow-md">
              <span className="font-mono-meta text-[7px] uppercase tracking-[0.18em] text-[#F7F5FF]/80">
                RITUAL 04
              </span>
              <InlineText
                as="p"
                value={getEx("lnRi4T", "Walking a little slower together")}
                canEdit={canEdit}
                onCommit={setEx("lnRi4T")}
                className="mt-0.5 text-[11px] font-bold leading-snug"
              />
              <InlineText
                as="p"
                value={getEx(
                  "lnRi4D",
                  "Taking the long way around the block just to keep talking."
                )}
                canEdit={canEdit}
                onCommit={setEx("lnRi4D")}
                className="mt-0.5 text-[9px] text-[#F7F5FF]/90"
              />
            </div>

            <div
              className={`-rotate-1 space-y-2 rounded-2xl border p-3 ${
                dark
                  ? "border-[#A9E5FF]/35 bg-white/10"
                  : "border-[#17152F]/20 bg-[#17152F]"
              }`}
            >
              <span className="font-mono-meta text-[7px] uppercase tracking-[0.18em] text-[#A9E5FF]">
                23:55 · CHAT
              </span>
              <div className="rounded-xl rounded-bl-xs bg-[#8557F6] px-2.5 py-1.5 text-[9.5px] font-medium text-[#F7F5FF]">
                <InlineText
                  as="span"
                  value={getEx("lnRiChat1", "“Text me when you get home ♥”")}
                  canEdit={canEdit}
                  onCommit={setEx("lnRiChat1")}
                />
              </div>
              <div className="ml-3 rounded-xl rounded-br-xs bg-[#F7F5FF] px-2.5 py-1.5 text-right text-[9.5px] font-medium text-[#17152F]">
                <InlineText
                  as="span"
                  value={getEx("lnRiChat2", "“Just walked in. Miss you already.”")}
                  canEdit={canEdit}
                  onCommit={setEx("lnRiChat2")}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between border-t pt-2 font-mono-meta text-[8px] uppercase tracking-[0.18em] ${
            dark ? "border-white/15 text-[#D8D9E5]" : "border-[#17152F]/15 text-[#17152F]/65"
          }`}
        >
          <span>LITTLE RITUALS</span>
          <span className={dark ? "text-[#A9E5FF]" : "text-[#8557F6]"}>
            SOUNDTRACK · MEMORIES · HABITS
          </span>
        </div>
      </div>
    );
  }

  // ==================== 09 · ABOVE THE CITY ====================
  if (layout === "ln-rooftop") {
    const bg = resolveBg("#17152F");
    const dark = isDarkHex(bg);
    return (
      <div
        className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
        style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
      >
        {showChrome && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 border-l-2 border-t-2 border-[#FF416C]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 border-r-2 border-t-2 border-[#7CF3FF]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-[#7CF3FF]/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b-2 border-r-2 border-[#FF416C]/80" />
          </>
        )}

        <div className="flex items-center justify-between">
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono-meta text-[8px] font-bold uppercase tracking-[0.18em] ${
              dark
                ? "border-[#A9E5FF]/40 bg-[#A9E5FF]/20 text-[#A9E5FF]"
                : "border-[#17152F]/25 bg-[#17152F] text-[#A9E5FF]"
            }`}
          >
            <InlineText
              as="span"
              value={getEx("lnRoTag", "11:48 PM / LAST STOP")}
              canEdit={canEdit}
              onCommit={setEx("lnRoTag")}
            />
          </span>
          <span
            className={`font-mono-meta text-[8px] uppercase tracking-[0.2em] ${
              dark ? "text-[#D8D9E5]" : "text-[#17152F]/70"
            }`}
          >
            {pageNum} / 10 · ROOFTOP
          </span>
        </div>

        <div className="relative my-3 flex-1 min-h-0">
          <div className="relative h-full w-full overflow-hidden rounded-[22px] border border-[#D8D9E5]/25 shadow-xl">
            {renderPhoto(0, "h-full w-full")}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17152F] via-transparent to-[#17152F]/30" />

            <div className="absolute bottom-4 left-4 right-[34%]">
              <InlineText
                as="h2"
                value={customTitle || getEx("lnRoTitle", "The city was glowing,")}
                canEdit={canEdit}
                onCommit={(v) =>
                  updatePageAt(pageIndex, (p) => ({
                    ...p,
                    title: v,
                    extras: { ...(p.extras || {}), lnRoTitle: v },
                  }))
                }
                className="font-headline text-[22px] sm:text-[25px] font-bold leading-[1.04] tracking-[-0.03em] text-[#F7F5FF]"
              />
              <InlineText
                as="div"
                value={getEx("lnRoTitle2", "but I was looking at you.")}
                canEdit={canEdit}
                onCommit={setEx("lnRoTitle2")}
                className="font-headline text-[22px] sm:text-[25px] font-bold leading-[1.04] tracking-[-0.03em] text-[#A9E5FF]"
              />
            </div>
          </div>

          <div className="absolute -bottom-3 right-3 w-[28%] rotate-6 rounded-lg border border-[#17152F]/15 bg-[#F7F5FF] p-1.5 pb-2.5 text-[#17152F] shadow-xl">
            {renderPhoto(1, "aspect-square w-full rounded")}
            <InlineText
              as="p"
              value={getEx("lnRoInset", "11:48 pm view")}
              canEdit={canEdit}
              onCommit={setEx("lnRoInset")}
              className="pt-1 text-center font-hand text-[12px] leading-none"
            />
          </div>
        </div>

        <div
          className={`mt-2 max-w-[76%] rounded-2xl border p-3.5 ${
            dark
              ? "border-white/15 bg-white/10 text-[#F7F5FF]/90"
              : "border-[#17152F]/15 bg-[#17152F]/5 text-[#17152F]/90"
          }`}
        >
          <InlineText
            as="p"
            value={
              pg.story ||
              "Up here, the whole skyline looked like spilled stars. Neither of us checked the time because neither of us wanted the night to end. Sometimes the best part of the city is just having someone quiet to watch it with."
            }
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="text-[10.5px] leading-[1.6]"
          />
        </div>
      </div>
    );
  }

  // ==================== 10 · TO BE CONTINUED... (KEEPSAKE BOX) ====================
  const bg = resolveBg("#F7F5FF");
  const dark = isDarkHex(bg);
  return (
    <div
      className="relative flex flex-1 h-full w-full flex-col justify-between p-5 sm:p-6"
      style={{ backgroundColor: bg, color: dark ? "#F7F5FF" : "#17152F" }}
    >
      <div
        className={`flex items-end justify-between border-b-2 pb-3 ${
          dark ? "border-[#A9E5FF]/40" : "border-[#17152F]"
        }`}
      >
        <div>
          <InlineText
            as="span"
            value={getEx("lnKeEyebrow", "MEMORY NO. 007 · ARCHIVE BOX")}
            canEdit={canEdit}
            onCommit={setEx("lnKeEyebrow")}
            className="mb-1 block font-mono-meta text-[8px] font-bold uppercase tracking-[0.2em] text-[#FF416C]"
          />
          <div className="flex flex-wrap items-baseline gap-1.5">
            <InlineText
              as="h2"
              value={customTitle || getEx("lnKeTitle", "One night,")}
              canEdit={canEdit}
              onCommit={(v) =>
                updatePageAt(pageIndex, (p) => ({
                  ...p,
                  title: v,
                  extras: { ...(p.extras || {}), lnKeTitle: v },
                }))
              }
              className="font-headline text-[24px] sm:text-[28px] font-bold leading-[0.95] tracking-[-0.03em]"
            />
            <InlineText
              as="span"
              value={getEx("lnKeTitle2", "a hundred little memories.")}
              canEdit={canEdit}
              onCommit={setEx("lnKeTitle2")}
              className={`font-headline text-[24px] sm:text-[28px] font-bold leading-[0.95] tracking-[-0.03em] ${
                dark ? "text-[#A9E5FF]" : "text-[#8557F6]"
              }`}
            />
          </div>
        </div>
        {showChrome && (
          <div
            className="-rotate-3 shrink-0 rounded-full border border-[#17152F]/20 px-2.5 py-1 font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.14em]"
            style={CHROME_PILL_STYLE}
          >
            SAVED FOREVER
          </div>
        )}
      </div>

      <div className="my-3 grid flex-1 min-h-0 grid-cols-12 items-stretch gap-3.5">
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          <div className="relative flex-1 min-h-0 -rotate-2 rounded-xl border border-[#17152F]/15 bg-white p-2 text-[#17152F] shadow-md flex flex-col">
            {showChrome && (
              <div
                className="pointer-events-none absolute -top-2 left-1/2 z-20 h-3.5 w-14 -translate-x-1/2"
                style={TAPE_STRIP_STYLE}
              />
            )}
            {renderPhoto(0, "flex-1 min-h-0 w-full rounded-lg")}
            <InlineText
              as="p"
              value={getEx("lnKeCap", "our night in lights")}
              canEdit={canEdit}
              onCommit={setEx("lnKeCap")}
              className="pt-1.5 text-center font-hand text-[13px] leading-none"
            />
          </div>

          <div className="rotate-1 flex gap-1.5 rounded-xl bg-[#17152F] p-2 shadow-md">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="flex-1">
                {renderPhoto(idx, "aspect-square w-full rounded")}
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-2.5 text-[#17152F]">
            <div className="rotate-1 rounded-xl border-2 border-[#17152F] bg-[#A9E5FF]/45 p-2.5">
              <span className="rounded bg-[#17152F] px-1.5 py-0.5 font-mono-meta text-[7px] font-bold text-[#F7F5FF]">
                METRO PASS
              </span>
              <InlineText
                as="p"
                value={getEx("lnKeMetro", "LINE 02 · 19:24")}
                canEdit={canEdit}
                onCommit={setEx("lnKeMetro")}
                className="mt-1 font-headline text-[12px] font-bold"
              />
              <InlineText
                as="p"
                value={getEx("lnKeRoute", "CENTRAL → ROOFTOP")}
                canEdit={canEdit}
                onCommit={setEx("lnKeRoute")}
                className="font-mono-meta text-[7.5px] text-[#17152F]/75"
              />
            </div>

            <div className="-rotate-1 rounded-xl border-2 border-dashed border-[#17152F]/40 bg-white p-2.5 font-mono-meta text-[8px]">
              <p className="mb-1 border-b border-[#17152F]/20 pb-0.5 font-bold">CITY MART 24/7</p>
              <InlineText
                as="p"
                value={getEx("lnKeRec1", "02 DRINKS · 01 SNACK")}
                canEdit={canEdit}
                onCommit={setEx("lnKeRec1")}
              />
              <InlineText
                as="p"
                value={getEx("lnKeRec2", "TOTAL: PRICELESS")}
                canEdit={canEdit}
                onCommit={setEx("lnKeRec2")}
                className="mt-0.5 font-bold text-[#FF416C]"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-2xl bg-[#17152F] p-4 text-[#F7F5FF] shadow-xl">
            <div>
              <p className="mb-2 font-mono-meta text-[8px] uppercase tracking-[0.2em] text-[#A9E5FF]">
                CLOSING NOTE
              </p>
              <InlineText
                as="p"
                value={
                  pg.story ||
                  "“Thank you for making an ordinary night feel like my favorite story. Let’s do this again.”"
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-hand text-[20px] leading-[1.2] text-[#F7F5FF]"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-3">
              <InlineText
                as="span"
                value={getEx("lnKeEnd", "TO BE CONTINUED...")}
                canEdit={canEdit}
                onCommit={setEx("lnKeEnd")}
                className="font-headline text-[16px] sm:text-[18px] font-bold tracking-tight text-[#FF416C]"
              />
              {showChrome && (
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono-meta text-[8px] font-bold"
                  style={CHROME_PILL_STYLE}
                >
                  {pageNum} / 10
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
