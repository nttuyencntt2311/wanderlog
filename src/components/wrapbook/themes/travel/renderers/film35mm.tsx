"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  FILM_STOCKS,
  getFilm35mmLayout,
  getFilmStock,
  getPageAccent,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderFilm35mmPageInner(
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

  const layout = getFilm35mmLayout(pg, pageIndex);
  const stockId = getFilmStock(pg, pageIndex);
  const stockMeta = FILM_STOCKS.find((s) => s.id === stockId) || FILM_STOCKS[0];
  const accent = getPageAccent(pg);
  const showDust = pg.extras?.filmDust !== "false";
  const showSafelight = pg.extras?.filmSafelight === "true";
  const showLightLeak = pg.extras?.filmLightLeak === "true";
  const rollNo = pg.extras?.rollNo || `ROLL NO. 00${Math.floor(pageIndex / 2) + 4}`;
  const cameraTxt = pg.extras?.cameraSpec || "Nikon FM2 · 50mm f/1.8";
  const expTxt = pg.extras?.exposureSpec || "ISO 400 · f/2.8 · 1/250s";
  const stampTxt = pg.extras?.filmStamp || "EXPOSED · 36 EXP";
  const dateTxt = pg.date || "13/12/2026";
  const locTxt = pg.location || "ĐÀ LẠT, VIỆT NAM";

  const sprocketsH = (count: number, holeBg: string) => (
    <div className="flex h-[15px] items-center justify-between gap-1 bg-[#0D0C0B] px-2">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="h-[7px] w-[10px] shrink-0 rounded-[2px] shadow-inner"
          style={{ backgroundColor: holeBg }}
        />
      ))}
    </div>
  );

  const sprocketsV = (count: number) => (
    <div className="flex w-[14px] shrink-0 flex-col items-center justify-between gap-1 bg-[#140F0B] py-1.5">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="h-[10px] w-[7px] rounded-[2px] bg-[#F2ECE0] shadow-inner"
        />
      ))}
    </div>
  );

  const renderFilmPhoto = (
    slotIdx: number,
    aspectCls = "aspect-[4/3]",
    mode: "normal" | "negative" | "under" | "green-neg" = "normal",
    overrideFilter?: string
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    let imgFilter = overrideFilter || stockMeta.filter;
    if (mode === "negative") {
      imgFilter = "invert(0.9) sepia(0.85) hue-rotate(-22deg) saturate(2.4) contrast(0.92)";
    } else if (mode === "under") {
      imgFilter = "brightness(0.56) contrast(0.86) sepia(0.22)";
    } else if (mode === "green-neg") {
      imgFilter = "invert(0.88) sepia(0.6) hue-rotate(52deg) saturate(1.7) contrast(0.94)";
    }
    return (
      <div
        onClick={(e) => {
          e.stopPropagation();
          if (!canEdit) return;
          onSelectPage(pg.id);
          setPhotoTarget({ pageIndex, slotIndex: slotIdx });
          setOpenPopover("photo");
        }}
        className={`group relative w-full overflow-hidden bg-[#181614] ${aspectCls} ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {photo ? (
          <img
            src={photo.imageUrl}
            alt={photo.caption || `Khung phim ${slotIdx + 1}`}
            crossOrigin="anonymous"
            className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} transition duration-300 group-hover:scale-[1.02]`}
            style={{ filter: imgFilter }}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#9E9388]">
            <ImagePlus className="h-4 w-4 opacity-75" />
            <span className="font-mono-meta text-[8.5px] uppercase tracking-wider">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
        {canEdit && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 font-mono-meta text-[9px] uppercase tracking-wider text-[#FFF7EB] opacity-0 transition group-hover:opacity-100">
            Đổi ảnh
          </div>
        )}
      </div>
    );
  };

  const photoCorners = (
    <>
      <span className="pointer-events-none absolute -left-0.5 -top-0.5 z-10 h-3 w-3 bg-[linear-gradient(135deg,#211D1A_50%,transparent_50%)]" />
      <span className="pointer-events-none absolute -right-0.5 -top-0.5 z-10 h-3 w-3 bg-[linear-gradient(225deg,#211D1A_50%,transparent_50%)]" />
      <span className="pointer-events-none absolute -bottom-0.5 -left-0.5 z-10 h-3 w-3 bg-[linear-gradient(45deg,#211D1A_50%,transparent_50%)]" />
      <span className="pointer-events-none absolute -bottom-0.5 -right-0.5 z-10 h-3 w-3 bg-[linear-gradient(315deg,#211D1A_50%,transparent_50%)]" />
    </>
  );

  const padCls = isSpreadHalf ? "p-5" : "p-6 sm:p-7";
  let surfaceStyle: React.CSSProperties = { backgroundColor: "#141311", color: "#EFE8DC" };
  let bodyContent: React.ReactNode = null;

  if (layout === "cover-archive") {
    surfaceStyle = {
      background: "radial-gradient(circle at 80% 15%, #2B241E 0%, #191613 60%, #12100E 100%)",
      color: "#F3EAD9",
    };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <span className="font-mono-meta text-[9px] uppercase tracking-[0.16em]" style={{ color: accent }}>
            ANALOG FILM ARCHIVE · VOL. 04
          </span>
          <span className="rounded-[2px] border-[1.5px] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.12em]" style={{ borderColor: accent, color: accent }}>
            <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
          </span>
        </div>

        <div className="border-[1.5px] bg-[#FFF6E8]/[0.03] p-3.5" style={{ borderColor: "rgba(227,155,75,0.45)" }}>
          <InlineText
            value={pg.extras?.subtitle || "36 FRAMES OF MEMORY"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "subtitle", v)}
            className="block font-mono-meta text-[8.5px] uppercase tracking-[0.14em] text-[#B6ABA0]"
          />
          <InlineText
            value={customTitle || "THE ANALOG ARCHIVE"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className="mt-1.5 block font-editorial text-[28px] font-bold leading-tight text-[#FAF2E4]"
          />
          <div className="mt-3 flex items-center justify-between border-t border-[#E39B4B]/30 pt-2 font-mono-meta text-[9px]" style={{ color: accent }}>
            <InlineText value={rollNo} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "rollNo", v)} />
            <span>{stockMeta.code}</span>
            <InlineText value={dateTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))} />
          </div>
        </div>

        <div className="grid flex-1 grid-cols-12 items-center gap-3.5">
          <div className="col-span-8 relative -rotate-1 bg-[#F4EFE4] p-2 pb-4 text-[#211C17] shadow-xl">
            {photoCorners}
            {renderFilmPhoto(0, "aspect-[4/3]")}
            <div className="mt-1.5 flex justify-between font-mono-meta text-[8px] text-[#6D6256]">
              <span>COVER PROOF · 35MM</span>
              <span>FRAME 01A</span>
            </div>
          </div>
          <div className="col-span-4 flex flex-col gap-2.5">
            <div className="rounded border border-white/15 p-2 font-mono-meta text-[8px] text-[#C8BEB2]">
              <div className="mb-1 font-bold" style={{ color: accent }}>DX 400 / 36</div>
              <div className="mb-1.5 grid h-4 grid-cols-4 gap-0.5">
                <span className="bg-[#E5DFD3]" /><span className="bg-[#2A2622]" /><span className="bg-[#E5DFD3]" /><span className="bg-[#E5DFD3]" />
              </div>
              <InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} />
            </div>
            <InlineText
              value={pg.story || "Cuốn nhật ký lưu trữ trọn bộ cuộn phim 35mm từ sáng sớm tới buổi tối trong phòng tối."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[15px] leading-snug text-[#F2E4D0]"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded bg-[#0B0A09]">
          {sprocketsH(15, "#24201C")}
          <div className="flex justify-between px-2.5 py-1 font-mono-meta text-[8px]" style={{ color: accent }}>
            <span>▶ FILM LEADER · 00</span>
            <InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} />
            <InlineText value={locTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))} />
          </div>
        </div>
      </div>
    );
  } else if (layout === "contact-sheet") {
    surfaceStyle = { backgroundColor: "#141311", color: "#EFE8DC" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-[#EFE8DC]/20 pb-2">
          <div>
            <div className="font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: accent }}>
              <InlineText value={rollNo} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "rollNo", v)} /> · {stockMeta.code} · 36 EXP
            </div>
            <InlineText
              value={customTitle || "CONTACT SHEET #04"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-0.5 block font-editorial text-[21px] font-semibold"
            />
          </div>
          <span className="-rotate-2 rounded-[2px] border-[1.5px] border-[#E35345] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#E35345]">
            <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
          </span>
        </div>

        <div className="overflow-hidden rounded border border-white/10 bg-[#0B0A09]">
          {sprocketsH(15, "#262320")}
          <div className="flex justify-between px-2.5 py-0.5 font-mono-meta text-[8px] text-[#D79647]">
            <span>▶ 14A · {stockMeta.code}</span><span>SAFETY FILM 5063</span><span>15A ▶</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 bg-[#0D0C0B] p-2.5">
            <div>
              <div className="border border-white/15">{renderFilmPhoto(0, "aspect-[3/2]")}</div>
              <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#B6ABA0]">
                <span>FRAME 14A · f/2.8</span><span className="text-[#D79647]">1/250s</span>
              </div>
            </div>
            <div>
              <div className="relative border border-white/15">
                {renderFilmPhoto(1, "aspect-[3/2]")}
                <svg className="pointer-events-none absolute -inset-2 z-10 h-[calc(100%+16px)] w-[calc(100%+16px)]" viewBox="0 0 220 155" fill="none">
                  <path d="M18 32 C 55 4, 175 6, 206 38 C 224 72, 202 136, 152 146 C 85 154, 14 134, 12 82 C 10 48, 34 22, 62 18" stroke="#E34B3E" strokeWidth="3.2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#B6ABA0]">
                <span>FRAME 15A · KEEP</span><span className="font-handwriting text-[13px] text-[#E35345]">★ PRINT!</span>
              </div>
            </div>
          </div>
          {sprocketsH(15, "#262320")}
        </div>

        <div className="overflow-hidden rounded border border-white/10 bg-[#0B0A09]">
          {sprocketsH(15, "#262320")}
          <div className="flex justify-between px-2.5 py-0.5 font-mono-meta text-[8px] text-[#D79647]">
            <span>▶ 16A · AMBER NEGATIVE</span><span>UNDEREXPOSED -1 EV</span><span>17A ▶</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 bg-[#0D0C0B] p-2.5">
            <div>
              <div className="border border-white/15">{renderFilmPhoto(2, "aspect-[3/2]", "negative")}</div>
              <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#B6ABA0]">
                <span>FRAME 16A · NEG</span><span className="text-[#D79647]">AMBER</span>
              </div>
            </div>
            <div>
              <div className="border border-white/15">{renderFilmPhoto(3, "aspect-[3/2]", "under")}</div>
              <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#B6ABA0]">
                <span>FRAME 17A · -1 EV</span><span>FADED</span>
              </div>
            </div>
          </div>
          {sprocketsH(15, "#262320")}
        </div>

        <div className="mt-auto grid grid-cols-12 gap-3 border-t border-[#EFE8DC]/15 pt-2">
          <div className="col-span-7">
            <InlineText
              value={pg.story || "Khung 15A ánh sáng rõ nhất — khoanh bút sáp đỏ để rọi bản 8×10 giấy lụa mờ."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[15px] leading-snug text-[#F3E5CF]"
            />
          </div>
          <div className="col-span-5 text-right font-mono-meta text-[8px] leading-relaxed text-[#B6ABA0]">
            <InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} className="block" />
            <InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} className="block" />
            <InlineText value={locTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))} className="block text-[#D79647]" />
          </div>
        </div>
      </div>
    );
  } else if (layout === "film-canister") {
    surfaceStyle = { backgroundColor: "#F2ECE0", color: "#241F1A" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between border-b border-[#241F1A]/15 pb-2">
          <div>
            <span className="font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#9A5220]">
              SHOT ON FILM · {stockMeta.name}
            </span>
            <InlineText
              value={customTitle || "Nắng sớm tiệm cà phê gỗ"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-0.5 block font-editorial text-[21px] font-bold text-[#211C17]"
            />
          </div>
          <span className="rotate-2 rounded-[2px] border-[1.5px] border-[#8F3B24] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase text-[#8F3B24]">
            <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
          </span>
        </div>

        <div className="grid flex-1 grid-cols-12 gap-4">
          <div className="col-span-3 flex flex-col items-center">
            <svg viewBox="0 0 120 124" className="z-10 h-[106px] w-[102px] drop-shadow-md">
              <rect x="38" y="4" width="44" height="11" rx="2" fill="#2A2623" stroke="#14110F" strokeWidth="1.5" />
              <rect x="20" y="13" width="80" height="10" rx="3" fill="#1C1917" />
              <rect x="24" y="23" width="72" height="84" rx="3" fill="#D99B38" />
              <rect x="24" y="23" width="72" height="24" fill="#1E1B18" />
              <rect x="24" y="86" width="72" height="21" fill="#1E1B18" />
              <text x="60" y="39" textAnchor="middle" fill="#F2C76E" fontSize="8" fontWeight="700">35MM · 36 EXP</text>
              <text x="60" y="62" textAnchor="middle" fill="#1B1713" fontSize="8" fontWeight="700">{stockMeta.code.slice(0, 11)}</text>
              <rect x="33" y="68" width="54" height="14" rx="1.5" fill="#FAF4E6" stroke="#241E18" strokeWidth="0.8" />
              <text x="60" y="78" textAnchor="middle" fill="#241E18" fontSize="9">{rollNo.slice(0, 12)}</text>
              <rect x="20" y="106" width="80" height="10" rx="3" fill="#1C1917" />
              <rect x="14" y="27" width="10" height="76" rx="2" fill="#14110F" />
            </svg>
            <div className="-mt-1.5 flex w-[98px] flex-1 overflow-hidden rounded-[2px] bg-gradient-to-b from-[#522D12] via-[#6B3915] to-[#48260E] shadow-lg">
              {sprocketsV(12)}
              <div className="flex flex-1 flex-col gap-1.5 bg-[#763C12]/70 p-1">
                <div className="flex-1 border border-[#FFC682]/35">{renderFilmPhoto(2, "h-full min-h-[70px]", "negative")}</div>
                <div className="flex-1 border border-[#FFC682]/35">{renderFilmPhoto(3, "h-full min-h-[70px]", "negative")}</div>
                <div className="flex-1 border border-[#FFC682]/35">{renderFilmPhoto(0, "h-full min-h-[70px]", "negative")}</div>
              </div>
              {sprocketsV(12)}
            </div>
            <div className="h-5 w-16 bg-[#5A3114]" style={{ clipPath: "polygon(0 0, 100% 0, 74% 100%, 0 100%)" }} />
          </div>

          <div className="col-span-9 flex flex-col justify-between gap-3">
            <div className="relative -rotate-1 bg-[#FBF9F4] p-2 pb-4 shadow-lg">
              {photoCorners}
              {renderFilmPhoto(0, "aspect-[4/3]")}
              <div className="mt-1.5 flex items-center justify-between">
                <span className="font-handwriting text-[13.5px] text-[#3B3127]">Bản in 4×6 · {locTxt}</span>
                <span className="font-mono-meta text-[8px] text-[#8A7A68]">{stockMeta.name}</span>
              </div>
            </div>

            <div className="grid grid-cols-12 items-center gap-3">
              <div className="col-span-7 rotate-1 bg-[#FBF9F4] p-1.5 pb-3 shadow-md">
                {renderFilmPhoto(1, "aspect-[4/3]")}
                <div className="mt-1 font-mono-meta text-[7.5px] text-[#7A6C5E]">FRAME 12A · 35MM</div>
              </div>
              <div className="col-span-5 rounded border border-[#241F1A]/15 bg-[#FAF5E9] p-2.5 font-mono-meta text-[8.5px] leading-relaxed text-[#3A3229]">
                <div className="mb-1 font-bold text-[#9A5220]">THÔNG SỐ CHỤP</div>
                <InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} className="block" />
                <InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} className="block" />
                <InlineText value={dateTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))} className="block" />
              </div>
            </div>

            <div className="border-l-2 border-[#B6602A] pl-2.5">
              <InlineText
                value={pg.story || "Ánh nắng qua khung cửa gỗ lên tông mật ong rất dịu trên cuộn phim 35mm."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15px] leading-snug text-[#2E261E]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  } else if (layout === "darkroom-hang") {
    surfaceStyle = {
      background: "linear-gradient(165deg, #211212 0%, #141010 55%, #1A1111 100%)",
      color: "#F2E4DF",
    };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between border-b border-[#EB8272]/25 pb-2">
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" fill="none">
              <rect x="10" y="54" width="44" height="5" rx="1.5" fill="#D97B6C" />
              <rect x="44" y="10" width="4" height="44" fill="#9A5349" />
              <path d="M18 14h22v12l-5 6H23l-5-6V14z" fill="#E69282" stroke="#361816" strokeWidth="1.5" />
              <rect x="24" y="32" width="10" height="6" rx="1" fill="#A84B40" />
              <path d="M29 38 L14 54 L44 54 Z" fill="rgba(235, 86, 62, 0.24)" />
            </svg>
            <div>
              <div className="font-mono-meta text-[8px] uppercase tracking-[0.14em] text-[#E37464]">SAFELIGHT ROOM · {stockMeta.code}</div>
              <InlineText
                value={customTitle || "DEVELOPED IN THE DARKROOM"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[19px] font-semibold text-[#FAF0EC]"
              />
            </div>
          </div>
          <span className="rounded-[2px] border-[1.5px] border-[#E86F5E] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase text-[#E86F5E]">
            <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
          </span>
        </div>

        <div className="relative pt-4">
          <div className="absolute -left-6 -right-6 top-2.5 h-[2px] bg-gradient-to-r from-[#DC7864]/25 via-[#F0B4A5]/65 to-[#DC7864]/25" />
          <div className="grid grid-cols-12 items-start gap-4">
            <div className="col-span-7 relative -rotate-2 bg-[#F4EFE7] p-2 pb-5 text-[#211D1B] shadow-2xl">
              <span className="absolute -top-3.5 left-1/2 h-6 w-3 -translate-x-1/2 rounded-[2px] border border-[#3D2816] bg-gradient-to-b from-[#B58657] to-[#8C6139] shadow" />
              {renderFilmPhoto(0, "aspect-[4/5]")}
              <div className="mt-1.5 flex justify-between font-mono-meta text-[8px] text-[#554A44]">
                <span>PRINT 01 · B&amp;W</span><span>20°C / 7m30s</span>
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-3">
              <div className="relative rotate-2 bg-[#F4EFE7] p-1.5 pb-4 text-[#211D1B] shadow-2xl">
                <span className="absolute -top-3.5 left-1/2 h-6 w-3 -translate-x-1/2 rounded-[2px] border border-[#3D2816] bg-gradient-to-b from-[#B58657] to-[#8C6139] shadow" />
                {renderFilmPhoto(1, "aspect-[4/3]")}
                <div className="mt-1 font-handwriting text-[12.5px] text-[#3B302C]">Bản test tương phản #2</div>
              </div>
              <div className="rounded border border-[#EB8272]/25 bg-[#FFE8E0]/5 p-2.5">
                <div className="mb-1 font-mono-meta text-[8px] tracking-wider text-[#E37464]">DARKROOM LOG</div>
                <InlineText
                  value={pg.story || "Ngâm thuốc hiện 7 phút 30 giây, lắc nhẹ mỗi 60s. Hạt phim giữ chi tiết cực kỳ mềm."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="font-handwriting text-[14.5px] leading-snug text-[#F2DFDA]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-3 gap-2">
          {[
            { name: "DEVELOPER", sub: "D-76 · 7m30s", bg: "#8B3228", bd: "#E37464", tc: "#F5C2B8" },
            { name: "STOP BATH", sub: "Acetic · 30s", bg: "#6E4726", bd: "#D99B58", tc: "#F3D5B2" },
            { name: "FIXER", sub: "Rapid · 5m00s", bg: "#3A4248", bd: "#96A7B2", tc: "#D4E1EA" },
          ].map((b) => (
            <div key={b.name} className="flex items-center gap-2 rounded border border-[#E66E5C]/30 bg-[#FFE8E0]/5 p-2">
              <div className="h-6 w-4 shrink-0 rounded-[2px] border" style={{ backgroundColor: b.bg, borderColor: b.bd }} />
              <div>
                <div className="font-mono-meta text-[8.5px] font-bold" style={{ color: b.tc }}>{b.name}</div>
                <div className="font-mono-meta text-[7.5px] text-[#BDA29C]">{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } else if (layout === "slr-lightbox") {
    surfaceStyle = {
      background: "radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #F7F3EA 58%, #E9E2D4 100%)",
      color: "#1F1C18",
    };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#8C6C44]">LIGHTBOX TABLE · {rollNo}</div>
            <InlineText
              value={customTitle || "LIGHT, TIME & MEMORY"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[21px] font-semibold text-[#1C1916]"
            />
          </div>
          <InlineText value={dateTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))} className="font-mono-meta text-[9px] text-[#5F574E]" />
        </div>

        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-8 flex items-center gap-2.5 rounded border border-[#241E18]/15 bg-[#FBF9F4] p-2.5">
            <svg viewBox="0 0 112 74" className="h-14 w-20 shrink-0" fill="none">
              <rect x="8" y="20" width="96" height="48" rx="6" fill="#23201D" stroke="#0F0D0B" strokeWidth="2" />
              <rect x="8" y="20" width="96" height="14" rx="4" fill="#D7D0C4" />
              <path d="M36 20 L44 8 H68 L76 20 Z" fill="#D7D0C4" stroke="#23201D" strokeWidth="1.5" />
              <circle cx="56" cy="44" r="19" fill="#151311" stroke="#C5BEB2" strokeWidth="3" />
              <circle cx="56" cy="44" r="12" fill="#2A2724" stroke="#8C8378" strokeWidth="1.5" />
              <circle cx="56" cy="44" r="6" fill="#121A24" />
              <circle cx="88" cy="27" r="3" fill="#B83A2D" />
            </svg>
            <div className="font-mono-meta text-[8.5px] leading-relaxed text-[#332D26]">
              <InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} className="block font-bold" />
              <div>LENS: 50mm · f/1.4–f/16</div>
              <div className="text-[#9A5220]">{stockMeta.name}</div>
            </div>
          </div>
          <div className="col-span-4 flex flex-col justify-between rounded bg-[#23201D] p-2.5 font-mono-meta text-[#F3EAD9]">
            <span className="text-[7.5px] tracking-wider text-[#D79647]">LIGHT METER</span>
            <span className="text-[17px] font-bold">EV 12.4</span>
            <InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} className="text-[7.5px] text-[#C9BFB2]" />
          </div>
        </div>

        <div className="relative rounded bg-[#141210] shadow-lg">
          {sprocketsH(15, "#F6F2E8")}
          <div className="grid grid-cols-3 gap-2 bg-[#100E0C] p-2">
            {renderFilmPhoto(1, "aspect-[3/2]")}
            {renderFilmPhoto(2, "aspect-[3/2]")}
            {renderFilmPhoto(3, "aspect-[3/2]")}
          </div>
          {sprocketsH(15, "#F6F2E8")}
          <div className="pointer-events-none absolute right-5 top-1/2 z-10 flex h-24 w-24 -translate-y-1/2 items-end justify-center rounded-full border-[7px] border-[#1C1A18] bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.28),rgba(255,255,255,0.04)_60%,rgba(0,0,0,0.18))] pb-1.5 shadow-2xl ring-2 ring-[#5C554C]">
            <span className="rounded bg-[#12100E]/85 px-1.5 py-0.5 font-mono-meta text-[7px] text-[#E8C589]">LOUPE 8×</span>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-12 gap-3">
          <div className="col-span-7 relative flex flex-col bg-[#FBF9F4] p-2 pb-3 shadow-md">
            {photoCorners}
            <div className="flex-1">{renderFilmPhoto(0, "h-full min-h-[165px]")}</div>
            <div className="mt-1.5 flex justify-between font-mono-meta text-[7.5px] text-[#6D6358]">
              <span>MATTE ARCHIVAL PRINT</span><span>FRAME 22A</span>
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded border border-[#241E18]/12 bg-white/75 p-2.5">
            <div>
              <div className="mb-1 font-mono-meta text-[8px] tracking-wider text-[#8C6C44]">GHI CHÚ BÀN SÁNG</div>
              <InlineText
                value={pg.story || "Kiểm tra độ nét từng khung hình trên bàn đèn trước khi đem đi rọi."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15px] leading-snug text-[#262019]"
              />
            </div>
            <div className="border-t border-dashed border-[#241E18]/20 pt-2">
              <span className="rounded-[2px] border-[1.5px] border-[#436345] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase text-[#436345]">
                <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (layout === "lab-folder") {
    surfaceStyle = { backgroundColor: "#E7DEC9", color: "#25201A" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="relative flex items-center justify-between border border-dashed border-[#8F7C64] bg-[#FAF6EC] px-3.5 py-2.5 shadow-sm">
          <span className="absolute -top-2.5 left-6 h-3.5 w-6 rounded-t-[2px] bg-[#23201E]" />
          <div>
            <div className="font-mono-meta text-[8px] font-bold uppercase tracking-[0.12em] text-[#9E3E26]">PHOTO LAB PROCESSING TICKET · C-41</div>
            <InlineText
              value={customTitle || "Hồ sơ tráng C-41 & Bản in 4×6"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-0.5 block font-editorial text-[19px] font-bold text-[#211B16]"
            />
          </div>
          <div className="text-right font-mono-meta text-[8px] text-[#5C4F42]">
            <div className="font-bold">{rollNo}</div>
            <div>{stockMeta.name}</div>
            <div>{dateTxt}</div>
          </div>
        </div>

        <div className="grid grid-cols-12 items-start gap-3">
          <div className="col-span-7 relative -rotate-1 bg-[#FBF9F4] p-2 pb-4 shadow-md">
            {photoCorners}
            {renderFilmPhoto(0, "aspect-[4/3]")}
            <div className="mt-1.5 flex justify-between font-mono-meta text-[7.5px] text-[#776858]">
              <span>GLOSSY 4×6</span><span>35MM COLOR</span>
            </div>
          </div>
          <div className="col-span-5 flex flex-col gap-2.5">
            <div className="rotate-2 bg-[#FBF9F4] p-1.5 pb-3 shadow-md">
              {renderFilmPhoto(1, "aspect-square")}
              <div className="mt-1 font-mono-meta text-[7.5px] text-[#6D6052]">CROPPED PROOF</div>
            </div>
            <div className="rounded bg-[#D96E2B] p-2 font-mono-meta text-[8px] text-[#FFF7EB]">
              <div className="font-bold">{stockMeta.code}</div>
              <div className="opacity-90">36 EXP · FINE GRAIN</div>
            </div>
          </div>
        </div>

        <div className="mt-auto border border-[#382C1E]/15 bg-[#F6F1E4] p-3">
          <div className="mb-1.5 flex items-center justify-between border-b border-dotted border-[#382C1E]/25 pb-1">
            <span className="font-mono-meta text-[8px] text-[#7A6A58]">MẶT SAU BẢN IN · ARCHIVAL PAPER BACK</span>
            <span className="rounded-[2px] border border-[#9E3E26] px-1.5 py-0.5 font-mono-meta text-[7.5px] font-bold text-[#9E3E26]">{stampTxt}</span>
          </div>
          <InlineText
            value={pg.story || "Ghi nhanh mặt sau bản in: Chiều muộn nắng đỏ gắt trên ngọn thông, màu lên rực như tranh."}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="font-handwriting text-[15.5px] leading-snug text-[#2C241C]"
          />
        </div>
      </div>
    );
  } else if (layout === "developing-trays") {
    surfaceStyle = {
      background: "linear-gradient(170deg, #1E231D 0%, #151814 100%)",
      color: "#EAECE6",
    };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between border-b border-[#EAECE6]/15 pb-2">
          <div>
            <div className="font-mono-meta text-[8px] uppercase tracking-[0.12em] text-[#A3B89E]">WET DARKROOM BENCH · {rollNo}</div>
            <InlineText
              value={customTitle || "Khay thuốc hiện & Lõi thép"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[20px] font-semibold text-[#F2F4EE]"
            />
          </div>
          <span className="rounded-[2px] border-[1.5px] border-[#A3B89E] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase text-[#A3B89E]">
            {stampTxt}
          </span>
        </div>

        <div className="rounded-md border-[5px] border-[#2C312B] bg-[#10130F] p-2.5 shadow-inner">
          <div className="mb-1.5 flex justify-between font-mono-meta text-[8px] text-[#9AB095]">
            <span>TRAY 01 · DEVELOPER BATH (D-76 1:1)</span><span>20.0°C · 02:45</span>
          </div>
          <div className="-rotate-1 bg-[#EAE5DA] p-1.5 shadow-lg">
            {renderFilmPhoto(0, "aspect-[16/9]")}
          </div>
        </div>

        <div className="grid flex-1 grid-cols-12 gap-3">
          <div className="col-span-7 flex flex-col justify-between rounded-md border-[5px] border-[#2C312B] bg-[#10130F] p-2.5">
            <div className="font-mono-meta text-[8px] text-[#C4A882]">TRAY 02 · FIXER &amp; WASH</div>
            <div className="rotate-1 bg-[#EAE5DA] p-1.5">{renderFilmPhoto(1, "aspect-[4/3]")}</div>
            <div className="font-mono-meta text-[7.5px] text-[#9CA399]">TONGS · AGITATE 10s / MIN</div>
          </div>
          <div className="col-span-5 flex flex-col items-center justify-between rounded border border-[#B6C0B4]/20 bg-white/[0.04] p-2.5 text-center">
            <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none">
              <circle cx="40" cy="40" r="35" stroke="#B6C0B4" strokeWidth="2.5" />
              <circle cx="40" cy="40" r="26" stroke="#9AA598" strokeWidth="1.6" strokeDasharray="6 3" />
              <circle cx="40" cy="40" r="17" stroke="#B6C0B4" strokeWidth="1.6" />
              <circle cx="40" cy="40" r="8" stroke="#D2DCD0" strokeWidth="2" />
              <line x1="40" y1="5" x2="40" y2="75" stroke="#889386" strokeWidth="1.5" />
              <line x1="5" y1="40" x2="75" y2="40" stroke="#889386" strokeWidth="1.5" />
            </svg>
            <div className="font-mono-meta text-[8px] leading-relaxed text-[#B6C0B4]">
              <div className="font-bold text-[#F2F4EE]">STAINLESS REEL 35MM</div>
              <div>300ML TANK · 20°C</div>
            </div>
            <InlineText
              value={pg.story || "Khoảnh khắc hình ảnh từ từ hiện lên trong khay thuốc dưới ánh đèn đỏ."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-left font-handwriting text-[14px] leading-snug text-[#E4EAE1]"
            />
          </div>
        </div>
      </div>
    );
  } else if (layout === "film-box-grid") {
    surfaceStyle = { backgroundColor: "#F5F1E6", color: "#211D18" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b-[1.5px] border-[#211D18] pb-2">
          <div>
            <div className="font-mono-meta text-[8px] uppercase tracking-[0.12em] text-[#9E4722]">PORTRA 400 · GOLD 200 · FUJI 400</div>
            <InlineText
              value={customTitle || "Đối chiếu 3 dòng Film Stock"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[21px] font-bold"
            />
          </div>
          <span className="rounded-[2px] border-[1.5px] border-[#9E4722] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase text-[#9E4722]">
            COLOR STUDY
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded border-t-[5px] border-[#1C1917] bg-[#E6A93B] p-2 text-[#1B1713]">
            <div className="font-mono-meta text-[8.5px] font-bold">PORTRA 400</div>
            <div className="font-mono-meta text-[7px] opacity-80">WARM SKIN</div>
          </div>
          <div className="rounded border-t-[5px] border-[#1C1917] bg-[#D96E2B] p-2 text-[#FFF7EB]">
            <div className="font-mono-meta text-[8.5px] font-bold">GOLD 200</div>
            <div className="font-mono-meta text-[7px] opacity-90">GOLDEN SUN</div>
          </div>
          <div className="rounded border-t-[5px] border-[#1C1917] bg-[#2E6E49] p-2 text-[#F2FAF4]">
            <div className="font-mono-meta text-[8.5px] font-bold">FUJIFILM 400</div>
            <div className="font-mono-meta text-[7px] opacity-90">COOL GREEN</div>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-2">
          {[
            { idx: 0, label: "Mềm dịu, ấm áp", filter: FILM_STOCKS[0].filter },
            { idx: 1, label: "Vàng nắng cổ điển", filter: FILM_STOCKS[1].filter },
            { idx: 2, label: "Xanh thông trong trẻo", filter: FILM_STOCKS[3].filter },
          ].map((col) => (
            <div key={col.idx} className="flex flex-col bg-[#FBF9F4] p-1.5 pb-3 shadow-md">
              <div className="flex-1">{renderFilmPhoto(col.idx, "h-full min-h-[210px]", "normal", col.filter)}</div>
              <div className="mt-1.5 font-handwriting text-[12.5px] text-[#3A3127]">{col.label}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-dashed border-[#211D18]/25 pt-2">
          <InlineText
            value={pg.story || "Cùng một buổi sáng nhưng mỗi cuộn phim kể một sắc thái ánh sáng khác biệt."}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="font-handwriting text-[15px] text-[#2E261E]"
          />
          <span className="shrink-0 font-mono-meta text-[8px] text-[#6D6256]">{dateTxt}</span>
        </div>
      </div>
    );
  } else if (layout === "slide-mounts") {
    surfaceStyle = {
      background: "linear-gradient(160deg, #271E18 0%, #1B1410 100%)",
      color: "#F2E7D8",
    };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between">
          <div>
            <div className="font-mono-meta text-[8px] uppercase tracking-[0.14em]" style={{ color: accent }}>35MM TRANSPARENCY MOUNTS · {rollNo}</div>
            <InlineText
              value={customTitle || "Khung Slide Dương bản 35mm"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[21px] font-semibold"
            />
          </div>
          <span className="rounded-[2px] border-[1.5px] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase" style={{ borderColor: accent, color: accent }}>
            {stampTxt}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="-rotate-2 rounded-[5px] border-2 border-[#D8CEBC] bg-[#F4EFE4] p-2.5 text-[#3A3229] shadow-xl">
            <div className="mb-1 flex justify-between font-mono-meta text-[7.5px] text-[#7A6E62]"><span>KODACHROME</span><span>#18 · DEC 26</span></div>
            <div className="border-2 border-[#2A2520]">{renderFilmPhoto(0, "aspect-[3/2]")}</div>
            <div className="mt-1 font-handwriting text-[12.5px]">Khung dương bản #18</div>
          </div>
          <div className="rotate-2 rounded-[5px] border-2 border-[#D8CEBC] bg-[#F4EFE4] p-2.5 text-[#3A3229] shadow-xl">
            <div className="mb-1 flex justify-between font-mono-meta text-[7.5px] text-[#7A6E62]"><span>E-6 REVERSAL</span><span>#19 · DEC 26</span></div>
            <div className="border-2 border-[#2A2520]">{renderFilmPhoto(1, "aspect-[3/2]")}</div>
            <div className="mt-1 font-handwriting text-[12.5px]">Khung dương bản #19</div>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-12 items-center gap-3.5">
          <div className="col-span-6 -rotate-1 rounded-[5px] border-2 border-[#D8CEBC] bg-[#F4EFE4] p-2.5 text-[#3A3229] shadow-xl">
            <div className="mb-1 flex justify-between font-mono-meta text-[7.5px] text-[#7A6E62]"><span>MOUNTED POSITIVE</span><span>#20</span></div>
            <div className="border-2 border-[#2A2520]">{renderFilmPhoto(2, "aspect-[3/2]")}</div>
            <div className="mt-1 font-mono-meta text-[7.5px] text-[#9E4722]">PROJECTOR READY · 2×2 IN</div>
          </div>
          <div className="col-span-6 rounded border-t-4 border-[#C4682E] bg-[#F5EFE2] p-3 text-[#262019] shadow-xl">
            <div className="mb-1 font-mono-meta text-[8px] font-bold tracking-wider text-[#9E4722]">SLIDE TRAY NOTES</div>
            <InlineText
              value={pg.story || "Giơ từng khung slide giấy bìa cứng lên trước cửa sổ sáng — sắc độ trong vắt và sâu."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[15px] leading-snug"
            />
            <div className="mt-2 border-t border-dotted border-[#BBAFA0] pt-1.5 font-mono-meta text-[7.5px] text-[#6D6256]">
              <div>{cameraTxt}</div>
              <div>{expTxt}</div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (layout === "camera-field-log") {
    surfaceStyle = {
      backgroundColor: "#EFE9DB",
      backgroundImage:
        "linear-gradient(rgba(62,54,44,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(62,54,44,0.06) 1px, transparent 1px)",
      backgroundSize: "18px 18px",
      color: "#24201B",
    };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between border-b-[1.5px] border-[#24201B] pb-2">
          <div>
            <div className="font-mono-meta text-[8px] uppercase tracking-[0.12em] text-[#8A5628]">FIELD EXPOSURE LOG · {rollNo}</div>
            <InlineText
              value={customTitle || "Nhật ký Phơi sáng Thực địa"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[20px] font-bold"
            />
          </div>
          <svg viewBox="0 0 92 92" className="h-16 w-16 shrink-0" fill="none">
            <circle cx="46" cy="46" r="42" fill="#23201C" stroke="#5A5248" strokeWidth="2" />
            <circle cx="46" cy="46" r="30" fill="#151311" stroke="#D79647" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="46" cy="46" r="18" fill="#1C2229" stroke="#9A9185" strokeWidth="1.5" />
            <text x="46" y="13" textAnchor="middle" fill="#F2EAD9" fontSize="6.5">f/1.8</text>
            <text x="46" y="84" textAnchor="middle" fill="#D79647" fontSize="6.5">50MM</text>
          </svg>
        </div>

        <div className="rounded border border-[#24201B]/20 bg-[#FFFDF8]/85 p-2.5 font-mono-meta text-[8px]">
          <div className="mb-1 grid grid-cols-12 border-b border-[#24201B]/20 pb-1 font-bold text-[#8A5628]">
            <span className="col-span-2">FRAME</span><span className="col-span-2">SHUTTER</span><span className="col-span-2">APERTURE</span><span className="col-span-6">SCENE / NOTE</span>
          </div>
          <div className="grid grid-cols-12 border-b border-dotted border-[#24201B]/15 py-1">
            <span className="col-span-2">#01A</span><span className="col-span-2">1/500s</span><span className="col-span-2">f/5.6</span><span className="col-span-6">Nắng sớm ngược sáng</span>
          </div>
          <div className="grid grid-cols-12 border-b border-dotted border-[#24201B]/15 py-1">
            <span className="col-span-2">#02A</span><span className="col-span-2">1/60s</span><span className="col-span-2">f/1.8</span><span className="col-span-6">Trong nhà · ánh sáng cửa sổ</span>
          </div>
          <div className="grid grid-cols-12 py-1">
            <span className="col-span-2">#03A</span><span className="col-span-2">1/125s</span><span className="col-span-2">f/2.8</span><span className="col-span-6">Sương mờ +1 EV</span>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-12 items-center gap-3">
          <div className="col-span-7 relative -rotate-1 bg-[#FBF9F4] p-2 pb-3.5 shadow-md">
            {photoCorners}
            {renderFilmPhoto(0, "aspect-[4/3]")}
            <div className="mt-1 font-mono-meta text-[7.5px] text-[#6D6256]">FRAME #02A · 1/60s · f/1.8</div>
          </div>
          <div className="col-span-5 rotate-2 bg-[#FBF9F4] p-1.5 pb-3 shadow-md">
            {renderFilmPhoto(1, "aspect-[4/3]")}
            <div className="mt-1 font-mono-meta text-[7.5px] text-[#6D6256]">FRAME #03A · f/2.8</div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-2">
          <InlineText
            value={pg.story || "Ghi tay khẩu độ & tốc độ sau mỗi lần bấm cò cơ để đối chiếu khi nhận ảnh tráng về."}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="font-handwriting text-[15px] text-[#2A241E]"
          />
          <span className="shrink-0 rounded-[2px] border-[1.5px] border-[#8A5628] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#8A5628]">
            {stampTxt}
          </span>
        </div>
      </div>
    );
  } else if (layout === "negative-sleeves") {
    surfaceStyle = { backgroundColor: "#E3DFD6", color: "#23201C" };
    bodyContent = (
      <div className="relative flex flex-1 flex-col gap-2.5 pl-6">
        <div className="pointer-events-none absolute -bottom-5 -left-5 -top-5 flex w-7 flex-col items-center justify-around border-r border-[#241E18]/15 bg-[#241E18]/5 py-12">
          <span className="h-3 w-3 rounded-full bg-[#C8C1B4] shadow-inner" />
          <span className="h-3 w-3 rounded-full bg-[#C8C1B4] shadow-inner" />
          <span className="h-3 w-3 rounded-full bg-[#C8C1B4] shadow-inner" />
        </div>

        <div className="flex items-end justify-between border-b border-[#23201C]/20 pb-1.5">
          <div>
            <div className="font-mono-meta text-[8px] uppercase tracking-[0.12em] text-[#6D6256]">ARCHIVAL NEGATIVE SLEEVE · {rollNo}</div>
            <InlineText
              value={customTitle || "Túi lưu trữ Âm bản 35mm"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[19px] font-bold"
            />
          </div>
          <span className="rounded-[2px] border-[1.5px] border-[#3B5941] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#3B5941]">
            ARCHIVED
          </span>
        </div>

        {[
          { modes: ["negative", "negative", "negative"] as const, slots: [0, 1, 2], bg: "#14100C" },
          { modes: ["green-neg", "normal", "green-neg"] as const, slots: [3, 0, 1], bg: "#0F1410" },
          { modes: ["normal", "normal", "negative"] as const, slots: [2, 3, 0], bg: "#141210" },
        ].map((row, rIdx) => (
          <div key={rIdx} className="rounded border border-white/80 bg-white/45 p-1.5 shadow-inner">
            {sprocketsH(13, "#D5D0C6")}
            <div className="grid grid-cols-3 gap-1.5 p-1.5" style={{ backgroundColor: row.bg }}>
              {row.slots.map((sIdx, cIdx) => (
                <div key={cIdx}>{renderFilmPhoto(sIdx, "aspect-[3/2]", row.modes[cIdx])}</div>
              ))}
            </div>
            {sprocketsH(13, "#D5D0C6")}
          </div>
        ))}

        <div className="mt-auto flex items-center justify-between gap-2">
          <InlineText
            value={pg.story || "Cắt từng dải âm bản cho vào túi chống axit để lưu giữ nguyên vẹn nhiều năm sau."}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
            className="font-handwriting text-[14.5px] text-[#2C261F]"
          />
          <span className="shrink-0 font-mono-meta text-[8px] text-[#6D6256]">{dateTxt}</span>
        </div>
      </div>
    );
  } else {
    // xpan-archive
    surfaceStyle = { backgroundColor: "#161412", color: "#F2EBE0" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3.5">
        <div className="flex items-end justify-between">
          <div>
            <div className="font-mono-meta text-[8px] uppercase tracking-[0.14em]" style={{ color: accent }}>ARCHIVE / 35MM PANORAMIC · {rollNo}</div>
            <InlineText
              value={customTitle || "FRAME BY FRAME"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-editorial text-[23px] font-semibold"
            />
          </div>
          <span className="rounded-[2px] border-[1.5px] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase" style={{ borderColor: accent, color: accent }}>
            {stampTxt}
          </span>
        </div>

        <div className="overflow-hidden rounded border border-[#FFE0B2]/15 bg-[#090807]">
          {sprocketsH(16, "#26221F")}
          <div className="flex justify-between px-2.5 py-0.5 font-mono-meta text-[8px]" style={{ color: accent }}>
            <span>▶ 35A · {stockMeta.code}</span><span>XPAN 24×65MM PANORAMA</span><span>36A · END ▶</span>
          </div>
          <div className="bg-[#090807] p-2">
            <div className="border border-[#FFE0B2]/20">{renderFilmPhoto(0, "aspect-[21/9]")}</div>
          </div>
          {sprocketsH(16, "#26221F")}
        </div>

        <div className="grid flex-1 grid-cols-12 gap-3">
          <div className="col-span-6 flex flex-col justify-between rounded border border-[#F2EBE0]/15 bg-[#FFF8EC]/[0.04] p-3 font-mono-meta text-[8.5px]">
            <div className="font-bold tracking-wider" style={{ color: accent }}>ROLL SUMMARY CARD</div>
            <div className="space-y-1.5">
              <div className="flex justify-between border-b border-dotted border-white/15 pb-1"><span className="text-[#9F958A]">FILM</span><span>{stockMeta.name}</span></div>
              <div className="flex justify-between border-b border-dotted border-white/15 pb-1"><span className="text-[#9F958A]">CAMERA</span><InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} /></div>
              <div className="flex justify-between border-b border-dotted border-white/15 pb-1"><span className="text-[#9F958A]">EXPOSURE</span><InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} /></div>
              <div className="flex justify-between border-b border-dotted border-white/15 pb-1"><span className="text-[#9F958A]">LOCATION</span><InlineText value={locTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))} /></div>
            </div>
            <div className="flex justify-between text-[8px] text-[#A89F94]">
              <span>36 / 36 EXPOSED</span><span style={{ color: accent }}>● ARCHIVED</span>
            </div>
          </div>
          <div className="col-span-6 flex flex-col gap-2.5">
            <div className="bg-[#F2ECE2] p-1.5 pb-3 text-[#211C17] shadow-lg">
              {renderFilmPhoto(1, "aspect-[16/10]")}
              <div className="mt-1 font-mono-meta text-[7.5px] text-[#6D6256]">PROOF PRINT · 36A</div>
            </div>
            <InlineText
              value={pg.story || "Cuộn phim khép lại bằng một khung toàn cảnh lúc hoàng hôn tắt dần sau sương."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[15px] leading-snug text-[#F2E4D0]"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative z-10 flex h-full flex-1 flex-col ${padCls}`} style={surfaceStyle}>
      {bodyContent}
      {showDust && (
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 14% 22%, rgba(255,255,255,0.55) 0.7px, transparent 1.2px), radial-gradient(circle at 78% 15%, rgba(255,240,210,0.5) 0.8px, transparent 1.5px), radial-gradient(circle at 62% 76%, rgba(255,255,255,0.45) 0.6px, transparent 1.2px)",
          }}
        />
      )}
      {showSafelight && (
        <div
          className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle at 12% 8%, rgba(205,42,28,0.34), rgba(168,24,18,0.14) 36%, transparent 72%)",
          }}
        />
      )}
      {showLightLeak && (
        <div
          className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
          style={{
            background:
              "linear-gradient(96deg, rgba(235,110,32,0.28) 0%, rgba(245,152,54,0.1) 12%, transparent 26%)",
          }}
        />
      )}
    </div>
  );
}
