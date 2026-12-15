"use client";

import type React from "react";
import {
  Award,
  Check,
  Coffee,
  Compass,
  Flame,
  Flower2,
  Gift,
  Heart,
  Home,
  ImagePlus,
  Leaf,
  Sparkles,
  Star,
  Sun,
  Utensils,
} from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  FAMILY_HEIRLOOM_PAPERS,
  getFamilyHeirloomLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

const COTTON_GRAIN: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(52, 69, 61, 0.045) 1px, transparent 1px)",
  backgroundSize: "14px 14px",
};

const GENERIC_TITLE_RE = /^(trang|page|khoảnh khắc trang)\s*\d+$/i;

export function renderFamilyHeirloomPageInner(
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

  const layout = getFamilyHeirloomLayout(pg, pageIndex);
  const paperId = pg.extras?.fhPaper || "auto";
  const showBotanicals = pg.extras?.fhShowBotanicals !== "false";

  const customPaperBg =
    paperId !== "auto"
      ? FAMILY_HEIRLOOM_PAPERS.find((p) => p.id === paperId)?.bg
      : undefined;

  const isCustomDark =
    paperId === "cobalt" || paperId === "forest" || paperId === "plum";
  const pageIsDark = (defaultDark: boolean) =>
    customPaperBg ? isCustomDark : defaultDark;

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
  const pad = isSpreadHalf ? "p-4 sm:p-5" : "p-5 sm:p-7";

  const openSlotPicker = (slotIndex: number) => {
    if (!canEdit) return;
    onSelectPage?.(pg.id);
    setPhotoTarget({ pageIndex, slotIndex });
    setOpenPopover("photo");
  };

  const renderPhotoSlot = (
    slotIndex: number,
    className: string,
    emptyBg = "bg-[#F3F0E9]",
    style?: React.CSSProperties
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const ph = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        key={`fh-slot-${slotIndex}`}
        style={style}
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
              alt={ph.caption || "The Art of Being Together"}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover transition duration-300 ${
                canEdit ? "group-hover:scale-[1.03]" : ""
              } ${getPhotoFocalClass(pg, ph.photoId)}`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/25 group-hover:opacity-100">
                <span className="border border-[#D9BD8C] bg-[#34453D] px-2.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#F7F4ED]">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center text-[#34453D]/55">
            <ImagePlus className="h-4 w-4 shrink-0" />
            <span className="text-[8.5px] font-semibold uppercase tracking-[0.16em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderFooter = (note: string, defaultDark = false) => {
    const dark = pageIsDark(defaultDark);
    return (
      <footer
        className={`relative z-10 mt-2 flex items-center justify-between border-t pt-1.5 ${
          dark
            ? "border-[#DFC08A]/45 text-[#DCE8F4]/80"
            : "border-[#E5E2DB] text-[#5E5F5A]"
        }`}
      >
        <span
          className={`font-hand text-[12px] ${
            dark ? "text-[#FDF1DC]" : "text-[#34453D]"
          }`}
        >
          {note}
        </span>
        <span className="text-[8px] font-semibold uppercase tracking-[0.18em]">
          CHAPTER {pageNumStr}
        </span>
      </footer>
    );
  };

  // ==================== 01 · COVER — THE ART OF BEING TOGETHER ====================
  if (layout === "fh-cover") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        {showBotanicals && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-[#D9BD8C]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-[#E5E2DB]"
            />
          </>
        )}

        <header className="relative z-10 flex items-center justify-between border-b border-[#E5E2DB] pb-2">
          <span className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-[#34453D]">
            <InlineText
              value={extra("fhCovVol", "FAMILY & FRIENDSHIP VOLUME 01")}
              onCommit={setExtra("fhCovVol")}
              canEdit={canEdit}
              placeholder="VOLUME 01"
            />
          </span>
          <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#57441D]">
            <InlineText
              value={extra("fhCovEdition", "CONTEMPORARY HEIRLOOM")}
              onCommit={setExtra("fhCovEdition")}
              canEdit={canEdit}
              placeholder="CONTEMPORARY HEIRLOOM"
            />
          </span>
        </header>

        <section className="relative z-10 my-2 flex flex-col items-start">
          <h2 className="font-serif text-[28px] sm:text-[34px] font-semibold uppercase leading-[0.98] tracking-tight text-[#34453D]">
            <InlineText
              value={safeTitle || "The Art of Being Together"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="The Art of Being Together"
            />
          </h2>
          <div className="my-2 h-px w-14 bg-[#D9BD8C]" />
          <p className="max-w-md font-serif text-[13px] sm:text-[15px] italic text-[#393A36]">
            <InlineText
              value={extra(
                "fhCovSub",
                '"A collection of moments, memories and the people we call home."'
              )}
              onCommit={setExtra("fhCovSub")}
              canEdit={canEdit}
              placeholder="Subtitle quote..."
            />
          </p>
        </section>

        <section className="relative z-10 flex flex-1 flex-col justify-end">
          <div className="relative flex flex-1 flex-col border border-[#D9BD8C] bg-[#FEFCF9] p-2 shadow-sm">
            {renderPhotoSlot(
              0,
              "flex-1 min-h-[160px] w-full",
              "bg-[#F3F0E9]"
            )}
            {showBotanicals && (
              <svg
                aria-hidden="true"
                viewBox="0 0 120 140"
                className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-20 opacity-85"
              >
                <path
                  d="M60 132 C62 96 68 62 84 22"
                  fill="none"
                  stroke="#34453D"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="44"
                  cy="86"
                  rx="13"
                  ry="5"
                  transform="rotate(-35 44 86)"
                  fill="#A9B5A0"
                  fillOpacity="0.55"
                  stroke="#34453D"
                  strokeWidth="1"
                />
                <ellipse
                  cx="78"
                  cy="74"
                  rx="13"
                  ry="5"
                  transform="rotate(30 78 74)"
                  fill="#A9B5A0"
                  fillOpacity="0.55"
                  stroke="#34453D"
                  strokeWidth="1"
                />
                <circle
                  cx="86"
                  cy="20"
                  r="7"
                  fill="#E7DAD4"
                  stroke="#34453D"
                  strokeWidth="1"
                />
              </svg>
            )}
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#5E5F5A]">
              TEN ARCHIVAL CHAPTERS • PRINTED EDITION
            </span>
            <span className="font-hand text-[13px] font-medium text-[#34453D]">
              <InlineText
                value={extra("fhCovKeeper", "Kept by our family")}
                onCommit={setExtra("fhCovKeeper")}
                canEdit={canEdit}
                placeholder="Kept by..."
              />
            </span>
          </div>
        </section>
      </div>
    );
  }

  // ==================== 02 · THE PEOPLE WE HOLD DEAR ====================
  if (layout === "fh-dear") {
    const cols = [
      { label: "NAME / NICKNAME", val: 'Eleanor — "Nana" to everyone on the block.', k: "fhDrC0" },
      { label: "ONE THING I ADMIRE", val: "Quiet patience when teaching us to bake.", k: "fhDrC1" },
      { label: "A FAVORITE MEMORY", val: "Picking blackberries along the lane in August.", k: "fhDrC2" },
      { label: "SIGNATURE HABIT", val: "Tucking a sprig of rosemary into coat pockets.", k: "fhDrC3" },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        <header className="grid grid-cols-12 items-end gap-2 border-b border-[#B6C4D0] pb-2">
          <div className="col-span-8">
            <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#25323B]">
              THE PORTRAIT ARCHIVE
            </span>
            <h2 className={`font-serif text-[23px] sm:text-[27px] font-semibold leading-none ${isCustomDark ? "text-[#F7F4ED]" : "text-[#34453D]"}`}>
              <InlineText
                value={safeTitle || "The People We Hold Dear"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="The People We Hold Dear"
              />
            </h2>
          </div>
          <div className="col-span-4 text-right">
            <p className="font-serif text-[11px] italic text-[#34453D]">
              <InlineText
                value={extra("fhDrQuote", '"Life is better in good company."')}
                onCommit={setExtra("fhDrQuote")}
                canEdit={canEdit}
                placeholder="Quote..."
              />
            </p>
          </div>
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          {/* Large Archival Portrait with Photo Corners */}
          <div className="col-span-7 flex flex-col gap-1">
            <div className="relative flex flex-1 flex-col border border-[#B6C4D0] bg-[#FEFCF9] p-2 shadow-sm">
              {showBotanicals && (
                <>
                  <span className="pointer-events-none absolute left-1 top-1 h-3 w-3 border-l-2 border-t-2 border-[#34453D]" />
                  <span className="pointer-events-none absolute right-1 top-1 h-3 w-3 border-r-2 border-t-2 border-[#34453D]" />
                  <span className="pointer-events-none absolute bottom-1 left-1 h-3 w-3 border-b-2 border-l-2 border-[#34453D]" />
                  <span className="pointer-events-none absolute bottom-1 right-1 h-3 w-3 border-b-2 border-r-2 border-[#34453D]" />
                </>
              )}
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[140px] w-full",
                "bg-[#F3F0E9]"
              )}
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-[7.5px] font-semibold uppercase tracking-[0.16em] text-[#34453D]">
                <InlineText
                  value={extra("fhDrPlate", "ARCHIVE PLATE I — SUNDAY")}
                  onCommit={setExtra("fhDrPlate")}
                  canEdit={canEdit}
                  placeholder="ARCHIVE PLATE I"
                />
              </span>
              <span className="font-hand text-[11px] text-[#5E5F5A]">
                <InlineText
                  value={extra("fhDrCap0", "All of us under the cedar tree")}
                  onCommit={setExtra("fhDrCap0")}
                  canEdit={canEdit}
                  placeholder="Caption..."
                />
              </span>
            </div>
          </div>

          {/* 3 Asymmetric Individual Portraits */}
          <div className="col-span-5 flex flex-col justify-between gap-2">
            <div className="grid flex-1 grid-cols-12 items-center gap-1.5">
              <div className="col-span-6 h-full border border-[#E5E2DB] bg-[#FEFCF9] p-1">
                {renderPhotoSlot(1, "h-full min-h-[54px] w-full", "bg-[#F3F0E9]")}
              </div>
              <div className="col-span-6">
                <span className="block text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[#34453D]">
                  <InlineText
                    value={extra("fhDrN1", "Eleanor & Arthur")}
                    onCommit={setExtra("fhDrN1")}
                    canEdit={canEdit}
                    placeholder="Name..."
                  />
                </span>
                <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                  <InlineText
                    value={extra("fhDrD1", "Morning tea on the porch at seven.")}
                    onCommit={setExtra("fhDrD1")}
                    canEdit={canEdit}
                    placeholder="Note..."
                  />
                </p>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-12 items-center gap-1.5 pl-2">
              <div className="col-span-6 text-right">
                <span className="block text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[#34453D]">
                  <InlineText
                    value={extra("fhDrN2", "Julian & Clara")}
                    onCommit={setExtra("fhDrN2")}
                    canEdit={canEdit}
                    placeholder="Name..."
                  />
                </span>
                <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                  <InlineText
                    value={extra("fhDrD2", "Last ones laughing at the table.")}
                    onCommit={setExtra("fhDrD2")}
                    canEdit={canEdit}
                    placeholder="Note..."
                  />
                </p>
              </div>
              <div className="col-span-6 h-full border border-[#E5E2DB] bg-[#FEFCF9] p-1">
                {renderPhotoSlot(2, "h-full min-h-[54px] w-full", "bg-[#F3F0E9]")}
              </div>
            </div>

            <div className="grid flex-1 grid-cols-12 items-center gap-1.5">
              <div className="col-span-6 h-full border border-[#E5E2DB] bg-[#FEFCF9] p-1">
                {renderPhotoSlot(3, "h-full min-h-[54px] w-full", "bg-[#F3F0E9]")}
              </div>
              <div className="col-span-6">
                <span className="block text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[#34453D]">
                  <InlineText
                    value={extra("fhDrN3", "Theo & Nora")}
                    onCommit={setExtra("fhDrN3")}
                    canEdit={canEdit}
                    placeholder="Name..."
                  />
                </span>
                <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                  <InlineText
                    value={extra("fhDrD3", "Pocketfuls of acorns & questions.")}
                    onCommit={setExtra("fhDrD3")}
                    canEdit={canEdit}
                    placeholder="Note..."
                  />
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-4 gap-2 border-t-2 border-[#34453D] bg-[#E5F3FF]/85 p-2.5">
          {cols.map((c) => (
            <div key={c.k} className="flex flex-col gap-0.5">
              <span className="border-b border-[#B6C4D0] pb-0.5 text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#25323B]">
                {c.label}
              </span>
              <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra(c.k, c.val)}
                  onCommit={setExtra(c.k)}
                  canEdit={canEdit}
                  placeholder={c.val}
                />
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ==================== 03 · FROM OUR KITCHEN ====================
  if (layout === "fh-kitchen") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        <header className="flex items-start justify-between gap-2 border-b border-[#A9B5A0] pb-2">
          <div>
            <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#9B4C4D]">
              THE FAMILY RECIPE JOURNAL
            </span>
            <h2 className="font-serif text-[24px] sm:text-[28px] font-semibold leading-none text-[#393A36]">
              <InlineText
                value={safeTitle || "From Our Kitchen"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="From Our Kitchen"
              />
            </h2>
          </div>
          <div className="border border-[#A9B5A0] bg-[#E8F5DE] px-2.5 py-1 text-right">
            <span className="block text-[7px] font-semibold uppercase tracking-[0.16em] text-[#293324]">
              <InlineText
                value={extra("fhKtNo", "RECIPE NO. 14")}
                onCommit={setExtra("fhKtNo")}
                canEdit={canEdit}
                placeholder="RECIPE NO. 14"
              />
            </span>
            <span className="font-serif text-[12px] italic text-[#9B4C4D]">
              <InlineText
                value={extra("fhKtDish", "Lemon & Olive Oil Loaf")}
                onCommit={setExtra("fhKtDish")}
                canEdit={canEdit}
                placeholder="Recipe name..."
              />
            </span>
          </div>
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          <div className="col-span-9 flex flex-col">
            {renderPhotoSlot(
              0,
              "flex-1 min-h-[145px] w-full border border-[#E5E2DB]",
              "bg-[#F3F0E9]"
            )}
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#5E5F5A]">
                MORNING LIGHT • KITCHEN COUNTER
              </span>
              <span className="font-hand text-[11px] text-[#9B4C4D]">
                <InlineText
                  value={extra("fhKtCap", "Flour dusted everywhere before nine")}
                  onCommit={setExtra("fhKtCap")}
                  canEdit={canEdit}
                  placeholder="Caption..."
                />
              </span>
            </div>
          </div>

          <aside className="col-span-3 flex flex-col items-center justify-between border-l-2 border-[#A9B5A0] bg-[#E8F5DE]/85 p-2 text-center">
            <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#293324]">
              PANTRY NOTES
            </span>
            {showBotanicals ? (
              <div className="my-1 flex flex-col items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9BD8C] bg-[#FEFCF9] text-[#34453D] shadow-xs">
                  <Utensils className="h-3.5 w-3.5" strokeWidth={1.6} />
                </div>
                <div className="h-2.5 w-px bg-[#A9B5A0]" />
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9BD8C] bg-[#FCECE8] text-[#B85C5E] shadow-xs">
                  <Flame className="h-3.5 w-3.5" strokeWidth={1.6} />
                </div>
                <div className="h-2.5 w-px bg-[#A9B5A0]" />
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9BD8C] bg-[#FDF1DC] text-[#7A5A2A] shadow-xs">
                  <Coffee className="h-3.5 w-3.5" strokeWidth={1.6} />
                </div>
              </div>
            ) : (
              <div className="h-24" />
            )}
            <span className="font-hand text-[10.5px] leading-tight text-[#293324]">
              <InlineText
                value={extra("fhKtPantry", "Always baked with olive oil")}
                onCommit={setExtra("fhKtPantry")}
                canEdit={canEdit}
                placeholder="Pantry note..."
              />
            </span>
          </aside>
        </section>

        <section className="grid grid-cols-12 items-stretch gap-3 border-t border-[#E5E2DB] pt-2">
          <div className="col-span-5 flex flex-col justify-between border-r border-[#E5E2DB] pr-2">
            <div>
              <span className="block text-[7px] font-semibold uppercase tracking-[0.16em] text-[#9B4C4D]">
                INGREDIENTS
              </span>
              <p className="mt-0.5 font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra(
                    "fhKtIng",
                    "• 1½ cups pastry flour • ½ cup olive oil • Zest of two lemons • 3 farm eggs & fresh thyme"
                  )}
                  onCommit={setExtra("fhKtIng")}
                  canEdit={canEdit}
                  placeholder="Ingredients..."
                />
              </p>
            </div>
            <div className="mt-1 border-t border-[#E5E2DB] pt-1">
              <span className="block text-[7px] font-semibold uppercase tracking-[0.16em] text-[#9B4C4D]">
                SECRET INGREDIENT
              </span>
              <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra("fhKtSecret", "Warm rosemary honey brushed over the crust.")}
                  onCommit={setExtra("fhKtSecret")}
                  canEdit={canEdit}
                  placeholder="Secret ingredient..."
                />
              </p>
            </div>
          </div>

          <div className="col-span-3 flex flex-col justify-between">
            {renderPhotoSlot(
              1,
              "h-20 w-full border border-[#D9BD8C] bg-[#FEFCF9] p-0.5",
              "bg-[#F3F0E9]"
            )}
            <div className="mt-1">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#5E5F5A]">
                WHO TAUGHT US?
              </span>
              <p className="font-hand text-[10.5px] text-[#393A36]">
                <InlineText
                  value={extra("fhKtWho", "Grandmother Claire")}
                  onCommit={setExtra("fhKtWho")}
                  canEdit={canEdit}
                  placeholder="Who taught us..."
                />
              </p>
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-center border-l-2 border-[#9B4C4D] bg-[#FFEDEC] p-2">
            <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#5A1A1D]">
              COOKING MEMORIES
            </span>
            <p className="mt-0.5 font-hand text-[11px] leading-snug text-[#393A36]">
              <InlineText
                value={extra(
                  "fhKtMem",
                  "We never waited for the loaf to cool—sliced thick with salted butter while rain tapped the glass."
                )}
                onCommit={setExtra("fhKtMem")}
                canEdit={canEdit}
                placeholder="Cooking memory..."
              />
            </p>
          </div>
        </section>
      </div>
    );
  }

  // ==================== 04 · A PLACE AT THE TABLE ====================
  if (layout === "fh-table") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        <header className="flex items-center justify-between border-b border-[#D9BD8C] pb-2">
          <div>
            <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#9B4C4D]">
              THE FAMILY DINING JOURNAL
            </span>
            <h2 className="font-serif text-[24px] sm:text-[28px] font-semibold leading-none text-[#9B4C4D]">
              <InlineText
                value={safeTitle || "A Place at the Table"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="A Place at the Table"
              />
            </h2>
          </div>
          {showBotanicals && (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#9B4C4D] bg-[#FEFCF9] p-1 shadow-xs">
              <div className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-[#D9BD8C] bg-[#FCECE8]/60 text-[#9B4C4D]">
                <Utensils className="h-4 w-4" strokeWidth={1.5} />
              </div>
            </div>
          )}
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          <div className="col-span-8 flex flex-col">
            {renderPhotoSlot(
              0,
              "flex-1 min-h-[160px] w-full shadow-sm",
              "bg-[#F3F0E9]"
            )}
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#5E5F5A]">
                <InlineText
                  value={extra("fhTbTime", "SUNDAY EVENING • SEVEN O'CLOCK")}
                  onCommit={setExtra("fhTbTime")}
                  canEdit={canEdit}
                  placeholder="SUNDAY EVENING"
                />
              </span>
              <span className="font-hand text-[11px] text-[#9B4C4D]">
                <InlineText
                  value={extra("fhTbCap", "Extra chairs pulled from the study")}
                  onCommit={setExtra("fhTbCap")}
                  canEdit={canEdit}
                  placeholder="Caption..."
                />
              </span>
            </div>
          </div>

          <aside className="col-span-4 flex flex-col justify-between border-l-2 border-[#9B4C4D] bg-[#FFEDEC] p-2.5">
            <div className="space-y-2">
              <div>
                <span className="block text-[7px] font-semibold uppercase tracking-[0.14em] text-[#5A1A1D]">
                  FAVORITE FAMILY MEAL
                </span>
                <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                  <InlineText
                    value={extra("fhTbM0", "Slow-simmered tomato ragù & crusty sourdough.")}
                    onCommit={setExtra("fhTbM0")}
                    canEdit={canEdit}
                    placeholder="Meal..."
                  />
                </p>
              </div>
              <div className="border-t border-[#D9BD8C] pt-1.5">
                <span className="block text-[7px] font-semibold uppercase tracking-[0.14em] text-[#5A1A1D]">
                  ASKS FOR SECONDS
                </span>
                <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                  <InlineText
                    value={extra("fhTbM1", "Pops—before anyone reaches for the butter.")}
                    onCommit={setExtra("fhTbM1")}
                    canEdit={canEdit}
                    placeholder="Who..."
                  />
                </p>
              </div>
              <div className="border-t border-[#D9BD8C] pt-1.5">
                <span className="block text-[7px] font-semibold uppercase tracking-[0.14em] text-[#5A1A1D]">
                  DISH EVERYONE REMEMBERS
                </span>
                <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                  <InlineText
                    value={extra("fhTbM2", "Browned-butter sage gnocchi on rainy Sundays.")}
                    onCommit={setExtra("fhTbM2")}
                    canEdit={canEdit}
                    placeholder="Signature dish..."
                  />
                </p>
              </div>
            </div>
            <span className="border-t border-[#9B4C4D] pt-1 text-[7px] font-semibold uppercase tracking-[0.16em] text-[#5A1A1D]">
              TABLE NOTES
            </span>
          </aside>
        </section>

        <section className="grid grid-cols-12 items-center gap-2.5 border-t border-[#D9BD8C] pt-2">
          <div className="col-span-3 -rotate-1 border border-[#E5E2DB] bg-[#FEFCF9] p-1 shadow-sm">
            {renderPhotoSlot(1, "h-16 w-full", "bg-[#F3F0E9]")}
          </div>
          <div className="col-span-3 rotate-1 border border-[#E5E2DB] bg-[#FEFCF9] p-1 shadow-sm">
            {renderPhotoSlot(2, "h-16 w-full", "bg-[#F3F0E9]")}
          </div>
          <div className="col-span-6 pl-1">
            <span className="block text-[7.5px] font-semibold uppercase tracking-[0.16em] text-[#9B4C4D]">
              A CONVERSATION I WILL NEVER FORGET
            </span>
            <p className="mt-0.5 font-hand text-[11px] leading-snug text-[#393A36]">
              <InlineText
                value={extra(
                  "fhTbConv",
                  "Stories from old travels, shared over warm cookies and herbal tea until late at night."
                )}
                onCommit={setExtra("fhTbConv")}
                canEdit={canEdit}
                placeholder="Unforgettable conversation..."
              />
            </p>
          </div>
        </section>
      </div>
    );
  }

  // ==================== 05 · THE GARDEN WE REMEMBER ====================
  if (layout === "fh-garden") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        <header className="flex items-end justify-between border-b border-[#A9B5A0] pb-2">
          <div>
            <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#293324]">
              A BOTANICAL MEMORY JOURNAL
            </span>
            <h2 className="font-serif text-[23px] sm:text-[27px] font-semibold leading-none text-[#293324]">
              <InlineText
                value={safeTitle || "The Garden We Remember"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="The Garden We Remember"
              />
            </h2>
          </div>
          <span className="font-hand text-[12px] text-[#25323B]">
            <InlineText
              value={extra("fhGdFolio", "Specimen Folio • Spring")}
              onCommit={setExtra("fhGdFolio")}
              canEdit={canEdit}
              placeholder="Specimen Folio"
            />
          </span>
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          {/* Tall Vertical Garden Photo */}
          <div className="col-span-6 flex flex-col gap-1">
            <div className="flex flex-1 flex-col border border-[#A9B5A0] bg-[#FEFCF9] p-1.5 shadow-sm">
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[190px] w-full",
                "bg-[#F3F0E9]"
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#293324]">
                PLATE V — THE SOUTH PATH
              </span>
              <span className="font-hand text-[10.5px] text-[#5E5F5A]">
                <InlineText
                  value={extra("fhGdCap0", "Roses in bloom by mid-June")}
                  onCommit={setExtra("fhGdCap0")}
                  canEdit={canEdit}
                  placeholder="Caption..."
                />
              </span>
            </div>
          </div>

          {/* Right: Specimens + 2 Small Photos + Notes */}
          <div className="col-span-6 flex flex-col justify-between gap-2">
            {showBotanicals && (
              <div className="border border-[#B6C4D0] bg-[#E5F3FF]/80 p-2">
                <span className="block text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#25323B]">
                  PRESSED &amp; DRAWN SPECIMENS
                </span>
                <div className="mt-1 flex items-center justify-around font-hand text-[11px] text-[#25323B]">
                  <span className="inline-flex items-center gap-1">
                    <Leaf className="h-3 w-3 text-[#2E5344]" strokeWidth={1.7} />
                    Olea europaea
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Flower2 className="h-3 w-3 text-[#B85C5E]" strokeWidth={1.7} />
                    Rosa alba
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-[#8C6D32]" strokeWidth={1.7} />
                    Garden thyme
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div className="border border-[#A9B5A0] bg-[#FEFCF9] p-1">
                {renderPhotoSlot(1, "h-20 w-full", "bg-[#F3F0E9]")}
                <p className="mt-0.5 font-hand text-[10px] text-[#293324]">
                  <InlineText
                    value={extra("fhGdCap1", "Terracotta herb corner")}
                    onCommit={setExtra("fhGdCap1")}
                    canEdit={canEdit}
                    placeholder="Caption..."
                  />
                </p>
              </div>
              <div className="border border-[#B6C4D0] bg-[#FEFCF9] p-1">
                {renderPhotoSlot(2, "h-20 w-full", "bg-[#F3F0E9]")}
                <p className="mt-0.5 font-hand text-[10px] text-[#25323B]">
                  <InlineText
                    value={extra("fhGdCap2", "First strawberries")}
                    onCommit={setExtra("fhGdCap2")}
                    canEdit={canEdit}
                    placeholder="Caption..."
                  />
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-1.5 border-t-2 border-[#A9B5A0] bg-[#E8F5DE]/85 p-2.5">
              <div>
                <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#293324]">
                  WHAT WE GROW TOGETHER
                </span>
                <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                  <InlineText
                    value={extra("fhGdG0", "Sweet peas, rosemary, mint & climbing white roses.")}
                    onCommit={setExtra("fhGdG0")}
                    canEdit={canEdit}
                    placeholder="What we grow..."
                  />
                </p>
              </div>
              <div className="border-t border-[#A9B5A0]/70 pt-1">
                <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#293324]">
                  FAVORITE OUTDOOR MEMORY
                </span>
                <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                  <InlineText
                    value={extra("fhGdG1", "Watering tomatoes barefoot at dusk.")}
                    onCommit={setExtra("fhGdG1")}
                    canEdit={canEdit}
                    placeholder="Outdoor memory..."
                  />
                </p>
              </div>
            </div>
          </div>
        </section>

        {renderFooter("Fresh cut stems in a glass jar on the windowsill.")}
      </div>
    );
  }

  // ==================== 06 · THE RITUALS THAT MAKE US ====================
  if (layout === "fh-rituals") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header className="relative z-10 flex items-end justify-between border-b border-[#E7DAD4] pb-2">
          <div>
            <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#57441D]">
              A FAMILY MEMORY CHRONICLE
            </span>
            <h2 className={`font-serif text-[23px] sm:text-[27px] font-semibold leading-none ${isCustomDark ? "text-[#F7F4ED]" : "text-[#34453D]"}`}>
              <InlineText
                value={safeTitle || "The Rituals That Make Us"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="The Rituals That Make Us"
              />
            </h2>
          </div>
          <span className="border border-[#E7DAD4] bg-[#FCEEE8] px-2 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[#4D4541]">
            THROUGH THE SEASONS
          </span>
        </header>

        <section className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2">
          {/* 01 Sunday Mornings */}
          <div className="grid flex-1 grid-cols-12 items-center gap-2.5">
            <div className="col-span-5 h-full -rotate-1 border border-[#D9BD8C] bg-[#FEFCF9] p-1 shadow-sm">
              {renderPhotoSlot(0, "h-full min-h-[58px] w-full", "bg-[#F3F0E9]")}
            </div>
            <div className="col-span-7">
              <span className="inline-block bg-[#E2F5EA] px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-[0.14em] text-[#34453D]">
                01 • EVERY SUNDAY
              </span>
              <h3 className="font-serif text-[14px] font-semibold text-[#34453D]">
                <InlineText
                  value={extra("fhRtT0", "Sunday Mornings")}
                  onCommit={setExtra("fhRtT0")}
                  canEdit={canEdit}
                  placeholder="Sunday Mornings"
                />
              </h3>
              <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra("fhRtV0", "Warm pancakes with berries and the crossword shared in pencil.")}
                  onCommit={setExtra("fhRtV0")}
                  canEdit={canEdit}
                  placeholder="Ritual note..."
                />
              </p>
            </div>
          </div>

          {/* 02 Birthday Traditions (Circular Cameo) */}
          <div className="grid flex-1 grid-cols-12 items-center gap-2.5">
            <div className="col-span-8 text-right">
              <span className="inline-block bg-[#FCEEE8] px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-[0.14em] text-[#4D4541]">
                02 • YEARLY MILESTONES
              </span>
              <h3 className="font-serif text-[14px] font-semibold text-[#9B4C4D]">
                <InlineText
                  value={extra("fhRtT1", "Birthday Traditions")}
                  onCommit={setExtra("fhRtT1")}
                  canEdit={canEdit}
                  placeholder="Birthday Traditions"
                />
              </h3>
              <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra("fhRtV1", "Candles lit before breakfast and a handwritten letter by the plate.")}
                  onCommit={setExtra("fhRtV1")}
                  canEdit={canEdit}
                  placeholder="Ritual note..."
                />
              </p>
            </div>
            <div className="col-span-4 flex justify-center">
              <div className="h-20 w-20 rounded-full border-2 border-[#D9BD8C] bg-[#FEFCF9] p-1 shadow-sm">
                {renderPhotoSlot(1, "h-full w-full rounded-full", "bg-[#F3F0E9]")}
              </div>
            </div>
          </div>

          {/* 03 Holiday Rituals */}
          <div className="grid grid-cols-12 items-center gap-2.5">
            <div className="col-span-4 flex flex-col items-center justify-center border border-[#E7DAD4] bg-[#FCEEE8] p-2 text-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9BD8C] bg-[#FEFCF9] text-[#B85C5E]">
                <Flame className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <span className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.14em] text-[#4D4541]">
                <InlineText
                  value={extra("fhRtDec", "WINTER SOLSTICE")}
                  onCommit={setExtra("fhRtDec")}
                  canEdit={canEdit}
                  placeholder="DECEMBER"
                />
              </span>
            </div>
            <div className="col-span-8">
              <span className="inline-block bg-[#E2F5EA] px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-[0.14em] text-[#34453D]">
                03 • DECEMBER EVENINGS
              </span>
              <h3 className="font-serif text-[14px] font-semibold text-[#34453D]">
                <InlineText
                  value={extra("fhRtT2", "Holiday Rituals")}
                  onCommit={setExtra("fhRtT2")}
                  canEdit={canEdit}
                  placeholder="Holiday Rituals"
                />
              </h3>
              <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra("fhRtV2", "Spiced oranges on the stove & wrapping gifts in brown kraft paper.")}
                  onCommit={setExtra("fhRtV2")}
                  canEdit={canEdit}
                  placeholder="Ritual note..."
                />
              </p>
            </div>
          </div>

          {/* 04 Family Celebrations */}
          <div className="grid flex-1 grid-cols-12 items-center gap-2.5">
            <div className="col-span-7 text-right">
              <span className="inline-block bg-[#FFEFD7] px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-[0.14em] text-[#57441D]">
                04 • ALL YEAR ROUND
              </span>
              <h3 className="font-serif text-[14px] font-semibold text-[#34453D]">
                <InlineText
                  value={extra("fhRtT3", "Family Celebrations")}
                  onCommit={setExtra("fhRtT3")}
                  canEdit={canEdit}
                  placeholder="Family Celebrations"
                />
              </h3>
              <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra("fhRtV3", "Long tables pushed together on the lawn for every welcome home.")}
                  onCommit={setExtra("fhRtV3")}
                  canEdit={canEdit}
                  placeholder="Ritual note..."
                />
              </p>
            </div>
            <div className="col-span-5 h-full rotate-1 border border-[#D9BD8C] bg-[#FEFCF9] p-1 shadow-sm">
              {renderPhotoSlot(2, "h-full min-h-[56px] w-full", "bg-[#F3F0E9]")}
            </div>
          </div>
        </section>

        {renderFooter("The small habits that anchor every year.")}
      </div>
    );
  }

  // ==================== 07 · THE JOY OF SIMPLE DAYS ====================
  if (layout === "fh-simple") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        <header className="flex items-start justify-between border-b border-[#B6C4D0] pb-2">
          <div>
            <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#25323B]">
              FRIENDSHIP &amp; PLAY
            </span>
            <h2 className="font-serif text-[24px] sm:text-[28px] font-semibold italic leading-none text-[#9B4C4D]">
              <InlineText
                value={safeTitle || "The Joy of Simple Days"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="The Joy of Simple Days"
              />
            </h2>
          </div>
          {showBotanicals && (
            <div className="flex items-center gap-1.5">
              <span className="flex h-7 w-7 items-center justify-center border border-[#25446B] bg-[#FEFCF9] text-[#25446B]">
                <Star className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
              <span className="flex h-7 w-7 rotate-6 items-center justify-center border border-[#B85C5E] bg-[#FCECE8] text-[#B85C5E]">
                <Heart className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </div>
          )}
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          {/* Left Candid Photo + Speech Annotation */}
          <div className="col-span-8 flex flex-col">
            <div className="flex flex-1 flex-col border border-[#B6C4D0] bg-[#FEFCF9] p-1.5 shadow-sm">
              {renderPhotoSlot(0, "flex-1 min-h-[150px] w-full", "bg-[#F3F0E9]")}
            </div>
            <div className="relative z-10 -mt-3 ml-3 max-w-[90%] border-l-2 border-[#25323B] bg-[#E5F3FF] px-2.5 py-1.5 shadow-sm">
              <p className="font-hand text-[11.5px] leading-snug text-[#25323B]">
                <InlineText
                  value={extra(
                    "fhSmQuote",
                    '"Wait—does a triple word score count if we are sharing the dictionary?"'
                  )}
                  onCommit={setExtra("fhSmQuote")}
                  canEdit={canEdit}
                  placeholder="Candid quote..."
                />
              </p>
            </div>
          </div>

          {/* Right Vertical Strip of 3 Snapshots */}
          <div className="col-span-4 flex flex-col justify-between gap-1.5">
            {[
              { slot: 1, cap: "Afternoon espresso", k: "fhSmC1", rot: "" },
              { slot: 2, cap: "Rainy dominoes", k: "fhSmC2", rot: "rotate-1" },
              { slot: 3, cap: "Movie night treats", k: "fhSmC3", rot: "-rotate-1" },
            ].map((s) => (
              <div
                key={s.k}
                className={`flex flex-1 flex-col border border-[#E5E2DB] bg-[#FEFCF9] p-1 shadow-sm ${s.rot}`}
              >
                {renderPhotoSlot(s.slot, "flex-1 min-h-[42px] w-full", "bg-[#F3F0E9]")}
                <span className="mt-0.5 truncate font-hand text-[9.5px] text-[#5E5F5A]">
                  <InlineText
                    value={extra(s.k, s.cap)}
                    onCommit={setExtra(s.k)}
                    canEdit={canEdit}
                    placeholder={s.cap}
                  />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t-2 border-[#9B4C4D] bg-[#E5F3FF]/85 p-2.5">
          {[
            { label: "OUR FAVORITE GAME", val: "Wooden Scrabble by the fireplace.", k: "fhSmG0", accent: "text-[#25323B]" },
            { label: "MOST COMPETITIVE", val: 'Pretends it is "just for fun" until the last round.', k: "fhSmG1", accent: "text-[#9B4C4D]" },
            { label: "MOVIE NIGHT PICK", val: "Classic films with salted stovetop popcorn.", k: "fhSmG2", accent: "text-[#25323B]" },
            { label: "FUNNIEST MOMENT", val: "When the dog walked across the board and settled the tie.", k: "fhSmG3", accent: "text-[#9B4C4D]" },
          ].map((item) => (
            <div key={item.k} className="border-b border-[#B6C4D0]/70 pb-1">
              <span className={`block text-[6.5px] font-semibold uppercase tracking-[0.14em] ${item.accent}`}>
                {item.label}
              </span>
              <p className="font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra(item.k, item.val)}
                  onCommit={setExtra(item.k)}
                  canEdit={canEdit}
                  placeholder={item.val}
                />
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ==================== 08 · A DAY TO REMEMBER ====================
  if (layout === "fh-day") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header className="flex items-center justify-between gap-2 border-b border-[#D9BD8C] pb-2">
          <div>
            <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#57441D]">
              THE PICNIC &amp; TRAVEL DIARY
            </span>
            <h2 className="font-serif text-[23px] sm:text-[27px] font-semibold leading-none text-[#393A36]">
              <InlineText
                value={safeTitle || "A Day to Remember"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="A Day to Remember"
              />
            </h2>
          </div>

          <div className="flex items-center gap-2 border-2 border-dashed border-[#D9BD8C] bg-[#FFEFD7] px-2.5 py-1">
            <div className="text-right">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#57441D]">
                DESTINATION
              </span>
              <span className="font-serif text-[12px] italic text-[#393A36]">
                <InlineText
                  value={extra("fhDyDest", "Clover Ridge • July")}
                  onCommit={setExtra("fhDyDest")}
                  canEdit={canEdit}
                  placeholder="Destination..."
                />
              </span>
            </div>
          </div>
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          {/* Left 8 Cols: Main Picnic Photo + Route Line & 2 Small Snapshots */}
          <div className="col-span-8 flex flex-col justify-between gap-2">
            <div className="flex flex-1 flex-col border border-[#D9BD8C] bg-[#FEFCF9] p-1.5 shadow-sm">
              {renderPhotoSlot(0, "flex-1 min-h-[120px] w-full", "bg-[#F3F0E9]")}
            </div>
            <div className="grid grid-cols-12 items-center gap-1.5">
              <div className="col-span-5 border border-[#A9B5A0] bg-[#FEFCF9] p-1">
                {renderPhotoSlot(1, "h-16 w-full", "bg-[#F3F0E9]")}
              </div>
              <div className="col-span-2 flex flex-col items-center text-center">
                <div className="w-full border-t-2 border-dashed border-[#57441D]" />
                <span className="mt-1 text-[6.5px] font-semibold uppercase tracking-wider text-[#5E5F5A]">
                  <InlineText
                    value={extra("fhDyDist", "2.4 MI")}
                    onCommit={setExtra("fhDyDist")}
                    canEdit={canEdit}
                    placeholder="2.4 MI"
                  />
                </span>
              </div>
              <div className="col-span-5 border border-[#B6C4D0] bg-[#FEFCF9] p-1">
                {renderPhotoSlot(2, "h-16 w-full", "bg-[#F3F0E9]")}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Tall Vertical Photo + Basket Note */}
          <div className="col-span-4 flex flex-col justify-between gap-2">
            <div className="flex flex-1 flex-col border border-[#A9B5A0] bg-[#FEFCF9] p-1.5 shadow-sm">
              {renderPhotoSlot(3, "flex-1 min-h-[140px] w-full", "bg-[#F3F0E9]")}
            </div>
            <div className="flex items-center justify-between border border-[#A9B5A0] bg-[#E8F5DE] px-2 py-1.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#A9B5A0] bg-[#FEFCF9] text-[#2E5344]">
                <Compass className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
              <span className="text-right font-hand text-[10px] leading-tight text-[#293324]">
                <InlineText
                  value={extra("fhDyPack", "Sourdough & lemons")}
                  onCommit={setExtra("fhDyPack")}
                  canEdit={canEdit}
                  placeholder="Packed..."
                />
              </span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-4 gap-2 border-t-2 border-[#25323B] bg-[#E5F3FF]/85 p-2.5">
          {[
            { label: "WHERE WE WENT", val: "Upper orchard above Clover Creek.", k: "fhDyW0" },
            { label: "WHO CAME ALONG", val: "All five of us & Aunt Bea.", k: "fhDyW1" },
            { label: "WHAT WE BROUGHT", val: "Olive bread, berries & mint tea.", k: "fhDyW2" },
            { label: "THE BEST MOMENT", val: "Reading aloud in the oak shade.", k: "fhDyW3" },
          ].map((c) => (
            <div key={c.k}>
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#25323B]">
                {c.label}
              </span>
              <p className="mt-0.5 font-hand text-[10px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra(c.k, c.val)}
                  onCommit={setExtra(c.k)}
                  canEdit={canEdit}
                  placeholder={c.val}
                />
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ==================== 09 · A LITTLE RECIPE FOR HAPPINESS ====================
  if (layout === "fh-happiness") {
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header className="flex flex-col items-center text-center">
          <span className="text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#9B4C4D]">
            THE PERSONAL KEEPSAKE PAGE
          </span>
          <h2 className="mt-0.5 font-serif text-[24px] sm:text-[28px] font-semibold italic leading-none text-[#9B4C4D]">
            <InlineText
              value={safeTitle || "A Little Recipe for Happiness"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="A Little Recipe for Happiness"
            />
          </h2>
          <div className="mt-2 h-px w-12 bg-[#D9BD8C]" />
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-center gap-3">
          <div className="col-span-7 flex flex-col justify-center gap-2 border-r border-[#E7DAD4] pr-3">
            {[
              { val: "Two cups of laughter.", k: "fhHp0", cls: "text-[#393A36]" },
              { val: "A handful of kindness.", k: "fhHp1", cls: "italic text-[#9B4C4D]" },
              { val: "Beautiful ordinary days.", k: "fhHp2", cls: "text-[#393A36]" },
              { val: "Endless love.", k: "fhHp3", cls: "italic text-[#9B4C4D]" },
            ].map((line) => (
              <p
                key={line.k}
                className={`font-serif text-[18px] sm:text-[21px] font-semibold leading-tight ${line.cls}`}
              >
                <InlineText
                  value={extra(line.k, line.val)}
                  onCommit={setExtra(line.k)}
                  canEdit={canEdit}
                  placeholder={line.val}
                />
              </p>
            ))}
          </div>

          <div className="col-span-5 flex h-full flex-col items-center justify-center gap-2">
            <div className="flex w-full flex-1 flex-col border border-[#E7DAD4] bg-[#FEFCF9] p-1.5 shadow-sm">
              {renderPhotoSlot(0, "flex-1 min-h-[110px] w-full", "bg-[#F3F0E9]")}
              <p className="mt-1 text-center font-hand text-[10.5px] text-[#5E5F5A]">
                <InlineText
                  value={extra("fhHpCap", "Still holding hands after all these years")}
                  onCommit={setExtra("fhHpCap")}
                  canEdit={canEdit}
                  placeholder="Caption..."
                />
              </p>
            </div>
          </div>
        </section>

        <section className="border border-[#E7DAD4] bg-[#FCEEE8] p-3">
          <div className="mb-2 flex items-center justify-between border-b border-[#D9BD8C] pb-1">
            <h3 className="font-serif text-[14px] italic text-[#5A1A1D]">
              Our family&apos;s own recipe for happiness
            </h3>
            <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#4D4541]">
              PERSONAL NOTE
            </span>
          </div>
          <div className="space-y-2 font-hand text-[12px] text-[#393A36]">
            <p className="border-b border-[#E7DAD4] pb-1">
              <InlineText
                value={extra(
                  "fhHpN0",
                  "Start with an unhurried Sunday morning and an extra pot of coffee on the stove."
                )}
                onCommit={setExtra("fhHpN0")}
                canEdit={canEdit}
                placeholder="Line 1..."
              />
            </p>
            <p className="border-b border-[#E7DAD4] pb-1">
              <InlineText
                value={extra(
                  "fhHpN1",
                  "Add open windows, warm sunbeams, and someone humming in the hallway."
                )}
                onCommit={setExtra("fhHpN1")}
                canEdit={canEdit}
                placeholder="Line 2..."
              />
            </p>
          </div>
        </section>
      </div>
    );
  }


  // ==================== 11 · ARCHITECTURAL MEDALLION COVER ====================
  if (layout === "fh-medallion") {
    const dark = pageIsDark(true);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#182B49" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#182B49]"
        } ${pad}`}
      >
        {showBotanicals && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-[#DFC08A]/80"
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-4 border ${
                dark ? "border-[#8CAED8]/40" : "border-[#25446B]/25"
              }`}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 opacity-25"
            >
              <circle cx="200" cy="200" r="182" fill="none" stroke="#DFC08A" strokeWidth="1.2" strokeDasharray="5 5" />
              <circle cx="200" cy="200" r="145" fill="none" stroke="#8CAED8" strokeWidth="0.9" />
              <line x1="200" y1="12" x2="200" y2="388" stroke="#DFC08A" strokeWidth="0.9" />
              <line x1="12" y1="200" x2="388" y2="200" stroke="#DFC08A" strokeWidth="0.9" />
            </svg>
          </>
        )}

        <header className="relative z-10 flex flex-col items-center pt-2 text-center">
          <div className="mb-2 border-y border-[#DFC08A] px-4 py-0.5">
            <span
              className={`text-[7.5px] font-semibold uppercase tracking-[0.22em] ${
                dark ? "text-[#DCE8F4]" : "text-[#25446B]"
              }`}
            >
              <InlineText
                value={extra("fhMedSub", "A COLLECTION OF FAMILY MEMORIES")}
                onCommit={setExtra("fhMedSub")}
                canEdit={canEdit}
                placeholder="A COLLECTION OF FAMILY MEMORIES"
              />
            </span>
          </div>
          <h2
            className={`font-serif text-[28px] sm:text-[34px] font-semibold uppercase leading-none tracking-[0.12em] ${
              dark ? "text-[#F7F4ED]" : "text-[#182B49]"
            }`}
          >
            <InlineText
              value={safeTitle || "BLUE HOUR"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="BLUE HOUR"
            />
          </h2>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="h-px w-8 bg-[#DFC08A]" />
            <p
              className={`font-serif text-[12px] italic ${
                dark ? "text-[#DFC08A]" : "text-[#B85C5E]"
              }`}
            >
              <InlineText
                value={extra("fhMedTag", "The Art of Being Together")}
                onCommit={setExtra("fhMedTag")}
                canEdit={canEdit}
                placeholder="The Art of Being Together"
              />
            </p>
            <span className="h-px w-8 bg-[#DFC08A]" />
          </div>
        </header>

        <section className="relative z-10 my-2 flex flex-1 items-center justify-center">
          <div className="aspect-square h-48 sm:h-56 max-h-[230px] rounded-full border-2 border-[#DFC08A] bg-[#25446B] p-2 shadow-xl">
            <div className="h-full w-full rounded-full border border-[#F7F4ED]/90 bg-[#182B49] p-1">
              {renderPhotoSlot(
                0,
                "h-full w-full rounded-full",
                "bg-[#1F3659]"
              )}
            </div>
          </div>
        </section>

        <footer className="relative z-10 flex flex-col items-center gap-1 pb-1 text-center">
          <div className="border border-[#DFC08A] bg-[#25446B] px-4 py-1">
            <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#F7F4ED]">
              <InlineText
                value={extra("fhMedEd", "VOLUME I • ARCHIVAL CHAPTERS")}
                onCommit={setExtra("fhMedEd")}
                canEdit={canEdit}
                placeholder="VOLUME I"
              />
            </span>
          </div>
          <span
            className={`text-[7px] font-semibold uppercase tracking-[0.18em] ${
              dark ? "text-[#DFC08A]" : "text-[#7A5A2A]"
            }`}
          >
            <InlineText
              value={extra("fhMedArch", "THE FAMILY KEEPSAKE ARCHIVE")}
              onCommit={setExtra("fhMedArch")}
              canEdit={canEdit}
              placeholder="FAMILY ARCHIVE"
            />
          </span>
        </footer>
      </div>
    );
  }

  // ==================== 12 · ARCHITECTURAL ARCH GALLERY ====================
  if (layout === "fh-archgallery") {
    const dark = pageIsDark(false);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#1C1C18]"
        } ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header
          className={`grid grid-cols-12 items-end gap-2 border-b-2 pb-2 ${
            dark ? "border-[#DFC08A]/70" : "border-[#25446B]"
          }`}
        >
          <div className="col-span-9">
            <span
              className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#DFC08A]" : "text-[#B85C5E]"
              }`}
            >
              THE PORTRAIT GALLERY
            </span>
            <h2
              className={`font-serif text-[22px] sm:text-[26px] font-semibold leading-none ${
                dark ? "text-[#F7F4ED]" : "text-[#182B49]"
              }`}
            >
              <InlineText
                value={safeTitle || "The People Who Shape Our World"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="The People Who Shape Our World"
              />
            </h2>
          </div>
          <div className="col-span-3 text-right">
            <span
              className={`text-[8px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#DCE8F4]" : "text-[#7A5A2A]"
              }`}
            >
              PLATE {pageNumStr}
            </span>
          </div>
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          {/* Tall Arch Portrait */}
          <div className="col-span-6 flex flex-col items-center">
            <div className="flex w-full flex-1 flex-col rounded-t-full border-2 border-[#DFC08A] bg-[#25446B] p-2 shadow-md">
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[155px] w-full rounded-t-full border border-[#F7F4ED]",
                "bg-[#182B49]"
              )}
            </div>
            <div className="relative z-10 -mt-2.5 border border-[#25446B] bg-[#FDF1DC] px-3 py-0.5 shadow-sm">
              <span className="text-[7.5px] font-semibold uppercase tracking-[0.16em] text-[#182B49]">
                <InlineText
                  value={extra("fhAgArch", "THE FIVE OF US • CENTRAL ARCH")}
                  onCommit={setExtra("fhAgArch")}
                  canEdit={canEdit}
                  placeholder="CENTRAL ARCH"
                />
              </span>
            </div>
          </div>

          {/* Right: Quote + Circle + Stepped Frame */}
          <div className="col-span-6 flex flex-col justify-between gap-2">
            <div className="border-l-2 border-[#C26258] bg-[#FCECE8]/80 px-2.5 py-1.5 text-[#1C1C18]">
              <p className="font-serif text-[12.5px] italic leading-snug text-[#8E3B46]">
                <InlineText
                  value={extra("fhAgQuote", '"My favorite people, my favorite memories."')}
                  onCommit={setExtra("fhAgQuote")}
                  canEdit={canEdit}
                  placeholder="Quote..."
                />
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="h-20 w-20 shrink-0 rounded-full border-2 border-[#DFC08A] bg-[#C26258] p-1 shadow-sm">
                {renderPhotoSlot(1, "h-full w-full rounded-full border border-[#F7F4ED]", "bg-[#F3F0E9]")}
              </div>
              <div
                className={`border-b pb-1 ${
                  dark ? "border-[#DFC08A]/45" : "border-[#25446B]/30"
                }`}
              >
                <span
                  className={`block text-[6.5px] font-semibold uppercase tracking-[0.14em] ${
                    dark ? "text-[#DFC08A]" : "text-[#B85C5E]"
                  }`}
                >
                  ENGRAVED PLAQUE I
                </span>
                <p
                  className={`font-serif text-[13px] font-semibold ${
                    dark ? "text-[#F7F4ED]" : "text-[#182B49]"
                  }`}
                >
                  <InlineText
                    value={extra("fhAgP1", "Evelyn & Arthur")}
                    onCommit={setExtra("fhAgP1")}
                    canEdit={canEdit}
                    placeholder="Name..."
                  />
                </p>
                <p
                  className={`font-hand text-[10px] ${
                    dark ? "text-[#DCE8F4]" : "text-[#5E5F5A]"
                  }`}
                >
                  <InlineText
                    value={extra("fhAgD1", "Keepers of Sunday tea.")}
                    onCommit={setExtra("fhAgD1")}
                    canEdit={canEdit}
                    placeholder="Note..."
                  />
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <div
                className={`border-b pb-1 text-right ${
                  dark ? "border-[#DFC08A]/45" : "border-[#25446B]/30"
                }`}
              >
                <span
                  className={`block text-[6.5px] font-semibold uppercase tracking-[0.14em] ${
                    dark ? "text-[#DFC08A]" : "text-[#2E5344]"
                  }`}
                >
                  ENGRAVED PLAQUE II
                </span>
                <p
                  className={`font-serif text-[13px] font-semibold ${
                    dark ? "text-[#F7F4ED]" : "text-[#182B49]"
                  }`}
                >
                  <InlineText
                    value={extra("fhAgP2", "Julian & Clara")}
                    onCommit={setExtra("fhAgP2")}
                    canEdit={canEdit}
                    placeholder="Name..."
                  />
                </p>
                <p
                  className={`font-hand text-[10px] ${
                    dark ? "text-[#DCE8F4]" : "text-[#5E5F5A]"
                  }`}
                >
                  <InlineText
                    value={extra("fhAgD2", "Laughter down the hall.")}
                    onCommit={setExtra("fhAgD2")}
                    canEdit={canEdit}
                    placeholder="Note..."
                  />
                </p>
              </div>
              <div className="h-20 w-24 shrink-0 border-2 border-[#2E5344] bg-[#E6F2E4] p-1 shadow-sm">
                {renderPhotoSlot(2, "h-full w-full border border-[#2E5344]/40", "bg-[#F3F0E9]")}
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-3 gap-2.5 border-t-2 border-[#25446B] bg-[#EFEBF8]/90 p-2.5 text-[#1C1C18]">
          {[
            { label: "NAME / NICKNAME", val: 'Evelyn — "Evie" to family and neighbors.', k: "fhAgC0" },
            { label: "WHAT MAKES THEM SPECIAL", val: "Turns every ordinary visit into an occasion.", k: "fhAgC1" },
            { label: "A MEMORY WE SHARE", val: "Listening to records on the porch at dusk.", k: "fhAgC2" },
          ].map((c, idx) => (
            <div key={c.k} className={idx > 0 ? "border-l border-[#B8B0D4] pl-2" : ""}>
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#25446B]">
                {c.label}
              </span>
              <p className="mt-0.5 font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra(c.k, c.val)}
                  onCommit={setExtra(c.k)}
                  canEdit={canEdit}
                  placeholder={c.val}
                />
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ==================== 13 · KITCHEN LEDGER & SIDEBAR ====================
  if (layout === "fh-ledger") {
    const dark = pageIsDark(false);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FDF3E7", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#1C1C18]"
        } ${pad}`}
      >
        <header
          className={`flex items-center justify-between border-b-2 pb-2 ${
            dark ? "border-[#DFC08A]/70" : "border-[#2F4A3E]"
          }`}
        >
          <div>
            <span
              className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#DFC08A]" : "text-[#C26258]"
              }`}
            >
              THE FAMILY KITCHEN
            </span>
            <h2
              className={`font-serif text-[24px] sm:text-[28px] font-semibold leading-none ${
                dark ? "text-[#F7F4ED]" : "text-[#2F4A3E]"
              }`}
            >
              <InlineText
                value={safeTitle || "Made With Love"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="Made With Love"
              />
            </h2>
          </div>
          {showBotanicals && (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D69E4B] bg-[#FEFCF9] text-[#C26258] shadow-xs">
              <Sparkles className="h-4 w-4" strokeWidth={1.6} />
            </div>
          )}
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          <div className="col-span-8 flex flex-col justify-between gap-2">
            <div className="flex flex-1 flex-col border-2 border-[#2F4A3E] bg-[#FEFCF9] p-1.5 shadow-sm">
              {renderPhotoSlot(0, "flex-1 min-h-[135px] w-full", "bg-[#F3F0E9]")}
            </div>

            {showBotanicals && (
              <div className="flex items-center justify-around border-y border-[#D69E4B] bg-[#FEFCF9] py-1.5 text-[10px] font-medium text-[#2F4A3E]">
                <span className="inline-flex items-center gap-1">
                  <Sun className="h-3 w-3 text-[#D69E4B]" strokeWidth={1.7} />
                  Lemon
                </span>
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3 w-3 text-[#C26258]" strokeWidth={1.7} />
                  Sourdough
                </span>
                <span className="inline-flex items-center gap-1">
                  <Coffee className="h-3 w-3 text-[#25446B]" strokeWidth={1.7} />
                  Tea
                </span>
                <span className="inline-flex items-center gap-1">
                  <Leaf className="h-3 w-3 text-[#2E5344]" strokeWidth={1.7} />
                  Herbs
                </span>
              </div>
            )}

            <div className="border-l-4 border-[#C26258] bg-[#FEFCF9] p-2.5 text-[#1C1C18]">
              <span className="block text-[7px] font-semibold uppercase tracking-[0.16em] text-[#C26258]">
                OUR FAVORITE FAMILY RECIPE
              </span>
              <h3 className="font-serif text-[14px] font-semibold text-[#2F4A3E]">
                <InlineText
                  value={extra("fhLgDish", "Evening Lemon & Almond Tart")}
                  onCommit={setExtra("fhLgDish")}
                  canEdit={canEdit}
                  placeholder="Recipe title..."
                />
              </h3>
              <p className="mt-0.5 font-hand text-[11px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra(
                    "fhLgDesc",
                    "Press almond shortcrust into a fluted tin, fill with lemon curd, and bake until crisp golden."
                  )}
                  onCommit={setExtra("fhLgDesc")}
                  canEdit={canEdit}
                  placeholder="Recipe steps..."
                />
              </p>
            </div>
          </div>

          <aside className="col-span-4 flex flex-col justify-between border border-[#DFC08A] bg-[#2F4A3E] p-3 text-[#F7F4ED]">
            <div>
              <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#DFC08A]">
                KITCHEN LEDGER
              </span>
              <div className="my-2 h-px w-8 bg-[#DFC08A]" />
              <div className="mb-3">
                <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#B8D4C4]">
                  WHO TAUGHT US?
                </span>
                <p className="mt-0.5 font-serif text-[13px] italic text-[#F7F4ED]">
                  <InlineText
                    value={extra("fhLgWho", "Grandmother Evelyn, every Sunday at four.")}
                    onCommit={setExtra("fhLgWho")}
                    canEdit={canEdit}
                    placeholder="Who taught us..."
                  />
                </p>
              </div>
              <div className="border-t border-[#B8D4C4]/35 pt-2">
                <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#B8D4C4]">
                  SECRET INGREDIENT
                </span>
                <p className="mt-0.5 font-hand text-[11px] leading-snug text-[#E6F2E4]">
                  <InlineText
                    value={extra("fhLgSec", "Flaky sea salt & fresh thyme leaves folded into the crust.")}
                    onCommit={setExtra("fhLgSec")}
                    canEdit={canEdit}
                    placeholder="Secret ingredient..."
                  />
                </p>
              </div>
            </div>

            <div className="border-t border-[#DFC08A]/55 pt-2">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#DFC08A]">
                FUNNY KITCHEN MEMORY
              </span>
              <p className="mt-0.5 font-hand text-[10.5px] leading-snug text-[#F7F4ED]">
                <InlineText
                  value={extra("fhLgFun", "When the dog sampled a whole tray of cooling shortbread!")}
                  onCommit={setExtra("fhLgFun")}
                  canEdit={canEdit}
                  placeholder="Funny memory..."
                />
              </p>
            </div>
          </aside>
        </section>
      </div>
    );
  }

  // ==================== 14 · RADIAL DINING TABLE & 4 CORNERS ====================
  if (layout === "fh-radialtable") {
    const dark = pageIsDark(false);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#EAF2FA", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#1C1C18]"
        } ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header
          className={`flex items-end justify-between border-b pb-2 ${
            dark ? "border-[#DFC08A]/70" : "border-[#1E3A5F]"
          }`}
        >
          <div>
            <span
              className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#DFC08A]" : "text-[#C26258]"
              }`}
            >
              THE DINING SCENE
            </span>
            <h2
              className={`font-serif text-[23px] sm:text-[27px] font-semibold leading-none ${
                dark ? "text-[#F7F4ED]" : "text-[#1E3A5F]"
              }`}
            >
              <InlineText
                value={safeTitle || "Gathered Around the Table"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="Gathered Around the Table"
              />
            </h2>
          </div>
          <span
            className={`text-[8px] font-semibold uppercase tracking-[0.18em] ${
              dark ? "text-[#DCE8F4]" : "text-[#C26258]"
            }`}
          >
            01 — 04
          </span>
        </header>

        {/* Central Circle + 4 Corner Details */}
        <section className="relative my-2 grid flex-1 grid-cols-12 items-center gap-2">
          <div className="col-span-3 flex h-full flex-col justify-between gap-2">
            <div className="border border-[#1E3A5F] bg-[#FEFCF9] p-1 shadow-sm">
              {renderPhotoSlot(1, "h-16 w-full", "bg-[#F3F0E9]")}
              <span className="mt-0.5 block text-[6.5px] font-semibold uppercase tracking-wider text-[#1E3A5F]">
                01 • TEA SERVICE
              </span>
            </div>
            <div className="border border-[#C26258] bg-[#FCECE8] p-1 shadow-sm">
              {renderPhotoSlot(3, "h-16 w-full", "bg-[#F3F0E9]")}
              <span className="mt-0.5 block text-[6.5px] font-semibold uppercase tracking-wider text-[#C26258]">
                03 • BERRY DISH
              </span>
            </div>
          </div>

          <div className="col-span-6 flex items-center justify-center">
            <div className="relative flex aspect-square h-44 sm:h-52 max-h-[210px] items-center justify-center rounded-full border-2 border-[#DFC08A] bg-[#1E3A5F] p-2 shadow-lg">
              {renderPhotoSlot(
                0,
                "h-full w-full rounded-full border-2 border-[#F7F4ED]",
                "bg-[#162B47]"
              )}
            </div>
          </div>

          <div className="col-span-3 flex h-full flex-col justify-between gap-2">
            <div className="border border-[#D69E4B] bg-[#FDF1DC] p-1 shadow-sm">
              {renderPhotoSlot(2, "h-16 w-full", "bg-[#F3F0E9]")}
              <span className="mt-0.5 block text-[6.5px] font-semibold uppercase tracking-wider text-[#7A5A2A]">
                02 • DESSERT TRAY
              </span>
            </div>
            <div className="border border-[#2E5344] bg-[#E6F2E4] p-1 shadow-sm">
              {renderPhotoSlot(4, "h-16 w-full", "bg-[#F3F0E9]")}
              <span className="mt-0.5 block text-[6.5px] font-semibold uppercase tracking-wider text-[#2E5344]">
                04 • EVENING TOAST
              </span>
            </div>
          </div>
        </section>

        <section
          className={`grid grid-cols-12 gap-3 border-t-2 pt-2 ${
            dark ? "border-[#DFC08A]/70" : "border-[#1E3A5F]"
          }`}
        >
          <div className="col-span-7 grid grid-cols-2 gap-2 border-r border-[#DFC08A] bg-[#FEFCF9]/90 p-2 text-[#1C1C18]">
            <div>
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#C26258]">
                01 / FAVORITE MEAL
              </span>
              <p className="font-hand text-[10px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra("fhRd0", "Herb-roasted sea bass, fennel salad & warm olive bread.")}
                  onCommit={setExtra("fhRd0")}
                  canEdit={canEdit}
                  placeholder="Meal..."
                />
              </p>
            </div>
            <div>
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#25446B]">
                02 / SECONDS
              </span>
              <p className="font-hand text-[10px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra("fhRd1", "Arthur—quietly reaching for the serving spoon.")}
                  onCommit={setExtra("fhRd1")}
                  canEdit={canEdit}
                  placeholder="Who..."
                />
              </p>
            </div>
            <div className="col-span-2 border-t border-[#E5E2DB] pt-1">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#2E5344]">
                03 / SIGNATURE DISH
              </span>
              <p className="font-hand text-[10.5px] text-[#393A36]">
                <InlineText
                  value={extra("fhRd2", "Nana's saffron risotto served in the porcelain tureen.")}
                  onCommit={setExtra("fhRd2")}
                  canEdit={canEdit}
                  placeholder="Dish..."
                />
              </p>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-center bg-[#1E3A5F] p-2.5 text-[#F7F4ED]">
            <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#DFC08A]">
              04 / WORTH REMEMBERING
            </span>
            <p className="mt-1 font-serif text-[12px] italic leading-snug">
              <InlineText
                value={extra("fhRd3", '"Stay for one more pot of tea—the stories are not finished."')}
                onCommit={setExtra("fhRd3")}
                canEdit={canEdit}
                placeholder="Quote..."
              />
            </p>
          </div>
        </section>
      </div>
    );
  }

  // ==================== 15 · GEOMETRIC FLORA GARDEN ====================
  if (layout === "fh-geomflora") {
    const dark = pageIsDark(false);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#F6F7F0", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#1C1C18]"
        } ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header
          className={`flex items-end justify-between border-b-2 pb-2 ${
            dark ? "border-[#DFC08A]/70" : "border-[#2E5344]"
          }`}
        >
          <div>
            <span
              className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#DFC08A]" : "text-[#C26258]"
              }`}
            >
              THE GARDEN PORTRAIT
            </span>
            <h2
              className={`font-serif text-[23px] sm:text-[27px] font-semibold leading-none ${
                dark ? "text-[#F7F4ED]" : "text-[#2E5344]"
              }`}
            >
              <InlineText
                value={safeTitle || "Where Memories Bloom"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="Where Memories Bloom"
              />
            </h2>
          </div>
          <span
            className={`text-[8px] font-semibold uppercase tracking-[0.18em] ${
              dark ? "text-[#DCE8F4]" : "text-[#5A7BA8]"
            }`}
          >
            GEOMETRIC FLORA
          </span>
        </header>

        <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
          <div className="col-span-5 flex flex-col border-2 border-[#DFC08A] bg-[#2E5344] p-1.5 shadow-md">
            {renderPhotoSlot(0, "flex-1 min-h-[190px] w-full", "bg-[#223F33]")}
          </div>

          <div className="col-span-7 flex flex-col justify-between gap-2.5">
            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-5 border-2 border-[#5A7BA8] bg-[#E5F0FA] p-1">
                {renderPhotoSlot(1, "h-20 w-full", "bg-[#F3F0E9]")}
              </div>
              <div className="col-span-4 mt-3 border-2 border-[#C26258] bg-[#FCECE8] p-1">
                {renderPhotoSlot(2, "h-16 w-full", "bg-[#F3F0E9]")}
              </div>
              <div className="col-span-3 flex flex-col items-center justify-center bg-[#5A7BA8] p-2 text-center text-[#F7F4ED]">
                <span className="text-[6.5px] font-semibold uppercase tracking-widest text-[#FDF1DC]">
                  SEASON
                </span>
                <span className="font-serif text-[14px] italic">
                  <InlineText
                    value={extra("fhGfSeason", "June")}
                    onCommit={setExtra("fhGfSeason")}
                    canEdit={canEdit}
                    placeholder="June"
                  />
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-2 border-2 border-[#2E5344] bg-[#E6F2E4]/90 p-3 text-[#1C1C18]">
              {[
                { label: "WHAT WE GROW TOGETHER", val: "Hydrangeas along the wall, olive trees & sweet jasmine.", k: "fhGf0" },
                { label: "FAVORITE GARDEN MEMORY", val: "Sketching petals in the late-afternoon shade.", k: "fhGf1" },
                { label: "BEAUTIFUL ABOUT HOME", val: "Evening light settling over the stone courtyard.", k: "fhGf2" },
              ].map((b, i) => (
                <div key={b.k} className={i > 0 ? "border-t border-[#A9B5A0] pt-1.5" : ""}>
                  <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#2E5344]">
                    {b.label}
                  </span>
                  <p className="font-hand text-[11px] leading-snug text-[#393A36]">
                    <InlineText
                      value={extra(b.k, b.val)}
                      onCommit={setExtra(b.k)}
                      canEdit={canEdit}
                      placeholder={b.val}
                    />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {renderFooter("Quiet geometry in every blooming corner.", false)}
      </div>
    );
  }

  // ==================== 16 · FOUR OCCASIONS ARCHIVE ====================
  if (layout === "fh-occasions") {
    const dark = pageIsDark(true);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#1E2E4A" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#1E2E4A]"
        } ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header
          className={`relative z-10 flex items-end justify-between border-b pb-2 ${
            dark ? "border-[#DFC08A]/60" : "border-[#1E2E4A]/35"
          }`}
        >
          <div>
            <span
              className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#DFC08A]" : "text-[#C26258]"
              }`}
            >
              THE FAMILY OCCASION ARCHIVE
            </span>
            <h2
              className={`font-serif text-[23px] sm:text-[27px] font-semibold leading-none ${
                dark ? "text-[#F7F4ED]" : "text-[#1E2E4A]"
              }`}
            >
              <InlineText
                value={safeTitle || "The Things We Celebrate"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="The Things We Celebrate"
              />
            </h2>
          </div>
          <span
            className={`text-[8px] font-semibold uppercase tracking-[0.18em] ${
              dark ? "text-[#DFC08A]" : "text-[#7A5A2A]"
            }`}
          >
            FOUR OCCASIONS
          </span>
        </header>

        <section className="relative z-10 my-2 flex flex-1 flex-col justify-between gap-2">
          {/* 01 Circular */}
          <div className="grid grid-cols-12 items-center gap-2.5">
            <div className="col-span-4 flex justify-center">
              <div className="h-20 w-20 rounded-full border-2 border-[#DFC08A] bg-[#5A7BA8] p-1">
                {renderPhotoSlot(0, "h-full w-full rounded-full", "bg-[#182B49]")}
              </div>
            </div>
            <div className="col-span-8 border-l-4 border-[#5A7BA8] bg-[#E5F0FA] p-2 text-[#1C1C18]">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#25446B]">
                EVERY SUNDAY • 9:00 AM
              </span>
              <p className="font-serif text-[13px] font-semibold text-[#182B49]">
                <InlineText value={extra("fhOcT0", "Sunday Mornings")} onCommit={setExtra("fhOcT0")} canEdit={canEdit} placeholder="Title" />
              </p>
              <p className="font-hand text-[10px] text-[#393A36]">
                <InlineText value={extra("fhOcV0", "Slow espresso, berry pancakes & piano in the parlor.")} onCommit={setExtra("fhOcV0")} canEdit={canEdit} placeholder="Note" />
              </p>
            </div>
          </div>

          {/* 02 Number Badge */}
          <div className="grid grid-cols-12 items-center gap-2.5">
            <div className="col-span-8 border-r-4 border-[#C26258] bg-[#FCECE8] p-2 text-right text-[#1C1C18]">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#C26258]">
                ANNUAL MILESTONE
              </span>
              <p className="font-serif text-[13px] font-semibold text-[#1E2E4A]">
                <InlineText value={extra("fhOcT1", "Birthdays")} onCommit={setExtra("fhOcT1")} canEdit={canEdit} placeholder="Title" />
              </p>
              <p className="font-hand text-[10px] text-[#393A36]">
                <InlineText value={extra("fhOcV1", "Candles on the table & a handwritten toast.")} onCommit={setExtra("fhOcV1")} canEdit={canEdit} placeholder="Note" />
              </p>
            </div>
            <div className="col-span-4 flex justify-center">
              <div className="flex h-16 w-16 flex-col items-center justify-center border-2 border-[#DFC08A] bg-[#C26258]">
                <span className="font-serif text-[22px] font-bold leading-none text-[#F7F4ED]">02</span>
                <span className="text-[6px] font-semibold uppercase tracking-widest text-[#FDF1DC]">OCCASION</span>
              </div>
            </div>
          </div>

          {/* 03 Gift Medallion */}
          <div className="grid grid-cols-12 items-center gap-2.5">
            <div className="col-span-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center border border-[#DFC08A] bg-[#25446B] p-1">
                <div className="flex h-full w-full items-center justify-center border border-[#DFC08A]/50 text-[#DFC08A]">
                  <Gift className="h-6 w-6" strokeWidth={1.5} />
                </div>
              </div>
            </div>
            <div className="col-span-8 border-l-4 border-[#D69E4B] bg-[#FDF1DC] p-2 text-[#1C1C18]">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#7A5A2A]">
                DECEMBER 24 • WINTER EVE
              </span>
              <p className="font-serif text-[13px] font-semibold text-[#1E2E4A]">
                <InlineText value={extra("fhOcT2", "Holidays")} onCommit={setExtra("fhOcT2")} canEdit={canEdit} placeholder="Title" />
              </p>
              <p className="font-hand text-[10px] text-[#393A36]">
                <InlineText value={extra("fhOcV2", "Wrapped parcels with satin ribbon & cocoa by the hearth.")} onCommit={setExtra("fhOcV2")} canEdit={canEdit} placeholder="Note" />
              </p>
            </div>
          </div>

          {/* 04 Narrow Photo */}
          <div className="grid grid-cols-12 items-center gap-2.5">
            <div className="col-span-7 border-l-4 border-[#2E5344] bg-[#E6F2E4] p-2 text-[#1C1C18]">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#2E5344]">
                SUMMER GATHERINGS
              </span>
              <p className="font-serif text-[13px] font-semibold text-[#1E2E4A]">
                <InlineText value={extra("fhOcT3", "Family Celebrations")} onCommit={setExtra("fhOcT3")} canEdit={canEdit} placeholder="Title" />
              </p>
              <p className="font-hand text-[10px] text-[#393A36]">
                <InlineText value={extra("fhOcV3", "Every homecoming toasted under terrace lights.")} onCommit={setExtra("fhOcV3")} canEdit={canEdit} placeholder="Note" />
              </p>
            </div>
            <div className="col-span-5 border border-[#DFC08A] bg-[#FEFCF9] p-1">
              {renderPhotoSlot(1, "h-16 w-full", "bg-[#F3F0E9]")}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ==================== 17 · DIAGONAL PLANE & GAME NIGHT ====================
  if (layout === "fh-diagonal") {
    const dark = pageIsDark(true);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#A64B4A" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#1E2E4A]"
        } ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <div
          aria-hidden="true"
          style={{ clipPath: "polygon(0 0, 58% 0, 34% 100%, 0 100%)" }}
          className={`pointer-events-none absolute inset-0 ${
            dark ? "bg-[#213B5C]" : "bg-[#E5F0FA]/80"
          }`}
        />

        <header
          className={`relative z-10 flex items-end justify-between border-b pb-2 ${
            dark ? "border-[#DFC08A]/60" : "border-[#213B5C]/30"
          }`}
        >
          <div>
            <span
              className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#FDF1DC]" : "text-[#C26258]"
              }`}
            >
              THE FRIENDSHIP CHAPTER
            </span>
            <h2
              className={`font-serif text-[23px] sm:text-[27px] font-semibold leading-none ${
                dark ? "text-[#F7F4ED]" : "text-[#1E2E4A]"
              }`}
            >
              <InlineText
                value={safeTitle || "The Joy of Being Together"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="The Joy of Being Together"
              />
            </h2>
          </div>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
              dark ? "text-[#DFC08A]" : "text-[#213B5C]"
            }`}
          >
            {pageNumStr}
          </span>
        </header>

        <section className="relative z-10 my-2 grid flex-1 grid-cols-12 items-center gap-3">
          <div className="col-span-7 flex h-full -rotate-2 flex-col border-2 border-[#213B5C] bg-[#F7F4ED] p-2 text-[#1C1C18] shadow-lg">
            {renderPhotoSlot(0, "flex-1 min-h-[135px] w-full", "bg-[#F3F0E9]")}
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[7px] font-semibold uppercase tracking-wider text-[#213B5C]">
                GAME NIGHT • 9:15 PM
              </span>
              <span className="font-hand text-[10px] text-[#C26258]">
                Double-sixes &amp; cheers
              </span>
            </div>
          </div>

          <div className="col-span-5 flex h-full flex-col justify-between gap-2">
            <div className="border border-[#DFC08A] bg-[#213B5C] p-2.5 shadow-md">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#DFC08A]">
                MOST COMPETITIVE
              </span>
              <p className="mt-0.5 font-serif text-[12px] italic leading-snug text-[#F7F4ED]">
                <InlineText
                  value={extra("fhDgQuote", '"Check the rulebook—I definitely have two more turns!"')}
                  onCommit={setExtra("fhDgQuote")}
                  canEdit={canEdit}
                  placeholder="Quote..."
                />
              </p>
            </div>

            <div className="grid flex-1 grid-cols-2 gap-1.5">
              <div className="rotate-2 border border-[#213B5C] bg-[#F7F4ED] p-1">
                {renderPhotoSlot(1, "h-full min-h-[64px] w-full", "bg-[#F3F0E9]")}
              </div>
              <div className="mt-2 -rotate-2 border border-[#213B5C] bg-[#F7F4ED] p-1">
                {renderPhotoSlot(2, "h-full min-h-[64px] w-full", "bg-[#F3F0E9]")}
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 grid grid-cols-3 gap-2">
          <div className="border-t-2 border-[#213B5C] bg-[#F7F4ED] p-2 text-[#1C1C18]">
            <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#213B5C]">
              FAVORITE GAME
            </span>
            <p className="mt-0.5 font-hand text-[10px] leading-snug">
              <InlineText value={extra("fhDg0", "Backgammon on the wooden board & midnight trivia.")} onCommit={setExtra("fhDg0")} canEdit={canEdit} placeholder="Game..." />
            </p>
          </div>
          <div className="border-t-2 border-[#D69E4B] bg-[#FDF1DC] p-2 text-[#1C1C18]">
            <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#7A5A2A]">
              MOVIE NIGHT PICK
            </span>
            <p className="mt-0.5 font-hand text-[10px] leading-snug">
              <InlineText value={extra("fhDg1", "Classic cinema with sea-salt popcorn.")} onCommit={setExtra("fhDg1")} canEdit={canEdit} placeholder="Movie..." />
            </p>
          </div>
          <div className="border-t-2 border-[#DFC08A] bg-[#213B5C] p-2 text-[#F7F4ED]">
            <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#DFC08A]">
              FUNNIEST MOMENT
            </span>
            <p className="mt-0.5 font-hand text-[10px] leading-snug">
              <InlineText value={extra("fhDg2", "Everyone guessing three movies at once during charades.")} onCommit={setExtra("fhDg2")} canEdit={canEdit} placeholder="Moment..." />
            </p>
          </div>
        </section>
      </div>
    );
  }

  // ==================== 18 · EXCURSION TICKET & 3 STOPS ====================
  if (layout === "fh-excursion") {
    const dark = pageIsDark(false);
    const ticketItems = [
      { k: "fhExChk0", label: "Picnic Blanket" },
      { k: "fhExChk1", label: "Film Camera" },
      { k: "fhExChk2", label: "Lemon Tart" },
      { k: "fhExChk3", label: "Good Company" },
    ];
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#FBF6EE", ...COTTON_GRAIN }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#1C1C18]"
        } ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header
          className={`flex items-end justify-between border-b-2 pb-2 ${
            dark ? "border-[#DFC08A]/70" : "border-[#C26258]"
          }`}
        >
          <div>
            <span
              className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#DFC08A]" : "text-[#C26258]"
              }`}
            >
              THE PICNIC JOURNEY
            </span>
            <h2
              className={`font-serif text-[23px] sm:text-[27px] font-semibold leading-none ${
                dark ? "text-[#F7F4ED]" : "text-[#1E3A5F]"
              }`}
            >
              <InlineText
                value={safeTitle || "Little Adventures"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="Little Adventures"
              />
            </h2>
          </div>
          <span
            className={`text-[8px] font-semibold uppercase tracking-[0.18em] ${
              dark ? "text-[#DCE8F4]" : "text-[#7A5A2A]"
            }`}
          >
            NO. 084
          </span>
        </header>

        <section className="my-2 flex flex-1 flex-col justify-between gap-2">
          <div className="grid flex-1 grid-cols-12 items-stretch gap-2.5">
            <div className="col-span-7 flex flex-col border-2 border-[#C26258] bg-[#FEFCF9] p-1.5 shadow-sm">
              {renderPhotoSlot(0, "flex-1 min-h-[115px] w-full", "bg-[#F3F0E9]")}
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[7px] font-semibold uppercase tracking-wider text-[#C26258]">
                  <InlineText value={extra("fhExS1", "DESTINATION 01 • CEDAR BLUFF")} onCommit={setExtra("fhExS1")} canEdit={canEdit} placeholder="STOP 01" />
                </span>
                <span className="font-hand text-[10px] text-[#1E3A5F]">Afternoon Sun</span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between gap-2">
              <div className="border border-[#DFC08A] bg-[#2B5282] p-2.5 text-[#F7F4ED]">
                <div className="mb-1.5 flex items-center justify-between border-b border-[#DCE8F4]/30 pb-1">
                  <span className="text-[7.5px] font-semibold uppercase tracking-[0.16em] text-[#DFC08A]">
                    EXCURSION TICKET
                  </span>
                  <span className="text-[7px] uppercase text-[#DCE8F4]">CHECKLIST</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {ticketItems.map((it) => {
                    const checked = pg.extras?.[it.k] !== "false";
                    return (
                      <button
                        key={it.k}
                        type="button"
                        onClick={(e) => {
                          if (!canEdit) return;
                          e.stopPropagation();
                          updatePageExtra(pageIndex, it.k, checked ? "false" : "true");
                        }}
                        className={`flex items-center gap-1.5 text-left text-[9.5px] ${
                          checked ? "text-[#F7F4ED]" : "text-[#DCE8F4]/50 line-through"
                        } ${canEdit ? "cursor-pointer" : ""}`}
                      >
                        <span
                          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center border ${
                            checked
                              ? "border-[#DFC08A] bg-[#DFC08A] text-[#182B49]"
                              : "border-[#DCE8F4]/50 bg-transparent text-transparent"
                          }`}
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                        </span>
                        <span className="truncate">{it.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-1 flex-col border border-[#2E5344] bg-[#E6F2E4] p-1">
                {renderPhotoSlot(1, "flex-1 min-h-[58px] w-full", "bg-[#F3F0E9]")}
                <span className="mt-0.5 text-[6.5px] font-semibold uppercase tracking-wider text-[#2E5344]">
                  DESTINATION 02 • WILDFLOWER POINT
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 items-stretch gap-2.5">
            <div className="col-span-4 flex flex-col border border-[#25446B] bg-[#E5F0FA] p-1">
              {renderPhotoSlot(2, "flex-1 min-h-[68px] w-full", "bg-[#F3F0E9]")}
              <span className="mt-0.5 text-[6.5px] font-semibold uppercase tracking-wider text-[#25446B]">
                DESTINATION 03 • TEA OVERLOOK
              </span>
            </div>

            <div className="col-span-8 grid grid-cols-2 gap-2 border border-[#DFC08A] bg-[#FEFCF9] p-2 text-[#1C1C18]">
              {[
                { label: "WHERE WE WENT", val: "Upper Cedar Bluff above the cove.", k: "fhExW0" },
                { label: "WHO CAME ALONG", val: "All five of us & Aunt Clara.", k: "fhExW1" },
                { label: "WHAT WE BROUGHT", val: "Sourdough, olives, strawberries & iced tea.", k: "fhExW2" },
                { label: "THE BEST MOMENT", val: "Watching sailboats cross the bay at dusk.", k: "fhExW3" },
              ].map((w) => (
                <div key={w.k}>
                  <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#C26258]">
                    {w.label}
                  </span>
                  <p className="font-hand text-[10px] leading-snug text-[#393A36]">
                    <InlineText value={extra(w.k, w.val)} onCommit={setExtra(w.k)} canEdit={canEdit} placeholder={w.val} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ==================== 19 · TYPOGRAPHIC STATEMENT FRAME ====================
  if (layout === "fh-statement") {
    const dark = pageIsDark(true);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#1F3D3B" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#1F3D3B]"
        } ${pad}`}
      >
        {showBotanicals && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-[#DFC08A]/75"
          />
        )}

        <header className="relative z-10 flex flex-col items-center pt-1 text-center">
          <span
            className={`text-[7.5px] font-semibold uppercase tracking-[0.2em] ${
              dark ? "text-[#DFC08A]" : "text-[#8E434D]"
            }`}
          >
            THE TYPOGRAPHIC STATEMENT
          </span>
          <h2
            className={`mt-0.5 font-serif text-[23px] sm:text-[27px] font-semibold uppercase leading-none tracking-wider ${
              dark ? "text-[#F7F4ED]" : "text-[#1F3D3B]"
            }`}
          >
            <InlineText
              value={safeTitle || "Our Formula for Happiness"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="Our Formula for Happiness"
            />
          </h2>
          <div className="mt-1.5 h-px w-16 bg-[#DFC08A]" />
        </header>

        <section className="relative z-10 my-2 grid flex-1 grid-cols-12 items-center gap-3 border border-[#DFC08A] bg-[#25446B] p-3 shadow-xl">
          <div className="col-span-8 flex flex-col justify-center gap-1.5 border-r border-[#DFC08A]/55 pr-2.5">
            {[
              { val: "Two cups of laughter.", k: "fhSt0", cls: "text-[#F7F4ED]" },
              { val: "A little kindness.", k: "fhSt1", cls: "italic text-[#FDF1DC]" },
              { val: "Beautiful ordinary moments.", k: "fhSt2", cls: "text-[#DCE8F4]" },
              { val: "Endless love.", k: "fhSt3", cls: "italic text-[#DFC08A]" },
            ].map((l) => (
              <p key={l.k} className={`font-serif text-[16px] sm:text-[19px] font-semibold leading-tight ${l.cls}`}>
                <InlineText value={extra(l.k, l.val)} onCommit={setExtra(l.k)} canEdit={canEdit} placeholder={l.val} />
              </p>
            ))}
          </div>

          <div className="col-span-4 flex h-full flex-col items-center justify-center gap-1">
            <div className="flex w-full flex-1 flex-col border border-[#DFC08A] bg-[#F7F4ED] p-1 shadow-md">
              {renderPhotoSlot(0, "flex-1 min-h-[100px] w-full", "bg-[#F3F0E9]")}
            </div>
            <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#FDF1DC]">
              <InlineText value={extra("fhStCap", "FORTY YEARS TOGETHER")} onCommit={setExtra("fhStCap")} canEdit={canEdit} placeholder="Caption" />
            </span>
          </div>
        </section>

        <section className="relative z-10 border border-[#DFC08A] bg-[#FBF8F1] p-3 text-[#1C1C18]">
          <div className="mb-1.5 flex items-center justify-between border-b border-[#25446B] pb-1">
            <h3 className="font-serif text-[13px] italic text-[#1F3D3B]">
              Our own recipe for happiness.
            </h3>
            <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#C26258]">
              PERSONAL LEDGER
            </span>
          </div>
          <div className="space-y-1.5 font-hand text-[11px] text-[#393A36]">
            <p className="border-b border-[#E5E2DB] pb-0.5">
              <InlineText value={extra("fhStL0", "01. Never rush past a quiet morning when the kettle is singing.")} onCommit={setExtra("fhStL0")} canEdit={canEdit} placeholder="Line 1..." />
            </p>
            <p className="border-b border-[#E5E2DB] pb-0.5">
              <InlineText value={extra("fhStL1", "02. Always keep an extra chair ready at the dining table.")} onCommit={setExtra("fhStL1")} canEdit={canEdit} placeholder="Line 2..." />
            </p>
          </div>
        </section>
      </div>
    );
  }

  // ==================== 20 · ARCHITECTURAL ARCH FINALE ====================
  if (layout === "fh-archfinale") {
    const dark = pageIsDark(true);
    return (
      <div
        style={{ backgroundColor: customPaperBg || "#162642" }}
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${
          dark ? "text-[#F7F4ED]" : "text-[#162642]"
        } ${pad}`}
      >
        {showBotanicals && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-[#DFC08A]/65" />
            <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#DFC08A]" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#DFC08A]" />
          </>
        )}

        <header
          className={`relative z-10 flex items-center justify-between border-b pb-2 ${
            dark ? "border-[#DFC08A]/60" : "border-[#162642]/30"
          }`}
        >
          <div>
            <span
              className={`block text-[7.5px] font-semibold uppercase tracking-[0.18em] ${
                dark ? "text-[#DFC08A]" : "text-[#C26258]"
              }`}
            >
              THE FINAL MEMORY
            </span>
            <h2
              className={`font-serif text-[23px] sm:text-[27px] font-semibold leading-none ${
                dark ? "text-[#F7F4ED]" : "text-[#162642]"
              }`}
            >
              <InlineText
                value={safeTitle || "Forever in Our Frame"}
                onCommit={setTitle}
                canEdit={canEdit}
                placeholder="Forever in Our Frame"
              />
            </h2>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFC08A] bg-[#C26258] font-serif text-[13px] italic text-[#F7F4ED]">
            <InlineText value={extra("fhAfMono", "BL")} onCommit={setExtra("fhAfMono")} canEdit={canEdit} placeholder="BL" />
          </div>
        </header>

        <section className="relative z-10 my-2 flex flex-1 items-center justify-center">
          <div className="flex h-full w-[78%] flex-col rounded-t-full border-2 border-[#DFC08A] bg-[#25446B] p-2 shadow-xl">
            <div className="flex h-full w-full flex-col rounded-t-full border border-[#F7F4ED] bg-[#162642] p-1">
              {renderPhotoSlot(
                0,
                "flex-1 min-h-[140px] w-full rounded-t-full",
                "bg-[#1F3659]"
              )}
            </div>
          </div>
        </section>

        <section className="relative z-10 grid grid-cols-12 items-stretch gap-2.5">
          <div className="col-span-8 grid grid-cols-3 gap-2 border border-[#DFC08A] bg-[#F7F4ED] p-2.5 text-[#1C1C18]">
            {[
              { label: "FAVORITE THING", val: "Turning quiet evenings into stories.", k: "fhAf0" },
              { label: "KEEP FOREVER", val: "Walking up the porch steps at dusk.", k: "fhAf1" },
              { label: "DO NEXT", val: "Travel north by train next autumn.", k: "fhAf2" },
            ].map((c, idx) => (
              <div key={c.k} className={idx > 0 ? "border-l border-[#DFC08A] pl-2" : ""}>
                <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#25446B]">
                  {c.label}
                </span>
                <p className="mt-0.5 font-hand text-[10px] leading-snug text-[#393A36]">
                  <InlineText value={extra(c.k, c.val)} onCommit={setExtra(c.k)} canEdit={canEdit} placeholder={c.val} />
                </p>
              </div>
            ))}
          </div>

          <div className="col-span-4 flex flex-col justify-between border border-dashed border-[#DFC08A] bg-[#25446B] p-2 text-center">
            <span className="text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#DFC08A]">
              FUTURE FRAME
            </span>
            {renderPhotoSlot(
              1,
              "my-1 flex-1 min-h-[54px] w-full border border-dashed border-[#DFC08A]/70",
              "bg-[#162642]"
            )}
            <span className="font-serif text-[9px] italic text-[#FDF1DC]">
              Next chapter
            </span>
          </div>
        </section>

        <footer
          className={`relative z-10 mt-1.5 flex items-center justify-between border-t pt-1 ${
            dark ? "border-[#DFC08A]/50" : "border-[#162642]/30"
          }`}
        >
          <p
            className={`font-serif text-[12px] italic ${
              dark ? "text-[#FDF1DC]" : "text-[#25446B]"
            }`}
          >
            <InlineText
              value={extra("fhAfClose", '"Together, we create the memories that last."')}
              onCommit={setExtra("fhAfClose")}
              canEdit={canEdit}
              placeholder="Closing line..."
            />
          </p>
          <span
            className={`text-[7.5px] font-semibold uppercase tracking-[0.16em] ${
              dark ? "text-[#DFC08A]" : "text-[#7A5A2A]"
            }`}
          >
            CHAPTER {pageNumStr}
          </span>
        </footer>
      </div>
    );
  }

  // ==================== 10 · HOME, ALWAYS (CLOSING LETTER) ====================
  return (
    <div
      style={{ backgroundColor: customPaperBg || "#F7F4ED", ...COTTON_GRAIN }}
      className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${isCustomDark ? "text-[#F7F4ED]" : "text-[#1C1C18]"} ${pad}`}
    >
      <header className="flex items-start justify-between border-b border-[#34453D] pb-2">
        <div>
          <span className="block text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#57441D]">
            THE CLOSING LETTER
          </span>
          <h2 className={`font-serif text-[24px] sm:text-[28px] font-semibold leading-none ${isCustomDark ? "text-[#F7F4ED]" : "text-[#34453D]"}`}>
            <InlineText
              value={safeTitle || "Home, Always"}
              onCommit={setTitle}
              canEdit={canEdit}
              placeholder="Home, Always"
            />
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <span className="block text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#5E5F5A]">
              DATED
            </span>
            <span className="font-hand text-[12px] text-[#34453D]">
              <InlineText
                value={extra("fhHmDate", pg.date || "Autumn 2026")}
                onCommit={setExtra("fhHmDate")}
                canEdit={canEdit}
                placeholder="Date..."
              />
            </span>
          </div>
          {showBotanicals && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9BD8C] bg-[#FEFCF9] p-1 shadow-xs">
              <div className="flex h-full w-full items-center justify-center rounded-full border border-[#34453D]/40 bg-[#E6F2E4] text-[#34453D]">
                <Home className="h-4 w-4" strokeWidth={1.6} />
              </div>
            </div>
          )}
        </div>
      </header>

      <section className="my-2 grid flex-1 grid-cols-12 items-stretch gap-3">
        <div className="col-span-8 flex flex-col border border-[#D9BD8C] bg-[#FEFCF9] p-1.5 shadow-sm">
          {renderPhotoSlot(0, "flex-1 min-h-[145px] w-full", "bg-[#F3F0E9]")}
        </div>

        <div className="col-span-4 flex flex-col justify-between border border-[#34453D] bg-[#E2F5EA] p-2 text-center">
          <span className="text-[6.5px] font-semibold uppercase tracking-[0.16em] text-[#0E1F18]">
            RESERVED FRAME
          </span>
          {renderPhotoSlot(
            1,
            "my-1.5 flex-1 min-h-[100px] w-full border border-dashed border-[#34453D]",
            "bg-[#F7F4ED]"
          )}
          <span className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#0E1F18]">
            NEXT CHAPTER
          </span>
        </div>
      </section>

      <section className="flex flex-col gap-2 border border-[#E5E2DB] bg-[#FEFCF9] p-3 shadow-sm">
        <span className="font-hand text-[14px] text-[#34453D]">
          <InlineText
            value={extra("fhHmDear", "Dearest ones,")}
            onCommit={setExtra("fhHmDear")}
            canEdit={canEdit}
            placeholder="Dearest ones,"
          />
        </span>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "FAVORITE THING", val: "How we always make room at the table.", k: "fhHmL0" },
            { label: "KEEP FOREVER", val: "Late-evening walks after summer rain.", k: "fhHmL1" },
            { label: "DO NEXT", val: "Take the coastal train north in October.", k: "fhHmL2" },
          ].map((col) => (
            <div key={col.k} className="border-t border-[#D9BD8C] pt-1">
              <span className="block text-[6.5px] font-semibold uppercase tracking-[0.14em] text-[#57441D]">
                {col.label}
              </span>
              <p className="mt-0.5 font-hand text-[10.5px] leading-snug text-[#393A36]">
                <InlineText
                  value={extra(col.k, col.val)}
                  onCommit={setExtra(col.k)}
                  canEdit={canEdit}
                  placeholder={col.val}
                />
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#34453D] pt-2">
          <p className="font-serif text-[13px] italic text-[#34453D]">
            <InlineText
              value={extra("fhHmClose", '"Wherever life takes us, home is where we belong."')}
              onCommit={setExtra("fhHmClose")}
              canEdit={canEdit}
              placeholder="Closing quote..."
            />
          </p>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D9BD8C] bg-[#9B4C4D] text-[8px] font-semibold uppercase tracking-wider text-white">
            <InlineText
              value={extra("fhHmSeal", "BL")}
              onCommit={setExtra("fhHmSeal")}
              canEdit={canEdit}
              placeholder="BL"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
