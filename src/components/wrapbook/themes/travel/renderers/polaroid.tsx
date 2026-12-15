"use client";

import type React from "react";
import { ImagePlus, Scissors, Ticket } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  getPhotoFocalClass,
  getPolaroidLayout,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderPolaroidPageInner(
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
    renderPolaroidCard,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const layout = getPolaroidLayout(pg, pageIndex);
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const totalStr = String(pages.length).padStart(2, "0");
  const pad = isSpreadHalf ? "p-6 sm:p-8" : "p-8 sm:p-12";
  const showStamp = pg.extras?.showStamp !== "false";
  const showRoute = pg.extras?.showRoute !== "false";
  const showNote = pg.extras?.showNote !== "false";

  const kraftNote = showNote ? (
    <div
      className="relative bg-[#EADBC8] text-[#2A2421] wb-torn-paper px-5 py-4 wb-polaroid-shadow"
      style={{ transform: "rotate(1.4deg)" }}
    >
      <InlineText
        value={pg.extras?.noteLabel || ""}
        placeholder="GHI CHÚ VIẾT TAY"
        canEdit={canEdit}
        onCommit={(v) => updatePageExtra(pageIndex, "noteLabel", v)}
        className="block font-mono-meta text-[9px] font-semibold uppercase tracking-[0.16em] mb-1"
      />
      <InlineText
        as="p"
        value={pg.extras?.quote || pg.story}
        placeholder="“Không cần thẳng hàng — chỉ cần dán đúng nơi tim mình thấy vui nhất.”"
        canEdit={canEdit}
        onCommit={(v) => updatePageExtra(pageIndex, "quote", v)}
        className="font-editorial italic text-[14.5px] leading-snug"
      />
    </div>
  ) : null;

  const ticketCard = (
    <div
      className="rounded-sm border bg-[#FFF6D6] text-[#2A2421] p-3.5 wb-polaroid-shadow"
      style={{ borderColor: "rgba(42,36,33,0.16)", transform: "rotate(-2deg)" }}
    >
      <div className="flex items-center justify-between border-b border-dashed border-black/15 pb-1 mb-1.5">
        <InlineText
          value={pg.extras?.ticketTitle || ""}
          placeholder={`NHẬT KÝ NGÀY ${numStr}`}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "ticketTitle", v)}
          className="font-mono-meta text-[9px] font-semibold uppercase"
        />
        <Ticket className="h-3 w-3 shrink-0" style={{ color: "var(--wb-accent)" }} />
      </div>
      <InlineText
        as="p"
        value={pg.extras?.ticketBody || ""}
        placeholder="Tâm trạng: Rất bình yên · 18°C"
        canEdit={canEdit}
        onCommit={(v) => updatePageExtra(pageIndex, "ticketBody", v)}
        className="font-editorial italic text-[13.5px] leading-snug"
      />
    </div>
  );

  let bodyNode: React.ReactNode = null;

  if (layout === "collage-duet") {
    bodyNode = (
      <div className="relative z-10 my-auto py-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
          <div className="pt-1">
            {renderPolaroidCard(pg, pageIndex, 0, { aspect: "aspect-square", tilt: "-2.5deg" })}
          </div>
          <div className="sm:mt-9">
            {renderPolaroidCard(pg, pageIndex, 1, { aspect: "aspect-square", tilt: "2.5deg" })}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-1">
          <div className="sm:col-span-7">{kraftNote}</div>
          <div className="sm:col-span-5">{ticketCard}</div>
        </div>
      </div>
    );
  } else if (layout === "collage-trio") {
    bodyNode = (
      <div className="relative z-10 my-auto py-5 space-y-5">
        <div className="grid grid-cols-3 gap-3 items-start pt-2">
          <div>
            {renderPolaroidCard(pg, pageIndex, 0, {
              aspect: "aspect-[3/4]",
              tilt: "-3deg",
              compact: true,
            })}
          </div>
          <div className="mt-4">
            {renderPolaroidCard(pg, pageIndex, 1, {
              aspect: "aspect-[3/4]",
              tilt: "1.5deg",
              compact: true,
            })}
          </div>
          <div>
            {renderPolaroidCard(pg, pageIndex, 2, {
              aspect: "aspect-[3/4]",
              tilt: "3deg",
              compact: true,
            })}
          </div>
        </div>
        {kraftNote && <div className="max-w-md mx-auto pt-2">{kraftNote}</div>}
      </div>
    );
  } else if (layout === "collage-strip") {
    bodyNode = (
      <div className="relative z-10 my-auto py-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        <div className="sm:col-span-7 space-y-4">
          {renderPolaroidCard(pg, pageIndex, 0, { aspect: "aspect-[4/3]", tilt: "-2deg" })}
          {kraftNote}
        </div>
        <div className="sm:col-span-5 space-y-4">
          {renderPolaroidCard(pg, pageIndex, 1, {
            aspect: "aspect-[4/3]",
            tilt: "2.5deg",
            compact: true,
          })}
          {renderPolaroidCard(pg, pageIndex, 2, {
            aspect: "aspect-[4/3]",
            tilt: "-2deg",
            compact: true,
          })}
        </div>
      </div>
    );
  } else {
    // Collage Hero (Large Polaroid + Circular Cameo + Kraft Note + Ticket)
    const cameoId = pg.photoIds?.[1];
    const cameoPhoto = cameoId ? photoMap.get(cameoId) : undefined;
    bodyNode = (
      <div className="relative z-10 my-auto py-5 space-y-5">
        <div className="relative mx-auto max-w-[440px]">
          {renderPolaroidCard(pg, pageIndex, 0, { aspect: "aspect-[16/11]", tilt: "-2deg" })}
          <div
            onClick={(e) => {
              e.stopPropagation();
              if (!canEdit) return;
              onSelectPage(pg.id);
              setPhotoTarget({ pageIndex, slotIndex: 1 });
              setOpenPopover("photo");
            }}
            className="group absolute -bottom-7 -right-3 sm:-right-6 z-20 h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border-4 border-white wb-polaroid-shadow cursor-pointer bg-[#F3ECE6]"
            style={{ transform: "rotate(5deg)" }}
          >
            {cameoPhoto ? (
              <img
                src={cameoPhoto.imageUrl}
                alt={cameoPhoto.caption || "Ảnh tròn"}
                crossOrigin="anonymous"
                className={`h-full w-full object-cover ${getPhotoFocalClass(pg, cameoPhoto.photoId)} transition duration-500 group-hover:scale-105`}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[#6A5851]">
                <ImagePlus className="h-5 w-5" />
              </div>
            )}
          </div>
        </div>
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-7">{kraftNote}</div>
          <div className="sm:col-span-5">{ticketCard}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {showRoute && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full z-[3]"
          viewBox="0 0 600 760"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 80 140 C 260 170, 480 210, 490 360 C 500 500, 140 470, 130 620 C 125 690, 340 710, 480 680"
            stroke="var(--wb-accent)"
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeDasharray="6 7"
            strokeLinecap="round"
          />
        </svg>
      )}
      <div className={`relative z-10 ${pad} flex flex-1 flex-col justify-between`}>
        <header className="relative z-10 flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border bg-[#FFF6D6]/90 px-2.5 py-0.5 font-mono-meta text-[9.5px] uppercase tracking-[0.14em] text-[#2A2421]"
              style={{ borderColor: "var(--wb-hairline)" }}
            >
              <Scissors className="h-3 w-3 shrink-0" style={{ color: "var(--wb-accent)" }} />
              <InlineText
                value={pg.extras?.polaroidTag || ""}
                placeholder={`COLLAGE · TRANG ${numStr}`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "polaroidTag", v)}
              />
            </span>
            <InlineText
              as="h2"
              value={customTitle}
              placeholder={`Mảnh ký ức trang ${numStr}`}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-editorial italic font-semibold leading-tight ${
                isSpreadHalf ? "text-[26px] sm:text-[30px]" : "text-[32px] sm:text-[36px]"
              }`}
            />
          </div>

          {showStamp && (
            <div
              className="inline-flex h-[74px] w-[74px] shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed bg-[#FFF6D6]/90 text-center text-[#2A2421] shadow-sm"
              style={{ borderColor: "var(--wb-accent)", transform: "rotate(-9deg)" }}
            >
              <InlineText
                value={pg.extras?.stampTop || ""}
                placeholder="WANDERLOG"
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "stampTop", v)}
                className="font-mono-meta text-[8px] font-semibold uppercase tracking-widest"
              />
              <InlineText
                value={pg.extras?.stampMid || ""}
                placeholder={`${numStr} · 26`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "stampMid", v)}
                className="font-editorial text-[13px] font-semibold italic leading-tight"
              />
              <InlineText
                value={pg.extras?.stampBot || ""}
                placeholder="VIỆT NAM"
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "stampBot", v)}
                className="font-mono-meta text-[7.5px] uppercase opacity-70"
              />
            </div>
          )}
        </header>

        {bodyNode}

        <footer
          className="relative z-10 mt-5 flex items-center justify-between border-t pt-3 font-mono-meta text-[9.5px] uppercase tracking-[0.15em] opacity-70"
          style={{ borderColor: "var(--wb-hairline)" }}
        >
          <InlineText
            value={pg.location}
            placeholder={authorName || "Việt Nam"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
            className="truncate"
          />
          <span className="shrink-0">
            TRANG {numStr} / {totalStr}
          </span>
        </footer>
      </div>
    </>
  );
}
