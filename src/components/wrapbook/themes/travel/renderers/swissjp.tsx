"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  SWISS_JP_PAPERS,
  getPhotoFocalClass,
  getSwissJpLayout,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderSwissJpPageInner(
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
    updatePageAt,
    updatePageExtra,
  } = ctx;
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const layout = getSwissJpLayout(pg, pageIndex);
  const paperId = pg.extras?.swissJpPaper || "washi";
  const paperMeta = SWISS_JP_PAPERS.find((p) => p.id === paperId) || SWISS_JP_PAPERS[0];
  const isDarkPlate = layout === "monochrome-ink" || paperId === "charcoal";
  const showGrid = pg.extras?.swissShowGrid === "true";
  const showHanko = pg.extras?.swissShowHanko !== "false";
  const showJp = pg.extras?.swissShowJp !== "false";
  const padCls = isSpreadHalf ? "p-5 sm:p-7" : "p-7 sm:p-10";
  const numStr = String(pageIndex + 1).padStart(2, "0");

  const bgHex = isDarkPlate ? "#1C1B1A" : paperMeta.bg;
  const inkHex = isDarkPlate ? "#EDEAE4" : paperMeta.ink;
  const mutedHex = isDarkPlate ? "#9E9A93" : "#66635E";
  const vermilion = isDarkPlate ? "#D96952" : paperMeta.accent;
  const ruleCls = isDarkPlate ? "border-white/15" : "border-black/14";

  const chapterTxt =
    pg.extras?.swissChapter ||
    (layout === "stillness-vertical"
      ? "CHƯƠNG 01 · 静けさ / STILLNESS"
      : layout === "light-whitespace"
      ? "CHƯƠNG 02 · 光 / LIGHT"
      : layout === "architectural-form"
      ? "CHƯƠNG 03 · 構造 / FORM"
      : layout === "ma-negative-space"
      ? "CHƯƠNG 04 · 余白 / NEGATIVE SPACE"
      : layout === "monochrome-ink"
      ? "CHƯƠNG 05 · 日常 / EVERYDAY LIFE"
      : layout === "memory-vertical-seq"
      ? "CHƯƠNG 06 · 記憶 / MEMORY"
      : layout === "enso-coastal"
      ? "CHƯƠNG 08 · 美 / BEAUTY"
      : layout === "index-colophon"
      ? "INDEX & COLOPHON · ART BOOK"
      : `PHOTOBOOK · TRANG ${numStr}`);

  const jpWord =
    pg.extras?.swissJpWord ||
    (layout === "light-whitespace"
      ? "光と影"
      : layout === "ma-negative-space"
      ? "余白の美学"
      : layout === "memory-vertical-seq"
      ? "記憶"
      : layout === "enso-coastal"
      ? "美"
      : "静けさ");

  const hankoChar =
    pg.extras?.swissHanko ||
    (layout === "light-whitespace"
      ? "光"
      : layout === "architectural-form"
      ? "建"
      : layout === "ma-negative-space"
      ? "余"
      : layout === "monochrome-ink"
      ? "水"
      : layout === "memory-vertical-seq"
      ? "記"
      : layout === "enso-coastal"
      ? "美"
      : layout === "index-colophon"
      ? "完"
      : "静");

  const renderSwissPhoto = (slotIdx: number, cls = "h-44 w-full") => {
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
        className={`group relative overflow-hidden bg-[#E6E3DC] ${cls} ${canEdit ? "cursor-pointer" : ""}`}
      >
        {photo ? (
          <img
            src={photo.imageUrl}
            alt={photo.caption || `Plate ${slotIdx + 1}`}
            crossOrigin="anonymous"
            className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} transition duration-500 group-hover:scale-[1.025]`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A7772]">
            <ImagePlus className="h-3.5 w-3.5 opacity-75" />
            <span className="font-mono-meta text-[8px] uppercase">{canEdit ? "Chọn ảnh" : "Chưa có ảnh"}</span>
          </div>
        )}
      </div>
    );
  };

  const gridOverlay = showGrid ? (
    <div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-12 gap-2 px-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          className="border-x border-dashed"
          style={{ backgroundColor: "rgba(181, 59, 39, 0.045)", borderColor: "rgba(181, 59, 39, 0.14)" }}
        />
      ))}
    </div>
  ) : null;

  const hankoBox = (light = false) =>
    showHanko ? (
      <span
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center border font-editorial text-xs leading-none"
        style={{
          borderColor: light ? "rgba(255,255,255,0.8)" : vermilion,
          color: light ? "#FFFFFF" : vermilion,
        }}
      >
        {hankoChar}
      </span>
    ) : null;

  const headerBar = (
    <div className={`flex items-center justify-between border-b pb-2.5 font-mono-meta text-[9.5px] ${ruleCls}`} style={{ color: mutedHex }}>
      <InlineText value={chapterTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissChapter", v)} />
      <span style={{ color: vermilion }}>{numStr}</span>
    </div>
  );

  if (layout === "fullbleed-hero") {
    return (
      <div className="relative flex flex-1 h-full w-full flex-col justify-between bg-[#1C1B1A] text-[#FAF8F4]">
        {gridOverlay}
        {renderSwissPhoto(0, "absolute inset-0 h-full w-full")}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-black/38" />
        <div className={`relative z-10 flex flex-1 h-full flex-col justify-between ${padCls}`}>
          <div className="flex items-center justify-between font-mono-meta text-[9.5px] uppercase tracking-[0.18em] opacity-85">
            <InlineText value={chapterTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissChapter", v)} />
            <span>{numStr}</span>
          </div>
          <div className="flex items-end justify-between gap-4">
            <div className="max-w-xs space-y-1">
              <span className="block font-mono-meta text-[9px] tracking-[0.15em] opacity-80">
                {pg.location ? pg.location.toUpperCase() : "ĐÀ LẠT · 06:15 AM"}
              </span>
              <InlineText
                value={customTitle || "Khoảng lặng trên mặt hồ lúc 06:15"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-xl font-medium italic leading-snug"
              />
              <InlineText
                value={pg.story || "Ánh bình minh đầu tiên chạm lên mặt nước tĩnh lặng."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="block text-[11px] opacity-80"
              />
            </div>
            {hankoBox(true)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between gap-4 ${padCls}`}
      style={{ backgroundColor: bgHex, color: inkHex }}
    >
      {gridOverlay}
      {headerBar}

      {layout === "swiss-rhythm" && (
        <>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4 font-mono-meta text-[9px]" style={{ color: mutedHex }}>
              <div style={{ color: vermilion }}>TRANG ĐÔI {numStr}</div>
              <div>{pg.date || "2026"}</div>
            </div>
            <div className="col-span-8">
              <InlineText
                value={customTitle || "Nhịp Điệu Của Không Gian Trống"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-xl font-medium leading-tight"
              />
            </div>
          </div>
          <div className="grid grid-cols-12 items-end gap-4">
            <div className="col-span-7 space-y-1.5">
              {renderSwissPhoto(0, "h-44 w-full")}
              <InlineText value={pg.extras?.swissCap0 || "FIG 02 · KIẾN TRÚC CAO NGUYÊN"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
            </div>
            <div className="col-span-5 space-y-3">
              <InlineText value={pg.story || "Mỗi bức ảnh đều có khoảng thở rõ ràng theo lưới 12 cột Thụy Sĩ."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
              {renderSwissPhoto(1, "h-28 w-full")}
            </div>
          </div>
          <div className={`grid grid-cols-12 items-center gap-4 border-t pt-3.5 ${ruleCls}`}>
            <div className="col-span-5">{renderSwissPhoto(2, "h-20 w-full")}</div>
            <div className="col-span-7 space-y-1">
              <div className="font-mono-meta text-[9px]" style={{ color: vermilion }}>CHÚ THÍCH BIÊN TẬP</div>
              <InlineText value={pg.extras?.swissQuote || "“Sự cân bằng đến từ tỷ lệ giữa hình ảnh và khoảng trắng.”"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissQuote", v)} className="block font-editorial text-xs italic" />
            </div>
          </div>
        </>
      )}

      {layout === "stillness-vertical" && (
        <>
          <div className="grid grid-cols-12 items-start gap-3">
            <div className="col-span-2 flex flex-col items-center gap-5 pt-1">
              {showJp && (
                <span style={{ writingMode: "vertical-rl", textOrientation: "upright" }} className="font-editorial text-base tracking-[0.25em]">
                  {jpWord}
                </span>
              )}
              {hankoBox(false)}
            </div>
            <div className="col-span-10 space-y-1.5">
              {renderSwissPhoto(0, "h-72 w-full")}
              <div className="flex justify-between font-mono-meta text-[9px]" style={{ color: mutedHex }}>
                <InlineText value={pg.extras?.swissCap0 || "FIG 04 · ĐỒI CHÈ CẦU ĐẤT, 1650M"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} />
                <span>06:10 AM</span>
              </div>
            </div>
          </div>
          <div className={`grid grid-cols-12 items-end gap-3 border-t pt-3 ${ruleCls}`}>
            <div className="col-span-5">
              <InlineText value={customTitle || "Biển mây dưới chân đồi"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-base italic" />
            </div>
            <div className="col-span-7">
              <InlineText value={pg.story || "Sương sớm phủ kín những luống chè xanh thẫm trước bình minh."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
            </div>
          </div>
        </>
      )}

      {layout === "light-whitespace" && (
        <>
          <div className="my-auto grid grid-cols-12 items-center gap-4 py-4">
            <div className="col-span-5 space-y-3">
              <div className="font-mono-meta text-3xl font-light" style={{ color: vermilion }}>{numStr}</div>
              <InlineText value={customTitle || "Ánh Sáng Qua Ô Cửa Kính"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-xl leading-tight" />
              <InlineText value={pg.story || "Khoảng trống xung quanh giúp ánh mắt tập trung vào đường cắt của nắng mai."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
            </div>
            <div className="col-span-7 space-y-1.5">
              {renderSwissPhoto(0, "h-72 w-full")}
              <InlineText value={pg.extras?.swissCap0 || "FIG 08 · Ô CỬA GỖ · 08:45 AM"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
            </div>
          </div>
          <div className={`flex items-center justify-between border-t pt-2.5 font-mono-meta text-[9px] ${ruleCls}`} style={{ color: mutedHex }}>
            <span>{jpWord} · ÁNH SÁNG VÀ BÓNG ĐỔ</span>
            {hankoBox(false)}
          </div>
        </>
      )}

      {layout === "architectural-form" && (
        <>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-5">
              <InlineText value={customTitle || "Nhịp Điệu Hình Khối"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-xl leading-snug" />
            </div>
            <div className="col-span-7 space-y-1.5">
              <InlineText value={pg.story || "Cấu trúc hình học sắc nét giữa ánh nắng xiên buổi sớm trên cao nguyên."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
              <div className="font-mono-meta text-[9px]" style={{ color: vermilion }}>50MM · F/5.6 · ISO 200</div>
            </div>
          </div>
          <div className={`grid grid-cols-12 gap-4 border-t pt-4 ${ruleCls}`}>
            <div className="col-span-6 space-y-1.5">
              {renderSwissPhoto(0, "h-44 w-full")}
              <InlineText value={pg.extras?.swissCap0 || "FIG 12 · TUYẾN ĐƯỜNG CỔ"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
            </div>
            <div className="col-span-6 space-y-1.5">
              {renderSwissPhoto(1, "h-44 w-full")}
              <InlineText value={pg.extras?.swissCap1 || "FIG 13 · ĐƯỜNG CHÂN TRỜI"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap1", v)} className="block font-mono-meta text-[9px]" />
            </div>
          </div>
        </>
      )}

      {layout === "ma-negative-space" && (
        <>
          <div className="my-auto grid grid-cols-12 items-center gap-3 py-8">
            <div className="col-span-2 flex justify-center">
              {showJp && (
                <span style={{ writingMode: "vertical-rl", textOrientation: "upright", color: mutedHex }} className="font-editorial text-sm tracking-[0.25em]">
                  {jpWord}
                </span>
              )}
            </div>
            <div className="col-span-10 space-y-1.5">
              {renderSwissPhoto(0, "h-52 w-full")}
              <div className="flex justify-between font-mono-meta text-[9px]" style={{ color: mutedHex }}>
                <InlineText value={pg.extras?.swissCap0 || "FIG 14 · CON ĐƯỜNG XUYÊN RỪNG THÔNG"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} />
                <span>11.89°N</span>
              </div>
            </div>
          </div>
          <div className={`flex items-center justify-between border-t pt-3 ${ruleCls}`}>
            <InlineText value={customTitle || "Khoảng thở giữa trưa và chiều muộn"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="font-editorial text-base italic" />
            {hankoBox(false)}
          </div>
        </>
      )}

      {layout === "monochrome-ink" && (
        <>
          <div className="my-2 space-y-2">
            {renderSwissPhoto(0, "h-72 w-full")}
            <div className="flex justify-between font-mono-meta text-[9px]" style={{ color: mutedHex }}>
              <InlineText value={pg.extras?.swissCap0 || "FIG 17 · MẶT NƯỚC TĨNH LẶNG"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} />
              <span>06:30 AM</span>
            </div>
          </div>
          <div className={`flex items-end justify-between gap-3 border-t pt-3 ${ruleCls}`}>
            <div>
              <InlineText value={customTitle || "Sự tĩnh lặng của buổi sớm"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg italic" />
              <InlineText value={pg.story || "Trang mực than sâu tạo nhịp nghỉ thị giác đối lập."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-0.5 block text-[11px] opacity-75" />
            </div>
            {hankoBox(false)}
          </div>
        </>
      )}

      {layout === "memory-vertical-seq" && (
        <>
          <div className="grid grid-cols-12 items-center gap-3">
            <div className="col-span-2 flex flex-col items-center gap-4">
              {showJp && (
                <span style={{ writingMode: "vertical-rl", textOrientation: "upright" }} className="font-editorial text-base tracking-[0.24em]">
                  {jpWord}
                </span>
              )}
              {hankoBox(false)}
            </div>
            <div className="col-span-10 space-y-3.5">
              <div className="space-y-1">
                {renderSwissPhoto(0, "h-36 w-full")}
                <InlineText value={pg.extras?.swissCap0 || "FIG 20 · TĨNH VẬT BUỔI SÁNG"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
              </div>
              <div className="space-y-1">
                {renderSwissPhoto(1, "h-36 w-full")}
                <InlineText value={pg.extras?.swissCap1 || "FIG 21 · ÁNH NẮNG BÊN THỀM"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap1", v)} className="block font-mono-meta text-[9px]" />
              </div>
            </div>
          </div>
          <div className={`flex justify-between border-t pt-2.5 font-mono-meta text-[9px] ${ruleCls}`} style={{ color: mutedHex }}>
            <span>15.88°N · 108.33°E</span>
            <span style={{ color: vermilion }}>PLATE VI</span>
          </div>
        </>
      )}

      {layout === "enso-coastal" && (
        <>
          <div className="my-2 flex items-center gap-4">
            <svg viewBox="0 0 100 100" className="h-20 w-20 shrink-0" fill="none" aria-hidden="true">
              <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="3.5" strokeDasharray="212 26" strokeLinecap="round" />
              <text x="50" y="56" textAnchor="middle" fontSize="20" fontFamily="serif" fill="currentColor">{hankoChar}</text>
            </svg>
            <div className="space-y-1">
              <InlineText value={customTitle || "Vòng Tròn Của Sự Vừa Đủ"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg italic" />
              <InlineText value={pg.story || "Vòng tròn Enso tối giản tượng trưng cho vẻ đẹp tự nhiên trọn vẹn."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
            </div>
          </div>
          <div className={`grid grid-cols-12 gap-4 border-t pt-4 ${ruleCls}`}>
            <div className="col-span-6 space-y-1">
              {renderSwissPhoto(0, "h-40 w-full")}
              <InlineText value={pg.extras?.swissCap0 || "FIG 26 · CHIẾT XUẤT CHẬM"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
            </div>
            <div className="col-span-6 space-y-1">
              {renderSwissPhoto(1, "h-40 w-full")}
              <InlineText value={pg.extras?.swissCap1 || "FIG 27 · CHÂN TRỜI SỚM"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap1", v)} className="block font-mono-meta text-[9px]" />
            </div>
          </div>
        </>
      )}

      {layout === "index-colophon" && (
        <>
          <div className="grid grid-cols-4 gap-2.5">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="space-y-1">
                {renderSwissPhoto(i % 4, "h-20 w-full")}
                <div className="font-mono-meta text-[8.5px]" style={{ color: mutedHex }}>PL.0{i + 1}</div>
              </div>
            ))}
          </div>
          <div className={`space-y-3 border-t pt-4 ${ruleCls}`}>
            <div className="flex items-center justify-between">
              <InlineText value={customTitle || "WanderLog Monograph 2026"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="font-editorial text-xl italic" />
              {hankoBox(false)}
            </div>
            <div className={`space-y-1 border-y py-2 font-mono-meta text-[9px] ${ruleCls}`} style={{ color: mutedHex }}>
              <div className="flex justify-between"><span>GIẤY IN ĐỀ XUẤT</span><span style={{ color: inkHex }}>UNCOATED COTTON 140GSM</span></div>
              <div className="flex justify-between"><span>SỐ BẢN IN</span><span style={{ color: inkHex }}>EDITION 01 / 250</span></div>
            </div>
            <InlineText value={pg.story || "“Ghi lại ánh sáng và khoảng lặng trên từng chặng đường.”"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-editorial text-xs italic" />
          </div>
        </>
      )}
    </div>
  );
}
