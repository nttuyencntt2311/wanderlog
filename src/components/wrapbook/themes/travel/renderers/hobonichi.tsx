"use client";

import type React from "react";
import { CloudSun, ImagePlus, Mountain, Smile, Sparkles, Sun, Sunrise } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  HOBONICHI_PAPERS,
  getHobonichiLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderHobonichiPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    authorName,
    canEdit,
    onSelectPage,
    photoMap,
    setOpenPopover,
    setPhotoTarget,
    updatePageAt,
    updatePageExtra,
  } = ctx;
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  const layout = getHobonichiLayout(pg, pageIndex);
  const paperId = pg.extras?.hoboPaper || "cream";
  const paperMeta = HOBONICHI_PAPERS.find((p) => p.id === paperId) || HOBONICHI_PAPERS[0];
  const showGrid = pg.extras?.hoboShowGrid !== "false";
  const showWashi = pg.extras?.hoboShowWashi !== "false";
  const showStickers = pg.extras?.hoboShowStickers !== "false";
  const padCls = isSpreadHalf ? "p-5 sm:p-7" : "p-6 sm:p-10";
  const numStr = String(pageIndex + 1).padStart(2, "0");

  // Default paper color matches each page's authentic Hobonichi HTML prototype tint
  const defaultLayoutBg =
    layout === "cafe-photobooth"
      ? "#FDF2F4"
      : layout === "train-ephemera"
      ? "#F2F5F0"
      : layout === "mountain-pass"
      ? "#F0F6FA"
      : "#FAF8F5";
  const resolvedBg = paperId === "cream" ? defaultLayoutBg : paperMeta.bg;

  const gridStyle: React.CSSProperties = showGrid
    ? {
        backgroundColor: resolvedBg,
        backgroundImage:
          "linear-gradient(to right, rgba(138, 114, 108, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(138, 114, 108, 0.16) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }
    : { backgroundColor: resolvedBg };

  const openPicker = (e: React.MouseEvent, slotIdx: number) => {
    e.stopPropagation();
    if (!canEdit) return;
    onSelectPage(pg.id);
    setPhotoTarget({ pageIndex, slotIndex: slotIdx });
    setOpenPopover("photo");
  };

  const renderHoboPhoto = (
    slotIdx: number,
    hCls = "h-32",
    tilt = 0,
    washiBg?: string,
    captionKey?: string,
    defaultCap?: string
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        className="relative rounded-[2px] bg-white p-2 shadow-[0_14px_28px_-10px_rgba(35,31,29,0.18),0_4px_10px_-2px_rgba(35,31,29,0.06)]"
        style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
      >
        {showWashi && washiBg && (
          <div
            className="pointer-events-none mx-auto -mt-3.5 mb-1 h-3 w-12 rounded-[2px] shadow-xs backdrop-blur-[2px]"
            style={{ backgroundColor: washiBg }}
          />
        )}
        <div
          onClick={(e) => openPicker(e, slotIdx)}
          className={`group relative w-full overflow-hidden rounded-[2px] bg-[#EFEEEB] ${hCls} ${
            canEdit ? "cursor-pointer" : ""
          }`}
        >
          {photo ? (
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Ảnh nhật ký ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(
                pg,
                photo.photoId
              )} transition duration-300 group-hover:scale-[1.03]`}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-1 text-[#8A726C]">
              <ImagePlus className="h-4 w-4 opacity-70" />
              <span className="font-mono-meta text-[9px] uppercase tracking-wider">{canEdit ? "Chọn ảnh" : "Chưa có ảnh"}</span>
            </div>
          )}
        </div>
        {captionKey && (
          <InlineText
            value={pg.extras?.[captionKey] || defaultCap || ""}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, captionKey, v)}
            className="mt-1.5 block truncate font-mono-meta text-[10px] uppercase tracking-wide text-[#56423D]"
          />
        )}
      </div>
    );
  };

  // Layout-specific default header configs matching the 10-page HTML prototype
  const headerConfig: Record<
    string,
    {
      day: string;
      month: string;
      eyebrow: string;
      title: string;
      badge: string;
      accent: string;
      boxBg: string;
      boxBorder: string;
      boxText: string;
      badgeBg: string;
      icon?: "cloud-sun" | "sunrise" | "sun";
    }
  > = {
    "morning-timeline": {
      day: "15",
      month: "THG 02",
      eyebrow: `HOBONICHI TECHO · TRANG ${numStr} / 10`,
      title: "Nhật ký một ngày ở Đà Lạt",
      badge: "16°C · SƯƠNG MÙ",
      accent: "#9D3D26",
      boxBg: "rgba(157, 61, 38, 0.10)",
      boxBorder: "rgba(157, 61, 38, 0.40)",
      boxText: "#9D3D26",
      badgeBg: "#FFF6D6",
      icon: "cloud-sun",
    },
    "sunrise-grid": {
      day: "16",
      month: "THG 02",
      eyebrow: "THỨ HAI · DAY 02 / CẦU ĐẤT",
      title: "Săn mây trên đồi chè sớm",
      badge: "14°C · NẮNG NHẸ",
      accent: "#4C6544",
      boxBg: "rgba(76, 101, 68, 0.14)",
      boxBorder: "rgba(76, 101, 68, 0.40)",
      boxText: "#4C6544",
      badgeBg: "#FFF6D6",
      icon: "sunrise",
    },
    "afternoon-doodle": {
      day: "16",
      month: "CHIỀU",
      eyebrow: "THỨ HAI · DAY 02 / ĐÈO TÀ NUNG",
      title: "Nắng chiều vàng xuyên rừng thông",
      badge: "19°C · NẮNG ẤM",
      accent: "#9D3D26",
      boxBg: "#FFF6D6",
      boxBorder: "#8A726C",
      boxText: "#1B1C1A",
      badgeBg: "#FFFFFF",
      icon: "sun",
    },
    "cafe-photobooth": {
      day: "17",
      month: "THG 02",
      eyebrow: "THỨ BA · DAY 03 / TIỆM CÀ PHÊ",
      title: "Buổi sáng lười biếng & Bánh sừng trâu",
      badge: "17°C · MƯA PHÙN",
      accent: "#9D3D26",
      boxBg: "rgba(157, 61, 38, 0.14)",
      boxBorder: "rgba(157, 61, 38, 0.40)",
      boxText: "#9D3D26",
      badgeBg: "#FFFFFF",
    },
    "train-ephemera": {
      day: "17",
      month: "CHIỀU",
      eyebrow: "THỨ BA · DAY 03 / GA ĐÀ LẠT",
      title: "Chuyến tàu cổ đi Trại Mát",
      badge: "14:15 PM · TOA GỖ",
      accent: "#4C6544",
      boxBg: "rgba(76, 101, 68, 0.14)",
      boxBorder: "rgba(76, 101, 68, 0.40)",
      boxText: "#4C6544",
      badgeBg: "#FFFFFF",
    },
    "checklist-packing": {
      day: "18",
      month: "THG 02",
      eyebrow: "THỨ TƯ · DAY 04 / RỜI ĐÀ LẠT",
      title: "Dạo hồ lần cuối & Thu xếp hành lý",
      badge: "07:00 AM · 15°C",
      accent: "#355B9F",
      boxBg: "rgba(53, 91, 159, 0.14)",
      boxBorder: "rgba(53, 91, 159, 0.40)",
      boxText: "#355B9F",
      badgeBg: "#F0F6FA",
    },
    "lantern-evening": {
      day: "19",
      month: "THG 02",
      eyebrow: "THỨ NĂM · DAY 05 / HỘI AN",
      title: "Đêm đèn lồng bên sông Hoài",
      badge: "27°C · NẮNG ĐẸP",
      accent: "#9D3D26",
      boxBg: "rgba(157, 61, 38, 0.10)",
      boxBorder: "rgba(157, 61, 38, 0.40)",
      boxText: "#9D3D26",
      badgeBg: "#FFF6D6",
    },
    "mountain-pass": {
      day: "20",
      month: "THG 02",
      eyebrow: "THỨ SÁU · DAY 06 / MÃ PÍ LÈNG",
      title: "Hoàng hôn trên miền đá cực Bắc",
      badge: "18°C · GIÓ NÚI",
      accent: "#355B9F",
      boxBg: "rgba(53, 91, 159, 0.14)",
      boxBorder: "rgba(53, 91, 159, 0.40)",
      boxText: "#355B9F",
      badgeBg: "#FFFFFF",
    },
    "coastal-journal": {
      day: "21",
      month: "THG 02",
      eyebrow: "THỨ BẢY · DAY 07 / PHÚ YÊN",
      title: "Chiều gió biển bên Ghềnh Đá Đĩa",
      badge: "29°C · NẮNG BIỂN",
      accent: "#355B9F",
      boxBg: "rgba(53, 91, 159, 0.14)",
      boxBorder: "rgba(53, 91, 159, 0.40)",
      boxText: "#355B9F",
      badgeBg: "#FFF6D6",
    },
    "trip-review": {
      day: "22",
      month: "THG 02",
      eyebrow: `TRANG ${numStr} / 10 · HOBONICHI TRIP REVIEW`,
      title: "10 Ngày Ghi Chép Trọn Vẹn",
      badge: "HOBONICHI TECHO",
      accent: "#9D3D26",
      boxBg: "rgba(157, 61, 38, 0.10)",
      boxBorder: "rgba(157, 61, 38, 0.40)",
      boxText: "#9D3D26",
      badgeBg: "#FFF6D6",
    },
  };

  const hc = headerConfig[layout] || headerConfig["morning-timeline"];
  const dayNum = pg.extras?.hoboDay || hc.day;
  const monthTxt = pg.extras?.hoboMonth || hc.month;
  const weatherTxt = pg.extras?.hoboWeather || hc.badge;
  const eyebrowTxt = pg.extras?.hoboEyebrow || hc.eyebrow;

  const renderDateHeader = () => (
    <div
      className="flex flex-wrap items-center justify-between gap-3 border-b-2 pb-3.5"
      style={{ borderColor: `${hc.accent}4D` }}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <div
          className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[6px] border"
          style={{
            backgroundColor: hc.boxBg,
            borderColor: hc.boxBorder,
            color: hc.boxText,
          }}
        >
          <InlineText
            value={dayNum}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "hoboDay", v)}
            className="font-headline text-[24px] font-bold leading-none"
          />
          <InlineText
            value={monthTxt}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "hoboMonth", v)}
            className="mt-0.5 font-mono-meta text-[9.5px] uppercase tracking-wider"
          />
        </div>
        <div className="min-w-0">
          <InlineText
            value={eyebrowTxt}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "hoboEyebrow", v)}
            className="block font-mono-meta text-[10px] uppercase tracking-wider"
            style={{ color: hc.accent }}
          />
          <InlineText
            value={customTitle || hc.title}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className="block font-headline text-[20px] sm:text-[23px] font-semibold italic leading-snug text-[#1B1C1A]"
          />
        </div>
      </div>
      <span
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DDC0BA] px-3 py-1 font-mono-meta text-[10px] font-medium text-[#1B1C1A]"
        style={{ backgroundColor: hc.badgeBg }}
      >
        {hc.icon === "cloud-sun" && <CloudSun className="h-3.5 w-3.5 text-[#9D3D26]" />}
        {hc.icon === "sunrise" && <Sunrise className="h-3.5 w-3.5 text-[#9D3D26]" />}
        {hc.icon === "sun" && <Sun className="h-3.5 w-3.5 text-[#9D3D26]" />}
        <InlineText
          value={weatherTxt}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "hoboWeather", v)}
        />
      </span>
    </div>
  );

  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col justify-between gap-5 text-[#1B1C1A] ${padCls}`}
      style={gridStyle}
    >
      {/* TRANG 01: MORNING TIMELINE */}
      {layout === "morning-timeline" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto space-y-5 border-l-2 border-[#9D3D26]/30 pl-5 ml-2.5">
            <div className="relative grid grid-cols-12 items-start gap-4">
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-[#9D3D26]" />
              <div className="col-span-7 space-y-1">
                <InlineText
                  value={pg.extras?.hoboT1 || "06:15 AM · HỒ XUÂN HƯƠNG"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#9D3D26]"
                />
                <InlineText
                  value={
                    pg.story ||
                    "Thức dậy từ 5 rưỡi để kịp ra bờ hồ ngắm sương. Không khí lạnh buốt nhưng mặt nước phẳng lặng tuyệt đẹp."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="col-span-5">
                {renderHoboPhoto(0, "h-28 sm:h-32", 2, "rgba(91,117,83,0.55)")}
              </div>
            </div>

            <div className="relative grid grid-cols-12 items-start gap-4">
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-[#4C6544]" />
              <div className="col-span-5">
                {renderHoboPhoto(1, "h-28 sm:h-32", -2, "rgba(194,89,63,0.55)")}
              </div>
              <div className="col-span-7 space-y-1.5">
                <InlineText
                  value={pg.extras?.hoboT2 || "08:45 AM · CÀ PHÊ CỬA SỔ GỖ"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#4C6544]"
                />
                <InlineText
                  value={
                    pg.extras?.hoboN2 ||
                    "Gọi một ly bạc xỉu nóng, ngồi đọc vài trang sách và dán cuống vé vào góc sổ tay."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
                {showStickers && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF6D6] px-2.5 py-0.5 font-mono-meta text-[10px] text-[#1B1C1A]">
                    <Smile className="h-3 w-3 text-[#9D3D26]" />
                    Rất thư giãn
                  </span>
                )}
              </div>
            </div>

            <div className="relative grid grid-cols-12 items-start gap-4">
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-[#355B9F]" />
              <div className="col-span-7 space-y-1">
                <InlineText
                  value={pg.extras?.hoboT3 || "14:15 PM · GA ĐÀ LẠT"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT3", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#355B9F]"
                />
                <InlineText
                  value={
                    pg.extras?.hoboN3 ||
                    "Lên chuyến tàu cổ đi Trại Mát, ánh nắng chiều hắt qua ô cửa kính toa gỗ vàng rực."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN3", v)}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="col-span-5">{renderHoboPhoto(2, "h-28 sm:h-32", 1.5)}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#8A726C] pt-3.5">
            <InlineText
              value={
                pg.extras?.hoboFooter ||
                "“Điều nhớ nhất hôm nay: mùi thông sau cơn mưa nhẹ.”"
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "hoboFooter", v)}
              className="font-headline text-[14px] italic text-[#1B1C1A]"
            />
            <span className="font-mono-meta text-[10px] uppercase text-[#9D3D26]">
              TRANG {numStr} · HOBONICHI
            </span>
          </div>
        </>
      )}

      {/* TRANG 02: SUNRISE GRID */}
      {layout === "sunrise-grid" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto grid grid-cols-12 items-start gap-5">
            <div className="col-span-6 space-y-5 border-l-2 border-[#4C6544]/35 pl-4 ml-1.5">
              <div className="relative space-y-1">
                <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#4C6544]" />
                <InlineText
                  value={pg.extras?.hoboT1 || "05:30 · KHỞI HÀNH"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#4C6544]"
                />
                <InlineText
                  value={
                    pg.story ||
                    "Trời tối om và sương dày, phải mặc thêm hai lớp áo len mới dám chạy xe máy lên đèo."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>

              <div className="relative space-y-1">
                <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#9D3D26]" />
                <InlineText
                  value={pg.extras?.hoboT2 || "06:10 · ĐÓN BÌNH MINH"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#9D3D26]"
                />
                <InlineText
                  value={
                    pg.extras?.hoboN2 ||
                    "Khoảnh khắc đẹp nhất: mặt trời nhô lên khỏi biển mây trắng xóa dưới thung lũng."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)}
                  className="block bg-[#FFF6D6]/85 px-1 font-headline text-[14px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>

              <div className="relative space-y-1">
                <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#355B9F]" />
                <InlineText
                  value={pg.extras?.hoboT3 || "08:00 · UỐNG TRÀ NÓNG"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT3", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#355B9F]"
                />
                <InlineText
                  value={
                    pg.extras?.hoboN3 ||
                    "Ghé chòi gỗ uống ấm trà ô long mới hái, tay ấm hẳn lên."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN3", v)}
                  className="block font-headline text-[14px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
            </div>

            <div className="col-span-6 space-y-3.5">
              {renderHoboPhoto(
                0,
                "h-36",
                1.5,
                "rgba(91,117,83,0.55)",
                "hoboCap0",
                "06:10 · ĐỒI CHÈ 1650M"
              )}
              <div className="grid grid-cols-2 gap-3">
                {renderHoboPhoto(1, "h-24", -2, undefined, "hoboCap1", "TRÀ Ô LONG")}
                {renderHoboPhoto(2, "h-24", 2, undefined, "hoboCap2", "ĐƯỜNG VỀ")}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#8A726C] pt-3.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDC0BA] bg-[#F2F5F0] px-2.5 py-1 font-mono-meta text-[10px] text-[#1B1C1A]">
              <Sparkles className="h-3.5 w-3.5 text-[#4C6544]" />
              <InlineText
                value={pg.extras?.hoboCost || "GOOD DAY · CHI PHÍ: 65.000đ"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "hoboCost", v)}
              />
            </span>
            <span className="font-mono-meta text-[10px] uppercase text-[#4C6544]">
              TRANG {numStr} / 10 · HOBONICHI
            </span>
          </div>
        </>
      )}

      {/* TRANG 03: AFTERNOON DOODLE */}
      {layout === "afternoon-doodle" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto grid grid-cols-12 items-start gap-5">
            <div className="col-span-7 space-y-4">
              <div className="grid grid-cols-2 gap-3.5">
                {renderHoboPhoto(
                  0,
                  "h-32",
                  -1.5,
                  "#FFF6D6",
                  "hoboCap0",
                  "16:30 · DỐC THÔNG"
                )}
                {renderHoboPhoto(1, "h-32", 2, undefined, "hoboCap1", "17:45 · HOÀNG HÔN")}
              </div>
              <div className="space-y-1.5 rounded-[2px] border border-dashed border-[#8A726C] bg-white/85 p-3.5">
                <span className="block font-mono-meta text-[10px] font-bold text-[#9D3D26]">
                  NHẬT KÝ BUỔI CHIỀU
                </span>
                <InlineText
                  value={
                    pg.story ||
                    "“Chạy xe chậm qua khúc cua có hoa dã quỳ nở vàng hai bên đường. Không mở bản đồ, cứ đi theo ánh nắng cuối ngày.”"
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
            </div>

            <div className="col-span-5 space-y-3.5 border-l-2 border-[#9D3D26]/30 pl-4">
              <div className="space-y-0.5">
                <InlineText
                  value={pg.extras?.hoboT1 || "15:30 · LÊN ĐÈO"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)}
                  className="block font-mono-meta text-[10px] font-bold text-[#9D3D26]"
                />
                <InlineText
                  value={pg.extras?.hoboN1 || "Dừng chân chụp ảnh góc rừng thông."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN1", v)}
                  className="block text-[12.5px] leading-relaxed text-[#56423D]"
                />
              </div>
              <div className="space-y-0.5">
                <InlineText
                  value={pg.extras?.hoboT2 || "17:30 · CACAO NÓNG"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)}
                  className="block font-mono-meta text-[10px] font-bold text-[#4C6544]"
                />
                <InlineText
                  value={pg.extras?.hoboN2 || "Uống cacao nóng ngắm thung lũng lên đèn."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)}
                  className="block text-[12.5px] leading-relaxed text-[#56423D]"
                />
              </div>
              <div className="space-y-0.5">
                <InlineText
                  value={pg.extras?.hoboT3 || "20:00 · LẨU GÀ LÁ É"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT3", v)}
                  className="block font-mono-meta text-[10px] font-bold text-[#355B9F]"
                />
                <InlineText
                  value={pg.extras?.hoboN3 || "Ăn tối ấm bụng rồi về ngủ sớm."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN3", v)}
                  className="block text-[12.5px] leading-relaxed text-[#56423D]"
                />
              </div>
              <div className="rounded-[2px] border border-dashed border-[#8A726C] bg-[#FFF6D6] p-3 font-mono-meta text-[10px]">
                <span className="block font-bold text-[#9D3D26]">VÉ GỬI XE #108</span>
                <span>ĐÈO TÀ NUNG · 10.000đ</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between border-t border-dashed border-[#8A726C] pt-3 font-mono-meta text-[10px] text-[#9D3D26]">
            <InlineText
              value={pg.extras?.hoboFooter || "★ FAVORITE MOMENT: ÁNH NẮNG 17:00"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "hoboFooter", v)}
            />
            <span>TRANG {numStr} / 10</span>
          </div>
        </>
      )}

      {/* TRANG 04: CAFE PHOTOBOOTH (BLUSH GRID) */}
      {layout === "cafe-photobooth" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto space-y-5">
            <div className="rounded-[2px] border border-[#DDC0BA] bg-white p-3 shadow-[0_14px_28px_-10px_rgba(35,31,29,0.16)]">
              <div className="grid grid-cols-3 gap-2.5">
                {[0, 1, 2].map((si) => {
                  const pid = pg.photoIds?.[si];
                  const photo = pid ? photoMap.get(pid) : undefined;
                  return (
                    <div
                      key={si}
                      onClick={(e) => openPicker(e, si)}
                      className={`h-32 overflow-hidden rounded-[2px] bg-[#EFEEEB] ${
                        canEdit ? "cursor-pointer" : ""
                      }`}
                    >
                      {photo ? (
                        <img
                          src={photo.imageUrl}
                          alt={`Photobooth ${si + 1}`}
                          crossOrigin="anonymous"
                          className={`h-full w-full object-cover ${getPhotoFocalClass(
                            pg,
                            photo.photoId
                          )}`}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-1 text-[#8A726C]">
                          <ImagePlus className="h-4 w-4 opacity-70" />
                          <span className="font-mono-meta text-[9px] uppercase">Ảnh {si + 1}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 flex justify-between font-mono-meta text-[10px] text-[#56423D]">
                <span>PHOTOBOOTH STRIP · 09:00 AM</span>
                <span>SUNDAY COFFEE · BÀN #06</span>
              </div>
            </div>

            <div className="grid grid-cols-12 items-start gap-5">
              <div className="col-span-7 space-y-2.5">
                <span className="block font-mono-meta text-[10px] font-bold text-[#9D3D26]">
                  GHI CHÚ BÚT MỰC XANH
                </span>
                <InlineText
                  value={
                    pg.story ||
                    "“Ngoài trời lất phất mưa nên cả nhóm quyết định không vội đi đâu. Gọi thêm bánh sừng trâu bơ và ngồi viết bưu thiếp gửi về nhà.”"
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#355B9F]"
                />
                {showStickers && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="rounded-full bg-[#FFF6D6] px-2.5 py-0.5 font-mono-meta text-[10px]">
                      ★ Latte ngon 9/10
                    </span>
                    <span className="rounded-full bg-[#F2F5F0] px-2.5 py-0.5 font-mono-meta text-[10px]">
                      Nhạc Acoustic êm
                    </span>
                  </div>
                )}
              </div>
              <div className="col-span-5 space-y-1.5 rounded-[2px] border border-dashed border-[#8A726C] bg-white p-3.5 font-mono-meta text-[10px] shadow-md">
                <span className="block font-bold text-[#9D3D26]">CUỐNG BILL DÁN SỔ</span>
                <div className="flex justify-between">
                  <span>Iced Latte</span>
                  <span>65.000đ</span>
                </div>
                <div className="flex justify-between">
                  <span>Croissant</span>
                  <span>45.000đ</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-[#8A726C] pt-1 font-bold">
                  <span>TOTAL</span>
                  <span>110.000đ</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* TRANG 05: TRAIN EPHEMERA (SAGE GRID) */}
      {layout === "train-ephemera" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto grid grid-cols-12 items-start gap-5">
            <div className="col-span-5 space-y-4">
              <div
                className="space-y-1 rounded-[2px] border-2 border-dashed border-[#9D3D26] bg-[#FFF6D6] p-3.5 font-mono-meta text-[10px] shadow-md"
                style={{ transform: "rotate(-1.5deg)" }}
              >
                <span className="block font-bold text-[#9D3D26]">VÉ TÀU HỎA · DL → TM</span>
                <span className="block">CHUYẾN: DL3 · GHẾ: 14A</span>
                <span className="block text-[#56423D]">GIÁ VÉ: 135.000đ</span>
              </div>
              {renderHoboPhoto(0, "h-36", 1.5, undefined, "hoboCap0", "SÂN GA 1938")}
            </div>

            <div className="col-span-7 space-y-4 border-l-2 border-[#4C6544]/35 pl-4">
              <div className="space-y-1">
                <InlineText
                  value={pg.extras?.hoboT1 || "14:00 · MUA VÉ"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#4C6544]"
                />
                <InlineText
                  value={pg.story || "Đóng dấu kỷ niệm của nhà ga lên góc trang sổ."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="space-y-1">
                <InlineText
                  value={pg.extras?.hoboT2 || "14:15 · TÀU CHẠY"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#9D3D26]"
                />
                <InlineText
                  value={
                    pg.extras?.hoboN2 ||
                    "Tiếng còi tàu vang lên, hai bên đường là vườn hoa và nhà kính."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {renderHoboPhoto(1, "h-24", 0, undefined, "hoboCap1", "CẢNH QUA CỬA SỔ")}
                {renderHoboPhoto(2, "h-24", 0, undefined, "hoboCap2", "BÁNH CHIỀU")}
              </div>
            </div>
          </div>
        </>
      )}

      {/* TRANG 06: CHECKLIST PACKING */}
      {layout === "checklist-packing" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto space-y-5">
            <div className="grid grid-cols-4 gap-3">
              {renderHoboPhoto(0, "h-28", -2, undefined, "hoboCap0", "07:00 HỒ")}
              {renderHoboPhoto(1, "h-28", 1.5, undefined, "hoboCap1", "08:15 LATTE")}
              {renderHoboPhoto(2, "h-28", -1, undefined, "hoboCap2", "QUÁN QUEN")}
              {renderHoboPhoto(3, "h-28", 2, undefined, "hoboCap3", "10:30 ĐÈO")}
            </div>

            <div className="grid grid-cols-2 gap-5 pt-1">
              <div className="space-y-2 rounded-[2px] border border-[#DDC0BA] bg-[#FFF6D6] p-4 shadow-md">
                <span className="block font-mono-meta text-[10px] font-bold text-[#9D3D26]">
                  CHECKLIST TRƯỚC KHI ĐI
                </span>
                <div className="space-y-1.5">
                  {[
                    { k: "hoboChk1", label: "Gói trà ô long làm quà", def: "true" },
                    { k: "hoboChk2", label: "Đóng dấu bưu điện lên bưu thiếp", def: "true" },
                    { k: "hoboChk3", label: "Kiểm tra cuộn phim 35mm", def: "true" },
                  ].map((c) => {
                    const done =
                      c.def === "true"
                        ? pg.extras?.[c.k] !== "false"
                        : pg.extras?.[c.k] === "true";
                    return (
                      <button
                        key={c.k}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (canEdit) updatePageExtra(pageIndex, c.k, done ? "false" : "true");
                        }}
                        className={`flex w-full items-center gap-2 text-left font-headline text-[14px] italic cursor-pointer ${
                          done ? "text-[#1B1C1A]" : "opacity-65"
                        }`}
                      >
                        <span className="font-mono-meta not-italic text-[#9D3D26]">
                          {done ? "☑" : "☐"}
                        </span>
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 border-l-2 border-[#355B9F]/40 pl-4 py-1">
                <span className="block font-mono-meta text-[10px] font-bold text-[#355B9F]">
                  LỜI NHẮN CUỐI NGÀY
                </span>
                <InlineText
                  value={
                    pg.story ||
                    "“Tạm biệt thành phố sương mù, hẹn gặp lại vào mùa dã quỳ năm sau.”"
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* TRANG 07: LANTERN EVENING */}
      {layout === "lantern-evening" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto grid grid-cols-12 items-start gap-5">
            <div className="col-span-6 space-y-4 border-l-2 border-[#9D3D26]/30 pl-4 ml-1.5">
              <div className="space-y-1">
                <InlineText
                  value={pg.extras?.hoboT1 || "15:00 · DẠO PHỐ CỔ"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#9D3D26]"
                />
                <InlineText
                  value={
                    pg.story || "Đi bộ dọc đường Trần Phú, ghé tiệm sách cũ nhỏ trong hẻm."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="space-y-1">
                <InlineText
                  value={pg.extras?.hoboT2 || "17:30 · TRÀ MÓT"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#4C6544]"
                />
                <InlineText
                  value={pg.extras?.hoboN2 || "Ly trà thảo mộc mát lạnh kèm cánh sen hồng."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="space-y-1">
                <InlineText
                  value={pg.extras?.hoboT3 || "19:30 · ĐÈN LỒNG"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT3", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#355B9F]"
                />
                <InlineText
                  value={pg.extras?.hoboN3 || "Cả con sông rực sáng ánh đèn hoa đăng."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN3", v)}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
            </div>

            <div className="col-span-6 space-y-3.5">
              {renderHoboPhoto(0, "h-40", 1.5, undefined, "hoboCap0", "19:30 · SÔNG HOÀI")}
              <div className="grid grid-cols-2 gap-3">
                {renderHoboPhoto(1, "h-24", 0, undefined, "hoboCap1", "GÁC MÁI")}
                {renderHoboPhoto(2, "h-24", 0, undefined, "hoboCap2", "BÁNH SÁNG")}
              </div>
            </div>
          </div>
        </>
      )}

      {/* TRANG 08: MOUNTAIN PASS (SKY GRID) */}
      {layout === "mountain-pass" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto space-y-5">
            {renderHoboPhoto(
              0,
              "h-44",
              -0.8,
              "#FFF6D6",
              "hoboCap0",
              "17:45 · SÔNG NHO QUẾ NHÌN TỪ ĐỈNH ĐÈO · 23.27°N"
            )}
            <div className="grid grid-cols-2 items-center gap-5">
              <div className="space-y-1.5 border-l-2 border-[#355B9F]/40 pl-4">
                <span className="block font-mono-meta text-[10px] font-bold text-[#355B9F]">
                  GHI CHÚ ĐỊA HÌNH
                </span>
                <InlineText
                  value={
                    pg.story ||
                    "“Con đèo uốn lượn giữa những vách đá tai mèo dựng đứng. Đứng lặng nhìn dòng Nho Quế xanh ngọc bên dưới.”"
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 rounded-[2px] border border-dashed border-[#8A726C] bg-[#FAF8F5] p-4 shadow-md">
                <div>
                  <span className="block font-mono-meta text-[10px] font-bold text-[#9D3D26]">
                    TEM CHỨNG NHẬN
                  </span>
                  <InlineText
                    value={pg.extras?.hoboStamp || "Đã chinh phục Tứ Đại Đỉnh Đèo"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "hoboStamp", v)}
                    className="font-headline text-[14px] italic text-[#1B1C1A]"
                  />
                </div>
                <Mountain className="h-6 w-6 shrink-0 text-[#4C6544]" />
              </div>
            </div>
          </div>
        </>
      )}

      {/* TRANG 09: COASTAL JOURNAL */}
      {layout === "coastal-journal" && (
        <>
          {renderDateHeader()}
          <div className="mb-auto grid grid-cols-12 items-start gap-5">
            <div className="col-span-6 space-y-3.5">
              {renderHoboPhoto(0, "h-40", -1.5, undefined, "hoboCap0", "15:10 · GHỀNH ĐÁ BAZAN")}
              <div className="grid grid-cols-2 gap-3">
                {renderHoboPhoto(1, "h-24", 0, undefined, "hoboCap1", "COLD BREW")}
                {renderHoboPhoto(2, "h-24", 0, undefined, "hoboCap2", "BÌNH MINH")}
              </div>
            </div>

            <div className="col-span-6 space-y-4 border-l-2 border-[#355B9F]/35 pl-4">
              <div className="space-y-1">
                <InlineText
                  value={pg.extras?.hoboT1 || "10:00 · COLD BREW LAB"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#355B9F]"
                />
                <InlineText
                  value={pg.story || "Thử cà phê ủ lạnh 18 giờ vị cam sành mát rượi."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="space-y-1">
                <InlineText
                  value={pg.extras?.hoboT2 || "15:10 · GHỀNH ĐÁ ĐĨA"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)}
                  className="block font-mono-meta text-[10.5px] font-bold text-[#9D3D26]"
                />
                <InlineText
                  value={
                    pg.extras?.hoboN2 ||
                    "Sóng biển vỗ trắng xóa vào những khối đá lục giác xếp chồng."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)}
                  className="block font-headline text-[14.5px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="rounded-[2px] border border-[#DDC0BA] bg-[#F0F6FA] p-3 font-mono-meta text-[10px]">
                <span className="block font-bold text-[#355B9F]">BỮA TỐI VEN BIỂN</span>
                <InlineText
                  value={pg.extras?.hoboDinner || "Mắt cá ngừ đại dương & Gỏi sứa · 380.000đ"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboDinner", v)}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* TRANG 10: TRIP REVIEW */}
      {layout === "trip-review" && (
        <>
          <div className="space-y-1 border-b-2 border-[#9D3D26]/30 pb-3.5 text-center">
            <InlineText
              value={pg.extras?.hoboEyebrow || `TRANG ${numStr} / 10 · HOBONICHI TRIP REVIEW`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "hoboEyebrow", v)}
              className="block font-mono-meta text-[10px] uppercase tracking-widest text-[#9D3D26]"
            />
            <InlineText
              value={customTitle || "10 Ngày Ghi Chép Trọn Vẹn"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block font-headline text-[24px] sm:text-[28px] font-semibold italic text-[#1B1C1A]"
            />
          </div>

          <div className="mb-auto space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 rounded-[2px] border border-[#DDC0BA] bg-[#FFF6D6] p-4 shadow-md">
                <span className="block font-mono-meta text-[10px] font-bold text-[#9D3D26]">
                  ★ KHOẢNH KHẮC ĐẸP NHẤT
                </span>
                <InlineText
                  value={
                    pg.extras?.hoboBest1 ||
                    "Đón bình minh 06:10 trên đồi chè Cầu Đất giữa biển mây trắng."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboBest1", v)}
                  className="block font-headline text-[14px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
              <div className="space-y-1.5 rounded-[2px] border border-[#DDC0BA] bg-[#F2F5F0] p-4 shadow-md">
                <span className="block font-mono-meta text-[10px] font-bold text-[#4C6544]">
                  ★ MÓN NGON NHỚ MÃI
                </span>
                <InlineText
                  value={
                    pg.extras?.hoboBest2 ||
                    "Bạc xỉu nóng quán gỗ & Bánh sừng trâu bơ Pháp giòn rụm."
                  }
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "hoboBest2", v)}
                  className="block font-headline text-[14px] italic leading-relaxed text-[#1B1C1A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {[0, 1, 2, 3, 4, 5].map((si) => {
                const pid = pg.photoIds?.[si % Math.max(1, pg.photoIds?.length || 1)];
                const photo = pid ? photoMap.get(pid) : undefined;
                return (
                  <div
                    key={si}
                    onClick={(e) => openPicker(e, si)}
                    className={`h-16 overflow-hidden rounded-[2px] border-2 border-white bg-[#EFEEEB] shadow-md ${
                      canEdit ? "cursor-pointer" : ""
                    }`}
                  >
                    {photo ? (
                      <img
                        src={photo.imageUrl}
                        alt={`Review ${si + 1}`}
                        crossOrigin="anonymous"
                        className={`h-full w-full object-cover ${getPhotoFocalClass(
                          pg,
                          photo.photoId
                        )}`}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#8A726C]">
                        <ImagePlus className="h-3.5 w-3.5 opacity-60" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#8A726C] pt-3.5">
            <InlineText
              value={pg.extras?.hoboFooter || authorName || "Minh Anh · Linh Chi · Hoàng Nam"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "hoboFooter", v)}
              className="font-headline text-[14.5px] italic text-[#1B1C1A]"
            />
            <span className="font-mono-meta text-[10px] uppercase text-[#9D3D26]">
              HOBONICHI TECHO · 2026
            </span>
          </div>
        </>
      )}
    </div>
  );
}
