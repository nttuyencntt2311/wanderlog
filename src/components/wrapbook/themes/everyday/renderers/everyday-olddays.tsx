"use client";

import React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  getEverydayOlddaysLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";
import { resolveTopicText } from "../../../style-and-topic";
import {
  renderEverydayOlddaysPart1,
  type EverydayOlddaysSharedCtx,
} from "./everyday-olddays-part1";
import { renderEverydayOlddaysPart2 } from "./everyday-olddays-part2";

function getOlddaysPaperStyle(stock: string): React.CSSProperties {
  switch (stock) {
    case "sand":
      return {
        backgroundColor: "#DFCEB4",
        backgroundImage:
          "radial-gradient(rgba(36,36,34,0.05) 1px, transparent 0)",
        backgroundSize: "20px 20px",
      };
    case "sage":
      return {
        backgroundColor: "#8FA18E",
        backgroundImage:
          "radial-gradient(ellipse at 30% 20%, rgba(244,239,230,0.2), transparent 60%)",
      };
    case "deepgreen":
      return {
        backgroundColor: "#2F483E",
        backgroundImage:
          "radial-gradient(ellipse at 75% 15%, rgba(217,178,95,0.08), transparent 55%)",
      };
    case "rainsky":
      return {
        backgroundColor: "#DCE6EC",
        backgroundImage:
          "radial-gradient(rgba(47,72,62,0.04) 1px, transparent 0)",
        backgroundSize: "22px 22px",
      };
    case "sunlit":
      return {
        backgroundColor: "#F7F0DC",
        backgroundImage:
          "radial-gradient(ellipse at 20% 25%, rgba(217,178,95,0.12), transparent 55%)",
      };
    case "charcoal":
      return {
        backgroundColor: "#242422",
        backgroundImage:
          "radial-gradient(rgba(244,239,230,0.04) 1px, transparent 0)",
        backgroundSize: "18px 18px",
      };
    case "cream":
    default:
      return {
        backgroundColor: "#F4EFE6",
        backgroundImage:
          "radial-gradient(rgba(36,36,34,0.035) 0.8px, transparent 0)",
        backgroundSize: "22px 22px",
      };
  }
}

export function renderEverydayOlddaysPageInner(
  pg: WrapbookPage,
  pageIndex: number,
  isSpreadHalf: boolean,
  ctx: WrapbookPageRenderContext
) {
  const {
    canEdit,
    photoMap,
    onSelectPage,
    setOpenPopover,
    setPhotoTarget,
    updatePageExtra,
  } = ctx;

  const layout = getEverydayOlddaysLayout(pg, pageIndex);
  const paperId = pg.extras?.odPaper || "auto";
  const showDetails = pg.extras?.odShowDetails !== "false";

  const defaultStockByLayout: Record<string, string> = {
    "od-cover": "charcoal",
    "od-riding-home": "sunlit",
    "od-rainy-study": "rainsky",
    "od-chronicle": "sand",
    "od-gestures": "deepgreen",
  };
  const resolvedStock =
    paperId === "auto" ? defaultStockByLayout[layout] || "cream" : paperId;
  const isDark = resolvedStock === "deepgreen" || resolvedStock === "charcoal";
  const paperStyle = getOlddaysPaperStyle(resolvedStock);

  const tx = (key: string, fallback: string) =>
    resolveTopicText(pg.extras, key, fallback);
  const setTx = (key: string) => (val: string) =>
    updatePageExtra(pageIndex, key, val);

  const openPicker = (slotIndex: number) => (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canEdit) return;
    onSelectPage(pg.id);
    setPhotoTarget({ pageIndex, slotIndex });
    setOpenPopover("photo");
  };

  const renderPhoto: EverydayOlddaysSharedCtx["renderPhoto"] = (
    slotIndex,
    className,
    opts
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const photo = pid ? photoMap.get(pid) : undefined;
    const darkSlot = opts?.dark ?? isDark;
    const rounded = opts?.rounded ?? "";
    const focalClass = pid ? getPhotoFocalClass(pg, pid) : "object-center";

    if (photo?.imageUrl) {
      return (
        <div
          onClick={openPicker(slotIndex)}
          className={`group relative overflow-hidden ${rounded} ${className} ${
            canEdit ? "cursor-pointer" : ""
          }`}
        >
          <img
            src={photo.imageUrl}
            alt={photo.caption || `Ảnh ${slotIndex + 1}`}
            loading="lazy"
            decoding="async"
            crossOrigin="anonymous"
            className={`h-full w-full object-cover ${focalClass} ${opts?.imgClassName || ""}`}
          />
          {canEdit && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/35 group-hover:opacity-100">
              <span className="rounded-full bg-[#F4EFE6]/95 px-2.5 py-1 font-mono-meta text-[8px] uppercase tracking-wider text-[#242422] shadow-sm">
                Đổi ảnh
              </span>
            </div>
          )}
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={openPicker(slotIndex)}
        disabled={!canEdit}
        className={`flex flex-col items-center justify-center gap-1 border border-dashed transition ${rounded} ${className} ${
          darkSlot
            ? "border-[#F4EFE6]/30 bg-[#F4EFE6]/8 text-[#F4EFE6]/70 hover:bg-[#F4EFE6]/15"
            : "border-[#2F483E]/40 bg-[#DFCEB4]/30 text-[#2F483E]/70 hover:bg-[#DFCEB4]/55"
        } ${canEdit ? "cursor-pointer" : "cursor-default"}`}
      >
        <ImagePlus className="h-4 w-4 opacity-70" />
        <span className="font-mono-meta text-[7.5px] uppercase tracking-wider">
          {opts?.emptyLabel ?? (canEdit ? "Chọn ảnh" : "Chưa có ảnh")}
        </span>
      </button>
    );
  };

  const shared: EverydayOlddaysSharedCtx = {
    canEdit,
    isSpreadHalf,
    showDetails,
    isDark,
    paperStyle,
    tx,
    setTx,
    renderPhoto,
  };

  const part1 = renderEverydayOlddaysPart1(layout, shared);
  if (part1 !== null) return part1;
  return renderEverydayOlddaysPart2(layout, shared);
}
