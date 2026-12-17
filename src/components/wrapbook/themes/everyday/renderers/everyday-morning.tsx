"use client";

import React from "react";
import { ImagePlus } from "lucide-react";
import type { WrapbookPage } from "@/lib/open-scrapbook-types";
import {
  getEverydayMorningLayout,
  getPhotoFocalClass,
} from "../../../wrapbook-catalog";
import type { WrapbookPageRenderContext } from "../../../shared/renderer-context";
import { resolveTopicText } from "../../../style-and-topic";
import {
  renderEverydayMorningPart1,
  type EverydayMorningSharedCtx,
} from "./everyday-morning-part1";
import { renderEverydayMorningPart2 } from "./everyday-morning-part2";

function getMorningPaperStyle(stock: string): React.CSSProperties {
  switch (stock) {
    case "warmgrey":
      return {
        backgroundColor: "#E8E4DC",
        backgroundImage:
          "radial-gradient(rgba(30,32,34,0.04) 1px, transparent 0)",
        backgroundSize: "20px 20px",
      };
    case "lakeblue":
      return {
        backgroundColor: "#1D3549",
        backgroundImage:
          "radial-gradient(ellipse at 25% 15%, rgba(234,210,139,0.08), transparent 55%)",
      };
    case "denim":
      return {
        backgroundColor: "#D7E0E6",
        backgroundImage:
          "radial-gradient(rgba(29,53,73,0.05) 1px, transparent 0)",
        backgroundSize: "22px 22px",
      };
    case "sunshine":
      return {
        backgroundColor: "#F5EBD0",
        backgroundImage:
          "radial-gradient(ellipse at 75% 20%, rgba(255,255,255,0.45), transparent 60%)",
      };
    case "graphite":
      return {
        backgroundColor: "#1E2022",
        backgroundImage:
          "radial-gradient(rgba(247,245,240,0.04) 1px, transparent 0)",
        backgroundSize: "18px 18px",
      };
    case "linen":
      return {
        backgroundColor: "#EFECE4",
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(30,32,34,0.02) 0px, rgba(30,32,34,0.02) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(30,32,34,0.02) 0px, rgba(30,32,34,0.02) 1px, transparent 1px, transparent 4px)",
      };
    case "paper":
    default:
      return {
        backgroundColor: "#F7F5F0",
        backgroundImage:
          "radial-gradient(rgba(30,32,34,0.03) 0.8px, transparent 0)",
        backgroundSize: "24px 24px",
      };
  }
}

export function renderEverydayMorningPageInner(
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

  const layout = getEverydayMorningLayout(pg, pageIndex);
  const paperId = pg.extras?.emPaper || "auto";
  const showDetails = pg.extras?.emShowDetails !== "false";

  const defaultStockByLayout: Record<string, string> = {
    "em-horizon": "lakeblue",
    "em-contact-sheet": "graphite",
  };
  const resolvedStock =
    paperId === "auto" ? defaultStockByLayout[layout] || "paper" : paperId;
  const isDark = resolvedStock === "lakeblue" || resolvedStock === "graphite";
  const paperStyle = getMorningPaperStyle(resolvedStock);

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

  const renderPhoto: EverydayMorningSharedCtx["renderPhoto"] = (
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
              <span className="rounded-full bg-[#F7F5F0]/95 px-2.5 py-1 font-mono-meta text-[8px] uppercase tracking-wider text-[#1E2022] shadow-sm">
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
            ? "border-[#F7F5F0]/30 bg-[#F7F5F0]/8 text-[#F7F5F0]/70 hover:bg-[#F7F5F0]/15"
            : "border-[#6E8898]/45 bg-[#D8D4CC]/25 text-[#1D3549]/65 hover:bg-[#D8D4CC]/45"
        } ${canEdit ? "cursor-pointer" : "cursor-default"}`}
      >
        <ImagePlus className="h-4 w-4 opacity-70" />
        <span className="font-mono-meta text-[7.5px] uppercase tracking-wider">
          {opts?.emptyLabel ?? (canEdit ? "Chọn ảnh" : "Chưa có ảnh")}
        </span>
      </button>
    );
  };

  const shared: EverydayMorningSharedCtx = {
    canEdit,
    isSpreadHalf,
    showDetails,
    isDark,
    paperStyle,
    tx,
    setTx,
    renderPhoto,
  };

  const part1 = renderEverydayMorningPart1(layout, shared);
  if (part1 !== null) return part1;
  return renderEverydayMorningPart2(layout, shared);
}
