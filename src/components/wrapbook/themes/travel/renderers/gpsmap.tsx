"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  getGpsMapLayout,
  getPageAccent,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderGpsMapPageInner(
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

  const layout = getGpsMapLayout(pg, pageIndex);
  const rc = pg.extras?.gpsRouteHex || getPageAccent(pg) || "#B44B32";
  const showGrid = pg.extras?.gpsShowGrid !== "false";
  const showCompass = pg.extras?.gpsShowCompass !== "false";
  const showLegend = pg.extras?.gpsShowLegend !== "false";
  const routeNo = pg.extras?.routeNo || `ROUTE NO. 00${pageIndex + 1}`;
  const distTxt = pg.extras?.gpsDist || "24.6 KM";
  const durTxt = pg.extras?.gpsDur || "06H 25M";
  const coordsTxt = pg.extras?.gpsCoords || "11.94°N · 108.44°E";
  const altTxt = pg.extras?.gpsAlt || "1.500M";
  const locTxt = pg.location || "Đà Lạt";
  const dateTxt = pg.date || "13/12/2026";
  const padCls = isSpreadHalf ? "p-4 sm:p-5" : "p-6";

  const renderMapPhoto = (slotIdx: number, cls = "h-24 w-full") => {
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
        className={`group relative overflow-hidden rounded-[3px] bg-[#E5E0D6] ${cls} ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        {photo ? (
          <img
            src={photo.imageUrl}
            alt={photo.caption || `Điểm dừng ${slotIdx + 1}`}
            crossOrigin="anonymous"
            className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} transition duration-300 group-hover:scale-[1.03]`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A7268]">
            <ImagePlus className="h-3.5 w-3.5 opacity-75" />
            <span className="font-mono-meta text-[8px] uppercase">{canEdit ? "Chọn ảnh" : "Chưa có ảnh"}</span>
          </div>
        )}
      </div>
    );
  };

  const compassOverlay = showCompass ? (
    <div className="pointer-events-none absolute right-2.5 top-2.5 z-10 opacity-85">
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
        <circle cx="32" cy="32" r="28" stroke={layout === "master-atlas" ? "#E3C794" : "#35443A"} strokeWidth="1.2" strokeDasharray="3 2" opacity="0.65" />
        <circle cx="32" cy="32" r="21" stroke={layout === "master-atlas" ? "#E3C794" : "#35443A"} strokeWidth="1" />
        <path d="M32 6 L36 28 L32 32 L28 28 Z" fill="#B44B32" />
        <path d="M32 58 L36 36 L32 32 L28 36 Z" fill={layout === "master-atlas" ? "#E3C794" : "#35443A"} opacity="0.7" />
        <text x="32" y="13" textAnchor="middle" fill="#B44B32" fontSize="7" fontWeight="700">N</text>
      </svg>
    </div>
  ) : null;

  let surfaceStyle: React.CSSProperties = { backgroundColor: "#F7F4EC", color: "#1E221F" };
  let bodyContent: React.ReactNode = null;

  if (layout === "topo-elevation") {
    surfaceStyle = { backgroundColor: "#EEF3EA", color: "#1E241E" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-[#4C6544]/25 pb-2">
          <div>
            <InlineText value={routeNo} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "routeNo", v)} className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#4C6544]" />
            <InlineText value={customTitle || "Đường đồng mức & Độ cao"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
          </div>
          <span className="rounded border border-[#4C6544] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold text-[#4C6544]">MAX {altTxt}</span>
        </div>

        <div className="relative flex-1 min-h-[370px] overflow-hidden rounded-lg border border-[#4C6544]/20 bg-[#F8FAF5]">
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 390" fill="none">
            <ellipse cx="260" cy="195" rx="215" ry="150" stroke="#7A9A65" strokeOpacity="0.24" strokeWidth="1.3" />
            <ellipse cx="260" cy="195" rx="155" ry="105" stroke="#7A9A65" strokeOpacity="0.35" strokeWidth="1.3" />
            <ellipse cx="260" cy="195" rx="95" ry="62" stroke="#4C6544" strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M 55 315 C 140 255, 210 245, 260 190 C 310 135, 380 115, 455 80" stroke={rc} strokeWidth="3.5" strokeDasharray="7 5" strokeLinecap="round" />
            <circle cx="55" cy="315" r="6" fill="#4C6544" /><circle cx="260" cy="190" r="7" fill={rc} /><circle cx="455" cy="80" r="7" fill="#355B9F" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · PEAK {altTxt}</div>
              {renderMapPhoto(0, "h-24 w-full")}
            </div>
            <div className="self-center rotate-1 rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · RIDGE STOP</div>
              {renderMapPhoto(1, "h-24 w-full")}
            </div>
            <div className="self-end rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · VALLEY</div>
              {renderMapPhoto(2, "h-24 w-full")}
            </div>
          </div>
        </div>

        <div className="rounded-md border border-[#4C6544]/20 bg-[#FFFDF7] p-2.5">
          <div className="mb-1 flex justify-between font-mono-meta text-[8px] font-bold text-[#4C6544]">
            <span>ELEVATION PROFILE · +420M</span><span>{distTxt} · {durTxt}</span>
          </div>
          <svg viewBox="0 0 480 48" className="h-11 w-full" fill="none">
            <path d="M 0 42 L 75 34 L 160 28 L 240 16 L 330 8 L 410 14 L 480 5 L 480 48 L 0 48 Z" fill="rgba(76,101,68,0.16)" />
            <path d="M 0 42 L 75 34 L 160 28 L 240 16 L 330 8 L 410 14 L 480 5" stroke={rc} strokeWidth="2.2" />
          </svg>
          <InlineText value={pg.story || "Đoạn leo dốc liên tục giữa rừng thông và sương sớm."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block font-handwriting text-[14.5px] text-[#2E3530]" />
        </div>
      </div>
    );
  } else if (layout === "folded-lake") {
    surfaceStyle = { backgroundColor: "#EDF3F7", color: "#1E252D" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-[#355B9F]/25 pb-2">
          <div>
            <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#355B9F]">FOLDED PAPER MAP · LOOP</span>
            <InlineText value={customTitle || "Bản đồ gấp 3 nếp quanh hồ"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
          </div>
          <span className="rounded border border-[#355B9F] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#355B9F]">{distTxt}</span>
        </div>

        <div
          className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15"
          style={{ background: "linear-gradient(90deg, #FAF8F2 0%, #F2EFE6 32.5%, #FCFBF7 33.5%, #F4F1E8 66.5%, #FAF8F2 67.5%, #F2EFE6 100%)" }}
        >
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
            <line x1="173" y1="0" x2="173" y2="450" stroke="#9B9082" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="5 5" />
            <line x1="346" y1="0" x2="346" y2="450" stroke="#9B9082" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="5 5" />
            <path d="M 110 225 C 165 125, 315 115, 390 200 C 445 260, 410 340, 290 345 C 180 350, 75 305, 110 225 Z" fill="#C4DCEE" fillOpacity="0.72" stroke="#355B9F" strokeWidth="2" />
            <path d="M 88 225 C 150 102, 330 92, 412 188 C 474 260, 430 365, 295 372 C 165 378, 52 320, 88 225 Z" stroke={rc} strokeWidth="3" strokeDasharray="8 5" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · BẾN THUYỀN</div>
              {renderMapPhoto(0, "h-24 w-full")}
            </div>
            <div className="self-start rotate-1 rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · ĐỒI THÔNG</div>
              {renderMapPhoto(1, "h-24 w-full")}
            </div>
            {showLegend ? (
              <div className="self-end rounded border border-black/15 bg-white/95 p-2.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">MAP LEGEND</div>
                <div className="space-y-1 text-[10px]">
                  <div className="flex items-center gap-1.5"><span className="inline-block h-0.5 w-3" style={{ backgroundColor: rc }} />Tuyến đi bộ</div>
                  <div className="flex items-center gap-1.5"><span className="inline-block h-2 w-2 rounded-full border border-[#355B9F] bg-[#C4DCEE]" />Mặt hồ nước</div>
                </div>
              </div>
            ) : <div />}
            <div className="self-end -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · ĐIỂM DỪNG</div>
              {renderMapPhoto(2, "h-24 w-full")}
            </div>
          </div>
        </div>
        <InlineText value={pg.story || "Đi bộ trọn một vòng hồ lúc mặt nước phẳng như gương."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#27303A]" />
      </div>
    );
  } else if (layout === "city-blocks") {
    surfaceStyle = { backgroundColor: "#FAF1EE", color: "#241F1D" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-[#9D3D26]/20 pb-2">
          <div>
            <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: rc }}>CITY STREET BLOCKS · CAFE ROUTE</span>
            <InlineText value={customTitle || "Ô phố dốc & Lộ trình Quán cà phê"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
          </div>
          <span className="rounded border px-2 py-0.5 font-mono-meta text-[8px] font-bold" style={{ borderColor: rc, color: rc }}>{distTxt}</span>
        </div>

        <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#FCF9F4]">
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
            <rect x="36" y="36" width="130" height="86" rx="6" fill="#EADFD2" fillOpacity="0.6" />
            <rect x="200" y="32" width="140" height="92" rx="6" fill="#EADFD2" fillOpacity="0.6" />
            <rect x="372" y="44" width="112" height="82" rx="6" fill="#EADFD2" fillOpacity="0.6" />
            <rect x="44" y="285" width="144" height="106" rx="6" fill="#EADFD2" fillOpacity="0.6" />
            <rect x="290" y="295" width="180" height="102" rx="6" fill="#EADFD2" fillOpacity="0.6" />
            <path d="M 95 105 L 270 105 L 270 230 L 415 230 L 415 355 L 140 355" stroke={rc} strokeWidth="3.5" strokeDasharray="8 5" strokeLinecap="round" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · QUÁN GỖ</div>
              {renderMapPhoto(0, "h-24 w-full")}
            </div>
            <div className="self-start rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · TIỆM BÁNH</div>
              {renderMapPhoto(1, "h-24 w-full")}
            </div>
            <div className="col-span-2 mx-auto w-56 -rotate-1 rounded border border-[#9D8873] bg-[#EBDCC8] p-2.5 shadow-md">
              <span className="rounded px-1.5 py-0.5 font-mono-meta text-[7.5px] font-bold text-white" style={{ backgroundColor: rc }}>HOTEL KEY CARD</span>
              <div className="mt-1 font-editorial text-[13.5px] italic font-bold">Pine Hill Homestay #204</div>
              <div className="font-mono-meta text-[7.5px] text-[#5C4F42]">{coordsTxt}</div>
            </div>
            <div className="self-end rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · HIÊN NẮNG</div>
              {renderMapPhoto(2, "h-24 w-full")}
            </div>
          </div>
        </div>
        <InlineText value={pg.story || "Len lỏi qua các con dốc nhỏ từ quán gỗ đầu hẻm tới homestay đồi thông."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#332A26]" />
      </div>
    );
  } else if (layout === "railway-strip") {
    surfaceStyle = { backgroundColor: "#F8F0D8", color: "#241F18" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-[#9D3D26]/25 pb-2">
          <div>
            <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: rc }}>HISTORIC COG RAILWAY · 7.0 KM</span>
            <InlineText value={customTitle || "Tuyến đường sắt Ga Đà Lạt → Trại Mát"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[19px] italic font-bold" />
          </div>
          <span className="rounded border border-[#355B9F] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#355B9F]">18 KM/H</span>
        </div>

        <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#FCF8EE]">
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
            <path d="M 45 395 C 160 375, 225 240, 300 195 C 380 145, 425 85, 480 65" stroke={rc} strokeWidth="5.5" />
            <path d="M 45 395 C 160 375, 225 240, 300 195 C 380 145, 425 85, 480 65" stroke="#FCF8EE" strokeWidth="11" strokeDasharray="2 14" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start rounded border border-black/15 bg-[#F1F6EE] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">KM 3.5 · RỪNG THÔNG</div>
              {renderMapPhoto(1, "h-24 w-full")}
            </div>
            <div className="self-start rotate-1 rounded border border-black/15 bg-[#EEF4F9] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">KM 7.0 · TRẠI MÁT</div>
              {renderMapPhoto(2, "h-24 w-full")}
            </div>
            <div className="self-end rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>KM 0.0 · GA ĐÀ LẠT</div>
              {renderMapPhoto(0, "h-24 w-full")}
            </div>
            <div className="self-end rounded border-[1.5px] border-dashed border-[#355B9F] bg-[#EEF5FA] p-2.5 font-mono-meta text-[8px] shadow-md">
              <div className="font-bold text-[#355B9F]">VÉ TÀU CỔ · DL → TM</div>
              <div className="mt-1">TOA 02 · GHẾ 08 · 14:15</div>
              <div className="mt-1 text-[#5F6862]">|||| || ||| |||| · VERIFIED</div>
            </div>
          </div>
        </div>
        <InlineText value={pg.story || "Toa tàu gỗ lắc lư chậm rãi xuyên qua rừng thông và những thung lũng nhà kính."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#2E281F]" />
      </div>
    );
  } else if (layout === "switchbacks-pass") {
    surfaceStyle = { backgroundColor: "#F2EBDD", color: "#221E18" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-black/15 pb-2">
          <div>
            <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#8F5C1E]">MOUNTAIN SWITCHBACKS · S-CURVE</span>
            <InlineText value={customTitle || "Cung đèo 12 khúc cua nắng chiều"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
          </div>
          <span className="rounded border border-[#4C6544] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#4C6544]">{altTxt}</span>
        </div>

        <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#F8F4EA]">
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
            <path d="M 75 50 C 295 30, 345 135, 155 175 C 25 205, 75 315, 295 305 C 465 295, 480 395, 305 420" stroke={rc} strokeWidth="4" strokeDasharray="9 6" strokeLinecap="round" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>PIN 01 · KHÚC CUA VÀNG</div>
              {renderMapPhoto(0, "h-24 w-full")}
            </div>
            <div className="self-start rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">PIN 02 · ĐỈNH ĐÈO</div>
              {renderMapPhoto(1, "h-24 w-full")}
            </div>
            <div className="self-end rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">PIN 03 · HOÀNG HÔN</div>
              {renderMapPhoto(2, "h-24 w-full")}
            </div>
            <div className="self-end rotate-1 rounded border-[1.5px] border-[#9A7D5B] bg-[#EADBC5] p-2.5 shadow-md">
              <div className="flex items-center justify-between font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>
                <span>LUGGAGE TAG</span><span className="h-2.5 w-2.5 rounded-full border border-[#9A7D5B] bg-[#F8F4EA]" />
              </div>
              <div className="mt-1 font-editorial text-[13px] italic font-bold">12 khúc cua rừng thông</div>
              <div className="font-mono-meta text-[7.5px] text-[#5C4F42]">{coordsTxt}</div>
            </div>
          </div>
        </div>
        <InlineText value={pg.story || "12 khúc cua tay áo đổ dốc qua rừng thông già trong nắng chiều vàng rực."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#2E281F]" />
      </div>
    );
  } else if (layout === "river-oldtown") {
    surfaceStyle = { backgroundColor: "#F8F0E7", color: "#231E1A" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-[#9D3D26]/20 pb-2">
          <div>
            <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: rc }}>RIVERFRONT HERITAGE MAP</span>
            <InlineText value={customTitle || "Bản đồ Phố cổ bên dòng sông êm"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
          </div>
          <span className="rounded border px-2 py-0.5 font-mono-meta text-[8px] font-bold" style={{ borderColor: rc, color: rc }}>{coordsTxt}</span>
        </div>

        <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#FCF9F3]">
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
            <path d="M 0 250 C 145 180, 255 305, 395 215 C 455 175, 490 205, 520 200" stroke="#355B9F" strokeWidth="30" strokeOpacity="0.32" />
            <path d="M 65 115 L 225 115 L 270 235 L 430 120 L 435 350" stroke={rc} strokeWidth="3.2" strokeDasharray="7 5" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · BỜ BẮC</div>
              {renderMapPhoto(0, "h-24 w-full")}
            </div>
            <div className="self-start rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · PHỐ CỔ</div>
              {renderMapPhoto(1, "h-24 w-full")}
            </div>
            <div className="self-end rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · BẾN THUYỀN</div>
              {renderMapPhoto(2, "h-24 w-full")}
            </div>
            <div className="self-end flex flex-col items-center justify-center rounded-full border-2 border-dashed bg-[#FDF2EE] p-3 text-center shadow-sm" style={{ borderColor: rc }}>
              <span className="font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>LOCATION VERIFIED</span>
              <span className="mt-0.5 font-mono-meta text-[8px]">{coordsTxt}</span>
            </div>
          </div>
        </div>
        <InlineText value={pg.story || "Hai bờ phố nối nhau bằng chiếc cầu cũ, ghé quán trà tường vàng lúc chạng vạng."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#2E2620]" />
      </div>
    );
  } else if (layout === "nautical-coast") {
    surfaceStyle = { backgroundColor: "#E8F0F6", color: "#1B242E" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-[#2A4D87]/25 pb-2">
          <div>
            <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#2A4D87]">COASTAL NAUTICAL CHART</span>
            <InlineText value={customTitle || "Hải đồ Bờ biển & Mũi đá cực Đông"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
          </div>
          <span className="rounded border border-[#2A4D87] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#2A4D87]">1:50.000</span>
        </div>

        <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-[#2A4D87]/20 bg-[#FAF8F2]">
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
            <path d="M 290 0 C 315 110, 265 205, 320 320 C 350 385, 330 430, 360 450 L 520 450 L 520 0 Z" fill="#C4DCEE" fillOpacity="0.58" />
            <path d="M 85 90 C 175 95, 225 180, 285 215 C 315 290, 275 360, 175 390" stroke={rc} strokeWidth="3.5" strokeDasharray="8 5" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#2A4D87]">01 · MŨI ĐÁ BAZAN</div>
              {renderMapPhoto(0, "h-24 w-full")}
            </div>
            <div className="self-center rotate-1 rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>02 · VỊNH BIỂN</div>
              {renderMapPhoto(1, "h-24 w-full")}
            </div>
            <div className="self-end rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">03 · HẢI ĐĂNG</div>
              {renderMapPhoto(2, "h-24 w-full")}
            </div>
          </div>
        </div>
        <InlineText value={pg.story || "Con đường chạy sát mép sóng biển xanh thẫm, gió mặn suốt chặng ven vịnh."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#23303E]" />
      </div>
    );
  } else if (layout === "transit-logbook") {
    surfaceStyle = { backgroundColor: "#F7F4EC", color: "#1E221F" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b-[1.5px] border-[#1E221F] pb-2">
          <div>
            <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#4C6544]">GPS TRACK LOG · 06 CHECKPOINTS</span>
            <InlineText value={customTitle || "Sổ Nhật ký Tọa độ 6 Chặng"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
          </div>
          <span className="rounded border px-2 py-0.5 font-mono-meta text-[8px] font-bold" style={{ borderColor: rc, color: rc }}>VERIFIED</span>
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-6 relative min-h-[190px] overflow-hidden rounded-lg border border-black/15 bg-[#FCFBF7]">
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 260 210" fill="none">
              <path d="M 28 175 C 68 140, 85 60, 140 72 C 195 82, 200 150, 234 42" stroke={rc} strokeWidth="3" strokeDasharray="6 4" />
              <circle cx="28" cy="175" r="6" fill={rc} /><circle cx="140" cy="72" r="5" fill="#355B9F" /><circle cx="234" cy="42" r="6" fill={rc} />
            </svg>
            <div className="absolute bottom-2 left-2 rounded border border-black/10 bg-white/90 px-2 py-0.5 font-mono-meta text-[7.5px]">{distTxt} · {durTxt}</div>
          </div>
          <div className="col-span-6 flex flex-col gap-2">
            <div className="rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 pb-2.5 shadow-sm">
              {renderMapPhoto(0, "h-28 w-full")}
            </div>
            <InlineText value={pg.story || "Lưu trọn thời gian, cao độ và phương tiện từng điểm dừng."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[14px] leading-snug text-[#2E3530]" />
          </div>
        </div>

        <div className="flex-1 rounded-md border border-black/15 bg-[#FFFDF8] p-2.5 font-mono-meta text-[8px]">
          <div className="mb-1 grid grid-cols-12 border-b border-black/15 pb-1 font-bold" style={{ color: rc }}>
            <span className="col-span-2">PIN</span><span className="col-span-2">TIME</span><span className="col-span-4">LOCATION</span><span className="col-span-2">ALT</span><span className="col-span-2">MODE</span>
          </div>
          {[
            ["01", "05:45", "Đồi chè Cầu Đất", "1.650m", "WALK"],
            ["02", "07:15", "Hồ Xuân Hương", "1.478m", "WALK"],
            ["03", "08:40", "Quán cà phê gỗ", "1.510m", "BIKE"],
            ["04", "14:15", "Ga Đà Lạt cổ", "1.500m", "TRAIN"],
            ["05", "16:30", "Đèo Tà Nung", "1.280m", "DRIVE"],
            ["06", "17:45", "Đồi thông chiều", "1.490m", "END"],
          ].map((r) => (
            <div key={r[0]} className="grid grid-cols-12 border-b border-dotted border-black/15 py-1">
              <span className="col-span-2 font-bold">#{r[0]}</span>
              <span className="col-span-2">{r[1]}</span>
              <span className="col-span-4 truncate">{r[2]}</span>
              <span className="col-span-2">{r[3]}</span>
              <span className="col-span-2 text-[#4C6544]">{r[4]}</span>
            </div>
          ))}
        </div>
      </div>
    );
  } else if (layout === "master-atlas") {
    surfaceStyle = { background: "linear-gradient(165deg, #1B2430 0%, #131A23 100%)", color: "#F2EDE2" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-white/15 pb-2">
          <div>
            <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.14em] text-[#E39B4B]">THE TRAVEL ATLAS · MASTER ROUTE</span>
            <InlineText value={customTitle || "Hành trình Tổng hợp"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[21px] italic font-bold" />
          </div>
          <span className="rounded border border-[#E39B4B] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#E39B4B]">100% DONE</span>
        </div>

        <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-white/15 bg-[radial-gradient(circle_at_50%_45%,#233041_0%,#161E28_100%)]">
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
            <path d="M 95 90 C 215 105, 295 170, 390 210 C 435 260, 420 345, 295 385 C 190 410, 120 355, 95 315" stroke={rc} strokeWidth="3.8" strokeDasharray="9 6" strokeLinecap="round" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start rounded bg-[#FAF6EC] p-1.5 text-[#1E221F] shadow-lg">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">01 · CHẶNG ĐẦU</div>
              {renderMapPhoto(0, "h-22 w-full")}
            </div>
            <div className="self-start rounded bg-[#FAF6EC] p-1.5 text-[#1E221F] shadow-lg">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#B44B32]">02 · CHẶNG GIỮA</div>
              {renderMapPhoto(1, "h-22 w-full")}
            </div>
            <div className="col-span-2 mx-auto w-48 rounded border border-[#E39B4B]/50 bg-[#141B24]/90 p-2.5 text-center shadow-lg">
              <div className="font-mono-meta text-[7.5px] tracking-wider text-[#E39B4B]">TOTAL JOURNEY</div>
              <InlineText value={distTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "gpsDist", v)} className="block font-editorial text-[20px] font-bold" />
              <div className="font-mono-meta text-[7.5px] text-[#B7C2CE]">{coordsTxt}</div>
            </div>
            <div className="self-end rounded bg-[#FAF6EC] p-1.5 text-[#1E221F] shadow-lg">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#2A4D87]">03 · CHẶNG 3</div>
              {renderMapPhoto(2, "h-22 w-full")}
            </div>
            <div className="self-end rounded bg-[#FAF6EC] p-1.5 text-[#1E221F] shadow-lg">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#B97D29]">04 · ĐÍCH ĐẾN</div>
              {renderMapPhoto(3, "h-22 w-full")}
            </div>
          </div>
        </div>
        <InlineText value={pg.story || "Khép lại cuốn tập bản đồ cá nhân với hàng loạt dấu ghim tọa độ đáng nhớ."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#E8DFCE]" />
      </div>
    );
  } else {
    // atlas-overview
    surfaceStyle = { backgroundColor: "#F7F4EC", color: "#1E221F" };
    bodyContent = (
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-end justify-between border-b border-black/15 pb-2">
          <div>
            <InlineText value={routeNo} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "routeNo", v)} className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#4C6544]" />
            <InlineText value={customTitle || "Bản đồ hành trình & Tọa độ ảnh"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[21px] italic font-bold" />
          </div>
          <div className="flex items-center gap-1.5 font-mono-meta text-[8px]">
            <span className="rounded-full border border-black/15 bg-white px-2 py-0.5">{distTxt}</span>
            <span className="rounded-full px-2 py-0.5 text-white" style={{ backgroundColor: rc }}>{durTxt}</span>
          </div>
        </div>

        <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#FCFBF7]">
          {compassOverlay}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
            <ellipse cx="140" cy="135" rx="115" ry="70" stroke="#C5DFC0" strokeWidth="1.3" />
            <ellipse cx="390" cy="325" rx="125" ry="78" stroke="#C5DFC0" strokeWidth="1.3" />
            <path d="M 85 90 C 195 50, 245 165, 355 145 C 445 130, 455 255, 385 320 C 315 385, 195 385, 115 345" stroke={rc} strokeWidth="3.2" strokeDasharray="8 6" strokeLinecap="round" />
          </svg>
          <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
            <div className="self-start -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · START · 06:10</div>
              {renderMapPhoto(0, "h-24 w-full")}
            </div>
            <div className="self-start rotate-1 rounded-lg border border-black/15 bg-[#FFF9E6] p-2 text-center shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · CHECKPOINT</div>
              <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border-2 border-[#4C6544]">{renderMapPhoto(1, "h-full w-full")}</div>
            </div>
            <div className="self-end rotate-1 rounded border border-black/15 bg-[#F3F7F1] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · STOP · {locTxt}</div>
              {renderMapPhoto(2, "h-24 w-full")}
            </div>
            <div className="self-end -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
              <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>04 · FINISH · 17:00</div>
              {renderMapPhoto(3, "h-24 w-full")}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <InlineText value={pg.story || "Những điểm dừng đáng nhớ nối liền nhau trên tuyến hành trình."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#2E3530]" />
          <span className="shrink-0 font-mono-meta text-[8px] text-[#5F6862]">{coordsTxt} · {dateTxt}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative z-10 flex h-full flex-1 flex-col ${padCls}`} style={surfaceStyle}>
      {showGrid && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(53,91,159,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,91,159,0.07) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
      )}
      <div className="relative z-10 flex flex-1 flex-col">{bodyContent}</div>
    </div>
  );
}
