"use client";

import type React from "react";
import { Feather, ImagePlus, Mail, Plane } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  getAirmailBorder,
  getAirmailLayout,
  getPageAccent,
  getPagePaper,
  getPhotoFocalClass,
  isHexDark,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderAirmailPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    authorName,
    canEdit,
    cover,
    onUpdatePhotoCaption,
    pages,
    photoMap,
    renderEditorialMetaStrip,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const layout = getAirmailLayout(pg, pageIndex);
  const borderId = getAirmailBorder(pg);
  const accent = getPageAccent(pg);
  const paper = getPagePaper(pg);
  const dark = isHexDark(paper);
  const num = String(pageIndex + 1).padStart(2, "0");
  const total = String(pages.length).padStart(2, "0");
  const pad = isSpreadHalf ? "p-4 sm:p-5" : "p-5 sm:p-7";
  const showTicket = pg.extras?.showTicket !== "false";
  const showPostmark = pg.extras?.showPostmark !== "false";
  const showWaxSeal = pg.extras?.showWaxSeal === "true";
  const waxHex = pg.extras?.waxHex || "#9D3D26";
  const borderCls =
    borderId === "classic"
      ? "wb-airmail-classic p-2.5"
      : borderId === "med"
      ? "wb-airmail-med p-2.5"
      : borderId === "pine"
      ? "wb-airmail-pine p-2.5"
      : "";

  const renderAirmailPhoto = (
    slotIndex: number,
    heightCls: string,
    rotateDeg: number,
    isStamp = false
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const photo = pid ? photoMap.get(pid) : undefined;
    if (isStamp) {
      return (
        <div
          className="bg-white p-1.5 rounded-[2px] wb-polaroid-shadow transition-transform duration-200 hover:scale-[1.015]"
          style={{
            border: `2px dashed ${accent}`,
            transform: `rotate(${rotateDeg}deg)`,
          }}
        >
          <div
            onClick={(e) => {
              e.stopPropagation();
              if (!canEdit) return;
              setPhotoTarget({ pageIndex, slotIndex });
              setOpenPopover("photo");
            }}
            className={`group relative overflow-hidden ${heightCls} bg-[#F3EFE9] ${
              canEdit ? "cursor-pointer" : ""
            }`}
          >
            {photo ? (
              <img crossOrigin="anonymous"
                src={photo.imageUrl}
                alt={photo.caption || `Tem ${slotIndex + 1}`}
                className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)}`}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#8A726C]">
                <ImagePlus className="h-4 w-4 opacity-70" />
                <span className="font-mono-meta text-[9px] uppercase">{canEdit ? "Chọn ảnh" : "Chưa có ảnh"}</span>
              </div>
            )}
          </div>
          <div
            className="mt-1 flex items-center justify-between gap-1 font-mono-meta text-[9px] uppercase"
            style={{ color: accent }}
          >
            <InlineText
              value={photo?.caption || `0${slotIndex + 1}. KỶ NIỆM`}
              canEdit={canEdit && !!photo}
              onCommit={(v) => photo && onUpdatePhotoCaption(photo.photoId, v)}
              className="truncate"
            />
            <InlineText
              value={pg.extras?.[`stampPrice${slotIndex}`] || `${4 + slotIndex}000Đ`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, `stampPrice${slotIndex}`, v)}
              className="font-semibold shrink-0"
            />
          </div>
        </div>
      );
    }
    return (
      <div
        className="relative bg-white p-2 pb-2.5 rounded-[2px] wb-polaroid-shadow transition-transform duration-200 hover:scale-[1.015]"
        style={{ transform: `rotate(${rotateDeg}deg)` }}
      >
        <div
          className="mx-auto -mt-3.5 mb-1.5 h-2.5 w-12 rounded-[1px] opacity-80 shadow-sm"
          style={{ backgroundColor: `${accent}88` }}
        />
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (!canEdit) return;
            setPhotoTarget({ pageIndex, slotIndex });
            setOpenPopover("photo");
          }}
          className={`group relative overflow-hidden rounded-[2px] ${heightCls} bg-[#F3EFE9] ${
            canEdit ? "cursor-pointer" : ""
          }`}
        >
          {photo ? (
            <img crossOrigin="anonymous"
              src={photo.imageUrl}
              alt={photo.caption || `Ảnh ${slotIndex + 1}`}
              className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)}`}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#8A726C]">
              <ImagePlus className="h-4 w-4 opacity-70" />
              <span className="font-mono-meta text-[9px] uppercase">{canEdit ? "Chọn ảnh" : "Chưa có ảnh"}</span>
            </div>
          )}
        </div>
        <div className="mt-1.5 text-center font-handwriting text-[13.5px] leading-snug text-[#3A3532]">
          <InlineText
            value={photo?.caption || `0${slotIndex + 1}. Khoảnh khắc`}
            canEdit={canEdit && !!photo}
            onCommit={(v) => photo && onUpdatePhotoCaption(photo.photoId, v)}
          />
        </div>
      </div>
    );
  };

  const metaFooter = renderEditorialMetaStrip(pg, pageIndex);

  let bodyNode: React.ReactNode = null;

  if (layout === "airmail-postcard") {
    const stampPhoto = pg.photoIds?.[2] ? photoMap.get(pg.photoIds[2]) : pg.photoIds?.[0] ? photoMap.get(pg.photoIds[0]) : undefined;
    bodyNode = (
      <div className="flex flex-1 flex-col gap-4">
        {showTicket && (
          <div className="flex flex-col sm:flex-row overflow-hidden rounded-md border border-[#D8C7B6] bg-[#FAF8F5] text-[#2A2725] shadow-sm">
            <div className="flex-1 p-3 space-y-1.5">
              <div className="flex items-center justify-between font-mono-meta text-[9.5px]">
                <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider" style={{ color: accent }}>
                  <Plane className="h-3 w-3" /> BOARDING PASS · {num}/{total}
                </span>
                <InlineText
                  value={pg.extras?.flightCode || "VN 1384"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "flightCode", v)}
                  className="rounded bg-[#EEF5FA] px-2 py-0.5 font-semibold text-[#355B9F]"
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <InlineText
                    value={pg.extras?.fromCode || "SGN"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "fromCode", v)}
                    className="block font-mono-meta text-[9.5px] text-[#7A6A5F]"
                  />
                  <InlineText
                    value={pg.extras?.fromCity || "Sài Gòn"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "fromCity", v)}
                    className="font-editorial text-base font-bold text-[#1B1C1A]"
                  />
                </div>
                <div className="mx-2 flex flex-1 justify-center border-b border-dashed border-[#B5A394] pb-1">
                  <Plane className="h-3.5 w-3.5" style={{ color: accent }} />
                </div>
                <div className="text-right">
                  <InlineText
                    value={pg.extras?.toCode || "DLI"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "toCode", v)}
                    className="block font-mono-meta text-[9.5px] text-[#7A6A5F]"
                  />
                  <InlineText
                    value={pg.extras?.toCity || pg.location || "Đà Lạt"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "toCity", v)}
                    className="font-editorial text-base font-bold text-[#1B1C1A]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-[#E5D7C8] pt-1.5 font-mono-meta text-[9px] text-[#5A4E44]">
                <div>
                  <span className="block text-[#8A726C]">NGÀY</span>
                  <InlineText
                    value={pg.date}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
                  />
                </div>
                <div>
                  <span className="block text-[#8A726C]">CỬA / GHẾ</span>
                  <InlineText
                    value={pg.extras?.seatInfo || "GATE 04 · 12A"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "seatInfo", v)}
                  />
                </div>
                <div>
                  <span className="block text-[#8A726C]">HÀNH KHÁCH</span>
                  <span className="truncate block uppercase">{authorName || "WANDERLOG"}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between border-t sm:border-t-0 sm:border-l border-dashed border-[#A5B6CC] bg-[#EEF5FA] p-2.5 sm:w-28 text-center sm:text-left">
              <div>
                <span className="block font-mono-meta text-[8.5px] text-[#355B9F]">CUỐNG VÉ</span>
                <span className="mt-0.5 block font-editorial text-xs italic font-semibold text-[#1B1C1A]">
                  {pg.extras?.fromCode || "SGN"} → {pg.extras?.toCode || "DLI"}
                </span>
              </div>
              <div className="pt-2 font-mono-meta text-[9px] tracking-widest text-[#6B7A8C]">|||| || |||</div>
            </div>
          </div>
        )}

        <div className="grid flex-1 grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
          <div className="sm:col-span-7 flex flex-col justify-between gap-3 sm:border-r border-black/15 sm:pr-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono-meta text-[9.5px] uppercase tracking-wider">
                <span className="font-semibold" style={{ color: accent }}>
                  BƯU THIẾP HÀNG KHÔNG · AIR MAIL
                </span>
                <span className="opacity-70">{pg.date}</span>
              </div>
              <InlineText
                as="h2"
                value={customTitle}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="font-editorial text-lg sm:text-xl italic font-semibold leading-snug"
              />
              <InlineText
                as="p"
                value={pg.story}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15.5px] leading-relaxed opacity-90"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              {renderAirmailPhoto(0, "h-32", -2)}
              {renderAirmailPhoto(1, "h-32", 2)}
            </div>
          </div>

          <div className="sm:col-span-5 flex flex-col justify-between gap-4">
            {showPostmark ? (
              <div className="flex items-start justify-end gap-2">
                <div
                  className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed p-1 text-center"
                  style={{ borderColor: "#355B9F", transform: "rotate(-12deg)" }}
                >
                  <InlineText
                    value={pg.extras?.stampTop || "ĐÀ LẠT"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "stampTop", v)}
                    className="font-mono-meta text-[8.5px] font-semibold text-[#355B9F] leading-tight"
                  />
                  <InlineText
                    value={pg.extras?.stampMid || pg.date}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "stampMid", v)}
                    className="font-mono-meta text-[8px] text-[#355B9F]"
                  />
                </div>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!canEdit) return;
                    setPhotoTarget({ pageIndex, slotIndex: 2 });
                    setOpenPopover("photo");
                  }}
                  className={`flex w-16 shrink-0 flex-col justify-between border-2 border-dashed bg-[#FDF2F4] p-1 ${
                    canEdit ? "cursor-pointer" : ""
                  }`}
                  style={{ borderColor: accent, transform: "rotate(3deg)" }}
                >
                  {stampPhoto ? (
                    <img crossOrigin="anonymous" src={stampPhoto.imageUrl} alt="Tem thư" className={`h-12 w-full object-cover ${getPhotoFocalClass(pg, stampPhoto.photoId)}`} loading="lazy" decoding="async" />
                  ) : (
                    <div className="flex h-12 w-full items-center justify-center bg-white/70 text-[#8A726C]">
                      <Mail className="h-4 w-4" />
                    </div>
                  )}
                  <InlineText
                    value={pg.extras?.stampPrice || "4000Đ"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "stampPrice", v)}
                    className="mt-0.5 block text-center font-mono-meta text-[8.5px] font-semibold"
                  />
                </div>
              </div>
            ) : (
              <div />
            )}

            <div className="space-y-2.5 pt-2">
              <div className="border-b border-current/25 pb-1">
                <span className="block font-mono-meta text-[8.5px] opacity-60">NGƯỜI NHẬN:</span>
                <InlineText
                  value={pg.extras?.recipient || "Hội bạn thân Sài Gòn"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "recipient", v)}
                  className="block font-handwriting text-[15px]"
                />
              </div>
              <div className="border-b border-current/25 pb-1">
                <span className="block font-mono-meta text-[8.5px] opacity-60">ĐỊA CHỈ:</span>
                <InlineText
                  value={pg.extras?.address || "Quận 3, TP. Hồ Chí Minh"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "address", v)}
                  className="block font-handwriting text-[15px]"
                />
              </div>
              <div className="border-b border-current/25 pb-1">
                <span className="block font-mono-meta text-[8.5px] opacity-60">DẤU MỘC:</span>
                <InlineText
                  value={pg.extras?.postalCode || "AIR MAIL · VIỆT NAM"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "postalCode", v)}
                  className="block font-mono-meta text-[10px] font-semibold"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (layout === "kraft-envelope") {
    bodyNode = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="relative">
          <div
            className="rounded-t-sm border border-black/10 bg-white/85 px-4 pb-7 pt-2.5 text-center text-[#2A2725]"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          >
            <span className="font-mono-meta text-[9.5px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
              PHONG BÌ MỞ NẮP · TRANG {num} / {total}
            </span>
          </div>
          {showWaxSeal && (
            <div className="relative z-10 -mt-5 flex justify-center">
              <div
                className="flex h-11 w-11 flex-col items-center justify-center rounded-full border-[3px] border-[#FAF8F5] text-white wb-polaroid-shadow"
                style={{ backgroundColor: waxHex, transform: "rotate(-7deg)" }}
              >
                <Feather className="h-3 w-3" />
                <InlineText
                  value={pg.extras?.waxText || "1.650M"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "waxText", v)}
                  className="mt-0.5 font-mono-meta text-[8px] font-semibold leading-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="grid flex-1 grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-7 grid grid-cols-2 gap-3">
            {renderAirmailPhoto(0, "h-28", -2.5)}
            <div className="mt-3">{renderAirmailPhoto(1, "h-28", 2.5)}</div>
            {renderAirmailPhoto(2, "h-28", 1.5)}
            <div className="mt-2">{renderAirmailPhoto(3, "h-28", -2)}</div>
          </div>

          <div className="sm:col-span-5 flex h-full flex-col justify-between gap-3">
            {showPostmark && (
              <div className="flex items-center justify-end gap-2">
                <div
                  className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-dashed bg-white/60 p-1 text-center"
                  style={{ borderColor: accent, transform: "rotate(9deg)" }}
                >
                  <InlineText
                    value={pg.extras?.stampTop || "BƯU ĐIỆN"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "stampTop", v)}
                    className="font-mono-meta text-[8px] font-semibold"
                  />
                  <InlineText
                    value={pg.extras?.stampMid || pg.date}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "stampMid", v)}
                    className="font-mono-meta text-[7.5px] opacity-75"
                  />
                </div>
              </div>
            )}

            <div className="wb-torn-paper flex flex-1 flex-col justify-center space-y-2 bg-[#FFF6D6] p-4 text-[#2A2725] wb-polaroid-shadow">
              <span className="font-mono-meta text-[9px] font-semibold uppercase tracking-wider" style={{ color: accent }}>
                THƯ TRONG PHONG BÌ · {pg.date}
              </span>
              <InlineText
                as="h2"
                value={customTitle}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="font-editorial text-base sm:text-lg italic font-semibold leading-snug"
              />
              <InlineText
                as="p"
                value={pg.story}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15px] leading-relaxed text-[#463F3A]"
              />
            </div>

            <div className="flex items-center justify-between border-t border-dashed border-current/25 pt-1.5 font-mono-meta text-[9px] opacity-75">
              <InlineText
                value={pg.extras?.postalCode || "PAR AVION"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "postalCode", v)}
              />
              <span>{pg.photoIds?.length || 0} ẢNH</span>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (layout === "stamp-sheet") {
    bodyNode = (
      <div className="flex flex-1 flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2 border-b border-dashed border-current/25 pb-2">
          <div className="min-w-0">
            <span className="block font-mono-meta text-[9.5px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
              BỘ TEM SƯU TẦM · TRANG {num} / {total}
            </span>
            <InlineText
              as="h2"
              value={customTitle}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-editorial text-lg italic font-semibold leading-snug"
            />
          </div>
          <span
            className="shrink-0 rounded-[2px] px-2.5 py-1 font-mono-meta text-[9.5px] font-semibold text-white"
            style={{ backgroundColor: accent, transform: "rotate(-2deg)" }}
          >
            PAR AVION
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {renderAirmailPhoto(0, "h-28", -1, true)}
          {renderAirmailPhoto(1, "h-28", 1.2, true)}
          {renderAirmailPhoto(2, "h-28", 0.8, true)}
          {renderAirmailPhoto(3, "h-28", -1.2, true)}
        </div>

        <div className="flex items-center gap-2 py-0.5">
          <div className="flex-1 border-t border-dashed border-current/30" />
          <span className="font-mono-meta text-[8.5px] uppercase tracking-widest opacity-60">
            NẾP GẤP THƯ · FOLD LINE
          </span>
          <div className="flex-1 border-t border-dashed border-current/30" />
        </div>

        <div className="wb-pat-lined flex items-center justify-between gap-3 rounded-sm border border-black/10 bg-white/85 p-3.5 text-[#2A2725]">
          <div className="flex-1 space-y-1">
            <span className="block font-mono-meta text-[9px] text-[#355B9F]">{pg.date}</span>
            <InlineText
              as="p"
              value={pg.story}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[15px] leading-relaxed text-[#3A3532]"
            />
          </div>
          {showPostmark && (
            <div
              className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed p-1 text-center"
              style={{ borderColor: accent, transform: "rotate(-10deg)" }}
            >
              <InlineText
                value={pg.extras?.stampTop || "ĐÀ LẠT"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "stampTop", v)}
                className="font-mono-meta text-[7.5px] font-semibold"
              />
              <InlineText
                value={pg.extras?.stampMid || pg.date}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "stampMid", v)}
                className="font-mono-meta text-[7.5px] opacity-75"
              />
            </div>
          )}
        </div>
      </div>
    );
  } else {
    bodyNode = (
      <div className="flex flex-1 flex-col gap-3.5">
        <div
          className="flex items-center justify-between gap-2 rounded-[2px] border-2 bg-[#FFF6D6] px-3 py-2 text-[#2A2725]"
          style={{ borderColor: accent }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="shrink-0 px-2 py-0.5 font-mono-meta text-[9px] font-semibold text-white"
              style={{ backgroundColor: accent }}
            >
              TELEGRAM
            </span>
            <InlineText
              value={customTitle}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="truncate font-editorial text-sm italic font-semibold"
            />
          </div>
          <span className="shrink-0 font-mono-meta text-[9px] font-semibold" style={{ color: accent }}>
            {num}/{total}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
          <div className="sm:col-span-6 grid grid-cols-2 gap-3">
            {renderAirmailPhoto(0, "h-32", -2)}
            <div className="mt-3">{renderAirmailPhoto(1, "h-32", 2)}</div>
          </div>
          <div className="sm:col-span-6 space-y-2">
            <span className="block font-mono-meta text-[9px] uppercase opacity-65">
              BĂNG ĐIỆN TÍN · STOP LINES
            </span>
            {(["telegram1", "telegram2", "telegram3"] as const).map((k, ki) => (
              <div
                key={k}
                className="border-l-4 bg-white/90 px-2.5 py-1.5 font-mono-meta text-[10px] leading-snug text-[#2A2725] shadow-sm"
                style={{ borderColor: accent }}
              >
                <InlineText
                  value={
                    pg.extras?.[k] ||
                    (ki === 0
                      ? "STOP. ĐÃ ĐẾN ĐIỂM DỪNG AN TOÀN."
                      : ki === 1
                      ? "STOP. THỜI TIẾT TUYỆT ĐẸP."
                      : "STOP. ĐÃ GỬI BƯU THIẾP VỀ NHÀ.")
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, k, v)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 rounded-sm border border-dashed border-current/25 bg-white/75 p-3 text-[#2A2725]">
          <div className="flex items-center justify-between font-mono-meta text-[9px] opacity-75">
            <span className="font-semibold uppercase tracking-wider">HỘ CHIẾU DẤU MỘC · PASSPORT</span>
            <InlineText
              value={pg.extras?.postalCode || "AIR MAIL · 2026"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "postalCode", v)}
              className="font-semibold"
            />
          </div>
          <div className="grid grid-cols-3 gap-2 py-1">
            {(
              [
                { tk: "visa1Top", bk: "visa1Bot", defT: "ĐÀ LẠT", defB: "14.02", col: "#9D3D26", rot: -8, round: true },
                { tk: "visa2Top", bk: "visa2Bot", defT: "CẦU ĐẤT", defB: "1.650M", col: "#4C6544", rot: 6, round: false },
                { tk: "visa3Top", bk: "visa3Bot", defT: "VIỆT NAM", defB: "2026", col: "#355B9F", rot: -5, round: true },
              ] as const
            ).map((v) => (
              <div
                key={v.tk}
                className={`mx-auto flex h-18 w-18 flex-col items-center justify-center border-2 border-dashed bg-white/80 p-1 text-center ${
                  v.round ? "rounded-full" : "rounded-sm"
                }`}
                style={{ borderColor: v.col, transform: `rotate(${v.rot}deg)` }}
              >
                <InlineText
                  value={pg.extras?.[v.tk] || v.defT}
                  canEdit={canEdit}
                  onCommit={(val) => updatePageExtra(pageIndex, v.tk, val)}
                  className="font-mono-meta text-[8.5px] font-semibold leading-tight"
                />
                <InlineText
                  value={pg.extras?.[v.bk] || v.defB}
                  canEdit={canEdit}
                  onCommit={(val) => updatePageExtra(pageIndex, v.bk, val)}
                  className="mt-0.5 font-mono-meta text-[8px] opacity-75"
                />
              </div>
            ))}
          </div>
          <InlineText
            as="p"
            value={pg.story}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="text-center font-handwriting text-[14.5px] text-[#463F3A]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative z-10 flex flex-1 flex-col ${borderCls}`}>
      <div
        className={`flex flex-1 flex-col justify-between rounded-[3px] ${pad}`}
        style={borderId !== "none" ? { backgroundColor: paper } : undefined}
      >
        {bodyNode}
        {metaFooter}
      </div>
    </div>
  );
}
