"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  PANTONE_THEMES,
  getPantoneLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderPantonePageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    canEdit,
    cover,
    onSelectPage,
    photoMap,
    setOpenPopover,
    setPhotoTarget,
    showToast,
    updatePageAt,
    updatePageExtra,
  } = ctx;
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const layout = getPantoneLayout(pg, pageIndex);
  const themeId = pg.extras?.pantoneTheme || "dalat";
  const theme = PANTONE_THEMES.find((t) => t.id === themeId) || PANTONE_THEMES[0];
  const sw = theme.swatches;
  const isDarkPage = layout === "coastal-basalt";
  const showEyedropper = pg.extras?.pantoneShowEyedropper !== "false";
  const showCropMarks = pg.extras?.pantoneShowCropMarks !== "false";
  const showTracing = pg.extras?.pantoneShowTracing !== "false";
  const showMaterials = pg.extras?.pantoneShowMaterials !== "false";
  const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-8";
  const numStr = String(pageIndex + 1).padStart(2, "0");

  const bgHex = isDarkPage ? "#1C1B1A" : theme.bg;
  const inkHex = isDarkPage ? "#FAF8F5" : theme.ink;
  const mutedHex = isDarkPage ? "#A6A199" : "#6F6A63";
  const borderCls = isDarkPage ? "border-white/14" : "border-black/10";
  const cardBg = isDarkPage ? "#262422" : "#FFFFFF";

  const copyHex = (hex: string, name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    showToast(`Đã sao chép ${name} (${hex})`);
  };

  const renderPantonePhoto = (slotIdx: number, cls = "h-40 w-full") => {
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
        className={`group relative overflow-hidden bg-[#EAE6DF] ${cls} ${canEdit ? "cursor-pointer" : ""}`}
      >
        {photo ? (
          <img
            src={photo.imageUrl}
            alt={photo.caption || `Color plate ${slotIdx + 1}`}
            crossOrigin="anonymous"
            className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} transition duration-500 group-hover:scale-[1.03]`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A756E]">
            <ImagePlus className="h-3.5 w-3.5 opacity-75" />
            <span className="font-mono-meta text-[8px] uppercase">{canEdit ? "Chọn ảnh" : "Chưa có ảnh"}</span>
          </div>
        )}
      </div>
    );
  };

  const renderHexChip = (hex: string, name: string, extraCls = "") => (
    <button
      type="button"
      onClick={(e) => copyHex(hex, name, e)}
      title={`Sao chép ${hex}`}
      className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono-meta text-[8.5px] transition hover:opacity-80 cursor-pointer ${extraCls}`}
    >
      {hex}
    </button>
  );

  const cropMarks = showCropMarks ? (
    <>
      <span className="pointer-events-none absolute left-2 top-2 font-mono-meta text-[10px] opacity-30">+</span>
      <span className="pointer-events-none absolute right-2 top-2 font-mono-meta text-[10px] opacity-30">+</span>
      <span className="pointer-events-none absolute bottom-2 left-2 font-mono-meta text-[10px] opacity-30">+</span>
      <span className="pointer-events-none absolute bottom-2 right-2 font-mono-meta text-[10px] opacity-30">+</span>
    </>
  ) : null;

  const headerStrip = (sub: string, rightLabel: string) => (
    <div className={`flex items-end justify-between border-b pb-2 ${borderCls}`}>
      <div className="min-w-0">
        <div className="font-mono-meta text-[8.5px] uppercase tracking-[0.16em]" style={{ color: theme.accent }}>
          {sub}
        </div>
        <InlineText
          value={customTitle || "Bảng Màu Cảm Hứng Chuyến Đi"}
          canEdit={canEdit}
          onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
          className="mt-0.5 block font-editorial text-lg font-medium italic leading-tight"
        />
      </div>
      <div className="shrink-0 font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: mutedHex }}>
        {rightLabel}
      </div>
    </div>
  );

  const footerStrip = (
    <div className={`flex items-center justify-between border-t pt-2 font-mono-meta text-[8.5px] uppercase tracking-[0.14em] ${borderCls}`} style={{ color: mutedHex }}>
      <span>TRAVEL COLOR ARCHIVE · CLICK HEX ĐỂ SAO CHÉP</span>
      <span>TRANG {numStr}</span>
    </div>
  );

  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between gap-3.5 ${padCls}`}
      style={{ backgroundColor: bgHex, color: inkHex }}
    >
      {cropMarks}

      {layout === "pantone-hero" && (
        <>
          {headerStrip(`PANTONE TRAVEL PALETTE · ${numStr}`, "5 SẮC ĐỘ CHỦ ĐẠO")}
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-5 flex flex-col justify-between rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
              {renderPantonePhoto(0, "h-44 w-full")}
              <div className="mt-2 rounded-sm p-2.5" style={{ backgroundColor: sw[0].hex, color: sw[0].lightText ? "#FFF" : "#1C1B1A" }}>
                <div className="font-mono-meta text-[8px] opacity-80">INSPIRED · {sw[0].code}</div>
                <div className="mt-0.5 flex items-center justify-between">
                  <span className="text-xs font-semibold">{sw[0].name}</span>
                  {renderHexChip(sw[0].hex, sw[0].name, "bg-black/15 text-current")}
                </div>
              </div>
            </div>

            <div className="col-span-4 flex flex-col gap-2.5">
              <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                <div className="h-24 w-full rounded-[2px] p-2 flex flex-col justify-end" style={{ backgroundColor: sw[1].hex, color: sw[1].lightText ? "#FFF" : "#1C1B1A" }}>
                  <span className="font-mono-meta text-[7.5px] opacity-80">{sw[1].code}</span>
                  <span className="text-[11px] font-semibold leading-tight">{sw[1].name}</span>
                  {renderHexChip(sw[1].hex, sw[1].name, "mt-0.5 px-0 text-current opacity-85")}
                </div>
                <div className="mt-2">{renderPantonePhoto(1, "h-24 w-full")}</div>
              </div>
            </div>

            <div className="col-span-3 flex flex-col gap-2.5">
              <div className="rounded-sm border p-1.5 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                <div className="h-14 w-full rounded-[2px]" style={{ backgroundColor: sw[2].hex }} />
                <div className="mt-1.5 flex flex-col">
                  <span className="text-[10px] font-semibold truncate">{sw[2].name}</span>
                  {renderHexChip(sw[2].hex, sw[2].name, "px-0 text-[#6F6A63]")}
                </div>
              </div>
              {showMaterials && (
                <div className="flex-1 rounded-sm p-2.5 flex flex-col justify-between" style={{ backgroundColor: sw[3].hex, color: "#2A2725" }}>
                  <span className="font-mono-meta text-[7.5px] uppercase tracking-wider opacity-75">MATERIAL · LINEN</span>
                  <InlineText value={pg.extras?.pantoneMat || "Vải lanh thô & giấy kraft tự nhiên."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "pantoneMat", v)} className="text-[10.5px] leading-snug" />
                  {renderHexChip(sw[3].hex, sw[3].name, "px-0 opacity-75")}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-6 rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
              {renderPantonePhoto(2, "h-24 w-full")}
              <div className="mt-1.5 flex items-center justify-between rounded-sm px-2 py-1" style={{ backgroundColor: sw[4].hex, color: "#2A2725" }}>
                <span className="text-[10px] font-semibold">{sw[4].name}</span>
                {renderHexChip(sw[4].hex, sw[4].name, "px-0")}
              </div>
            </div>
            <div className="col-span-6 flex flex-col justify-between rounded-sm bg-[#1C1B1A] p-3 text-[#FAF8F5]">
              <span className="font-mono-meta text-[8px] uppercase tracking-widest text-[#D79647]">FIELD OBSERVATION</span>
              <InlineText value={pg.story || "“Mỗi chuyến đi đều có một bảng màu riêng lưu giữ cảm xúc ánh sáng.”"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic leading-relaxed" />
              <span className="font-mono-meta text-[8px] opacity-60">CHARCOAL · #1C1B1A</span>
            </div>
          </div>
          {footerStrip}
        </>
      )}

      {layout === "highland-tonal" && (
        <>
          {headerStrip(`TRAVEL COLOR STUDY / ${numStr}`, pg.location ? pg.location.toUpperCase() : "SAMPLED · 06:10 AM")}
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-7 flex flex-col gap-3">
              <div className="relative rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                <div className="relative">
                  {renderPantonePhoto(0, "h-52 w-full")}
                  {showEyedropper && (
                    <svg viewBox="0 0 260 160" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                      <line x1="78" y1="96" x2="188" y2="122" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="3 3" />
                      <circle cx="78" cy="96" r="5" fill={sw[1].hex} stroke="#FFFFFF" strokeWidth="2" />
                      <line x1="172" y1="48" x2="245" y2="48" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="3 3" />
                      <circle cx="172" cy="48" r="5" fill={sw[4].hex} stroke="#1C1B1A" strokeWidth="1.8" />
                    </svg>
                  )}
                </div>
                <div className="mt-1.5 flex justify-between font-mono-meta text-[8px]" style={{ color: mutedHex }}>
                  <span>FIG 01 · SAMPLED POINTS</span>
                  <span>2 EXTRACTS</span>
                </div>
              </div>
              <div className="rounded-sm border p-2.5 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                <div className="mb-1.5 flex justify-between font-mono-meta text-[8px]" style={{ color: mutedHex }}>
                  <span>TONAL GRADATION</span>
                  <span>4 SHADES</span>
                </div>
                <div className="grid h-12 grid-cols-4 overflow-hidden rounded-[2px]">
                  {[sw[1], sw[0], sw[3], sw[4]].map((c, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => copyHex(c.hex, c.name, e)}
                      className="flex items-end p-1 font-mono-meta text-[7.5px] cursor-pointer"
                      style={{ backgroundColor: c.hex, color: c.lightText ? "#FFF" : "#1C1B1A" }}
                    >
                      {c.hex}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="grid grid-cols-2 gap-2">
                {[sw[1], sw[4]].map((c, i) => (
                  <div key={i} className="rounded-sm border p-1.5 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                    <div className="h-16 w-full rounded-[2px]" style={{ backgroundColor: c.hex }} />
                    <div className="mt-1 truncate text-[9.5px] font-semibold">{c.name}</div>
                    {renderHexChip(c.hex, c.name, "px-0 text-[#6F6A63]")}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {showMaterials && (
                  <div className="flex flex-col justify-between rounded-sm p-2" style={{ backgroundColor: sw[3].hex, color: "#2A2725" }}>
                    <span className="font-mono-meta text-[7.5px] opacity-70">MAT.01</span>
                    <span className="font-editorial text-xs italic">Vải lanh thô</span>
                  </div>
                )}
                <div className={`${showMaterials ? "" : "col-span-2"} rounded-sm border p-1 shadow-sm`} style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(1, "h-24 w-full")}
                </div>
              </div>
              <div className={`flex-1 rounded-sm p-2.5 ${showTracing ? "border border-dashed bg-white/75 backdrop-blur-xs" : "border"}`} style={{ borderColor: "rgba(0,0,0,0.18)" }}>
                <div className="font-mono-meta text-[7.5px] uppercase tracking-wider" style={{ color: mutedHex }}>FIELD NOTE · GIẤY CAN MỜ</div>
                <InlineText value={pg.story || "“Sắc xanh trầm cân bằng hoàn hảo với lớp sương trắng và vải lanh thô.”"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block text-[11px] leading-relaxed" />
              </div>
            </div>
          </div>
          {footerStrip}
        </>
      )}

      {layout === "circular-mist" && (
        <>
          {headerStrip(`CIRCULAR COLOR EXTRACT · ${numStr}`, "MORNING MIST")}
          <div className="flex flex-1 flex-col justify-between gap-3">
            <div className="rounded-sm border p-2.5 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
              {renderPantonePhoto(0, "h-52 w-full")}
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {sw.slice(0, 4).map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => copyHex(c.hex, c.name, e)}
                  className="flex flex-col items-center gap-1.5 rounded-sm border p-2.5 transition hover:scale-[1.02] cursor-pointer"
                  style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}
                >
                  <span className="h-12 w-12 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: c.hex }} />
                  <span className="text-[10px] font-semibold truncate max-w-full">{c.name}</span>
                  <span className="font-mono-meta text-[8px]" style={{ color: mutedHex }}>{c.hex}</span>
                </button>
              ))}
            </div>
            <div className={`rounded-sm p-3 ${showTracing ? "border border-dashed bg-white/75" : "border"}`} style={{ borderColor: "rgba(0,0,0,0.15)" }}>
              <InlineText value={pg.story || "Bốn sắc độ sương sớm nhẹ nhàng nối tiếp từ mặt hồ đến rừng thông phía xa."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic leading-relaxed" />
            </div>
          </div>
          {footerStrip}
        </>
      )}

      {layout === "cafe-materials" && (
        <>
          {headerStrip(`MATERIAL & ROAST PALETTE · ${numStr}`, "TACTILE STUDY")}
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-6 flex flex-col gap-2.5">
              <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(0, "h-44 w-full")}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[sw[0], sw[3]].map((c, idx) => (
                  <div key={idx} className="rounded-sm p-2.5 cursor-pointer" onClick={(e) => copyHex(c.hex, c.name, e)} style={{ backgroundColor: c.hex, color: c.lightText ? "#FFF" : "#1C1B1A" }}>
                    <div className="font-mono-meta text-[7.5px] opacity-80">{c.code}</div>
                    <div className="mt-1 text-[10.5px] font-semibold">{c.name}</div>
                    <div className="font-mono-meta text-[8px] opacity-85">{c.hex}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-6 flex flex-col gap-2.5">
              {showMaterials && (
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-sm border p-2.5" style={{ backgroundColor: "#EADBC8", borderColor: "rgba(0,0,0,0.08)", color: "#2A2725" }}>
                    <div className="font-mono-meta text-[7.5px] opacity-70">SWATCH A</div>
                    <div className="mt-2 font-editorial text-xs italic">Giấy Kraft 180gsm</div>
                  </div>
                  <div className="rounded-sm border p-2.5" style={{ backgroundColor: "#DFD7CC", borderColor: "rgba(0,0,0,0.08)", color: "#2A2725" }}>
                    <div className="font-mono-meta text-[7.5px] opacity-70">SWATCH B</div>
                    <div className="mt-2 font-editorial text-xs italic">Vải lanh mộc</div>
                  </div>
                </div>
              )}
              <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(1, "h-36 w-full")}
              </div>
              <InlineText value={pg.story || "Hương cà phê rang đậm hòa cùng tông gỗ ấm và bề mặt giấy thủ công."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="text-[11px] leading-relaxed" />
            </div>
          </div>
          {footerStrip}
        </>
      )}

      {layout === "terracotta-arch" && (
        <>
          {headerStrip(`ARCHITECTURAL PIGMENT · ${numStr}`, "HERITAGE STUDY")}
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-4 flex flex-col gap-2">
              {sw.slice(0, 4).map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => copyHex(c.hex, c.name, e)}
                  className="flex flex-1 flex-col justify-between rounded-sm border p-2 text-left shadow-xs cursor-pointer"
                  style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}
                >
                  <div className="h-8 w-full rounded-[2px]" style={{ backgroundColor: c.hex }} />
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[9.5px] font-semibold truncate">{c.name}</span>
                    <span className="font-mono-meta text-[8px]" style={{ color: mutedHex }}>{c.hex}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="col-span-8 flex flex-col gap-2.5">
              <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(0, "h-56 w-full")}
              </div>
              <div className="flex-1 rounded-sm border p-3" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                <div className="font-mono-meta text-[8px] uppercase tracking-wider" style={{ color: theme.accent }}>PIGMENT NOTES</div>
                <InlineText value={pg.story || "Mái ngói nung và tường vàng nắng tạo nên bảng màu di sản đặc trưng của phố núi."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block text-[11px] leading-relaxed" />
              </div>
            </div>
          </div>
          {footerStrip}
        </>
      )}

      {layout === "botanical-sun" && (
        <>
          {headerStrip(`BOTANICAL SPECTRUM · ${numStr}`, "NATURAL LIGHT")}
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-6 space-y-2">
              <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(0, "h-44 w-full")}
              </div>
              <div className="flex h-16 overflow-hidden rounded-sm">
                {sw.map((c, i) => (
                  <button key={i} type="button" onClick={(e) => copyHex(c.hex, c.name, e)} className="flex-1 cursor-pointer" style={{ backgroundColor: c.hex }} title={`${c.name} ${c.hex}`} />
                ))}
              </div>
            </div>
            <div className="col-span-6 flex flex-col justify-between gap-2">
              <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(1, "h-44 w-full")}
              </div>
              <div className="rounded-sm border p-2.5" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                <InlineText value={pg.story || "Sắc lá non và nắng xiên buổi sớm mang lại cảm giác tươi mới cho cả trang sổ."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="text-[11px] leading-relaxed" />
              </div>
            </div>
          </div>
          {footerStrip}
        </>
      )}

      {layout === "mediterranean-cutout" && (
        <>
          {headerStrip(`COLLAGE MOODBOARD · ${numStr}`, "CERAMIC & SUN")}
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-7 flex flex-col gap-2.5">
              <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(0, "h-48 w-full")}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {sw.slice(0, 3).map((c, idx) => (
                  <button key={idx} type="button" onClick={(e) => copyHex(c.hex, c.name, e)} className="rounded-sm p-2 text-left cursor-pointer" style={{ backgroundColor: c.hex, color: c.lightText ? "#FFF" : "#1C1B1A" }}>
                    <div className="text-[9.5px] font-semibold truncate">{c.name}</div>
                    <div className="font-mono-meta text-[7.5px] opacity-85">{c.hex}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-2.5">
              <div className={`rounded-sm p-3 ${showTracing ? "border border-dashed bg-white/80" : "border"}`} style={{ borderColor: "rgba(0,0,0,0.16)" }}>
                <div className="font-mono-meta text-[8px]" style={{ color: theme.accent }}>MOOD NOTE</div>
                <InlineText value={pg.story || "Sự kết hợp giữa sắc gốm nung ấm áp và bầu trời xanh trong vắt."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block font-editorial text-xs italic leading-relaxed" />
              </div>
              <div className="flex-1 rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(1, "h-full min-h-[120px] w-full")}
              </div>
            </div>
          </div>
          {footerStrip}
        </>
      )}

      {layout === "mineral-monochrome" && (
        <>
          {headerStrip(`MONOCHROME RATIO · ${numStr}`, "MINERAL STUDY")}
          <div className="flex flex-1 flex-col justify-between gap-3">
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-7 rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(0, "h-48 w-full")}
              </div>
              <div className="col-span-5 flex flex-col justify-between rounded-sm border p-3" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                <div className="font-mono-meta text-[8px] uppercase tracking-wider" style={{ color: mutedHex }}>COLOR PROPORTION</div>
                <div className="space-y-2">
                  {[
                    { c: sw[0], pct: "42%" },
                    { c: sw[1], pct: "28%" },
                    { c: sw[2], pct: "18%" },
                    { c: sw[3], pct: "12%" },
                  ].map((row, idx) => (
                    <button key={idx} type="button" onClick={(e) => copyHex(row.c.hex, row.c.name, e)} className="w-full text-left cursor-pointer">
                      <div className="flex justify-between font-mono-meta text-[8.5px]">
                        <span>{row.c.name}</span>
                        <span>{row.pct}</span>
                      </div>
                      <div className="mt-0.5 h-2.5 w-full overflow-hidden rounded-full bg-black/8">
                        <div className="h-full rounded-full" style={{ width: row.pct, backgroundColor: row.c.hex }} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <InlineText value={pg.story || "Phân bổ tỷ lệ sắc độ giúp giữ sự cân bằng thị giác cho toàn bộ chương ảnh."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic" />
          </div>
          {footerStrip}
        </>
      )}

      {layout === "coastal-basalt" && (
        <>
          {headerStrip(`DARK CONTRAST BOARD · ${numStr}`, "BASALT & WATER")}
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-7 rounded-sm border border-white/15 bg-[#262422] p-2">
              {renderPantonePhoto(0, "h-60 w-full")}
            </div>
            <div className="col-span-5 grid grid-cols-2 gap-2">
              {sw.slice(0, 4).map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => copyHex(c.hex, c.name, e)}
                  className="flex flex-col justify-between rounded-sm bg-white p-1.5 text-left text-[#1C1B1A] cursor-pointer"
                >
                  <div className="h-20 w-full rounded-[2px]" style={{ backgroundColor: c.hex }} />
                  <div className="mt-1.5">
                    <div className="truncate text-[9.5px] font-semibold">{c.name}</div>
                    <div className="font-mono-meta text-[8px] text-[#6F6A63]">{c.hex}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <InlineText value={pg.story || "Nền tối đá bazan làm nổi bật từng thẻ Pantone trắng tinh khiết."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic opacity-85" />
          {footerStrip}
        </>
      )}

      {layout === "master-swatch" && (
        <>
          {headerStrip(`MASTER COLOR ARCHIVE · ${numStr}`, "COMPLETE EDITION")}
          <div className="grid flex-1 grid-cols-4 gap-2">
            {[...sw, ...PANTONE_THEMES[1].swatches.slice(0, 3)].map((c, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => copyHex(c.hex, c.name, e)}
                className="flex flex-col justify-between rounded-sm border p-1.5 text-left shadow-xs transition hover:-translate-y-0.5 cursor-pointer"
                style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}
              >
                <div className="h-14 w-full rounded-[2px]" style={{ backgroundColor: c.hex }} />
                <div className="mt-1.5">
                  <div className="font-mono-meta text-[7px] opacity-65">PANTONE {c.code}</div>
                  <div className="truncate text-[9.5px] font-semibold">{c.name}</div>
                  <div className="font-mono-meta text-[8px]" style={{ color: mutedHex }}>{c.hex}</div>
                </div>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-sm border p-2.5" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
            <InlineText value={pg.story || "Tổng hợp trọn bộ sắc độ đã lưu giữ trong suốt hành trình."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic" />
            <span className="shrink-0 font-mono-meta text-[8.5px]" style={{ color: theme.accent }}>8 SWATCHES</span>
          </div>
          {footerStrip}
        </>
      )}
    </div>
  );
}
