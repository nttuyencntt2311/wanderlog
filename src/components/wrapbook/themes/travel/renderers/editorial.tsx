"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  getEditorialLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderEditorialPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    authorName,
    canEdit,
    cover,
    onSelectPage,
    pages,
    photoMap,
    photos,
    renderEditorialMetaStrip,
    renderPhotoSlot,
    setOpenPopover,
    setPhotoTarget,
    totalDistanceKm,
    tripTitle,
    updatePageAt,
    updatePageExtra,
  } = ctx;
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const layout = getEditorialLayout(pg, pageIndex);
  const total = pages.length;
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");
  const pad = isSpreadHalf ? "p-7 sm:p-9" : "p-8 sm:p-14";
  const dropCls = pg.extras?.dropCap === "true" ? "wb-dropcap" : "";

  if (layout === "fullbleed") {
    const pid = pg.photoIds?.[0];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden min-h-[760px]">
        {photo ? (
          <img
            src={photo.imageUrl}
            alt={pg.title}
            crossOrigin="anonymous"
            onClick={(e) => {
              e.stopPropagation();
              if (!canEdit) return;
              onSelectPage(pg.id);
              setPhotoTarget({ pageIndex, slotIndex: 0 });
              setOpenPopover("photo");
            }}
            className={`absolute inset-0 h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} cursor-pointer`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!canEdit) return;
              onSelectPage(pg.id);
              setPhotoTarget({ pageIndex, slotIndex: 0 });
              setOpenPopover("photo");
            }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#2A2725] text-white/75 cursor-pointer"
          >
            <ImagePlus className="h-6 w-6" />
            <span className="font-mono-meta text-[10px] uppercase tracking-widest">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </button>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-black/38" />
        <header className="relative z-10 flex items-center justify-between px-8 pt-7 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-white/85">
          <InlineText
            value={pg.extras?.chapter || ""}
            placeholder={`CHƯƠNG ${pageIndex + 1} · HÀNH TRÌNH`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "chapter", v)}
            className="truncate"
          />
          <span className="shrink-0">
            TRANG {numStr} / {totalStr}
          </span>
        </header>
        <div className="relative z-10 px-8 pb-8 pt-20 text-white space-y-2.5">
          <InlineText
            as="div"
            value={pg.extras?.eyebrow || ""}
            placeholder={pg.location}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
            className="font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#F5C6A5]"
          />
          <InlineText
            as="h2"
            value={customTitle}
            placeholder="Tiêu đề trang ảnh tràn lề"
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className="font-editorial text-[32px] sm:text-[38px] font-semibold italic leading-tight max-w-xl"
          />
          <InlineText
            as="p"
            value={pg.story}
            placeholder="Viết ghi chú cho bức ảnh toàn cảnh..."
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="text-[13px] leading-relaxed text-white/85 max-w-lg"
          />
          <div className="pt-2 flex items-center justify-between border-t border-white/20 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-white/75">
            <InlineText
              value={pg.extras?.gpsText || pg.location}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "gpsText", v)}
            />
            <InlineText
              value={pg.date}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
            />
          </div>
        </div>
      </div>
    );
  }

  const topFolio = (
    <header
      className="flex items-center justify-between border-b pb-3.5 font-mono-meta text-[10px] uppercase tracking-[0.2em] opacity-70"
      style={{ borderColor: "var(--wb-hairline)" }}
    >
      <InlineText
        value={pg.extras?.chapter || ""}
        placeholder={`WANDERLOG · CHƯƠNG ${numStr}`}
        canEdit={canEdit}
        onCommit={(v) => updatePageExtra(pageIndex, "chapter", v)}
        className="truncate"
      />
      <span className="shrink-0">
        TRANG {numStr} / {totalStr}
      </span>
    </header>
  );

  const bottomFolio = (
    <div>
      {renderEditorialMetaStrip(pg, pageIndex)}
      <footer
        className="mt-4 flex items-center justify-between border-t pt-3.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] opacity-65"
        style={{ borderColor: "var(--wb-hairline)" }}
      >
        <InlineText
          value={pg.location}
          placeholder={authorName || "Việt Nam"}
          canEdit={canEdit}
          onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
          className="truncate"
        />
        <InlineText
          value={pg.date}
          placeholder="12/12/2026"
          canEdit={canEdit}
          onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
          className="shrink-0"
        />
      </footer>
    </div>
  );

  let bodyNode: React.ReactNode = null;

  if (layout === "cover") {
    bodyNode = (
      <div className="my-auto py-6 space-y-6">
        <div className="text-center space-y-2.5">
          <InlineText
            as="div"
            value={pg.extras?.eyebrow || ""}
            placeholder="ẤN PHẨM DU KÝ TỐI GIẢN"
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
            className="font-mono-meta text-[10px] uppercase tracking-[0.26em]"
          />
          <InlineText
            as="h1"
            value={customTitle}
            placeholder={tripTitle}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`font-editorial ${
              isSpreadHalf ? "text-[30px] sm:text-[34px]" : "text-[36px] sm:text-[44px]"
            } font-semibold italic leading-[1.12] tracking-tight`}
          />
          <InlineText
            as="p"
            value={pg.story}
            placeholder="Viết lời mở đầu cho cuốn sổ hành trình..."
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="mx-auto max-w-md text-[13px] leading-relaxed opacity-75"
          />
        </div>

        {renderPhotoSlot(pg, pageIndex, 0, "aspect-[16/10]", true, tripTitle)}

        <div
          className="grid grid-cols-3 gap-4 border-t pt-4 font-mono-meta text-[10px]"
          style={{ borderColor: "var(--wb-hairline)" }}
        >
          <div>
            <span className="block opacity-55">01 · TÁC GIẢ</span>
            <InlineText
              value={pg.extras?.meta1 || authorName || "WanderLog"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "meta1", v)}
              className="mt-0.5 block"
            />
          </div>
          <div>
            <span className="block opacity-55">02 · HÀNH TRÌNH</span>
            <InlineText
              value={
                pg.extras?.meta2 ||
                (totalDistanceKm > 0 ? `${Math.round(totalDistanceKm)} km` : pg.location)
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "meta2", v)}
              className="mt-0.5 block"
            />
          </div>
          <div className="text-right">
            <span className="block opacity-55">03 · BỘ ẢNH</span>
            <InlineText
              value={pg.extras?.meta3 || `${photos.length} ảnh`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "meta3", v)}
              className="mt-0.5 block"
            />
          </div>
        </div>
      </div>
    );
  } else if (layout === "diptych") {
    bodyNode = (
      <div className="my-auto py-6 space-y-6">
        <div className="max-w-lg space-y-1.5">
          <InlineText
            as="div"
            value={pg.extras?.eyebrow || ""}
            placeholder={pg.date}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
            className="font-mono-meta text-[10px] uppercase tracking-[0.2em]"
          />
          <InlineText
            as="h2"
            value={customTitle}
            placeholder={`Trang ${numStr}`}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`font-editorial ${
              isSpreadHalf ? "text-[26px]" : "text-[32px]"
            } font-semibold italic leading-snug`}
          />
          <InlineText
            as="p"
            value={pg.story}
            placeholder="Bấm để viết nhật ký cho cặp ảnh này..."
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className={`text-[13px] leading-relaxed opacity-75 ${dropCls}`}
          />
        </div>
        <div className="grid grid-cols-2 gap-5 items-start">
          <div>{renderPhotoSlot(pg, pageIndex, 0, "aspect-[4/5]", true, `FIG ${numStr}.A`)}</div>
          <div className="mt-8">
            {renderPhotoSlot(pg, pageIndex, 1, "aspect-[4/5]", true, `FIG ${numStr}.B`)}
          </div>
        </div>
      </div>
    );
  } else if (layout === "architecture") {
    bodyNode = (
      <div className="my-auto py-6 space-y-6">
        {renderPhotoSlot(pg, pageIndex, 0, "aspect-[16/10]", false)}
        <div
          className={`grid grid-cols-1 gap-5 border-t pt-5 ${
            isSpreadHalf ? "" : "sm:grid-cols-12"
          }`}
          style={{ borderColor: "var(--wb-hairline)" }}
        >
          <div className={`${isSpreadHalf ? "" : "sm:col-span-5"} space-y-1.5`}>
            <InlineText
              as="h2"
              value={customTitle}
              placeholder={`Trang ${numStr}`}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-editorial ${
                isSpreadHalf ? "text-[25px]" : "text-[28px]"
              } font-semibold italic leading-snug`}
            />
            <InlineText
              as="div"
              value={pg.extras?.eyebrow || ""}
              placeholder={pg.location}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
              className="font-mono-meta text-[10px] uppercase tracking-[0.16em]"
            />
          </div>
          <div className={isSpreadHalf ? "" : "sm:col-span-7"}>
            <InlineText
              as="p"
              value={pg.story}
              placeholder="Bấm để viết câu chuyện của khung hình toàn cảnh này..."
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className={`text-[13.5px] leading-[1.8] opacity-80 ${dropCls}`}
            />
          </div>
        </div>
      </div>
    );
  } else if (layout === "quote") {
    bodyNode = (
      <div className="my-auto py-8 flex flex-col items-center text-center space-y-6">
        <InlineText
          as="blockquote"
          value={pg.extras?.quote || pg.story}
          placeholder="“Những khúc cua đầy nắng vàng làm ta quên mất thời gian đang trôi.”"
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "quote", v)}
          className={`font-editorial italic ${
            isSpreadHalf ? "text-[22px]" : "text-[28px]"
          } max-w-md leading-snug`}
        />
        <div className="h-[1px] w-12" style={{ backgroundColor: "var(--wb-accent)" }} />
        <div className="w-full max-w-[360px]">
          {renderPhotoSlot(pg, pageIndex, 0, "aspect-[4/3]", true, pg.location)}
        </div>
      </div>
    );
  } else if (layout === "triptych") {
    bodyNode = (
      <div className="my-auto py-6 space-y-6">
        <div className="space-y-1">
          <InlineText
            as="h2"
            value={customTitle}
            placeholder={`Trang ${numStr}`}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`font-editorial ${
              isSpreadHalf ? "text-[25px]" : "text-[28px]"
            } font-semibold italic leading-snug`}
          />
          <InlineText
            as="p"
            value={pg.story}
            placeholder="Ghi chú ngắn kết nối 3 khoảnh khắc..."
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className={`text-[13px] leading-relaxed opacity-75 ${dropCls}`}
          />
        </div>
        <div className="grid grid-cols-3 gap-3.5">
          {renderPhotoSlot(pg, pageIndex, 0, "aspect-[3/4]", true, "01 · KHOẢNH KHẮC")}
          {renderPhotoSlot(pg, pageIndex, 1, "aspect-[3/4]", true, "02 · GÓC NHÌN")}
          {renderPhotoSlot(pg, pageIndex, 2, "aspect-[3/4]", true, "03 · DƯ ÂM")}
        </div>
      </div>
    );
  } else {
    bodyNode = (
      <div className="my-auto py-6 grid grid-cols-1 gap-7 sm:grid-cols-12 items-center">
        <div className="sm:col-span-5 space-y-4">
          <InlineText
            as="div"
            value={pg.extras?.eyebrow || ""}
            placeholder={pg.date}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
            className="font-mono-meta text-[10px] uppercase tracking-[0.18em]"
          />
          <InlineText
            as="h2"
            value={customTitle}
            placeholder={`Trang ${numStr}`}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`font-editorial ${
              isSpreadHalf ? "text-[24px]" : "text-[28px]"
            } font-semibold italic leading-snug`}
          />
          <InlineText
            as="p"
            value={pg.story}
            placeholder="Bấm để viết nhật ký của bạn..."
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className={`text-[13px] leading-[1.8] opacity-80 ${dropCls}`}
          />
          <div className="border-t pt-3.5" style={{ borderColor: "var(--wb-hairline)" }}>
            <InlineText
              as="p"
              value={pg.extras?.quote || ""}
              placeholder="“Buổi sáng luôn bắt đầu bằng sự tĩnh lặng.”"
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "quote", v)}
              className="font-editorial text-[14px] italic leading-relaxed"
            />
          </div>
        </div>
        <div className="sm:col-span-7">
          {renderPhotoSlot(pg, pageIndex, 0, "aspect-[3/4]", false)}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative z-10 ${pad} flex flex-1 flex-col justify-between`}>
      {topFolio}
      {bodyNode}
      {bottomFolio}
    </div>
  );
}
