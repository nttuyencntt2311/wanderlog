"use client";

import type React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  PET_COUTURE_PAPERS,
  getPetCoutureLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import { InlineText } from "../../../shared/InlineText";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";

export function renderPetCouturePageInner(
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

  const layout = getPetCoutureLayout(pg, pageIndex);
  const paperId = pg.extras?.pcoutPaper || "auto";
  const paperMeta =
    PET_COUTURE_PAPERS.find((p) => p.id === paperId) || PET_COUTURE_PAPERS[0];
  const showRules = pg.extras?.pcoutShowRules !== "false";
  const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-10";
  const numStr = String(pageIndex + 1).padStart(2, "0");
  const customTitle = pg.title && !/^(trang|page|khoảnh khắc trang)\s*\d+$/i.test(pg.title.trim()) ? pg.title : "";

  // Restrained luxury cadence across all 10 editorial pages
  const defaultBg =
    layout === "cout-cover" ||
    layout === "cout-monochrome" ||
    layout === "cout-icon"
      ? "#171717"
      : layout === "cout-campaign"
      ? "#692F3B"
      : layout === "cout-profile" || layout === "cout-details"
      ? "#D8D0C3"
      : "#F4F0E8";

  const resolvedBg = paperId === "auto" ? defaultBg : paperMeta.bg;
  const isDark =
    resolvedBg.toLowerCase() === "#171717" ||
    resolvedBg.toLowerCase() === "#692f3b";

  const inkPrimary = isDark ? "text-[#F4F0E8]" : "text-[#171717]";
  const inkMuted = isDark ? "text-[#D8D0C3]" : "text-[#6E5D4F]";
  const borderSubtle = isDark ? "border-[#A18D7A]/60" : "border-[#D8D0C3]";
  const borderStrong = isDark ? "border-[#C6A875]" : "border-[#171717]";

  const openPicker = (e: React.MouseEvent, slotIdx: number) => {
    e.stopPropagation();
    if (!canEdit) return;
    onSelectPage(pg.id);
    setPhotoTarget({ pageIndex, slotIndex: slotIdx });
    setOpenPopover("photo");
  };

  const renderSlot = (
    slotIdx: number,
    sizeCls: string,
    _placeholderLabel = "Chọn ảnh",
    extraClass = "",
    imgExtraClass = ""
  ) => {
    const pid = pg.photoIds?.[slotIdx];
    const photo = pid ? photoMap.get(pid) : undefined;
    return (
      <div
        onClick={(e) => openPicker(e, slotIdx)}
        className={`group relative overflow-hidden ${
          isDark ? "bg-[#242220]" : "bg-[#E5DDD0]"
        } ${sizeCls} ${extraClass} ${canEdit ? "cursor-pointer" : ""}`}
      >
        {photo ? (
          <>
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Paw Couture ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(
                pg,
                photo.photoId
              )} transition duration-700 group-hover:scale-[1.03] ${imgExtraClass}`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/30">
                <span className="border border-[#C6A875] bg-[#171717]/90 px-2.5 py-1 font-mono-meta text-[8.5px] uppercase tracking-[0.16em] text-[#F4F0E8] opacity-0 transition group-hover:opacity-100">
                  Đổi ảnh
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-1 h-full w-full flex-col items-center justify-center gap-1 text-[#A18D7A]">
            <ImagePlus className="h-4 w-4 opacity-70" />
            <span className="font-mono-meta text-[8.5px] uppercase tracking-[0.16em]">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // PAGE 01: THE COVER ISSUE (Iconic Luxury Fashion Magazine Cover)
  // =========================================================================
  if (layout === "cout-cover") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        {/* Top Issue Bar */}
        <div
          className={`flex items-center justify-between pb-2.5 font-mono-meta text-[9px] uppercase tracking-[0.2em] ${
            showRules ? `border-b ${borderSubtle}` : ""
          }`}
        >
          <InlineText as="div"
            value={pg.extras?.pcoutIssue || "NO. 01 · COLLECTOR'S EDITION"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutIssue", v)}
            className="text-[#C6A875]"
          />
          <InlineText as="div"
            value={pg.date || "WINTER / PARIS & MILAN"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
            className={inkPrimary}
          />
        </div>

        {/* Oversized Masthead */}
        <div className="my-3 text-center">
          <InlineText as="div"
            value={customTitle || "PAW COUTURE"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`font-headline font-bold uppercase leading-none tracking-[0.14em] ${inkPrimary} ${
              isSpreadHalf ? "text-4xl sm:text-5xl" : "text-5xl sm:text-7xl"
            }`}
          />
        </div>

        {/* Cover Hero + Cover Lines */}
        <div
          className={`grid flex-1 items-center gap-5 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          <div
            className={`${
              isSpreadHalf ? "col-span-5" : "lg:col-span-4"
            } space-y-5`}
          >
            <div className={showRules ? "border-l-2 border-[#C6A875] pl-3.5" : ""}>
              <InlineText as="div"
                value={pg.extras?.pcoutFeatTag || "FEATURE STORY"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutFeatTag", v)}
                className="font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#C6A875]"
              />
              <InlineText
            as="div"
                value={pg.extras?.pcoutFeatTitle || "The Silk & Chiaroscuro Issue"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutFeatTitle", v)}
                className="mt-1 font-headline text-xl leading-snug"
              />
              <InlineText as="div"
                value={
                  pg.story ||
                  "Chân dung studio tôn vinh thần thái kiêu hãnh, đường nét thanh lịch và vẻ đẹp vượt thời gian."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className={`mt-1 text-[11px] leading-relaxed ${inkMuted}`}
              />
            </div>

            <div className={showRules ? `border-l ${borderSubtle} pl-3.5` : ""}>
              <InlineText as="div"
                value={pg.extras?.pcoutInsideTag || "INSIDE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutInsideTag", v)}
                className="font-mono-meta text-[8.5px] uppercase tracking-[0.18em] text-[#C6A875]"
              />
              <div className="mt-1 space-y-1 font-headline italic text-[14px]">
                <InlineText as="div"
                  value={pg.extras?.pcoutLine1 || "Black & White Icons"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcoutLine1", v)}
                />
                <InlineText as="div"
                  value={pg.extras?.pcoutLine2 || "The Accessory Atelier"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcoutLine2", v)}
                />
                <InlineText as="div"
                  value={pg.extras?.pcoutLine3 || "Front Row Runway Notes"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "pcoutLine3", v)}
                />
              </div>
            </div>
          </div>

          <div
            className={`${
              isSpreadHalf ? "col-span-7" : "lg:col-span-8"
            } flex justify-center`}
          >
            {renderSlot(
              0,
              `w-full max-w-[350px] aspect-[4/5] ${
                showRules ? `border ${borderSubtle}` : ""
              }`,
              "Chân dung bìa tạp chí"
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 02: THE FACE OF ELEGANCE (Luxury Beauty Portrait)
  // =========================================================================
  if (layout === "cout-elegance") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        <div
          className={`flex items-center justify-between pb-2.5 font-mono-meta text-[9px] uppercase tracking-[0.18em] ${
            showRules ? `border-b ${borderSubtle}` : ""
          }`}
        >
          <InlineText as="div"
            value={pg.extras?.pcoutHead || `${numStr} · BEAUTY & PORTRAITURE`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
          />
          <InlineText as="div"
            value={pg.extras?.pcoutSeries || "ATELIER SERIES"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutSeries", v)}
            className={isDark ? "font-bold text-[#C6A875]" : "font-bold text-[#692F3B]"}
          />
        </div>

        <div
          className={`my-4 grid flex-1 items-center gap-6 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 md:grid-cols-12"
          }`}
        >
          <div className={isSpreadHalf ? "col-span-5 space-y-4" : "md:col-span-5 space-y-5"}>
            <div>
              <InlineText as="div"
                value={customTitle || "The Face of"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`font-headline font-semibold leading-[0.98] tracking-tight ${
                  isSpreadHalf ? "text-3xl sm:text-4xl" : "text-5xl"
                }`}
              />
              <InlineText as="div"
                value={pg.extras?.pcoutItalic || "Elegance"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutItalic", v)}
                className={`font-headline italic font-normal leading-[1.02] ${
                  isDark ? "text-[#C6A875]" : "text-[#692F3B]"
                } ${isSpreadHalf ? "text-3xl sm:text-4xl" : "text-5xl"}`}
              />
            </div>

            {showRules && (
              <div
                className={`h-px w-14 ${isDark ? "bg-[#C6A875]" : "bg-[#171717]"}`}
              />
            )}

            <InlineText
            as="div"
              value={
                pg.story ||
                "Loại bỏ mọi chi tiết thừa, chỉ còn lại đường nét thuần khiết và ánh nhìn tĩnh tại làm chủ toàn bộ khung hình."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[12px] leading-relaxed opacity-90"
            />

            <div className={`space-y-1 pt-2 font-mono-meta text-[9px] uppercase tracking-[0.18em] ${inkMuted}`}>
              <InlineText as="div"
                value={pg.extras?.pcoutCred1 || `PHOTOGRAPHY: ${authorName || "STUDIO NOIR"}`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutCred1", v)}
              />
              <InlineText as="div"
                value={pg.extras?.pcoutCred2 || "MUSE: DUCHESS OF SIAM"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutCred2", v)}
              />
            </div>
          </div>

          <div className={isSpreadHalf ? "col-span-7" : "md:col-span-7"}>
            {renderSlot(
              0,
              `mx-auto w-full max-w-[360px] aspect-[3/4] ${
                showRules ? `border ${borderSubtle}` : ""
              }`,
              "Chân dung cận cảnh"
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 03: THE STYLE PROFILE (Fashion Personality Profile)
  // =========================================================================
  if (layout === "cout-profile") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full items-stretch overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        <div
          className={`grid w-full items-stretch gap-5 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {/* Left: Full-Body Portrait */}
          <div className={isSpreadHalf ? "col-span-6" : "lg:col-span-6"}>
            {renderSlot(
              0,
              `h-full min-h-[320px] w-full ${
                showRules ? `border ${borderStrong}` : ""
              }`,
              "Ảnh toàn thân"
            )}
          </div>

          {/* Right: Editorial Dossier Card */}
          <div
            className={`${
              isSpreadHalf ? "col-span-6" : "lg:col-span-6"
            } flex flex-col justify-between gap-4 ${
              isDark
                ? "bg-[#22201E] text-[#F4F0E8]"
                : "bg-[#F4F0E8] text-[#171717]"
            } ${showRules ? `border ${borderStrong}` : ""} p-5 sm:p-6`}
          >
            <div>
              <InlineText as="div"
                value={pg.extras?.pcoutHead || `${numStr} · STYLE PROFILE`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
                className={`font-mono-meta text-[9px] font-bold uppercase tracking-[0.18em] ${
                  isDark ? "text-[#C6A875]" : "text-[#692F3B]"
                }`}
              />
              <InlineText as="div"
                value={customTitle || "CELESTE"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`mt-1.5 font-headline font-bold uppercase tracking-tight ${
                  isSpreadHalf ? "text-3xl" : "text-4xl"
                }`}
              />
              <InlineText as="div"
                value={
                  pg.extras?.pcoutSub ||
                  "Tailored Camel Wool & Effortless Poise"
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutSub", v)}
                className={`mt-0.5 font-headline italic text-[15px] ${inkMuted}`}
              />
            </div>

            <div
              className={`space-y-2.5 py-3 text-[11.5px] ${
                showRules ? `border-y ${borderSubtle}` : ""
              }`}
            >
              {[
                {
                  key: "pcoutLook",
                  label: "SIGNATURE LOOK",
                  fallback: "Áo khoác dạ camel hai hàng khuy",
                },
                {
                  key: "pcoutAcc",
                  label: "ACCESSORY",
                  fallback: "Vòng cổ khóa đồng xước thủ công",
                },
                {
                  key: "pcoutTemp",
                  label: "TEMPERAMENT",
                  fallback: "Điềm tĩnh, tò mò & ăn ảnh",
                },
              ].map((row) => (
                <div key={row.key} className="flex items-baseline justify-between gap-3">
                  <span className="shrink-0 font-mono-meta text-[9px] font-bold uppercase tracking-wider">
                    {row.label}
                  </span>
                  <InlineText as="div"
                    value={pg.extras?.[row.key] || row.fallback}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, row.key, v)}
                    className="text-right text-[11.5px]"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3.5">
              {renderSlot(
                1,
                `h-20 w-20 shrink-0 ${showRules ? `border ${borderStrong}` : ""}`,
                "Chi tiết"
              )}
              <InlineText
            as="div"
                value={
                  pg.story ||
                  "Kết hợp cùng da bê màu cognac khâu tay và ruy băng lụa ngà cho những buổi dạo phòng tranh sáng sớm."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="text-[11px] leading-relaxed"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 04: THE ACCESSORY EDIT (Luxury Accessories Campaign)
  // =========================================================================
  if (layout === "cout-accessories") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        <div
          className={`mb-4 flex flex-wrap items-end justify-between gap-3 pb-3 ${
            showRules ? `border-b ${borderStrong}` : ""
          }`}
        >
          <div>
            <InlineText as="div"
              value={pg.extras?.pcoutHead || `${numStr} · CURATED OBJECTS`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
              className={`font-mono-meta text-[9px] font-bold uppercase tracking-[0.18em] ${
                isDark ? "text-[#C6A875]" : "text-[#692F3B]"
              }`}
            />
            <InlineText as="div"
              value={customTitle || "The Accessory Edit"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`mt-0.5 font-headline font-semibold ${
                isSpreadHalf ? "text-3xl" : "text-4xl"
              }`}
            />
          </div>
          <InlineText as="div"
            value={pg.extras?.pcoutSeason || "AUTUMN ATELIER"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutSeason", v)}
            className={`font-mono-meta text-[9.5px] uppercase tracking-[0.18em] ${inkMuted}`}
          />
        </div>

        <div
          className={`grid flex-1 items-center gap-5 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          <div className={isSpreadHalf ? "col-span-7" : "lg:col-span-7"}>
            {renderSlot(
              0,
              `w-full aspect-square ${showRules ? `border ${borderSubtle}` : ""}`,
              "Ảnh phụ kiện chính"
            )}
            <div className="flex items-center justify-between pt-2.5 font-mono-meta text-[9.5px] uppercase tracking-wider">
              <InlineText as="div"
                value={pg.extras?.pcoutFig1 || "FIG 01 — COGNAC CALFSKIN & BRASS"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutFig1", v)}
              />
              <InlineText as="div"
                value={pg.extras?.pcoutEd || "EDITION 2026"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutEd", v)}
                className={isDark ? "font-bold text-[#C6A875]" : "font-bold text-[#692F3B]"}
              />
            </div>
          </div>

          <div
            className={`${
              isSpreadHalf ? "col-span-5" : "lg:col-span-5"
            } space-y-4`}
          >
            <div
              className={`p-3.5 ${
                isDark ? "bg-[#22201E]" : "bg-[#D8D0C3]/75"
              } ${showRules ? `border ${borderSubtle}` : ""}`}
            >
              {renderSlot(
                1,
                `mb-2.5 w-full aspect-[4/3] ${
                  showRules ? `border ${borderSubtle}` : ""
                }`,
                "Phụ kiện 02"
              )}
              <InlineText as="div"
                value={pg.extras?.pcoutAcc2Title || "02 · LOUNGE TEXTILES"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutAcc2Title", v)}
                className="font-mono-meta text-[9px] font-bold uppercase tracking-[0.16em]"
              />
              <InlineText
            as="div"
                value={
                  pg.extras?.pcoutAcc2Desc ||
                  "Đệm linen dệt thô và những món đồ lưu niệm mềm mại."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutAcc2Desc", v)}
                className="mt-0.5 font-headline italic text-[14px]"
              />
            </div>

            <div className={`p-3.5 ${showRules ? `border ${borderSubtle}` : ""}`}>
              {renderSlot(
                2,
                `mb-2.5 w-full aspect-[4/3] ${
                  showRules ? `border ${borderSubtle}` : ""
                }`,
                "Phụ kiện 03"
              )}
              <InlineText as="div"
                value={pg.extras?.pcoutAcc3Title || "03 · SILK NECKWEAR"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutAcc3Title", v)}
                className={`font-mono-meta text-[9px] font-bold uppercase tracking-[0.16em] ${
                  isDark ? "text-[#C6A875]" : "text-[#692F3B]"
                }`}
              />
              <InlineText
            as="div"
                value={
                  pg.extras?.pcoutAcc3Desc ||
                  "Khăn lụa ngà thắt nhẹ cho những bức chân dung buổi tối."
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutAcc3Desc", v)}
                className="mt-0.5 font-headline italic text-[14px]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 05: BLACK & WHITE ICONS (Monochrome Portfolio)
  // =========================================================================
  if (layout === "cout-monochrome") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        <div
          className={`mb-5 flex items-center justify-between pb-2.5 font-mono-meta text-[9px] uppercase tracking-[0.2em] ${
            showRules ? `border-b ${borderSubtle}` : ""
          }`}
        >
          <InlineText as="div"
            value={pg.extras?.pcoutHead || `${numStr} · MONOCHROME PORTFOLIO`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
            className="text-[#C6A875]"
          />
          <InlineText as="div"
            value={pg.extras?.pcoutSeries || "SILVER GELATIN STUDY"}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutSeries", v)}
          />
        </div>

        <div
          className={`grid flex-1 items-center gap-5 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 md:grid-cols-12"
          }`}
        >
          <div className={isSpreadHalf ? "col-span-5" : "md:col-span-5"}>
            {renderSlot(
              0,
              `w-full aspect-[3/4] ${
                showRules
                  ? `border ${isDark ? "border-[#F4F0E8]" : "border-[#171717]"}`
                  : ""
              }`,
              "Chân dung đen trắng",
              "",
              "grayscale contrast-125"
            )}
          </div>

          <div
            className={`${
              isSpreadHalf ? "col-span-7" : "md:col-span-7"
            } space-y-5`}
          >
            <div className={showRules ? "border-l-2 border-[#C6A875] pl-4" : ""}>
              <InlineText as="div"
                value={
                  pg.story ||
                  '"Phong thái thực thụ chưa bao giờ ồn ào; nó hiện diện trong sự tĩnh tại, dáng đứng và ánh sáng."'
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className={`font-headline italic leading-snug ${
                  isSpreadHalf ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
                }`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {renderSlot(
                1,
                `w-full aspect-square ${showRules ? `border ${borderSubtle}` : ""}`,
                "Đen trắng 02",
                "",
                "grayscale contrast-125"
              )}
              {renderSlot(
                2,
                `w-full aspect-square ${showRules ? `border ${borderSubtle}` : ""}`,
                "Đen trắng 03",
                "",
                "grayscale contrast-125"
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 06: THE COUTURE CAMPAIGN (High-Fashion Ad Spread)
  // =========================================================================
  if (layout === "cout-campaign") {
    return (
      <div
        className={`relative flex flex-1 h-full w-full items-center overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        <div
          className={`grid w-full items-center gap-6 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          <div className={isSpreadHalf ? "col-span-5 space-y-4" : "lg:col-span-5 space-y-5"}>
            <InlineText
            as="div"
              value={pg.extras?.pcoutHead || `${numStr} · AUTUMN / WINTER CAMPAIGN`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
              className="block font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#C6A875]"
            />
            <div>
              <InlineText as="div"
                value={customTitle || "NOIR"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`font-headline font-bold uppercase leading-[0.95] ${
                  isSpreadHalf ? "text-4xl" : "text-5xl sm:text-6xl"
                }`}
              />
              <InlineText as="div"
                value={pg.extras?.pcoutCampSub || "ATELIER"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutCampSub", v)}
                className={`font-headline font-bold uppercase leading-[0.95] ${
                  isSpreadHalf ? "text-4xl" : "text-5xl sm:text-6xl"
                }`}
              />
            </div>

            {showRules && <div className="h-px w-12 bg-[#C6A875]" />}

            <InlineText
            as="div"
              value={
                pg.story ||
                "Đường nét tạo khối ấn tượng, trang phục may đo tinh xảo và ánh sáng chân dung dạ tiệc giàu chiều sâu."
              }
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[12px] leading-relaxed opacity-90"
            />

            <div className="inline-block border border-[#C6A875] px-3.5 py-1.5 font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#C6A875]">
              <InlineText as="div"
                value={pg.extras?.pcoutMaison || "MAISON PAW COUTURE · PARIS"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutMaison", v)}
              />
            </div>
          </div>

          <div
            className={`${
              isSpreadHalf ? "col-span-7" : "lg:col-span-7"
            } flex justify-center`}
          >
            {renderSlot(
              0,
              `w-full max-w-[360px] aspect-[4/5] ${
                showRules ? "border-2 border-[#C6A875]" : ""
              }`,
              "Ảnh chiến dịch Couture"
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 07: FRONT ROW MOMENTS (Runway Story)
  // =========================================================================
  if (layout === "cout-runway") {
    const looks = [
      {
        idx: 0,
        key: "pcoutLook1",
        num: "LOOK 01",
        tag: "TRENCH",
        cap: "Dạ camel may đo trên sàn diễn đá cẩm thạch.",
      },
      {
        idx: 1,
        key: "pcoutLook2",
        num: "LOOK 02",
        tag: "DRAPED SILK",
        cap: "Khăn lụa twill sắc ngà dưới ánh đèn spotlight.",
      },
      {
        idx: 2,
        key: "pcoutLook3",
        num: "LOOK 03",
        tag: "BACKSTAGE",
        cap: "Thần thái điềm tĩnh trước màn chào kết.",
      },
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        <div
          className={`mb-4 flex flex-wrap items-end justify-between gap-3 pb-3 ${
            showRules ? `border-b ${borderStrong}` : ""
          }`}
        >
          <InlineText as="div"
            value={customTitle || "Front Row Moments"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`font-headline font-semibold ${
              isSpreadHalf ? "text-3xl" : "text-4xl"
            }`}
          />
          <InlineText as="div"
            value={pg.extras?.pcoutHead || `${numStr} · RUNWAY DISPATCH`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
            className={`font-mono-meta text-[9.5px] font-bold uppercase tracking-[0.18em] ${
              isDark ? "text-[#C6A875]" : "text-[#692F3B]"
            }`}
          />
        </div>

        <div className="grid flex-1 grid-cols-3 gap-3.5 sm:gap-5">
          {looks.map((lk) => (
            <div key={lk.key} className="flex flex-col justify-between gap-2">
              <div
                className={`flex items-center justify-between pb-1 font-mono-meta text-[9px] uppercase ${
                  showRules ? `border-b ${borderSubtle}` : ""
                }`}
              >
                <span className="font-bold">{lk.num}</span>
                <InlineText as="div"
                  value={pg.extras?.[`${lk.key}Tag`] || lk.tag}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, `${lk.key}Tag`, v)}
                  className={inkMuted}
                />
              </div>
              {renderSlot(
                lk.idx,
                `w-full flex-1 aspect-[3/4] ${
                  showRules ? `border ${borderStrong}` : ""
                }`,
                lk.num
              )}
              <InlineText
            as="div"
                value={pg.extras?.[`${lk.key}Cap`] || lk.cap}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, `${lk.key}Cap`, v)}
                className="font-headline italic text-[13px] leading-snug"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 08: DETAILS OF LUXURY (Macro Editorial Study)
  // =========================================================================
  if (layout === "cout-details") {
    const cardBg = isDark
      ? "bg-[#22201E] text-[#F4F0E8]"
      : "bg-[#F4F0E8] text-[#171717]";

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        <div
          className={`mb-4 flex items-center justify-between pb-2.5 ${
            showRules ? `border-b ${borderStrong}` : ""
          }`}
        >
          <InlineText as="div"
            value={customTitle || "Details of Luxury"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`font-headline font-semibold ${
              isSpreadHalf ? "text-3xl" : "text-4xl"
            }`}
          />
          <InlineText as="div"
            value={pg.extras?.pcoutHead || `${numStr} · MACRO STUDY`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
            className="font-mono-meta text-[9.5px] uppercase tracking-[0.18em]"
          />
        </div>

        <div
          className={`grid flex-1 gap-4 ${
            isSpreadHalf ? "grid-cols-12" : "grid-cols-1 md:grid-cols-12"
          }`}
        >
          <div
            className={`${
              isSpreadHalf ? "col-span-7" : "md:col-span-7"
            } flex flex-col justify-between p-3 ${cardBg} ${
              showRules ? `border ${borderStrong}` : ""
            }`}
          >
            {renderSlot(0, "w-full flex-1 aspect-[4/3]", "Cận cảnh 01")}
            <div className="flex justify-between pt-2.5 font-mono-meta text-[9.5px] uppercase">
              <InlineText as="div"
                value={pg.extras?.pcoutDet1 || "01 · LUMINOUS GAZE & COAT"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutDet1", v)}
              />
              <span>100MM MACRO</span>
            </div>
          </div>

          <div
            className={`${
              isSpreadHalf ? "col-span-5" : "md:col-span-5"
            } flex flex-col gap-4`}
          >
            <div
              className={`flex-1 p-3 ${cardBg} ${
                showRules ? `border ${borderStrong}` : ""
              }`}
            >
              {renderSlot(1, "w-full aspect-[4/3]", "Cận cảnh 02")}
              <InlineText
            as="div"
                value={pg.extras?.pcoutDet2 || "02 · BRUSHED HARDWARE & SILK"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutDet2", v)}
                className="block pt-2 font-mono-meta text-[9px] uppercase"
              />
            </div>

            <div
              className={`flex-1 p-3 ${cardBg} ${
                showRules ? `border ${borderStrong}` : ""
              }`}
            >
              {renderSlot(2, "w-full aspect-[4/3]", "Cận cảnh 03")}
              <InlineText
            as="div"
                value={pg.extras?.pcoutDet3 || "03 · SOFT TEXTURE STUDY"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "pcoutDet3", v)}
                className="block pt-2 font-mono-meta text-[9px] uppercase"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 09: THE PRIVATE COLLECTION (Art Gallery Archive)
  // =========================================================================
  if (layout === "cout-collection") {
    const items = [
      { idx: 0, num: "01", key: "pcoutCol1", label: "MORNING SALON", ratio: "aspect-[3/4]" },
      { idx: 1, num: "02", key: "pcoutCol2", label: "NOIR PROFILE", ratio: "aspect-square" },
      { idx: 2, num: "03", key: "pcoutCol3", label: "GARDEN ESTATE", ratio: "aspect-[4/3]" },
      { idx: 3, num: "04", key: "pcoutCol4", label: "CAMEL COAT", ratio: "aspect-[3/4]" },
    ];

    return (
      <div
        className={`relative flex flex-1 h-full w-full flex-col justify-between overflow-hidden ${padCls} ${inkPrimary}`}
        style={{ backgroundColor: resolvedBg }}
      >
        <div className="mx-auto mb-5 max-w-lg text-center">
          <InlineText as="div"
            value={pg.extras?.pcoutHead || `${numStr} · ARCHIVE GALLERY`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
            className={`font-mono-meta text-[9px] font-bold uppercase tracking-[0.2em] ${
              isDark ? "text-[#C6A875]" : "text-[#692F3B]"
            }`}
          />
          <InlineText as="div"
            value={customTitle || "The Private Collection"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className={`mt-1 font-headline font-semibold ${
              isSpreadHalf ? "text-3xl" : "text-4xl"
            }`}
          />
        </div>

        <div
          className={`grid flex-1 items-end gap-4 ${
            isSpreadHalf ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {items.map((it) => (
            <div key={it.key} className="space-y-1.5">
              <span
                className={`block font-headline text-2xl ${
                  isDark ? "text-[#C6A875]" : "text-[#692F3B]"
                }`}
              >
                {it.num}
              </span>
              {renderSlot(
                it.idx,
                `w-full ${it.ratio} ${showRules ? `border ${borderSubtle}` : ""}`,
                `Plate ${it.num}`
              )}
              <InlineText as="div"
                value={pg.extras?.[it.key] || it.label}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, it.key, v)}
                className={`block font-mono-meta text-[8.5px] uppercase tracking-[0.16em] ${inkMuted}`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // PAGE 10: AN ICON FOREVER (Final Iconic Campaign Poster)
  // =========================================================================
  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col items-center justify-center overflow-hidden text-center ${padCls} ${inkPrimary}`}
      style={{ backgroundColor: resolvedBg }}
    >
      <div
        className={`flex flex-1 h-full w-full flex-col items-center justify-center gap-5 p-5 sm:p-8 ${
          showRules ? "border-2 border-[#C6A875]" : ""
        }`}
      >
        <InlineText as="div"
          value={pg.extras?.pcoutHead || `${numStr} · CLOSING CAMPAIGN POSTER`}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "pcoutHead", v)}
          className="font-mono-meta text-[9.5px] uppercase tracking-[0.22em] text-[#C6A875]"
        />

        {renderSlot(
          0,
          `mx-auto w-full max-w-[270px] aspect-[3/4] ${
            showRules ? "border border-[#C6A875]" : ""
          }`,
          "Chân dung kết ấn tượng"
        )}

        <InlineText as="div"
          value={customTitle || "AN ICON FOREVER"}
          canEdit={canEdit}
          onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
          className={`font-headline font-bold uppercase leading-none tracking-[0.12em] text-[#C6A875] ${
            isSpreadHalf ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
          }`}
        />

        <InlineText
            as="div"
          value={
            pg.story ||
            "Xu hướng rồi sẽ qua theo từng mùa; chỉ khí chất thanh lịch và lòng trung thành là ở lại mãi."
          }
          canEdit={canEdit}
          onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
          className="max-w-md font-headline italic text-[16px] leading-relaxed opacity-90"
        />

        <InlineText as="div"
          value={pg.extras?.pcoutFooter || `PAW COUTURE · ${authorName || "FINALE"}`}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "pcoutFooter", v)}
          className={`pt-1 font-mono-meta text-[9px] uppercase tracking-[0.22em] ${inkMuted}`}
        />
      </div>
    </div>
  );
}
