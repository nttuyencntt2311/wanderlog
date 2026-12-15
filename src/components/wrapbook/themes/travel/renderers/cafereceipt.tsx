"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  CAFE_PALETTES,
  CAFE_RECEIPT_LAYOUTS,
  getCafeReceiptLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderCafeReceiptPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    canEdit,
    cover,
    onSelectPage,
    pages,
    photoMap,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const layout = getCafeReceiptLayout(pg, pageIndex);
  const palId = pg.extras?.cafePalette || "coffee";
  const pal = CAFE_PALETTES.find((p) => p.id === palId) || CAFE_PALETTES[0];
  const isKissaten = layout === "kissaten-tasting" || palId === "kissaten";
  const showStain = pg.extras?.cafeShowStain !== "false";
  const showJagged = pg.extras?.cafeShowJagged !== "false";
  const showWashi = pg.extras?.cafeShowWashi !== "false";
  const padCls = isSpreadHalf ? "p-4 sm:p-5" : "p-6";
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const totalStr = String(pages.length).padStart(2, "0");

  const shopName = pg.extras?.cafeShop || (layout === "sunday-triptych" ? "SUNDAY COFFEE" : layout === "phin-saigon" ? "TIỆM CÀ PHÊ VỢT 1975" : layout === "espresso-menu" ? "BAR ROMA · ESPRESSO" : layout === "bakery-kraft" ? "La Petite Boulangerie" : layout === "ephemera-desk" ? "Faifo Roastery & Rooftop" : layout === "roastery-label" ? "TUY HÒA ROASTERY · 250G" : layout === "master-summary" ? "WANDERLOG CAFÉ ARCHIVE" : "TIỆM CÀ PHÊ TÚI MƠ TO");
  const shopSub = pg.extras?.cafeSub || (pg.location ? `${pg.location.toUpperCase()} · EST. 2018` : "HẺM 31 SÀO NAM · ĐÀ LẠT");
  const orderMeta = pg.extras?.cafeMeta || `ORDER #0${pageIndex + 1}48 · ${pg.date || "13/12/2026"}`;
  const item1 = pg.extras?.cafeItem1 || "1x BẠC XỈU NÓNG · 48.000đ";
  const item2 = pg.extras?.cafeItem2 || "1x LATTE KEM MUỐI · 55.000đ";
  const item3 = pg.extras?.cafeItem3 || "1x CROISSANT BƠ · 45.000đ";
  const item4 = pg.extras?.cafeItem4 || "1x TIRAMISU CỔ ĐIỂN · 55.000đ";
  const totalVal = pg.extras?.cafeTotal || (layout === "master-summary" ? "1.804.000đ" : "203.000đ");
  const scoreVal = pg.extras?.cafeScore || "9.2 / 10";
  const quoteVal = pg.extras?.cafeQuote || "“Ngồi bên cửa sổ nhìn thông reo cả buổi sáng không chán.”";

  const jaggedStyle: React.CSSProperties = showJagged
    ? {
        clipPath:
          "polygon(0% 1.2%, 4% 0%, 8% 1.4%, 12% 0%, 16% 1.4%, 20% 0%, 24% 1.4%, 28% 0%, 32% 1.4%, 36% 0%, 40% 1.4%, 44% 0%, 48% 1.4%, 52% 0%, 56% 1.4%, 60% 0%, 64% 1.4%, 68% 0%, 72% 1.4%, 76% 0%, 80% 1.4%, 84% 0%, 88% 1.4%, 92% 0%, 96% 1.4%, 100% 0%, 100% 98.8%, 96% 100%, 92% 98.6%, 88% 100%, 84% 98.6%, 80% 100%, 76% 98.6%, 72% 100%, 68% 98.6%, 64% 100%, 60% 98.6%, 56% 100%, 52% 98.6%, 48% 100%, 44% 98.6%, 40% 100%, 36% 98.6%, 32% 100%, 28% 98.6%, 24% 100%, 20% 98.6%, 16% 100%, 12% 98.6%, 8% 100%, 4% 98.6%, 0% 100%)",
      }
    : {};

  const tornStyle: React.CSSProperties = {
    clipPath:
      "polygon(0% 0%, 100% 0%, 100% 96.5%, 94% 99.2%, 87% 95.8%, 80% 99.4%, 72% 96%, 64% 99.5%, 56% 96.2%, 48% 99%, 40% 95.8%, 32% 99.2%, 24% 96%, 16% 99.4%, 8% 96%, 0% 98.5%)",
  };

  const coffeeStain = showStain ? (
    <div
      className="pointer-events-none absolute -right-3 -top-3 h-14 w-14 rounded-full"
      style={{
        border: "3px solid rgba(139, 71, 38, 0.16)",
        boxShadow: "inset 0 0 8px rgba(139, 71, 38, 0.08)",
      }}
    />
  ) : null;

  const washiStrip = (sage = false) =>
    showWashi ? (
      <div
        className="mx-auto -mt-3.5 mb-1.5 h-3.5 w-14 shadow-xs"
        style={{
          background: sage ? "rgba(203, 228, 191, 0.8)" : "rgba(255, 241, 198, 0.84)",
          borderLeft: "1.5px dashed rgba(130, 102, 74, 0.35)",
          borderRight: "1.5px dashed rgba(130, 102, 74, 0.35)",
          transform: "rotate(-2.5deg)",
        }}
      />
    ) : null;

  const barcodeEl = (
    <svg viewBox="0 0 180 24" className="mx-auto h-6 w-32 opacity-80" fill="currentColor" aria-hidden="true">
      <rect x="2" y="1" width="3" height="22" /><rect x="8" y="1" width="1" height="22" />
      <rect x="12" y="1" width="4" height="22" /><rect x="19" y="1" width="2" height="22" />
      <rect x="25" y="1" width="5" height="22" /><rect x="33" y="1" width="2" height="22" />
      <rect x="39" y="1" width="3" height="22" /><rect x="46" y="1" width="1" height="22" />
      <rect x="51" y="1" width="4" height="22" /><rect x="59" y="1" width="2" height="22" />
      <rect x="65" y="1" width="3" height="22" /><rect x="72" y="1" width="1" height="22" />
      <rect x="77" y="1" width="5" height="22" /><rect x="86" y="1" width="2" height="22" />
      <rect x="92" y="1" width="3" height="22" /><rect x="99" y="1" width="2" height="22" />
      <rect x="105" y="1" width="4" height="22" /><rect x="113" y="1" width="1" height="22" />
      <rect x="118" y="1" width="3" height="22" /><rect x="125" y="1" width="2" height="22" />
      <rect x="131" y="1" width="4" height="22" /><rect x="139" y="1" width="1" height="22" />
      <rect x="144" y="1" width="3" height="22" /><rect x="151" y="1" width="2" height="22" />
      <rect x="157" y="1" width="4" height="22" /><rect x="165" y="1" width="2" height="22" />
      <rect x="171" y="1" width="3" height="22" />
    </svg>
  );

  const renderCafePhoto = (slotIdx: number, cls = "h-28 w-full", round = false) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => {
          e.stopPropagation();
          if (!canEdit) return;
          onSelectPage(pg.id);
          setPhotoTarget({ pageIndex, slotIndex: slotIdx });
          setOpenPopover("photo");
        }}
        className={`group relative overflow-hidden bg-[#EAE2D6] ${round ? "rounded-full" : "rounded-[3px]"} ${cls} ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {photo ? (
          <img
            src={photo.imageUrl}
            alt={photo.caption || `Ảnh quán ${slotIdx + 1}`}
            crossOrigin="anonymous"
            className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} transition duration-300 group-hover:scale-[1.03]`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A7065]">
            <ImagePlus className="h-3.5 w-3.5 opacity-75" />
            <span className="font-mono-meta text-[8px] uppercase">{canEdit ? "Chọn ảnh" : "Chưa có ảnh"}</span>
          </div>
        )}
      </div>
    );
  };

  const receiptCard = (compact = false) => (
    <div
      className="relative bg-gradient-to-b from-[#FCFBF7] via-[#F6F2E8] to-[#F1EBDD] p-4 font-mono-meta text-[10px] text-[#23201D] shadow-md"
      style={{ ...jaggedStyle, transform: compact ? undefined : "rotate(-1deg)" }}
    >
      {coffeeStain}
      <div className="space-y-0.5 border-b border-dashed border-[#8E7B6B] pb-2.5 text-center">
        <InlineText
          value={shopName}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)}
          className="block text-[11.5px] font-bold tracking-wider text-[#23201D]"
        />
        <InlineText
          value={shopSub}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "cafeSub", v)}
          className="block text-[9px] text-[#6C5E53]"
        />
        <InlineText
          value={orderMeta}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "cafeMeta", v)}
          className="block text-[9px] text-[#9D3D26]"
        />
      </div>
      <div className="space-y-1.5 border-b border-dashed border-[#8E7B6B] py-2.5">
        <InlineText value={item1} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem1", v)} className="block" />
        <InlineText value={item2} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem2", v)} className="block" />
        <InlineText value={item3} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem3", v)} className="block opacity-75" />
        {!compact && (
          <InlineText value={item4} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem4", v)} className="block opacity-65" />
        )}
      </div>
      <div className="flex items-center justify-between border-b border-dashed border-[#8E7B6B] py-2 text-[11.5px] font-bold text-[#9D3D26]">
        <span>TỔNG CỘNG</span>
        <InlineText value={totalVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeTotal", v)} />
      </div>
      <div className="space-y-1 pt-2 text-center">
        {barcodeEl}
        <div className="text-[8.5px] tracking-widest text-[#6C5E53]">THANK YOU · GOOD COFFEE</div>
      </div>
    </div>
  );

  const footerBar = (label: string) => (
    <div
      className={`mt-auto flex items-center justify-between border-t border-dashed pt-2 font-mono-meta text-[9px] ${
        isKissaten ? "border-[#3D352E] text-[#A39688]" : "border-[#CBBCA9] text-[#7A6C5E]"
      }`}
    >
      <span>{label}</span>
      <span>TRANG {numStr} / {totalStr}</span>
    </div>
  );

  const surfaceBg = isKissaten ? "#1F1C19" : pal.bg;
  const surfaceInk = isKissaten ? "#EFE8DD" : pal.ink;

  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between gap-3.5 ${padCls}`}
      style={{ backgroundColor: surfaceBg, color: surfaceInk }}
    >
      {layout === "receipt-hero" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-start">
          <div className="sm:col-span-5">{receiptCard(false)}</div>
          <div className="space-y-3.5 sm:col-span-7">
            <div className="rounded-lg border border-[#E5D7C6] bg-white p-3.5 text-[#27221E] shadow-xs">
              <span className="font-mono-meta text-[9px] uppercase tracking-widest text-[#9D3D26]">
                CAFÉ &amp; FOOD JOURNAL · TRANG {numStr}
              </span>
              <InlineText
                value={customTitle || "Một buổi sáng thơm mùi cà phê"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="mt-0.5 block font-editorial text-lg font-semibold italic"
              />
              <InlineText
                value={pg.story || "Lưu lại hương vị, hóa đơn giấy nhiệt và góc cửa sổ gỗ nhìn ra rừng thông."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="mt-1 block text-[11.5px] text-[#6C5E53]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 items-center">
              <div className="rounded-xs bg-white p-2 pb-2.5 text-[#27221E] shadow-sm" style={{ transform: "rotate(1.4deg)" }}>
                {washiStrip(false)}
                {renderCafePhoto(0, "h-32 w-full")}
                <InlineText
                  value={pg.extras?.cafeCap0 || "Góc cửa sổ gỗ · 08:45"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "cafeCap0", v)}
                  className="mt-1.5 block font-handwriting text-[13px]"
                />
              </div>
              <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E] shadow-xs" style={{ transform: "rotate(-1.6deg)" }}>
                <div className="border-b border-dashed border-[#CBB68A] pb-1 font-mono-meta text-[9px] font-bold text-[#9D3D26]">
                  MENU VIẾT TAY
                </div>
                <InlineText
                  value={quoteVal}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)}
                  className="mt-1.5 block font-handwriting text-[14px] leading-snug"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xs bg-white p-2 text-[#27221E] shadow-xs">
              {renderCafePhoto(1, "h-20 w-24 shrink-0")}
              <div className="min-w-0">
                <span className="font-mono-meta text-[8.5px] text-[#4C6544]">CHẶNG TRƯỚC · 06:30</span>
                <InlineText
                  value={pg.extras?.cafeCap1 || "Từ đồi chè về tiệm cà phê"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "cafeCap1", v)}
                  className="block font-editorial text-xs font-semibold italic"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {layout === "sunday-triptych" && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between border-b border-dashed border-[#CBBCA9] pb-2">
            <InlineText
              value={customTitle || "Sunday Coffee & Buổi sáng chậm"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-editorial text-lg font-semibold italic"
            />
            <span className="rounded-full border border-[#E4D4A7] bg-[#FFF6D6] px-2.5 py-0.5 font-mono-meta text-[9.5px] text-[#27221E]">
              BÀN #06
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-start">
            <div className="space-y-2.5 sm:col-span-4">
              <div className="rounded-xs bg-white p-2 text-[#27221E] shadow-sm" style={{ transform: "rotate(-1.5deg)" }}>
                {washiStrip(false)}
                {renderCafePhoto(0, "h-32 w-full")}
                <InlineText
                  value={pg.extras?.cafeCap0 || "1. Morning Latte Art"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "cafeCap0", v)}
                  className="mt-1 block font-handwriting text-[13px]"
                />
              </div>
              <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-2.5 text-[#27221E]">
                <div className="font-mono-meta text-[8.5px] font-bold text-[#9D3D26]">★ MÓN YÊU THÍCH</div>
                <InlineText value={item1} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem1", v)} className="mt-1 block font-handwriting text-[13.5px]" />
                <InlineText value={item3} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem3", v)} className="block font-handwriting text-[13.5px]" />
              </div>
            </div>
            <div className="sm:col-span-4">{receiptCard(true)}</div>
            <div className="space-y-2.5 sm:col-span-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs">{renderCafePhoto(1, "h-20 w-full")}</div>
                <div className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs">{renderCafePhoto(2, "h-20 w-full")}</div>
              </div>
              <div className="rounded-md border border-[#E5D7C6] bg-white p-2.5 text-[#27221E]">
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-[8.5px] font-bold text-[#9D3D26]">TASTING NOTES</span>
                  <InlineText value={scoreVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeScore", v)} className="rounded-full bg-[#9D3D26] px-1.5 py-0.5 font-mono-meta text-[8.5px] text-white" />
                </div>
                <InlineText value={pg.story || "Mượt, béo nhẹ vị caramel và socola."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block font-editorial text-[11px] italic text-[#6C5E53]" />
              </div>
              <div className="flex items-center justify-between rounded-md border border-[#C9D9C1] bg-[#EDF3E9] px-2.5 py-2 text-[#243020]">
                <span className="font-mono-meta text-[9px] font-bold">LOYALTY 4/6</span>
                <span className="text-xs">☕☕☕☕</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {layout === "espresso-menu" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-start">
          <div className="space-y-3 sm:col-span-7">
            <div className="relative rounded-lg border border-[#C9D9C1] bg-[#EDF3E9] p-3.5 text-[#243020]">
              {washiStrip(true)}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono-meta text-[9px] uppercase tracking-widest text-[#4C6544]">ITALIAN ESPRESSO BAR</span>
                  <InlineText value={customTitle || "Góc Espresso bên hồ sương"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="mt-0.5 block font-editorial text-lg font-semibold italic" />
                </div>
                <span className="rounded bg-[#9D3D26] px-2 py-1 font-mono-meta text-[10px] font-bold text-white">BÀN 07</span>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-5 rounded-full bg-white p-2 text-center text-[#27221E] shadow-sm">
                {renderCafePhoto(0, "mx-auto h-24 w-24", true)}
                <InlineText value={pg.extras?.cafeCap0 || "Cappuccino"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeCap0", v)} className="mt-1 block font-handwriting text-[12px]" />
              </div>
              <div className="col-span-7 bg-white p-2 pb-4 text-[#27221E] shadow-sm" style={tornStyle}>
                {renderCafePhoto(1, "h-28 w-full")}
                <InlineText value={pg.extras?.cafeCap1 || "View hồ sớm 07:15"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeCap1", v)} className="mt-1 block font-handwriting text-[12.5px]" />
              </div>
            </div>
          </div>
          <div className="relative space-y-3 rounded-sm border-2 border-[#D4C3AE] bg-white p-4 text-[#27221E] shadow-sm sm:col-span-5" style={{ transform: "rotate(1deg)" }}>
            {coffeeStain}
            <div className="border-b-2 border-[#9B8A79] pb-2 text-center">
              <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="block font-mono-meta text-[9.5px] tracking-widest text-[#4C6544]" />
              <div className="font-editorial text-base font-semibold italic">Thực đơn Quán Sáng</div>
            </div>
            <div className="space-y-1.5 font-handwriting text-[14.5px]">
              <InlineText value={item1} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem1", v)} className="block border-b border-dashed border-[#DFD2C1] pb-1" />
              <InlineText value={item2} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem2", v)} className="block border-b border-dashed border-[#DFD2C1] pb-1 font-semibold text-[#9D3D26]" />
              <InlineText value={item3} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem3", v)} className="block border-b border-dashed border-[#DFD2C1] pb-1" />
              <InlineText value={item4} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem4", v)} className="block" />
            </div>
            <div className="rounded-xs border border-dashed border-[#CBB68A] bg-[#FFF6D6] p-2.5 text-center font-editorial text-[11px] italic">
              <InlineText value={quoteVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)} />
            </div>
          </div>
        </div>
      )}

      {layout === "kissaten-tasting" && (
        <div className="space-y-3.5">
          <div className="flex items-end justify-between border-b border-[#3D352E] pb-2">
            <div>
              <span className="font-mono-meta text-[9px] uppercase tracking-widest text-[#E08A68]">JAPANESE KISSATEN · V60</span>
              <InlineText value={customTitle || "Tĩnh lặng bên phễu V60"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg font-semibold italic text-[#FAF5EC]" />
            </div>
            <span className="rounded-full border border-[#4A4139] bg-[#2E2924] px-2.5 py-0.5 font-mono-meta text-[9px] text-[#E08A68]">1.650M</span>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 items-start">
            <div className="space-y-2.5 sm:col-span-5">
              <div className="rounded-xs bg-white p-2 text-[#27221E] shadow-md" style={{ transform: "rotate(-1.2deg)" }}>
                {renderCafePhoto(0, "h-36 w-full")}
                <InlineText value={pg.extras?.cafeCap0 || "Chiết xuất 92°C · 2p45s"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeCap0", v)} className="mt-1.5 block font-handwriting text-[13px]" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xs bg-white p-1.5">{renderCafePhoto(1, "h-20 w-full")}</div>
                <div className="rounded-xs bg-white p-1.5">{renderCafePhoto(2, "h-20 w-full")}</div>
              </div>
            </div>
            <div className="space-y-3 rounded-sm bg-white p-4 text-[#27221E] shadow-md sm:col-span-7">
              <div className="flex items-center justify-between border-b border-dashed border-[#B7A695] pb-2">
                <div>
                  <div className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">COFFEE TASTING JOURNAL</div>
                  <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="font-editorial text-sm font-semibold italic" />
                </div>
                <InlineText value={scoreVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeScore", v)} className="rounded-full bg-[#9D3D26] px-2 py-0.5 font-mono-meta text-[10px] font-bold text-white" />
              </div>
              <div className="flex items-center gap-3 rounded bg-[#FFF6D6]/80 p-2.5 border border-[#E5D5AA]">
                <svg viewBox="0 0 100 100" className="h-14 w-14 shrink-0" aria-hidden="true">
                  <circle cx="50" cy="50" r="44" fill="#FAF8F5" stroke="#9D3D26" strokeWidth="2" />
                  <path d="M50 50 L50 6 A44 44 0 0 1 94 50 Z" fill="#C2593F" fillOpacity="0.28" />
                  <path d="M50 50 L94 50 A44 44 0 0 1 50 94 Z" fill="#4C6544" fillOpacity="0.28" />
                  <path d="M50 50 L50 94 A44 44 0 0 1 6 50 Z" fill="#EADBC8" fillOpacity="0.72" />
                  <circle cx="50" cy="50" r="14" fill="#FAF8F5" stroke="#8A726C" strokeWidth="1.5" />
                  <text x="50" y="53" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#1B1C1A">V60</text>
                </svg>
                <div className="font-mono-meta text-[9.5px]">
                  <div className="font-bold text-[#9D3D26]">FLAVOR WHEEL</div>
                  <div className="text-[#5E5247]">Floral · Jasmine · Citrus · Honey</div>
                </div>
              </div>
              <InlineText value={pg.story || "Nghe đĩa than jazz nhẹ trong quán gỗ tối, từng giọt V60 rơi chậm thật êm."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-editorial text-[11.5px] italic text-[#5E5247]" />
            </div>
          </div>
        </div>
      )}

      {layout === "bakery-kraft" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-start">
          <div className="space-y-3 rounded-sm border border-dashed border-[#B99E7E] bg-[#EFE2CE] p-4 text-[#2A221B] shadow-sm sm:col-span-5" style={{ transform: "rotate(-1deg)" }}>
            {washiStrip(true)}
            <div className="border-b-2 border-dashed border-[#B29779] pb-2 text-center">
              <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="block font-editorial text-base font-semibold italic" />
              <span className="font-mono-meta text-[9px] text-[#6C5E53]">FRESHLY BAKED · 06:00 AM</span>
            </div>
            <div className="rounded-xs border border-[#E4D4A7] bg-[#FFF6D6] p-2.5">
              <div className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">TRONG TÚI GIẤY HÔM NAY</div>
              <InlineText value={item1} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem1", v)} className="mt-1 block font-handwriting text-[13.5px]" />
              <InlineText value={item2} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem2", v)} className="block font-handwriting text-[13.5px]" />
              <InlineText value={item3} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem3", v)} className="block font-handwriting text-[13.5px]" />
            </div>
            <InlineText value={pg.story || "Bánh còn ấm tay, vỏ giòn tan ngay khi cắn."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block rounded-xs bg-[#FAF6EE]/85 p-2 text-[11px] text-[#5E5247]" />
          </div>
          <div className="space-y-3 sm:col-span-7">
            <div className="grid grid-cols-2 gap-2.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs" style={{ transform: `rotate(${i % 2 === 0 ? 1.2 : -1.2}deg)` }}>
                  {renderCafePhoto(i, "h-28 w-full")}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-md border border-[#E4D4A7] bg-[#FFF6D6] px-3 py-2 text-[#27221E]">
              <InlineText value={quoteVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)} className="font-editorial text-[11.5px] italic" />
              <InlineText value={scoreVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeScore", v)} className="ml-2 shrink-0 rounded-full bg-[#9D3D26] px-2 py-0.5 font-mono-meta text-[9.5px] text-white" />
            </div>
          </div>
        </div>
      )}

      {layout === "phin-saigon" && (
        <div className="space-y-3.5">
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs" style={{ transform: `rotate(${i === 1 ? 1 : -1}deg)` }}>
                {renderCafePhoto(i, "h-24 w-full")}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 items-start">
            <div className="sm:col-span-5">{receiptCard(true)}</div>
            <div className="space-y-3 sm:col-span-7">
              <div className="rounded-md bg-[#221E1B] p-3.5 text-[#EFE9DF] shadow-sm">
                <div className="border-b border-[#3F3832] pb-1.5 font-mono-meta text-[9.5px] text-[#E08A68]">BẢNG MENU PHIN CỔ ĐIỂN</div>
                <div className="mt-2 grid grid-cols-2 gap-1.5 font-handwriting text-[14px]">
                  <span>• Phin đen đá · 30k</span>
                  <span>• Phin sữa đá · 35k</span>
                  <span>• Cà phê trứng · 50k</span>
                  <span>• Cacao nóng · 40k</span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E]">
                <InlineText value={pg.story || "Đậm vị socola đắng, hậu ngọt sữa đặc đầu hẻm sớm."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="text-[11px]" />
                <span className="shrink-0 rounded border border-[#C5B29A] bg-[#FAF6EE] px-2 py-1 text-center font-mono-meta text-[9px] font-bold text-[#9D3D26]">6/6 DẤU</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {layout === "ephemera-desk" && (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 items-start">
          <div className="space-y-3 sm:col-span-4">
            <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E]">
              <span className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">PHỐ CỔ HỘI AN</span>
              <InlineText value={customTitle || "Bộ sưu tập thẻ quán"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="mt-0.5 block font-editorial text-base font-semibold italic" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-full bg-white p-1.5 shadow-xs">{renderCafePhoto(0, "mx-auto h-16 w-16", true)}</div>
              <div className="rounded-full bg-white p-1.5 shadow-xs">{renderCafePhoto(1, "mx-auto h-16 w-16", true)}</div>
            </div>
          </div>
          <div className="space-y-2.5 sm:col-span-4">
            <div className="relative rounded-sm border-2 border-[#A6927E] bg-white p-3 text-[#27221E] shadow-xs" style={{ transform: "rotate(-1.2deg)" }}>
              {coffeeStain}
              <div className="font-mono-meta text-[8.5px] text-[#9D3D26]">DANH THIẾP QUÁN</div>
              <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="mt-0.5 block font-editorial text-sm font-semibold italic" />
              <InlineText value={shopSub} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeSub", v)} className="block font-mono-meta text-[9px] text-[#6C5E53]" />
            </div>
            <div className="rounded-md border border-[#C9D9C1] bg-[#EDF3E9] p-2.5 text-[#243020]">
              <div className="font-mono-meta text-[9px] font-bold">THẺ TÍCH ĐIỂM · 5/6</div>
              <div className="mt-1.5 grid grid-cols-3 gap-1 text-center font-mono-meta text-[8.5px]">
                <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                <span className="rounded border border-dashed border-[#9D3D26] bg-[#FFF6D6] py-1 font-bold">FREE</span>
              </div>
            </div>
            <div className="rounded border-2 border-dashed border-[#9D3D26] bg-[#FCECE9] p-2.5 text-[#27221E]">
              <div className="font-mono-meta text-[8.5px] font-bold text-[#9D3D26]">COUPON ƯU ĐÃI</div>
              <InlineText value={quoteVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)} className="block font-handwriting text-[13.5px]" />
            </div>
          </div>
          <div className="space-y-2.5 sm:col-span-4">
            <div className="rounded-xs bg-white p-2 text-[#27221E] shadow-sm" style={{ transform: "rotate(1.4deg)" }}>
              {renderCafePhoto(2, "h-36 w-full")}
            </div>
            <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-2.5 text-[#27221E]">
              <InlineText value={pg.story || "Mát lạnh vị chanh sả và hoa cúc."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-[11px] italic" />
            </div>
          </div>
        </div>
      )}

      {layout === "napkin-rainy" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-start">
          <div className="space-y-2.5 sm:col-span-7">
            <InlineText value={customTitle || "Chiều mưa & Khăn giấy ghi chú"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg font-semibold italic" />
            <div className="grid grid-cols-2 gap-2.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs" style={{ transform: `rotate(${i % 2 === 0 ? -1.2 : 1.2}deg)` }}>
                  {renderCafePhoto(i, "h-28 w-full")}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-3 sm:col-span-5">
            <div className="relative bg-white p-4 pb-6 text-[#27221E] shadow-sm" style={{ ...tornStyle, transform: "rotate(1.2deg)" }}>
              {coffeeStain}
              <div className="border-b border-dashed border-[#B7A695] pb-1.5 font-mono-meta text-[9px] font-bold text-[#9D3D26]">
                KHĂN GIẤY GHI CHÚ · BÀN #09
              </div>
              <InlineText value={pg.story || "Mưa kéo dài từ 2 giờ chiều. Quán bật nhạc cổ điển rất khẽ, viết vội vài dòng lên khăn giấy."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-2 block font-handwriting text-[15px] leading-relaxed" />
            </div>
            <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E]">
              <div className="font-mono-meta text-[8.5px] font-bold text-[#9D3D26]">BOOKMARK KẸP SÁCH</div>
              <InlineText value={quoteVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)} className="mt-0.5 block font-editorial text-[11.5px] italic" />
            </div>
          </div>
        </div>
      )}

      {layout === "roastery-label" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-lg border border-[#C8D9E8] bg-[#EDF4FA] px-3.5 py-2.5 text-[#1E2B3A]">
            <InlineText value={customTitle || "Xưởng rang & Nhãn gói hạt 250g"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="font-editorial text-base font-semibold italic" />
            <span className="font-mono-meta text-[9px] text-[#32589C]">COLD BREW 18H</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-start">
            <div className="grid grid-cols-2 gap-2 sm:col-span-5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="rounded-xs bg-white p-1.5 shadow-xs">{renderCafePhoto(i, "h-24 w-full")}</div>
              ))}
            </div>
            <div className="space-y-2.5 rounded-sm border-2 border-[#32589C] bg-white p-3.5 text-[#27221E] shadow-xs sm:col-span-7">
              <div className="border-b-2 border-[#32589C] pb-2 text-center">
                <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="block font-mono-meta text-[9px] tracking-widest text-[#32589C]" />
                <div className="font-editorial text-base font-semibold italic">Ethiopia Guji Natural</div>
              </div>
              <div className="space-y-1 font-mono-meta text-[9.5px]">
                <div className="flex justify-between border-b border-dashed border-[#D6DCE2] pb-0.5"><span>PROCESS</span><span className="font-bold">NATURAL</span></div>
                <div className="flex justify-between border-b border-dashed border-[#D6DCE2] pb-0.5"><span>ROAST</span><span className="font-bold">LIGHT-MED</span></div>
                <div className="flex justify-between"><span>COLD BREW</span><span className="font-bold">1:15 · 18H</span></div>
              </div>
              <InlineText value={pg.story || "Dâu rừng chín, hoa cam trắng và hậu vị siro ngọt thanh."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block rounded-xs bg-[#FFF6D6] p-2 font-editorial text-[11px] italic" />
            </div>
          </div>
        </div>
      )}

      {layout === "master-summary" && (
        <div className="space-y-3">
          <div className="rounded-lg border border-[#E5D7C6] bg-white p-3 text-center text-[#27221E]">
            <span className="font-mono-meta text-[9px] uppercase tracking-widest text-[#9D3D26]">TỔNG KẾT HÀNH TRÌNH CÀ PHÊ</span>
            <InlineText value={customTitle || "10 Hóa đơn · 10 Hương vị đáng nhớ"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg font-semibold italic" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-start">
            <div className="grid grid-cols-2 gap-2 sm:col-span-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="rounded-xs bg-white p-1.5 shadow-xs">{renderCafePhoto(i, "h-20 w-full")}</div>
              ))}
            </div>
            <div className="sm:col-span-4">{receiptCard(false)}</div>
            <div className="space-y-2.5 sm:col-span-4">
              <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E]">
                <div className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">TOP 3 MÓN YÊU THÍCH</div>
                <div className="mt-1 space-y-0.5 font-handwriting text-[13.5px]">
                  <div>1. V60 Cầu Đất (9.4/10)</div>
                  <div>2. Cappuccino Roma (9.2/10)</div>
                  <div>3. Butter Croissant (9.1/10)</div>
                </div>
              </div>
              <div className="rounded-md border border-[#C9D9C1] bg-[#EDF3E9] p-2.5 text-[#243020]">
                <div className="font-mono-meta text-[9px] font-bold text-[#4C6544]">LOYALTY 10/10 HOÀN TẤT</div>
                <InlineText value={pg.story || "Đã lưu trọn 10 quán cà phê đáng nhớ."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-0.5 block text-[10.5px]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {footerBar(`CAFÉ RECEIPT · ${CAFE_RECEIPT_LAYOUTS.find((l) => l.id === layout)?.name.toUpperCase() || "ARCHIVE"}`)}
    </div>
  );
}
