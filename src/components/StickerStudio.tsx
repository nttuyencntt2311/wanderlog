"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  X,
  Search,
  UploadCloud,
  Loader2,
  Sticker,
  Sparkles,
  Plane,
  Ticket,
  Film,
  Coffee,
  Trees,
  Camera,
  CloudSun,
  Heart,
  Mountain,
  Waves,
  Utensils,
  Sun,
  CloudRain,
  Star,
  Stamp as StampIcon,
  Feather,
  Type,
  Receipt,
  Clock,
  Maximize2,
  Minimize2,
} from "lucide-react";
import {
  STICKER_THEMES,
  THEMED_STICKER_PACK,
  renderThemedStickerSvg,
  type StickerThemeId,
} from "@/lib/sticker-library";

export interface CanvasItem {
  id: string;
  type: "note" | "sticker" | "pin" | "doodle" | "photo-meta" | "text";
  x: number;
  y: number;
  rotation: number;
  zIndex: number;
  title?: string;
  content?: string;
  subtitle?: string;
  meta?: string;
  noteStyle?: "lined" | "butter" | "kraft" | "blush" | "sage" | "sky";
  fontSize?: "sm" | "md" | "lg" | "xl";
  fontFamily?: "serif" | "sans" | "mono";
  textAlign?: "left" | "center" | "right";
  textBg?: "none" | "cream" | "tape" | "dark";
  icon?: string;
  variant?: string;
  artId?: string;
  imageUrl?: string;
  diecut?: boolean;
  shape?: "circle" | "rect" | "hex";
  color?: string;
  width?: number;
  scale?: number;
  flipX?: boolean;
  locked?: boolean;
  hidden?: boolean;
  opacity?: number;
  shadow?: boolean;
  coordsLabel?: string;
  day?: string;
  // Photo creative metadata (persisted inside Trip.canvasItems without DB migration)
  photoId?: string;
  filmOverlay?: string;
  aspectRatio?: "auto" | "square" | "portrait" | "landscape";
  // Freehand doodle fields
  points?: [number, number][];
  strokeWidth?: number;
  strokeOpacity?: number;
  brushStyle?: "pen" | "marker" | "highlighter" | "dashed" | "glow";
}

export type NewStickerPayload = Omit<CanvasItem, "id" | "x" | "y" | "rotation" | "zIndex">;

/* ========================================================================= */
/* 1. HAND-DRAWN MULTI-COLOR SVG ILLUSTRATIONS (18 DESIGNS)                  */
/* ========================================================================= */
export const SVG_ART_LIST: { id: string; label: string }[] = [
  { id: "iced-coffee", label: "Cà phê sữa" },
  { id: "non-la", label: "Nón lá VN" },
  { id: "lantern", label: "Đèn lồng" },
  { id: "scooter", label: "Xe máy cổ" },
  { id: "sunflower", label: "Hoa dã quỳ" },
  { id: "pine", label: "Cành thông" },
  { id: "camera35", label: "Máy ảnh 35mm" },
  { id: "filmroll", label: "Cuộn phim" },
  { id: "compass", label: "La bàn cổ" },
  { id: "suitcase", label: "Vali dán tem" },
  { id: "pho", label: "Tô phở nóng" },
  { id: "sailboat", label: "Thuyền buồm" },
  { id: "paperclip", label: "Kẹp giấy" },
  { id: "pushpin", label: "Đinh ghim đỏ" },
  { id: "arrow-curve", label: "Mũi tên cong" },
  { id: "sparkle-stars", label: "Sao lấp lánh" },
  { id: "doodle-heart", label: "Tim vẽ tay" },
  { id: "speech-cloud", label: "Bóng thoại" },
];

export function renderSvgArt(artId: string, size = 76) {
  const themedSvg = renderThemedStickerSvg(artId, size);
  if (themedSvg) return themedSvg;

  const props = {
    width: size,
    height: size,
    viewBox: "0 0 80 80",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  switch (artId) {
    case "iced-coffee":
      return (
        <svg {...props}>
          <path d="M24 26 L56 26 L52 68 C51.5 71 49 72 46 72 L34 72 C31 72 28.5 71 28 68 Z" fill="#F5E6D3" stroke="#3D2B1F" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 36 L54 36 L51.5 64 C51 67 48.5 69 45 69 L35 69 C31.5 69 29 67 28.5 64 Z" fill="#9C5A34" />
          <path d="M28.5 58 L51.5 58 L51 65 C50.5 68 48 69 45 69 L35 69 C32 69 29.5 68 29 65 Z" fill="#FFF7E8" />
          <rect x="31" y="39" width="8" height="8" rx="2" fill="#E8F4FA" opacity="0.85" transform="rotate(-10 35 43)" />
          <rect x="42" y="42" width="8" height="8" rx="2" fill="#E8F4FA" opacity="0.85" transform="rotate(12 46 46)" />
          <path d="M44 10 L40 50" stroke="#C2593F" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="40" cy="26" rx="16" ry="3.5" fill="#FFFDF9" stroke="#3D2B1F" strokeWidth="2.2" />
        </svg>
      );
    case "non-la":
      return (
        <svg {...props}>
          <path d="M40 16 L70 52 C52 60 28 60 10 52 Z" fill="#EBD399" stroke="#5C4426" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M20 42 C32 47 48 47 60 42" stroke="#B58D4C" strokeWidth="1.8" strokeDasharray="3 3" />
          <path d="M28 31 C36 34 44 34 52 31" stroke="#B58D4C" strokeWidth="1.8" />
          <path d="M24 54 C28 68 52 68 56 54" stroke="#A9472F" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="40" cy="16" r="2.5" fill="#A9472F" />
        </svg>
      );
    case "lantern":
      return (
        <svg {...props}>
          <line x1="40" y1="6" x2="40" y2="16" stroke="#3D2B1F" strokeWidth="2.5" />
          <rect x="31" y="15" width="18" height="5" rx="2" fill="#3D2B1F" />
          <ellipse cx="40" cy="39" rx="22" ry="20" fill="#D94E3B" stroke="#3D2B1F" strokeWidth="2.4" />
          <ellipse cx="40" cy="39" rx="12" ry="20" fill="#F28C38" opacity="0.65" stroke="#3D2B1F" strokeWidth="1.6" />
          <line x1="40" y1="19" x2="40" y2="59" stroke="#3D2B1F" strokeWidth="1.6" />
          <rect x="32" y="58" width="16" height="5" rx="2" fill="#3D2B1F" />
          <path d="M36 63 L34 74 M40 63 L40 76 M44 63 L46 74" stroke="#EAB308" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "scooter":
      return (
        <svg {...props}>
          <circle cx="22" cy="57" r="10" fill="#2A2725" stroke="#1B1C1A" strokeWidth="2" />
          <circle cx="22" cy="57" r="4.5" fill="#EADBC8" />
          <circle cx="58" cy="57" r="10" fill="#2A2725" stroke="#1B1C1A" strokeWidth="2" />
          <circle cx="58" cy="57" r="4.5" fill="#EADBC8" />
          <path d="M16 46 C20 38 35 38 42 48 L52 48 L48 26 L56 24" stroke="#3D2B1F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M15 49 C15 39 34 39 40 49 L52 49 C55 49 60 44 58 38 L50 38 L46 53 L18 53 Z" fill="#5B8C75" stroke="#2A2725" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="21" y="35" width="17" height="6" rx="3" fill="#A9472F" stroke="#2A2725" strokeWidth="2" />
          <circle cx="57" cy="27" r="4" fill="#FFF6D6" stroke="#2A2725" strokeWidth="2" />
        </svg>
      );
    case "sunflower":
      return (
        <svg {...props}>
          <path d="M40 46 L40 73" stroke="#4C6544" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M40 62 C30 60 26 54 28 50 C34 50 38 56 40 62 Z" fill="#6F8F63" stroke="#3D2B1F" strokeWidth="1.8" />
          <g fill="#F4B942" stroke="#5C4426" strokeWidth="1.8">
            <ellipse cx="40" cy="18" rx="5.5" ry="11" />
            <ellipse cx="40" cy="50" rx="5.5" ry="11" />
            <ellipse cx="24" cy="34" rx="11" ry="5.5" />
            <ellipse cx="56" cy="34" rx="11" ry="5.5" />
            <ellipse cx="29" cy="23" rx="6" ry="10" transform="rotate(-45 29 23)" />
            <ellipse cx="51" cy="23" rx="6" ry="10" transform="rotate(45 51 23)" />
            <ellipse cx="29" cy="45" rx="6" ry="10" transform="rotate(45 29 45)" />
            <ellipse cx="51" cy="45" rx="6" ry="10" transform="rotate(-45 51 45)" />
          </g>
          <circle cx="40" cy="34" r="10" fill="#6E3B23" stroke="#3D2B1F" strokeWidth="2" />
          <circle cx="37" cy="31" r="1.5" fill="#F4B942" />
          <circle cx="43" cy="35" r="1.5" fill="#F4B942" />
        </svg>
      );
    case "pine":
      return (
        <svg {...props}>
          <rect x="36" y="58" width="8" height="14" rx="2" fill="#7A4F34" stroke="#2A2725" strokeWidth="2" />
          <path d="M40 12 L58 34 L49 34 L63 50 L52 50 L66 62 L14 62 L28 50 L17 50 L31 34 L22 34 Z" fill="#4C6544" stroke="#2A2725" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M40 16 L40 58" stroke="#6F8F63" strokeWidth="1.8" strokeDasharray="3 3" />
        </svg>
      );
    case "camera35":
      return (
        <svg {...props}>
          <rect x="12" y="24" width="56" height="38" rx="7" fill="#2A2725" stroke="#1B1C1A" strokeWidth="2.4" />
          <rect x="12" y="24" width="56" height="12" rx="4" fill="#D9D4CC" stroke="#1B1C1A" strokeWidth="2" />
          <rect x="20" y="18" width="12" height="6" rx="2" fill="#A9472F" stroke="#1B1C1A" strokeWidth="2" />
          <circle cx="43" cy="45" r="13" fill="#4A4947" stroke="#FAF8F5" strokeWidth="2.5" />
          <circle cx="43" cy="45" r="7.5" fill="#355B9F" />
          <circle cx="40" cy="42" r="2.2" fill="#FFFFFF" opacity="0.85" />
          <rect x="55" y="27" width="8" height="5" rx="1.5" fill="#FFF6D6" stroke="#1B1C1A" strokeWidth="1.5" />
        </svg>
      );
    case "filmroll":
      return (
        <svg {...props}>
          <rect x="16" y="18" width="28" height="46" rx="4" fill="#F4B942" stroke="#1B1C1A" strokeWidth="2.4" />
          <rect x="14" y="15" width="32" height="7" rx="2" fill="#2A2725" />
          <rect x="14" y="60" width="32" height="7" rx="2" fill="#2A2725" />
          <rect x="24" y="9" width="12" height="6" rx="1.5" fill="#2A2725" />
          <path d="M44 26 L68 26 L63 40 L68 54 L44 54 Z" fill="#3D2B1F" stroke="#1B1C1A" strokeWidth="2" />
          <rect x="48" y="30" width="5" height="4" fill="#FAF8F5" />
          <rect x="56" y="30" width="5" height="4" fill="#FAF8F5" />
          <rect x="48" y="46" width="5" height="4" fill="#FAF8F5" />
          <rect x="56" y="46" width="5" height="4" fill="#FAF8F5" />
          <text x="30" y="45" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1B1C1A">400</text>
        </svg>
      );
    case "compass":
      return (
        <svg {...props}>
          <circle cx="40" cy="42" r="26" fill="#FAF8F5" stroke="#A9472F" strokeWidth="3.5" />
          <circle cx="40" cy="42" r="20" fill="none" stroke="#EAE2D9" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="40" cy="11" r="4" fill="none" stroke="#A9472F" strokeWidth="2.5" />
          <polygon points="40,23 46,42 40,39 34,42" fill="#C2593F" />
          <polygon points="40,61 46,42 40,45 34,42" fill="#355B9F" />
          <circle cx="40" cy="42" r="3" fill="#FFF6D6" stroke="#1B1C1A" strokeWidth="1.5" />
        </svg>
      );
    case "suitcase":
      return (
        <svg {...props}>
          <path d="M30 24 L30 16 C30 14 32 13 34 13 L46 13 C48 13 50 14 50 16 L50 24" stroke="#3D2B1F" strokeWidth="3" fill="none" />
          <rect x="13" y="24" width="54" height="42" rx="7" fill="#C27D52" stroke="#3D2B1F" strokeWidth="2.5" />
          <line x1="25" y1="24" x2="25" y2="66" stroke="#6E3B23" strokeWidth="3.5" />
          <line x1="55" y1="24" x2="55" y2="66" stroke="#6E3B23" strokeWidth="3.5" />
          <rect x="30" y="34" width="16" height="10" rx="2" fill="#FFF6D6" stroke="#A9472F" strokeWidth="1.5" transform="rotate(-12 38 39)" />
          <circle cx="46" cy="52" r="6" fill="#355B9F" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case "pho":
      return (
        <svg {...props}>
          <path d="M14 42 L66 42 C64 59 54 67 40 67 C26 67 16 59 14 42 Z" fill="#355B9F" stroke="#1B1C1A" strokeWidth="2.4" />
          <ellipse cx="40" cy="42" rx="26" ry="7" fill="#F7E3B5" stroke="#1B1C1A" strokeWidth="2.2" />
          <path d="M24 41 C30 37 36 45 44 40 C50 37 54 43 58 41" stroke="#FFFDF9" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="32" cy="42" r="2.5" fill="#4C6544" />
          <circle cx="47" cy="43" r="2.5" fill="#C2593F" />
          <line x1="48" y1="16" x2="36" y2="41" stroke="#7A4F34" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="56" y1="18" x2="43" y2="42" stroke="#7A4F34" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M26 28 Q23 22 27 17 M34 25 Q31 19 35 14" stroke="#8A726C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "sailboat":
      return (
        <svg {...props}>
          <path d="M40 14 L40 54" stroke="#3D2B1F" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M40 16 L60 48 L40 48 Z" fill="#FAF8F5" stroke="#3D2B1F" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M38 22 L22 48 L38 48 Z" fill="#F28C38" stroke="#3D2B1F" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M16 54 L64 54 L56 65 L24 65 Z" fill="#355B9F" stroke="#1B1C1A" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M12 69 Q24 64 36 69 T60 69 T72 69" stroke="#5B9BD5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "paperclip":
      return (
        <svg {...props}>
          <path d="M32 20 L32 54 C32 62 48 62 48 54 L48 22 C48 12 24 12 24 22 L24 58 C24 70 56 70 56 58 L56 28" stroke="#56595C" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <path d="M32 20 L32 54 C32 62 48 62 48 54 L48 22" stroke="#B4B8BC" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "pushpin":
      return (
        <svg {...props}>
          <line x1="40" y1="48" x2="40" y2="70" stroke="#71717A" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="40" cy="46" rx="16" ry="7" fill="#C2593F" stroke="#5C2014" strokeWidth="2.2" />
          <path d="M31 24 L49 24 L46 44 L34 44 Z" fill="#D9533F" stroke="#5C2014" strokeWidth="2.2" />
          <ellipse cx="40" cy="22" rx="13" ry="6" fill="#E86A54" stroke="#5C2014" strokeWidth="2.2" />
          <ellipse cx="36" cy="20" rx="4" ry="1.8" fill="#FFDAD6" opacity="0.8" />
        </svg>
      );
    case "arrow-curve":
      return (
        <svg {...props}>
          <path d="M14 58 C22 24 44 18 62 34" stroke="#A9472F" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <path d="M52 24 L65 36 L49 41" stroke="#A9472F" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case "sparkle-stars":
      return (
        <svg {...props}>
          <path d="M36 12 L41 31 L60 36 L41 41 L36 60 L31 41 L12 36 L31 31 Z" fill="#F4B942" stroke="#855814" strokeWidth="2" strokeLinejoin="round" />
          <path d="M60 12 L62 19 L69 21 L62 23 L60 30 L58 23 L51 21 L58 19 Z" fill="#C2593F" />
          <circle cx="20" cy="58" r="4" fill="#355B9F" />
        </svg>
      );
    case "doodle-heart":
      return (
        <svg {...props}>
          <path d="M40 65 C22 52 14 40 16 28 C18 18 29 15 37 22 L40 26 L43 22 C51 15 62 18 64 28 C66 40 58 52 40 65 Z" fill="#E05A47" stroke="#5C2014" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M25 29 C26 24 31 22 34 24" stroke="#FFDAD6" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "speech-cloud":
    default:
      return (
        <svg {...props}>
          <path d="M18 26 C18 18 26 14 34 16 C40 11 52 12 56 19 C64 20 68 28 65 36 C67 44 60 52 51 51 L34 51 L22 62 L24 50 C15 48 12 36 18 26 Z" fill="#FFF6D6" stroke="#3D2B1F" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="31" cy="34" r="2.6" fill="#A9472F" />
          <circle cx="41" cy="34" r="2.6" fill="#A9472F" />
          <circle cx="51" cy="34" r="2.6" fill="#A9472F" />
        </svg>
      );
  }
}

/* ========================================================================= */
/* 2. WASHI TAPE ROLLS (10 PATTERNS)                                         */
/* ========================================================================= */
const WASHI_ROLLS = [
  { id: "w1", label: "Sọc Terracotta", cls: "washi-stripes-terracotta", color: "#C2593F" },
  { id: "w2", label: "Sọc Cobalt", cls: "washi-stripes-cobalt", color: "#32589C" },
  { id: "w3", label: "Chấm bi Bơ", cls: "washi-dots-butter", color: "#D4A017" },
  { id: "w4", label: "Caro Xanh rêu", cls: "washi-grid-sage", color: "#4C6544" },
  { id: "w5", label: "Hồng chấm bi", cls: "washi-blush-dots", color: "#C2593F" },
  { id: "w6", label: "Cuộn phim đen", cls: "washi-film-dark", color: "#1C1B1A" },
  { id: "w7", label: "Đêm sao vàng", cls: "washi-stars-night", color: "#2D3A5C" },
  { id: "w8", label: "Xanh rêu mờ", cls: "", color: "rgba(91,117,83,0.58)" },
  { id: "w9", label: "Tím mận cổ", cls: "", color: "rgba(125,78,109,0.52)" },
  { id: "w10", label: "Giấy Kraft", cls: "", color: "rgba(210,180,140,0.75)" },
];

/* ========================================================================= */
/* 3. SEARCHABLE DIE-CUT EMOJI STICKERS (80+ ITEMS)                          */
/* ========================================================================= */
const EMOJI_STICKERS: { emoji: string; keywords: string }[] = [
  { emoji: "✈️", keywords: "may bay flight travel du lich" },
  { emoji: "🚂", keywords: "tau hoa train" },
  { emoji: "🛵", keywords: "xe may scooter viet nam" },
  { emoji: "🚲", keywords: "xe dap bike" },
  { emoji: "⛵", keywords: "thuyen buom bien boat" },
  { emoji: "🏕️", keywords: "cam trai leu camp" },
  { emoji: "🏔️", keywords: "nui tuyet mountain" },
  { emoji: "🏖️", keywords: "bien bai cat beach" },
  { emoji: "🌴", keywords: "cay dua bien palm" },
  { emoji: "🗺️", keywords: "ban do map" },
  { emoji: "🧭", keywords: "la ban compass" },
  { emoji: "🧳", keywords: "vali hanh ly luggage" },
  { emoji: "🎫", keywords: "ve ticket" },
  { emoji: "📸", keywords: "may anh camera chup" },
  { emoji: "🎞️", keywords: "cuon phim film" },
  { emoji: "📮", keywords: "hom thu buu dien post" },
  { emoji: "☀️", keywords: "nang mat troi sun" },
  { emoji: "🌤️", keywords: "nang nhe may sun cloud" },
  { emoji: "⛅", keywords: "may cloud" },
  { emoji: "🌧️", keywords: "mua rain" },
  { emoji: "🌈", keywords: "cau vong rainbow" },
  { emoji: "🌙", keywords: "trang dem moon" },
  { emoji: "⭐", keywords: "sao star" },
  { emoji: "✨", keywords: "lap lanh sparkle" },
  { emoji: "🌸", keywords: "hoa anh dao hong flower" },
  { emoji: "🌻", keywords: "hoa huong duong da quy sunflower" },
  { emoji: "🌺", keywords: "hoa do hibiscus" },
  { emoji: "🌿", keywords: "la xanh leaf" },
  { emoji: "🌲", keywords: "cay thong da lat pine" },
  { emoji: "🍂", keywords: "la thu autumn" },
  { emoji: "🌊", keywords: "song bien wave" },
  { emoji: "🔥", keywords: "lua trai fire" },
  { emoji: "☕", keywords: "ca phe coffee" },
  { emoji: "🧋", keywords: "tra sua boba" },
  { emoji: "🍵", keywords: "tra xanh matcha tea" },
  { emoji: "🥐", keywords: "banh sung bo croissant" },
  { emoji: "🥖", keywords: "banh mi bread" },
  { emoji: "🍜", keywords: "pho mi bun noodle" },
  { emoji: "🍲", keywords: "lau hotpot" },
  { emoji: "🍢", keywords: "xien que an vat" },
  { emoji: "🍦", keywords: "kem ice cream" },
  { emoji: "🍰", keywords: "banh ngot cake" },
  { emoji: "🍓", keywords: "dau tay da lat strawberry" },
  { emoji: "🥥", keywords: "dua tuoi coconut" },
  { emoji: "🍉", keywords: "dua hau watermelon" },
  { emoji: "🍺", keywords: "bia beer chill" },
  { emoji: "🥂", keywords: "ly ruou cheers" },
  { emoji: "🍕", keywords: "pizza" },
  { emoji: "❤️", keywords: "tim yeu love heart" },
  { emoji: "🧡", keywords: "tim cam heart" },
  { emoji: "💛", keywords: "tim vang heart" },
  { emoji: "🤍", keywords: "tim trang heart" },
  { emoji: "💌", keywords: "thu tinh love letter" },
  { emoji: "🎀", keywords: "no hong ribbon bow" },
  { emoji: "🎈", keywords: "bong bay balloon" },
  { emoji: "🎉", keywords: "phao hoa party" },
  { emoji: "🎵", keywords: "nhac music" },
  { emoji: "🎸", keywords: "dan guitar" },
  { emoji: "🎧", keywords: "tai nghe chill" },
  { emoji: "📖", keywords: "sach so tay book" },
  { emoji: "✏️", keywords: "but chi pencil" },
  { emoji: "📌", keywords: "ghim pin" },
  { emoji: "📎", keywords: "kep giay clip" },
  { emoji: "🏷️", keywords: "nhan tag" },
  { emoji: "🐱", keywords: "meo cat" },
  { emoji: "🐶", keywords: "cho dog" },
  { emoji: "🐻", keywords: "gau bear" },
  { emoji: "🦋", keywords: "buom butterfly" },
  { emoji: "🐦", keywords: "chim bird" },
  { emoji: "🐟", keywords: "ca fish" },
  { emoji: "🐢", keywords: "rua turtle" },
  { emoji: "✌️", keywords: "peace hi chup anh" },
  { emoji: "🫶", keywords: "tha tim heart hands" },
  { emoji: "🥹", keywords: "xuc dong cute" },
  { emoji: "😎", keywords: "ngau kinh mat cool" },
  { emoji: "🥳", keywords: "vui ve party" },
];

const DYMO_COLORS = [
  { hex: "#1C1B1A", label: "Đen cổ điển" },
  { hex: "#A9472F", label: "Đỏ gạch" },
  { hex: "#4C6544", label: "Xanh rêu" },
  { hex: "#355B9F", label: "Xanh Cobalt" },
  { hex: "#7D4E6D", label: "Tím mận" },
];

function renderLegacyIcon(name?: string, color?: string) {
  const style = color ? { color } : undefined;
  const cls = "h-4 w-4 shrink-0";
  switch (name) {
    case "stamp": return <StampIcon className={cls} style={style} />;
    case "coffee": return <Coffee className={cls} style={style} />;
    case "trees": return <Trees className={cls} style={style} />;
    case "plane": return <Plane className={cls} style={style} />;
    case "camera": return <Camera className={cls} style={style} />;
    case "cloud-sun": return <CloudSun className={cls} style={style} />;
    case "heart": return <Heart className={cls} style={style} />;
    case "mountain": return <Mountain className={cls} style={style} />;
    case "waves": return <Waves className={cls} style={style} />;
    case "utensils": return <Utensils className={cls} style={style} />;
    case "sun": return <Sun className={cls} style={style} />;
    case "cloud-rain": return <CloudRain className={cls} style={style} />;
    case "star": return <Star className={cls} style={style} />;
    case "ticket": return <Ticket className={cls} style={style} />;
    case "film": return <Film className={cls} style={style} />;
    default: return <Feather className={cls} style={style} />;
  }
}

/* ========================================================================= */
/* 4. CANVAS STICKER RENDERER (ALL VARIANTS)                                 */
/* ========================================================================= */
export function renderStickerNode(item: CanvasItem, isSelected: boolean) {
  const variant = item.variant || "pill";
  const color = item.color || "#A9472F";
  const ring = isSelected ? "ring-2 ring-dashed ring-[#A9472F] ring-offset-2" : "";

  if (variant === "svg-art" && item.artId) {
    return (
      <div className={`diecut-shadow inline-block rounded-xl p-1 ${ring}`}>
        {renderSvgArt(item.artId, 82)}
      </div>
    );
  }

  if (variant === "emoji-diecut") {
    return (
      <div
        className={`diecut-shadow inline-flex select-none items-center justify-center rounded-2xl px-1.5 py-0.5 leading-none ${ring}`}
        style={{ fontSize: "52px" }}
      >
        {item.content || "✨"}
      </div>
    );
  }

  if (variant === "dymo") {
    return (
      <div
        style={{ backgroundColor: color }}
        className={`dymo-tape inline-flex items-center rounded-[3px] px-3.5 py-1.5 font-mono-meta text-[12px] font-bold uppercase tracking-[0.16em] text-[#FAF8F5] ${ring}`}
      >
        {item.content || "WANDERLOG"}
      </div>
    );
  }

  if (variant === "custom-stamp" || variant === "stamp-circle") {
    const shape = item.shape || "circle";
    const title = (item.content || "WANDERLOG").slice(0, 14).toUpperCase();
    const sub = (item.subtitle || "2026").slice(0, 14).toUpperCase();

    return (
      <div className={`inline-block rounded-xl ${ring}`}>
        <svg width="104" height="104" viewBox="0 0 104 104" style={{ color }}>
          {shape === "rect" ? (
            <>
              <rect x="6" y="18" width="92" height="68" rx="8" fill="rgba(255,255,255,0.7)" stroke="currentColor" strokeWidth="2.4" strokeDasharray="5 2.5" />
              <rect x="12" y="24" width="80" height="56" rx="4" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </>
          ) : shape === "hex" ? (
            <>
              <polygon points="52,6 94,29 94,75 52,98 10,75 10,29" fill="rgba(255,255,255,0.7)" stroke="currentColor" strokeWidth="2.4" />
              <polygon points="52,13 87,33 87,71 52,91 17,71 17,33" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 2" />
            </>
          ) : (
            <>
              <circle cx="52" cy="52" r="46" fill="rgba(255,255,255,0.7)" stroke="currentColor" strokeWidth="2.2" strokeDasharray="4 2.5" />
              <circle cx="52" cy="52" r="38" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </>
          )}
          <text x="52" y="37" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor" letterSpacing="1.4">
            PASSPORT
          </text>
          <text x="52" y="55" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor">
            {title}
          </text>
          <path d="M28 63 L76 63" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          <text x="52" y="75" textAnchor="middle" fontSize="8" fontWeight="600" fill="currentColor">
            {sub}
          </text>
        </svg>
      </div>
    );
  }

  if (variant === "custom-ticket") {
    return (
      <div className={`scrap-shadow flex items-stretch overflow-hidden rounded-[8px] border border-[#EAE2D9] bg-[#FFF6D6] ${ring}`}>
        <div
          className="flex flex-col items-center justify-center px-2.5 py-2 text-white"
          style={{ backgroundColor: color }}
        >
          <Plane className="h-4 w-4" />
          <span className="mt-0.5 font-mono-meta text-[8px] font-bold">VN</span>
        </div>
        <div className="border-l-2 border-dashed border-[#EAE2D9] px-3.5 py-2">
          <p className="font-mono-meta text-[9px] uppercase tracking-wider text-[#56423D]">
            BOARDING PASS · {item.meta || "09A"}
          </p>
          <p className="font-mono-meta text-[13px] font-bold text-[#1B1C1A]">
            {item.content || "SGN → DLI"}
          </p>
          {item.subtitle && (
            <p className="font-mono-meta text-[9px] text-[#A9472F]">
              {item.subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (variant === "custom-receipt") {
    return (
      <div
        className={`torn-edge scrap-shadow bg-[#FFFDF8] px-3.5 py-3 text-[#1B1C1A] ${ring}`}
        style={{ width: "188px" }}
      >
        <div className="flex items-center justify-between border-b border-dashed border-[#EAE2D9] pb-1.5">
          <span className="font-mono-meta text-[10px] font-bold uppercase tracking-wider text-[#A9472F]">
            {item.content || "TIỆM CÀ PHÊ"}
          </span>
          <Receipt className="h-3.5 w-3.5 text-[#56423D]" />
        </div>
        <p className="mt-2 font-mono-meta text-[11px] text-[#1B1C1A]">
          {item.subtitle || "1x Cà phê sữa đá"}
        </p>
        <div className="mt-2 flex items-center justify-between border-t border-dashed border-[#EAE2D9] pt-1.5 font-mono-meta text-[10px] font-bold">
          <span>TỔNG</span>
          <span className="text-[#A9472F]">{item.meta || "45.000đ"}</span>
        </div>
      </div>
    );
  }

  if (variant === "custom-image" && item.imageUrl) {
    const imgWidth = item.width || 150;
    return (
      <div
        className={`inline-block rounded-xl ${
          item.diecut !== false
            ? "diecut-shadow bg-white p-1.5"
            : "drop-shadow-md"
        } ${ring}`}
        style={{ width: `${imgWidth}px` }}
      >
        <img
          src={item.imageUrl}
          alt={item.content || "Custom sticker"}
          draggable={false}
          style={{ width: "100%", height: "auto", display: "block" }}
          className="rounded-lg object-contain"
        />
      </div>
    );
  }

  if (variant === "washi") {
    const isPatternClass = item.content?.startsWith("washi-");
    return (
      <div
        className={`washi-tape rounded-[2px] shadow-sm ${
          isPatternClass ? item.content : ""
        } ${ring}`}
        style={{
          width: "128px",
          height: "28px",
          ...(!isPatternClass ? { backgroundColor: color } : {}),
        }}
        title="Băng keo Washi"
      />
    );
  }

  if (variant === "airmail") {
    return (
      <div className={`airmail-frame scrap-shadow rounded-[3px] ${ring}`} style={{ padding: "5px" }}>
        <div className="flex items-center gap-2 rounded-[2px] bg-white px-3 py-2">
          <Plane className="h-4 w-4 text-[#355B9F]" />
          <div>
            <p className="font-mono-meta text-[10px] font-bold uppercase tracking-widest text-[#355B9F]">
              {item.content || "PAR AVION"}
            </p>
            <p className="font-mono-meta text-[9px] text-[#56423D]">AIR MAIL · EXPRESS</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "ticket") {
    return (
      <div className={`scrap-shadow flex items-stretch overflow-hidden rounded-[8px] border border-[#EAE2D9] bg-[#FFF6D6] ${ring}`}>
        <div className="flex items-center justify-center px-2.5 text-white" style={{ backgroundColor: color }}>
          <Ticket className="h-4 w-4" />
        </div>
        <div className="border-l-2 border-dashed border-[#EAE2D9] px-3 py-2">
          <p className="font-mono-meta text-[9px] uppercase tracking-wider text-[#56423D]">WANDERLOG TICKET</p>
          <p className="font-mono-meta text-[11px] font-bold text-[#1B1C1A]">{item.content}</p>
        </div>
      </div>
    );
  }

  if (variant === "film") {
    return (
      <div className={`scrap-shadow flex items-center gap-2 rounded-[4px] border-y-4 border-dashed border-[#56423D] bg-[#1C1B1A] px-3.5 py-2 text-[#FAF8F5] ${ring}`}>
        <Film className="h-4 w-4 text-[#FFB4A2]" />
        <span className="font-mono-meta text-[11px] font-semibold tracking-wider">{item.content}</span>
      </div>
    );
  }

  if (variant === "badge") {
    return (
      <div className={`scrap-shadow inline-flex items-center gap-2 rounded-[12px] border-2 bg-[#FAF8F5] px-3.5 py-2 ${ring}`} style={{ borderColor: color }}>
        {renderLegacyIcon(item.icon, color)}
        <span className="font-headline text-[13px] font-semibold italic text-[#1B1C1A]">{item.content}</span>
      </div>
    );
  }

  return (
    <div className={`scrap-shadow inline-flex items-center gap-2 rounded-full border border-[#EAE2D9] bg-white px-3.5 py-2 ${ring}`}>
      {renderLegacyIcon(item.icon, color)}
      <span className="text-[12px] font-medium text-[#1B1C1A]">{item.content}</span>
    </div>
  );
}

/* ========================================================================= */
/* 5. STICKER STUDIO POPOVER (BULLETPROOF INLINE GRID + HEIGHT)              */
/* ========================================================================= */
interface StickerStudioPopoverProps {
  onAddSticker: (payload: NewStickerPayload, toastLabel: string) => void;
  onClose: () => void;
  suggestedTheme?: StickerThemeId | null;
}

export function StickerStudioPopover({
  onAddSticker,
  onClose,
  suggestedTheme = null,
}: StickerStudioPopoverProps) {
  const [tab, setTab] = useState<"art" | "washi" | "maker" | "emoji" | "upload">("art");
  const [emojiSearch, setEmojiSearch] = useState("");
  const [stickerSearch, setStickerSearch] = useState("");
  const [stickerView, setStickerView] = useState<"all" | "favorites" | "recent">("all");
  const [activeTheme, setActiveTheme] = useState<StickerThemeId | "all">(suggestedTheme || "all");
  const [expanded, setExpanded] = useState(false);
  const [favoriteKeys, setFavoriteKeys] = useState<string[]>([]);
  const [recentKeys, setRecentKeys] = useState<string[]>([]);

  useEffect(() => {
    let alive = true;
    fetch("/api/stickers/preferences")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!alive || !data) return;
        setFavoriteKeys(Array.isArray(data.favoriteKeys) ? data.favoriteKeys : []);
        setRecentKeys(Array.isArray(data.recentKeys) ? data.recentKeys : []);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const toggleStickerFavorite = (stickerKey: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteKeys((prev) =>
      prev.includes(stickerKey)
        ? prev.filter((k) => k !== stickerKey)
        : [stickerKey, ...prev]
    );
    fetch("/api/stickers/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stickerKey, action: "toggleFavorite" }),
    }).catch(() => {});
  };

  const recordStickerUse = (stickerKey: string) => {
    setRecentKeys((prev) => [stickerKey, ...prev.filter((k) => k !== stickerKey)].slice(0, 24));
    fetch("/api/stickers/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stickerKey, action: "use" }),
    }).catch(() => {});
  };

  const filteredThemedStickers = useMemo(() => {
    const q = stickerSearch.trim().toLowerCase();
    let list = THEMED_STICKER_PACK;
    if (stickerView === "favorites") {
      list = list.filter((s) => favoriteKeys.includes(s.id));
    } else if (stickerView === "recent") {
      const order = new Map(recentKeys.map((k, idx) => [k, idx]));
      list = list
        .filter((s) => order.has(s.id))
        .sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999));
    }
    if (activeTheme !== "all") {
      list = list.filter((s) => s.theme === activeTheme);
    } else if (suggestedTheme && stickerView === "all" && !q) {
      list = [...list].sort((a, b) =>
        a.theme === suggestedTheme && b.theme !== suggestedTheme
          ? -1
          : b.theme === suggestedTheme && a.theme !== suggestedTheme
          ? 1
          : 0
      );
    }
    if (q) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.style.toLowerCase().includes(q) ||
          s.keywords.toLowerCase().includes(q)
      );
    }
    return list;
  }, [stickerSearch, stickerView, activeTheme, favoriteKeys, recentKeys, suggestedTheme]);

  // Maker sub-mode
  const [makerType, setMakerType] = useState<"dymo" | "stamp" | "ticket" | "receipt">("dymo");
  const [dymoText, setDymoText] = useState("ĐÀ LẠT · 2026");
  const [dymoColor, setDymoColor] = useState("#1C1B1A");

  const [stampPlace, setStampPlace] = useState("ĐÀ LẠT");
  const [stampDate, setStampDate] = useState("12 · 2026");
  const [stampShape, setStampShape] = useState<"circle" | "rect" | "hex">("circle");
  const [stampColor, setStampColor] = useState("#A9472F");

  const [ticketRoute, setTicketRoute] = useState("SGN → DLI");
  const [ticketSeat, setTicketSeat] = useState("GHẾ 09A");
  const [ticketDate, setTicketDate] = useState("12/12/2026");

  const [receiptShop, setReceiptShop] = useState("TIỆM CÀ PHÊ SƯƠNG");
  const [receiptItem, setReceiptItem] = useState("1x Cà phê sữa đá");
  const [receiptPrice, setReceiptPrice] = useState("45.000đ");

  // Upload custom sticker state
  const [uploading, setUploading] = useState(false);
  const [withDiecut, setWithDiecut] = useState(true);
  const [uploadWidth, setUploadWidth] = useState(155);
  const [uploadErr, setUploadErr] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const filteredEmojis = useMemo(() => {
    const q = emojiSearch.trim().toLowerCase();
    if (!q) return EMOJI_STICKERS;
    return EMOJI_STICKERS.filter(
      (e) => e.keywords.includes(q) || e.emoji.includes(q)
    );
  }, [emojiSearch]);

  const handleUploadCustomSticker = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setUploadErr(null);
    try {
      const signRes = await fetch("/api/cloudinary/sign", { method: "POST" });
      if (!signRes.ok) throw new Error("Không thể kết nối kho ảnh");
      const sign = await signRes.json();

      const fd = new FormData();
      fd.append("file", file);
      fd.append("api_key", sign.apiKey);
      fd.append("timestamp", String(sign.timestamp));
      fd.append("folder", sign.folder);
      fd.append("signature", sign.signature);

      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${sign.cloudName}/image/upload`,
        { method: "POST", body: fd }
      );
      if (!cloudRes.ok) throw new Error("Tải sticker thất bại");
      const cloudData = await cloudRes.json();

      onAddSticker(
        {
          type: "sticker",
          variant: "custom-image",
          imageUrl: cloudData.secure_url,
          diecut: withDiecut,
          width: uploadWidth,
          content: file.name,
          scale: 1,
        },
        "Sticker ảnh riêng"
      );
    } catch {
      setUploadErr("Không thể tải ảnh lên. Hãy thử lại với ảnh PNG/JPG nhỏ hơn.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Thư viện Sticker Scrapbook"
      style={{
        width: expanded ? "min(580px, 94vw)" : "min(440px, 92vw)",
        maxHeight: expanded ? "80vh" : "72vh",
      }}
      className="scrap-shadow-lg flex flex-col overflow-hidden rounded-[22px] border border-[#EAE2D9] bg-white p-4 text-[#1B1C1A] transition-[width] duration-200"
    >
      {/* Header */}
      <div className="mb-3 flex shrink-0 items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6EAE4] text-[#A9472F]">
            <Sticker className="h-3.5 w-3.5" />
          </span>
          <div>
            <h3 className="font-headline text-[15.5px] font-semibold leading-none">
              Thư viện Sticker
            </h3>
            <p className="mt-0.5 text-[10px] text-[#94877F]">
              Bấm hoặc kéo thả trực tiếp lên trang sổ
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            title={expanded ? "Thu gọn bảng sticker" : "Mở rộng bảng sticker"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#65463B] hover:bg-[#F8F6F2] cursor-pointer"
          >
            {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#65463B] hover:bg-[#F8F6F2] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 5 Main Tabs */}
      <div
        className="mb-3.5 shrink-0 rounded-full bg-[#F5F3F0] p-1"
        style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "4px" }}
      >
        {(
          [
            { id: "art", label: "Chủ đề" },
            { id: "washi", label: "Washi" },
            { id: "maker", label: "Tự tạo" },
            { id: "emoji", label: "Emoji" },
            { id: "upload", label: "Tải ảnh" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full py-1 text-[11px] font-medium transition cursor-pointer ${
              tab === t.id
                ? "bg-white text-[#A9472F] shadow-xs"
                : "text-[#56423D] hover:text-[#1B1C1A]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: 10-Theme Scrapbook Sticker Library (Search, Favorites, Recent, Drag & Drop) */}
      {tab === "art" && (
        <div className="flex min-h-0 flex-1 flex-col gap-2.5">
          {/* Search + View Pills */}
          <div className="flex items-center gap-1.5">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94877F]" />
              <input
                type="text"
                value={stickerSearch}
                onChange={(e) => setStickerSearch(e.target.value)}
                placeholder="Tìm sticker (mèo, cà phê, hẹn hò, hoa...)"
                className="w-full rounded-full border border-[#EAE2D9] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-[11.5px] outline-none focus:border-[#A9472F] focus:bg-white"
              />
            </div>
            {(
              [
                { id: "all", label: "Tất cả" },
                { id: "favorites", label: "Thích" },
                { id: "recent", label: "Gần đây" },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setStickerView(v.id)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-medium transition cursor-pointer ${
                  stickerView === v.id
                    ? "bg-[#1B1C1A] text-white"
                    : "bg-[#F8F6F2] text-[#65463B] hover:bg-[#EEE6DD]"
                }`}
              >
                {v.id === "favorites" && <Heart className="h-2.5 w-2.5" />}
                {v.id === "recent" && <Clock className="h-2.5 w-2.5" />}
                <span>{v.label}</span>
              </button>
            ))}
          </div>

          {/* 10 Theme Filter Strip */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTheme("all")}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium transition cursor-pointer ${
                activeTheme === "all"
                  ? "bg-[#A9472F] text-white"
                  : "border border-[#EAE2D9] bg-white text-[#65463B] hover:border-[#A9472F]/50"
              }`}
            >
              10 chủ đề
            </button>
            {STICKER_THEMES.map((th) => {
              const active = activeTheme === th.id;
              return (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => setActiveTheme(active ? "all" : th.id)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium transition cursor-pointer ${
                    active
                      ? "text-white shadow-xs"
                      : "border border-[#EAE2D9] bg-[#FAF8F5] text-[#65463B] hover:bg-[#EEE6DD]"
                  }`}
                  style={active ? { backgroundColor: th.color } : undefined}
                >
                  {th.label}
                </button>
              );
            })}
          </div>

          {/* Sticker Grid */}
          {filteredThemedStickers.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#EAE2D9] bg-[#FAF8F5] py-8 text-center text-[12px] text-[#94877F]">
              {stickerView === "favorites"
                ? "Chưa có sticker yêu thích nào — bấm trái tim trên sticker để ghim nhé."
                : stickerView === "recent"
                ? "Các sticker bạn mới dán lên sổ sẽ hiện ở đây."
                : "Không tìm thấy sticker phù hợp từ khóa này."}
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: expanded
                  ? "repeat(4, minmax(0, 1fr))"
                  : "repeat(3, minmax(0, 1fr))",
                gap: "8px",
                maxHeight: expanded ? "340px" : "250px",
                overflowY: "auto",
                paddingRight: "4px",
              }}
            >
              {filteredThemedStickers.map((st) => {
                const artId = st.legacyArtId || st.id;
                const isFav = favoriteKeys.includes(st.id);
                const payload: NewStickerPayload = {
                  type: "sticker",
                  variant: "svg-art",
                  artId,
                  content: st.name,
                  title: st.name,
                  scale: 1,
                };
                return (
                  <div
                    key={st.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData(
                        "application/x-wanderlog-sticker",
                        JSON.stringify({ payload, label: st.name, key: st.id })
                      );
                    }}
                    onClick={() => {
                      recordStickerUse(st.id);
                      onAddSticker(payload, st.name);
                    }}
                    className="group relative flex flex-col items-center gap-1 rounded-[14px] border border-[#EAE2D9] bg-[#FAF8F5] p-2.5 text-center transition hover:-translate-y-0.5 hover:border-[#A9472F]/60 hover:bg-white hover:shadow-xs cursor-grab active:cursor-grabbing"
                  >
                    <button
                      type="button"
                      onClick={(e) => toggleStickerFavorite(st.id, e)}
                      title={isFav ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
                      className={`absolute right-1.5 top-1.5 rounded-full p-1 transition active:scale-125 cursor-pointer ${
                        isFav
                          ? "text-[#B04B5E]"
                          : "text-[#94877F]/50 opacity-0 group-hover:opacity-100 hover:text-[#B04B5E]"
                      }`}
                    >
                      <Heart className={`h-3 w-3 ${isFav ? "fill-current" : ""}`} />
                    </button>
                    <div className="transition-transform duration-200 group-hover:scale-105">
                      {renderSvgArt(artId, 46)}
                    </div>
                    <span className="w-full truncate text-[10.5px] font-semibold text-[#1B1C1A]">
                      {st.name}
                    </span>
                    <span className="rounded-full bg-[#EEE6DD]/80 px-1.5 py-0.5 text-[8.5px] font-medium text-[#65463B]">
                      {st.style}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Washi Tape Rolls */}
      {tab === "washi" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "10px",
            maxHeight: "255px",
            overflowY: "auto",
            paddingRight: "4px",
          }}
        >
          {WASHI_ROLLS.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() =>
                onAddSticker(
                  {
                    type: "sticker",
                    variant: "washi",
                    content: w.cls || w.id,
                    color: w.color,
                    scale: 1,
                  },
                  `Băng keo ${w.label}`
                )
              }
              className="flex flex-col items-center gap-2 rounded-[12px] border border-[#EAE2D9]/50 bg-[#FAF8F5] p-3 transition hover:border-[#A9472F] hover:bg-white cursor-pointer"
            >
              <div
                className={`washi-tape rounded-[2px] ${w.cls}`}
                style={{
                  width: "96px",
                  height: "20px",
                  ...(!w.cls ? { backgroundColor: w.color } : {}),
                }}
              />
              <span className="text-[11px] font-medium text-[#1B1C1A]">
                {w.label}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* TAB 3: Live Custom Sticker Maker */}
      {tab === "maker" && (
        <div className="space-y-3 overflow-y-auto" style={{ maxHeight: "270px" }}>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "dymo", label: "Băng chữ Dymo", icon: Type },
                { id: "stamp", label: "Khắc dấu mộc", icon: StampIcon },
                { id: "ticket", label: "Vé máy bay", icon: Plane },
                { id: "receipt", label: "Hóa đơn quán", icon: Receipt },
              ] as const
            ).map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMakerType(m.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                    makerType === m.id
                      ? "bg-[#30312F] text-white"
                      : "border border-[#EAE2D9] bg-[#FAF8F5] text-[#56423D]"
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {m.label}
                </button>
              );
            })}
          </div>

          {makerType === "dymo" && (
            <div className="space-y-2.5 rounded-[14px] border border-[#EAE2D9]/60 bg-[#FAF8F5] p-3">
              <div className="flex justify-center py-2">
                <div
                  style={{ backgroundColor: dymoColor }}
                  className="dymo-tape rounded-[3px] px-3.5 py-1.5 font-mono-meta text-[12px] font-bold uppercase tracking-[0.16em] text-[#FAF8F5]"
                >
                  {dymoText || "WANDERLOG"}
                </div>
              </div>
              <input
                type="text"
                value={dymoText}
                onChange={(e) => setDymoText(e.target.value)}
                placeholder="Gõ dòng chữ dập nổi..."
                className="w-full rounded-lg border border-[#EAE2D9] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#A9472F]"
              />
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  {DYMO_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      title={c.label}
                      onClick={() => setDymoColor(c.hex)}
                      style={{ backgroundColor: c.hex }}
                      className={`h-6 w-6 rounded-full cursor-pointer ${
                        dymoColor === c.hex ? "ring-2 ring-[#A9472F] ring-offset-2" : ""
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onAddSticker(
                      {
                        type: "sticker",
                        variant: "dymo",
                        content: dymoText.trim() || "WANDERLOG",
                        color: dymoColor,
                        scale: 1,
                      },
                      "Băng chữ Dymo"
                    )
                  }
                  className="rounded-full bg-[#A9472F] px-3.5 py-1.5 text-[11px] font-medium text-white hover:bg-[#BD553B] cursor-pointer"
                >
                  Dán lên giấy
                </button>
              </div>
            </div>
          )}

          {makerType === "stamp" && (
            <div className="space-y-2.5 rounded-[14px] border border-[#EAE2D9]/60 bg-[#FAF8F5] p-3">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <input
                  type="text"
                  value={stampPlace}
                  onChange={(e) => setStampPlace(e.target.value)}
                  placeholder="Tên địa danh"
                  className="rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#A9472F]"
                />
                <input
                  type="text"
                  value={stampDate}
                  onChange={(e) => setStampDate(e.target.value)}
                  placeholder="Ngày/Năm"
                  className="rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#A9472F]"
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-1">
                  {(
                    [
                      { id: "circle", label: "Tròn" },
                      { id: "rect", label: "Chữ nhật" },
                      { id: "hex", label: "Lục giác" },
                    ] as const
                  ).map((sh) => (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => setStampShape(sh.id)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-medium cursor-pointer ${
                        stampShape === sh.id
                          ? "bg-[#A9472F] text-white"
                          : "border border-[#EAE2D9] bg-white text-[#56423D]"
                      }`}
                    >
                      {sh.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1">
                  {["#A9472F", "#4C6544", "#355B9F", "#7D4E6D"].map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setStampColor(hex)}
                      style={{ backgroundColor: hex }}
                      className={`h-5 w-5 rounded-full cursor-pointer ${
                        stampColor === hex ? "ring-2 ring-[#1B1C1A] ring-offset-1" : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAddSticker(
                    {
                      type: "sticker",
                      variant: "custom-stamp",
                      content: stampPlace.trim() || "WANDERLOG",
                      subtitle: stampDate.trim() || "2026",
                      shape: stampShape,
                      color: stampColor,
                      scale: 1,
                    },
                    `Dấu mộc ${stampPlace}`
                  )
                }
                className="w-full rounded-full bg-[#A9472F] py-1.5 text-[11px] font-medium text-white hover:bg-[#BD553B] cursor-pointer"
              >
                Đóng dấu lên sổ
              </button>
            </div>
          )}

          {makerType === "ticket" && (
            <div className="space-y-2 rounded-[14px] border border-[#EAE2D9]/60 bg-[#FAF8F5] p-3">
              <input
                type="text"
                value={ticketRoute}
                onChange={(e) => setTicketRoute(e.target.value)}
                placeholder="Chặng bay (VD: SGN → DLI)"
                className="w-full rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#A9472F]"
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <input
                  type="text"
                  value={ticketSeat}
                  onChange={(e) => setTicketSeat(e.target.value)}
                  placeholder="Ghế (VD: GHẾ 09A)"
                  className="rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#A9472F]"
                />
                <input
                  type="text"
                  value={ticketDate}
                  onChange={(e) => setTicketDate(e.target.value)}
                  placeholder="Ngày bay"
                  className="rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#A9472F]"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  onAddSticker(
                    {
                      type: "sticker",
                      variant: "custom-ticket",
                      content: ticketRoute.trim() || "SGN → DLI",
                      meta: ticketSeat.trim() || "09A",
                      subtitle: ticketDate.trim(),
                      color: "#A9472F",
                      scale: 1,
                    },
                    `Vé ${ticketRoute}`
                  )
                }
                className="w-full rounded-full bg-[#A9472F] py-1.5 text-[11px] font-medium text-white hover:bg-[#BD553B] cursor-pointer"
              >
                Dán cuống vé lên sổ
              </button>
            </div>
          )}

          {makerType === "receipt" && (
            <div className="space-y-2 rounded-[14px] border border-[#EAE2D9]/60 bg-[#FAF8F5] p-3">
              <input
                type="text"
                value={receiptShop}
                onChange={(e) => setReceiptShop(e.target.value)}
                placeholder="Tên quán"
                className="w-full rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#A9472F]"
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <input
                  type="text"
                  value={receiptItem}
                  onChange={(e) => setReceiptItem(e.target.value)}
                  placeholder="Món gọi"
                  className="rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#A9472F]"
                />
                <input
                  type="text"
                  value={receiptPrice}
                  onChange={(e) => setReceiptPrice(e.target.value)}
                  placeholder="Giá (VD: 45.000đ)"
                  className="rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#A9472F]"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  onAddSticker(
                    {
                      type: "sticker",
                      variant: "custom-receipt",
                      content: receiptShop.trim() || "TIỆM CÀ PHÊ",
                      subtitle: receiptItem.trim() || "1x Cà phê sữa",
                      meta: receiptPrice.trim() || "45.000đ",
                      scale: 1,
                    },
                    "Hóa đơn quán"
                  )
                }
                className="w-full rounded-full bg-[#A9472F] py-1.5 text-[11px] font-medium text-white hover:bg-[#BD553B] cursor-pointer"
              >
                Dán hóa đơn lên sổ
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Searchable Die-Cut Emojis (FIXED 7-COLUMN GRID) */}
      {tab === "emoji" && (
        <div className="flex flex-col gap-2.5">
          <div className="relative shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#56423D]" />
            <input
              type="text"
              value={emojiSearch}
              onChange={(e) => setEmojiSearch(e.target.value)}
              placeholder="Tìm emoji (VD: cà phê, biển, hoa, mèo, tim...)"
              className="w-full rounded-full border border-[#EAE2D9] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#A9472F] focus:bg-white"
            />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
              gap: "6px",
              maxHeight: "220px",
              overflowY: "auto",
              paddingRight: "4px",
            }}
          >
            {filteredEmojis.map((e) => (
              <button
                key={e.emoji}
                type="button"
                onClick={() =>
                  onAddSticker(
                    {
                      type: "sticker",
                      variant: "emoji-diecut",
                      content: e.emoji,
                      scale: 1,
                    },
                    `Sticker ${e.emoji}`
                  )
                }
                style={{ height: "42px", fontSize: "24px", lineHeight: 1 }}
                className="flex items-center justify-center rounded-xl bg-[#FAF8F5] transition hover:scale-110 hover:bg-[#FADCD5]/50 cursor-pointer"
              >
                {e.emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: Upload Personal Custom Sticker + Initial Width Slider */}
      {tab === "upload" && (
        <div className="space-y-3">
          <div
            onClick={() => fileRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 rounded-[16px] border-2 border-dashed border-[#EAE2D9] bg-[#FAF8F5] p-5 text-center transition hover:border-[#A9472F] hover:bg-white cursor-pointer"
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                handleUploadCustomSticker(e.target.files?.[0]);
                e.target.value = "";
              }}
              className="hidden"
            />
            {uploading ? (
              <Loader2 className="h-7 w-7 animate-spin text-[#A9472F]" />
            ) : (
              <UploadCloud className="h-7 w-7 text-[#A9472F]" />
            )}
            <p className="text-xs font-semibold text-[#1B1C1A]">
              {uploading
                ? "Đang tải sticker lên sổ..."
                : "Chọn ảnh PNG, JPG hoặc GIF động làm sticker"}
            </p>
            <p className="text-[11px] text-[#56423D]">
              Hệ thống tự cân chỉnh vừa mắt — bạn kéo góc trên bảng để phóng to/thu nhỏ tự do
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs">
            <span className="text-[#56423D]">Cỡ khi mới dán:</span>
            <div className="flex items-center gap-1">
              {[
                { label: "Nhỏ", val: 110 },
                { label: "Vừa", val: 155 },
                { label: "Lớn", val: 215 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setUploadWidth(opt.val)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                    uploadWidth === opt.val
                      ? "bg-[#A9472F] text-white"
                      : "bg-white text-[#56423D] hover:bg-[#EAE8E5]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-[#56423D]">
            <input
              type="checkbox"
              checked={withDiecut}
              onChange={(e) => setWithDiecut(e.target.checked)}
              className="rounded border-[#EAE2D9] text-[#A9472F] focus:ring-[#A9472F]"
            />
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-[#A9472F]" />
              Tự động bọc viền cắt trắng kiểu sticker thật (Die-cut)
            </span>
          </label>

          {uploadErr && <p className="text-xs text-[#BA1A1A]">{uploadErr}</p>}
        </div>
      )}
    </div>
  );
}
