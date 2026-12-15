"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  WIDESCREEN_GRADES,
  getPhotoFocalClass,
  getWidescreenLayout,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderWidescreenPageInner(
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

  const layout = getWidescreenLayout(pg, pageIndex);
  const gradeId = pg.extras?.wideGrade || "deep";
  const grade = WIDESCREEN_GRADES.find((g) => g.id === gradeId) || WIDESCREEN_GRADES[0];
  const showReticle = pg.extras?.wideShowReticle !== "false";
  const showBrackets = pg.extras?.wideShowBrackets !== "false";
  const showLetterbox = pg.extras?.wideShowLetterbox === "true";
  const showGrain = pg.extras?.wideShowGrain !== "false";
  const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-8";
  const numStr = String(pageIndex + 1).padStart(2, "0");

  const bgPid = pg.photoIds?.[0];
  const bgPhoto = bgPid ? photoMap.get(bgPid) : undefined;

  const glassStyle: React.CSSProperties = {
    backgroundColor: grade.glassBg,
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    border: "1px solid rgba(255,255,255,0.20)",
  };

  const gpsTxt = pg.extras?.wideGps || "11.8812° N · 108.5624° E";
  const elevTxt = pg.extras?.wideElev || "1,650 M";
  const weatherTxt = pg.extras?.wideWeather || "16°C · GOLDEN HOUR";
  const timeTxt = pg.extras?.wideTime || "06:10 AM";
  const tagTxt = pg.extras?.wideTag || "CINEMATIC PANORAMA · 2.39:1";
  const targetTxt = pg.extras?.wideTarget || "TARGET · 1,650M";

  const openSlot = (slotIdx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canEdit) return;
    onSelectPage(pg.id);
    setPhotoTarget({ pageIndex, slotIndex: slotIdx });
    setOpenPopover("photo");
  };

  return (
    <div
      className="relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden text-[#F4F2EC]"
      style={{ backgroundColor: grade.bg }}
    >
      {/* Full-bleed background photo */}
      <div
        onClick={(e) => openSlot(0, e)}
        className={`absolute inset-0 h-full w-full ${canEdit ? "cursor-pointer" : ""}`}
      >
        {bgPhoto ? (
          <img
            src={bgPhoto.imageUrl}
            alt={bgPhoto.caption || "Cinematic Panorama"}
            crossOrigin="anonymous"
            className={`h-full w-full object-cover ${getPhotoFocalClass(pg, bgPhoto.photoId)}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-1 text-white/50">
            <ImagePlus className="h-5 w-5" />
            <span className="font-mono-meta text-[9px] uppercase">{canEdit ? "Chọn ảnh" : "Chưa có ảnh"}</span>
          </div>
        )}
      </div>

      {/* Vignette & optional grain */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            layout === "end-credits"
              ? "rgba(13, 19, 26, 0.78)"
              : `linear-gradient(180deg, ${grade.topVignette} 0%, rgba(0,0,0,0.08) 38%, rgba(0,0,0,0.18) 60%, ${grade.botVignette} 100%)`,
        }}
      />
      {showGrain && (
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.65) 0.5px, transparent 0.5px)",
            backgroundSize: "3px 3px",
          }}
        />
      )}

      {/* Optional 2.39:1 Letterbox bars */}
      {showLetterbox && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-4 bg-black/90" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-4 bg-black/90" />
        </>
      )}

      {/* Corner Viewfinder Brackets */}
      {showBrackets && (
        <div className="pointer-events-none absolute inset-3.5 z-10">
          <span className="absolute left-0 top-0 h-3.5 w-3.5 border-l border-t border-white/35" />
          <span className="absolute right-0 top-0 h-3.5 w-3.5 border-r border-t border-white/35" />
          <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-white/35" />
          <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-white/35" />
        </div>
      )}

      {/* Center HUD Reticle variants */}
      {showReticle && layout !== "end-credits" && (
        <>
          {(layout === "horizon-cinema" || layout === "golden-target" || layout === "summit-wind") && (
            <div className="pointer-events-none absolute left-1/2 top-[43%] z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/55">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: grade.accent }} />
                <span className="absolute -top-2 left-1/2 h-2 w-px -translate-x-1/2 bg-white/60" />
                <span className="absolute -bottom-2 left-1/2 h-2 w-px -translate-x-1/2 bg-white/60" />
              </div>
              <span className="h-px w-6 bg-white/45" />
              <span className="rounded px-2 py-0.5 font-mono-meta text-[8px] text-white" style={glassStyle}>
                {targetTxt}
              </span>
            </div>
          )}
          {layout === "arctic-horizon" && (
            <div className="pointer-events-none absolute inset-x-7 top-1/2 z-10 flex items-center">
              <span className="h-px flex-1 bg-white/25" />
              <span className="mx-2 flex h-6 w-6 rotate-45 items-center justify-center border border-white/60">
                <span className="h-1.5 w-1.5 -rotate-45 rounded-full bg-white" />
              </span>
              <span className="h-px flex-1 bg-white/25" />
            </div>
          )}
          {layout === "altitude-scale" && (
            <div className="pointer-events-none absolute bottom-24 right-4 top-20 z-10 flex flex-col items-end justify-between font-mono-meta text-[8px] text-white/50">
              <span>1600M —</span>
              <span>1550M —</span>
              <span style={{ color: grade.accent }}>1510M ◀</span>
              <span>1450M —</span>
            </div>
          )}
          {layout === "anamorphic-rail" && (
            <div className="pointer-events-none absolute left-[54%] top-[45%] z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded border border-white/55">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: grade.accent }} />
              </div>
              <span className="rounded px-2 py-0.5 font-mono-meta text-[8px] text-white" style={glassStyle}>
                LOCO #DL-05
              </span>
            </div>
          )}
          {layout === "compass-pass" && (
            <div className="pointer-events-none absolute left-1/2 top-14 z-10 -translate-x-1/2">
              <div className="rounded-full px-3.5 py-1 font-mono-meta text-[8px] tracking-[0.16em] text-white/90" style={glassStyle}>
                W ··· 225° SW ··· S
              </div>
            </div>
          )}
        </>
      )}

      {/* Foreground Content */}
      <div className={`relative z-10 flex flex-1 h-full flex-col justify-between gap-5 ${padCls}`}>
        {/* Top HUD Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono-meta text-[8.5px]" style={glassStyle}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: grade.accent }} />
            <span>ARCHIVE // WL-{numStr}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <InlineText
              value={elevTxt}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "wideElev", v)}
              className="rounded-full px-2.5 py-1 font-mono-meta text-[8.5px]"
              style={{ ...glassStyle, color: grade.accent }}
            />
            <InlineText
              value={weatherTxt}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "wideWeather", v)}
              className="rounded-full px-2.5 py-1 font-mono-meta text-[8.5px] text-white/90"
              style={glassStyle}
            />
          </div>
        </div>

        {layout === "end-credits" ? (
          <div className="my-auto space-y-4 rounded-xl p-5" style={glassStyle}>
            <div className="space-y-1">
              <InlineText value={tagTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "wideTag", v)} className="block font-mono-meta text-[8.5px] uppercase tracking-[0.16em]" style={{ color: grade.accent }} />
              <InlineText value={customTitle || "Hành Trình Qua Ống Kính Điện Ảnh"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-xl font-semibold italic text-white" />
              <InlineText value={pg.story || "Toàn bộ khung hình toàn cảnh và thông số GPS đã được lưu trữ trọn vẹn."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] text-white/80" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center font-mono-meta">
              <div className="rounded-lg border border-white/15 bg-white/8 p-2">
                <div className="text-base font-semibold" style={{ color: grade.accent }}>486</div>
                <div className="text-[8px] text-white/65">KM TOTAL</div>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/8 p-2">
                <div className="text-base font-semibold text-white">10</div>
                <div className="text-[8px] text-white/65">FRAMES</div>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/8 p-2">
                <div className="text-base font-semibold text-white/90">{elevTxt}</div>
                <div className="text-[8px] text-white/65">MAX ELEV</div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((si) => {
                const pid = pg.photoIds?.[si % Math.max(1, pg.photoIds?.length || 1)];
                const photo = pid ? photoMap.get(pid) : undefined;
                return (
                  <div key={si} onClick={(e) => openSlot(si, e)} className={`overflow-hidden rounded border border-white/20 bg-black/40 ${canEdit ? "cursor-pointer" : ""}`}>
                    {photo ? <img src={photo.imageUrl} alt={`Scene ${si + 1}`} crossOrigin="anonymous" className={`h-14 w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)}`} loading="lazy" decoding="async" /> : <div className="h-14 w-full bg-white/5" />}
                    <div className="px-1.5 py-0.5 font-mono-meta text-[7.5px] text-white/75">SCENE 0{si + 1}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-auto space-y-3">
            <div className="grid grid-cols-12 items-end gap-3.5">
              <div className="col-span-7 space-y-1">
                <InlineText value={tagTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "wideTag", v)} className="block font-mono-meta text-[8px] uppercase tracking-[0.16em]" style={{ color: grade.accent }} />
                <InlineText value={customTitle || "Đường Chân Trời Cao Nguyên"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-xl font-semibold italic leading-tight text-white drop-shadow-sm" />
                <InlineText value={pg.story || "Khung hình rộng kết hợp lớp kính mờ hiển thị độ cao, tọa độ GPS và ánh sáng thực tế."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed text-white/80" />
              </div>
              <div className="col-span-5 rounded-xl p-3 font-mono-meta text-[8.5px] space-y-1.5" style={glassStyle}>
                <div className="flex justify-between border-b border-white/15 pb-1 text-white/70">
                  <span>GPS TELEMETRY</span>
                  <InlineText value={timeTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "wideTime", v)} style={{ color: grade.accent }} />
                </div>
                <InlineText value={gpsTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "wideGps", v)} className="block text-white/95" />
                <div className="flex justify-between border-t border-white/15 pt-1 text-white/70">
                  <span>{layout === "blue-night" ? "35MM F/1.4" : layout === "coastal-wide" ? "24MM WIDE" : "35MM ANAMORPHIC"}</span>
                  <span>{elevTxt}</span>
                </div>
              </div>
            </div>

            {layout === "horizon-cinema" && (
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((si) => {
                  const pid = pg.photoIds?.[si];
                  const photo = pid ? photoMap.get(pid) : undefined;
                  return (
                    <div key={si} onClick={(e) => openSlot(si, e)} className={`overflow-hidden rounded-lg ${canEdit ? "cursor-pointer" : ""}`} style={glassStyle}>
                      {photo ? <img src={photo.imageUrl} alt={`Scene ${si}`} crossOrigin="anonymous" className={`h-14 w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)}`} loading="lazy" decoding="async" /> : <div className="flex h-14 items-center justify-center font-mono-meta text-[8px] text-white/50">SCENE 0{si}</div>}
                      <div className="flex justify-between px-2 py-0.5 font-mono-meta text-[7.5px] text-white/80">
                        <span>SCENE 0{si}</span>
                        <span style={{ color: grade.accent }}>0{si + 5}:15</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
