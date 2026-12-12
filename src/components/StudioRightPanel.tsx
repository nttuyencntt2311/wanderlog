"use client";

import { useState } from "react";
import {
  Sliders,
  Layers,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  ArrowUp,
  ArrowDown,
  Trash2,
  Copy,
  FlipHorizontal2,
  MapPinPlus,
  Type,
  StickyNote,
  Sticker,
  MapPin,
  PenTool,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Sparkles,
  X,
  Image as ImageIcon,
  Film,
  Grid3X3,
  Magnet,
} from "lucide-react";
import { FILM_OVERLAYS, isVideoUrl, type FilmOverlayId } from "@/lib/media";
import type { CanvasItem } from "./StickerStudio";

export type StudioPhotoFrame =
  | "POLAROID"
  | "WRAPBOOK"
  | "PAPER"
  | "FILM"
  | "AIRMAIL"
  | "STAMP"
  | "ARCH"
  | "EDITORIAL";

export type StudioPhotoAspect = "auto" | "square" | "portrait" | "landscape";

export interface StudioPhotoRecord {
  id: string;
  imageUrl: string;
  caption: string | null;
  frameStyle: string;
  zIndex: number;
  rotation: number;
}

const FRAME_OPTIONS: { id: StudioPhotoFrame; label: string }[] = [
  { id: "POLAROID", label: "Polaroid" },
  { id: "WRAPBOOK", label: "Wrapbook" },
  { id: "PAPER", label: "Giấy xé" },
  { id: "FILM", label: "Phim 35mm" },
  { id: "AIRMAIL", label: "Bưu thiếp" },
  { id: "STAMP", label: "Tem thư" },
  { id: "ARCH", label: "Khung vòm" },
  { id: "EDITORIAL", label: "Tạp chí" },
];

const ASPECT_OPTIONS: { id: StudioPhotoAspect; label: string }[] = [
  { id: "auto", label: "Tự nhiên" },
  { id: "square", label: "Vuông" },
  { id: "portrait", label: "Dọc" },
  { id: "landscape", label: "Ngang" },
];

const SIZE_OPTIONS: { label: string; width: number }[] = [
  { label: "Nhỏ", width: 220 },
  { label: "Vừa", width: 300 },
  { label: "Lớn", width: 390 },
  { label: "Rất lớn", width: 490 },
];

const TEXT_COLORS = [
  "#1B1C1A",
  "#9D3D26",
  "#355B9F",
  "#4C6544",
  "#7D4E6D",
  "#D97706",
  "#FFFFFF",
  "#56423D",
];

const NOTE_STYLES: {
  id: "lined" | "butter" | "kraft" | "blush" | "sage" | "sky";
  label: string;
  swatch: string;
}[] = [
  { id: "lined", label: "Sổ kẻ", swatch: "#FFFFFF" },
  { id: "butter", label: "Vàng bơ", swatch: "#FFF6D6" },
  { id: "kraft", label: "Kraft", swatch: "#EADBC8" },
  { id: "blush", label: "Hồng phấn", swatch: "#FDE7EC" },
  { id: "sage", label: "Xanh lá", swatch: "#E8F2E4" },
  { id: "sky", label: "Xanh trời", swatch: "#E5F1FA" },
];

const PAPER_SWATCHES = [
  { label: "Kem", hex: "#FAF8F5" },
  { label: "Hồng", hex: "#FDF2F4" },
  { label: "Xanh lá", hex: "#F2F5F0" },
  { label: "Trời", hex: "#F0F6FA" },
  { label: "Kraft", hex: "#EADBC8" },
  { label: "Tối", hex: "#1C1B1A" },
];

const INK_SWATCHES = [
  { label: "Đất nung", hex: "#9D3D26" },
  { label: "Xanh rừng", hex: "#4C6544" },
  { label: "Cobalt", hex: "#355B9F" },
  { label: "Mận chín", hex: "#7D4E6D" },
  { label: "Than chì", hex: "#2A2725" },
];

interface StudioRightPanelProps {
  photos: StudioPhotoRecord[];
  nonDoodleItems: CanvasItem[];
  doodleCount: number;
  doodlesHidden: boolean;
  onToggleDoodlesHidden: () => void;
  onClearDoodles: () => void;
  selectedKey: string | null;
  multiSelectedKeys: string[];
  onSelectKey: (key: string | null) => void;
  onDeleteMultiSelected: () => void;
  getPhotoMeta: (photoId: string) => CanvasItem | undefined;
  upsertPhotoMeta: (photoId: string, patch: Partial<CanvasItem>, persist?: boolean) => void;
  normalizeFrame: (style?: string | null) => StudioPhotoFrame;
  onSetPhotoFrame: (photo: StudioPhotoRecord, frame: StudioPhotoFrame) => void;
  onBringPhotoFront: (photo: StudioPhotoRecord) => void;
  onSendPhotoBack: (photo: StudioPhotoRecord) => void;
  onPinPhotoGps: (photo: StudioPhotoRecord) => void;
  onDeletePhoto: (photo: StudioPhotoRecord) => void;
  onUpdateItem: (id: string, patch: Partial<CanvasItem>) => void;
  onDuplicateItem: (item: CanvasItem) => void;
  onDeleteItem: (id: string) => void;
  maxZ: number;
  // Canvas settings
  paperColor: string;
  paperTexture: "dots" | "smooth" | "lined" | "kraft";
  inkColor: string;
  onChangePaperColor: (hex: string) => void;
  onChangePaperTexture: (tex: "dots" | "smooth" | "lined" | "kraft") => void;
  onChangeInkColor: (hex: string) => void;
  smartGuides: boolean;
  onToggleSmartGuides: () => void;
  snapToGrid: boolean;
  onToggleSnapToGrid: () => void;
  onClose: () => void;
}

export function StudioRightPanel({
  photos,
  nonDoodleItems,
  doodleCount,
  doodlesHidden,
  onToggleDoodlesHidden,
  onClearDoodles,
  selectedKey,
  multiSelectedKeys,
  onSelectKey,
  onDeleteMultiSelected,
  getPhotoMeta,
  upsertPhotoMeta,
  normalizeFrame,
  onSetPhotoFrame,
  onBringPhotoFront,
  onSendPhotoBack,
  onPinPhotoGps,
  onDeletePhoto,
  onUpdateItem,
  onDuplicateItem,
  onDeleteItem,
  maxZ,
  paperColor,
  paperTexture,
  inkColor,
  onChangePaperColor,
  onChangePaperTexture,
  onChangeInkColor,
  smartGuides,
  onToggleSmartGuides,
  snapToGrid,
  onToggleSnapToGrid,
  onClose,
}: StudioRightPanelProps) {
  const [tab, setTab] = useState<"props" | "layers">("props");

  const selectedPhoto =
    selectedKey?.startsWith("photo:")
      ? photos.find((p) => p.id === selectedKey.slice(6)) || null
      : null;

  const selectedItem =
    selectedKey?.startsWith("item:")
      ? nonDoodleItems.find((c) => c.id === selectedKey.slice(5)) || null
      : null;

  // Unified Photoshop-style Layer Stack sorted top-to-bottom by zIndex
  const layers = [
    ...photos.map((p, idx) => {
      const m = getPhotoMeta(p.id);
      return {
        key: `photo:${p.id}`,
        kind: "photo" as const,
        id: p.id,
        label: p.caption || (isVideoUrl(p.imageUrl) ? `Video #${idx + 1}` : `Ảnh #${idx + 1}`),
        thumb: p.imageUrl,
        zIndex: p.zIndex || 1,
        hidden: Boolean(m?.hidden),
        locked: Boolean(m?.locked),
        photo: p,
      };
    }),
    ...nonDoodleItems.map((c) => ({
      key: `item:${c.id}`,
      kind: c.type,
      id: c.id,
      label:
        c.type === "text"
          ? (c.content || "Chữ tự do").slice(0, 22)
          : c.type === "note"
            ? c.title || "Mảnh nhật ký"
            : c.type === "pin"
              ? c.title || "Ghim địa điểm"
              : c.content || c.artId || "Sticker",
      thumb: c.imageUrl,
      zIndex: c.zIndex || 1,
      hidden: Boolean(c.hidden),
      locked: Boolean(c.locked),
      item: c,
    })),
  ].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <aside
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      style={{ width: "288px" }}
      className="scrap-shadow-lg flex h-full max-h-[calc(100vh-84px)] shrink-0 flex-col overflow-hidden rounded-[20px] border border-[#DDC0BA] bg-white/95 text-[#1B1C1A] backdrop-blur-md"
    >
      {/* Top Tabs Header */}
      <div className="flex items-center justify-between border-b border-[#EAE8E5] px-3 py-2.5">
        <div className="flex items-center gap-1 rounded-full bg-[#F5F3F0] p-0.5">
          <button
            type="button"
            onClick={() => setTab("props")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
              tab === "props"
                ? "bg-white text-[#9D3D26] shadow-sm"
                : "text-[#56423D] hover:text-[#1B1C1A]"
            }`}
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>Thuộc tính</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("layers")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
              tab === "layers"
                ? "bg-white text-[#9D3D26] shadow-sm"
                : "text-[#56423D] hover:text-[#1B1C1A]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Lớp ({layers.length + (doodleCount > 0 ? 1 : 0)})</span>
          </button>
        </div>
        <button
          type="button"
          onClick={onClose}
          title="Thu gọn bảng Studio"
          className="rounded-full p-1 text-[#56423D] hover:bg-[#F5F3F0] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-3.5">
        {/* ===================================================== */}
        {/* TAB 1: PROPERTIES INSPECTOR                           */}
        {/* ===================================================== */}
        {tab === "props" && (
          <div className="space-y-4">
            {/* Multi-Selection State */}
            {multiSelectedKeys.length > 1 ? (
              <div className="space-y-3 rounded-2xl border border-[#DDC0BA]/70 bg-[#FAF8F5] p-3.5">
                <p className="text-xs font-semibold text-[#9D3D26]">
                  Đang chọn nhóm {multiSelectedKeys.length} đối tượng
                </p>
                <p className="text-[11px] leading-relaxed text-[#56423D]">
                  Kéo bất kỳ thẻ nào đang được chọn để di chuyển cả nhóm cùng lúc.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectKey(null)}
                    className="flex-1 rounded-full border border-[#DDC0BA] bg-white py-1.5 text-[11px] font-medium text-[#1B1C1A] hover:bg-[#F5F3F0] cursor-pointer"
                  >
                    Bỏ chọn
                  </button>
                  <button
                    type="button"
                    onClick={onDeleteMultiSelected}
                    className="flex-1 rounded-full bg-[#BA1A1A] py-1.5 text-[11px] font-medium text-white hover:opacity-90 cursor-pointer"
                  >
                    Xóa nhóm
                  </button>
                </div>
              </div>
            ) : selectedPhoto ? (
              /* SELECTED PHOTO / GIF / VIDEO INSPECTOR */
              (() => {
                const meta = getPhotoMeta(selectedPhoto.id);
                const frame = normalizeFrame(selectedPhoto.frameStyle);
                const filmOverlay = (meta?.filmOverlay as FilmOverlayId) || "none";
                const aspect = (meta?.aspectRatio as StudioPhotoAspect) || "auto";
                const cardWidth = meta?.width || 300;
                const opacity = meta?.opacity ?? 1;
                const isLocked = Boolean(meta?.locked);
                const isFlipped = Boolean(meta?.flipX);
                const hasShadow = meta?.shadow !== false;

                return (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B1C1A]">
                        <Film className="h-3.5 w-3.5 text-[#9D3D26]" />
                        Ảnh / Media đang chọn
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeletePhoto(selectedPhoto)}
                        className="rounded-full p-1 text-[#BA1A1A] hover:bg-[#FFDAD6]/60 cursor-pointer"
                        title="Xóa ảnh"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* 8 Frames */}
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Kiểu khung Scrapbook
                      </p>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                          gap: "6px",
                        }}
                      >
                        {FRAME_OPTIONS.map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => onSetPhotoFrame(selectedPhoto, f.id)}
                            className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                              frame === f.id
                                ? "border-[#9D3D26] bg-[#9D3D26] text-white"
                                : "border-[#DDC0BA]/70 bg-[#FAF8F5] text-[#1B1C1A] hover:border-[#9D3D26]"
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 7 Film Overlays */}
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Lớp phủ màu phim
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {FILM_OVERLAYS.map((ov) => (
                          <button
                            key={ov.id}
                            type="button"
                            onClick={() =>
                              upsertPhotoMeta(selectedPhoto.id, { filmOverlay: ov.id })
                            }
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium transition cursor-pointer ${
                              filmOverlay === ov.id
                                ? "border-[#9D3D26] bg-[#FADCD5]/70 text-[#9D3D26]"
                                : "border-[#DDC0BA]/70 bg-white text-[#56423D] hover:bg-[#FAF8F5]"
                            }`}
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-black/10"
                              style={{ background: ov.swatch }}
                            />
                            <span>{ov.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Aspect Ratio */}
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Dáng khung ảnh
                      </p>
                      <div className="flex gap-1">
                        {ASPECT_OPTIONS.map((a) => (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() =>
                              upsertPhotoMeta(selectedPhoto.id, { aspectRatio: a.id })
                            }
                            className={`flex-1 rounded-full py-1 text-[10px] font-medium transition cursor-pointer ${
                              aspect === a.id
                                ? "bg-[#1B1C1A] text-white"
                                : "bg-[#F5F3F0] text-[#56423D] hover:bg-[#EAE8E5]"
                            }`}
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Friendly Size */}
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Kích cỡ nhanh
                      </p>
                      <div className="flex gap-1">
                        {SIZE_OPTIONS.map((sz) => (
                          <button
                            key={sz.label}
                            type="button"
                            onClick={() =>
                              upsertPhotoMeta(selectedPhoto.id, { width: sz.width })
                            }
                            className={`flex-1 rounded-full py-1 text-[10px] font-medium transition cursor-pointer ${
                              Math.abs(cardWidth - sz.width) < 35
                                ? "bg-[#9D3D26] text-white"
                                : "bg-[#F5F3F0] text-[#56423D] hover:bg-[#EAE8E5]"
                            }`}
                          >
                            {sz.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Opacity Slider (No numbers, pure visual!) */}
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        <span>Độ trong suốt (Opacity)</span>
                        <span>{opacity < 0.5 ? "Mờ nhẹ" : opacity < 0.9 ? "Vừa" : "Rõ nét"}</span>
                      </div>
                      <input
                        type="range"
                        min={0.2}
                        max={1}
                        step={0.05}
                        value={opacity}
                        onChange={(e) =>
                          upsertPhotoMeta(selectedPhoto.id, {
                            opacity: Number(e.target.value),
                          })
                        }
                        className="w-full accent-[#9D3D26]"
                      />
                    </div>

                    {/* Quick Actions */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "6px",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          upsertPhotoMeta(selectedPhoto.id, { flipX: !isFlipped })
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DDC0BA] bg-[#FAF8F5] py-1.5 text-[11px] font-medium hover:bg-[#F5F3F0] cursor-pointer"
                      >
                        <FlipHorizontal2 className="h-3.5 w-3.5" />
                        <span>Lật ngang</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          upsertPhotoMeta(selectedPhoto.id, { shadow: !hasShadow })
                        }
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-1.5 text-[11px] font-medium cursor-pointer ${
                          hasShadow
                            ? "border-[#9D3D26]/40 bg-[#FADCD5]/40 text-[#9D3D26]"
                            : "border-[#DDC0BA] bg-[#FAF8F5] text-[#56423D]"
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Đổ bóng</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          upsertPhotoMeta(selectedPhoto.id, { locked: !isLocked })
                        }
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-1.5 text-[11px] font-medium cursor-pointer ${
                          isLocked
                            ? "border-amber-500 bg-amber-50 text-amber-800"
                            : "border-[#DDC0BA] bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        {isLocked ? (
                          <Lock className="h-3.5 w-3.5" />
                        ) : (
                          <Unlock className="h-3.5 w-3.5" />
                        )}
                        <span>{isLocked ? "Đã khóa" : "Khóa lớp"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onPinPhotoGps(selectedPhoto)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DDC0BA] bg-[#FAF8F5] py-1.5 text-[11px] font-medium hover:bg-[#F5F3F0] cursor-pointer"
                      >
                        <MapPinPlus className="h-3.5 w-3.5 text-[#9D3D26]" />
                        <span>Ghim GPS</span>
                      </button>
                    </div>
                  </>
                );
              })()
            ) : selectedItem ? (
              /* SELECTED TEXT / NOTE / STICKER / PIN INSPECTOR */
              <>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B1C1A]">
                    {selectedItem.type === "text" && <Type className="h-3.5 w-3.5 text-[#9D3D26]" />}
                    {selectedItem.type === "note" && <StickyNote className="h-3.5 w-3.5 text-[#9D3D26]" />}
                    {selectedItem.type === "sticker" && <Sticker className="h-3.5 w-3.5 text-[#4C6544]" />}
                    {selectedItem.type === "pin" && <MapPin className="h-3.5 w-3.5 text-[#9D3D26]" />}
                    {selectedItem.type === "text"
                      ? "Chữ tự do"
                      : selectedItem.type === "note"
                        ? "Mảnh nhật ký"
                        : selectedItem.type === "pin"
                          ? "Thẻ địa điểm"
                          : "Sticker"}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onDuplicateItem(selectedItem)}
                      title="Nhân bản"
                      className="rounded-full p-1 text-[#56423D] hover:bg-[#F5F3F0] cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteItem(selectedItem.id)}
                      title="Xóa"
                      className="rounded-full p-1 text-[#BA1A1A] hover:bg-[#FFDAD6]/60 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Free Text Specific Controls */}
                {selectedItem.type === "text" && (
                  <>
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Kiểu chữ
                      </p>
                      <div className="flex gap-1">
                        {[
                          { id: "serif" as const, label: "Tạp chí" },
                          { id: "sans" as const, label: "Hiện đại" },
                          { id: "mono" as const, label: "Đánh máy" },
                        ].map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() =>
                              onUpdateItem(selectedItem.id, { fontFamily: f.id })
                            }
                            className={`flex-1 rounded-full py-1 text-[10px] font-medium cursor-pointer ${
                              (selectedItem.fontFamily || "serif") === f.id
                                ? "bg-[#9D3D26] text-white"
                                : "bg-[#F5F3F0] text-[#56423D]"
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Cỡ chữ & Căn lề
                      </p>
                      <div className="mb-2 flex gap-1">
                        {[
                          { id: "sm" as const, label: "Nhỏ" },
                          { id: "md" as const, label: "Vừa" },
                          { id: "lg" as const, label: "Lớn" },
                          { id: "xl" as const, label: "Tiêu đề" },
                        ].map((sz) => (
                          <button
                            key={sz.id}
                            type="button"
                            onClick={() =>
                              onUpdateItem(selectedItem.id, { fontSize: sz.id })
                            }
                            className={`flex-1 rounded-full py-1 text-[10px] font-medium cursor-pointer ${
                              (selectedItem.fontSize || "lg") === sz.id
                                ? "bg-[#1B1C1A] text-white"
                                : "bg-[#F5F3F0] text-[#56423D]"
                            }`}
                          >
                            {sz.label}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-1">
                        {[
                          { id: "left" as const, Icon: AlignLeft },
                          { id: "center" as const, Icon: AlignCenter },
                          { id: "right" as const, Icon: AlignRight },
                        ].map(({ id, Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() =>
                              onUpdateItem(selectedItem.id, { textAlign: id })
                            }
                            className={`flex flex-1 items-center justify-center rounded-lg py-1.5 cursor-pointer ${
                              (selectedItem.textAlign || "left") === id
                                ? "bg-[#FADCD5] text-[#9D3D26]"
                                : "bg-[#F5F3F0] text-[#56423D]"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Màu chữ
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {TEXT_COLORS.map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            onClick={() =>
                              onUpdateItem(selectedItem.id, { color: hex })
                            }
                            style={{ backgroundColor: hex }}
                            className={`h-6 w-6 rounded-full border cursor-pointer ${
                              (selectedItem.color || "#1B1C1A") === hex
                                ? "scale-110 border-[#9D3D26] ring-2 ring-[#9D3D26]/30"
                                : "border-[#DDC0BA]"
                            }`}
                          />
                        ))}
                        <label
                          title="Chọn màu tùy ý"
                          className="relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#DDC0BA] text-[10px] font-bold"
                          style={{
                            background:
                              "conic-gradient(#EF4444, #F59E0B, #10B981, #3B82F6, #A855F7, #EF4444)",
                          }}
                        >
                          <input
                            type="color"
                            value={selectedItem.color || "#1B1C1A"}
                            onChange={(e) =>
                              onUpdateItem(selectedItem.id, { color: e.target.value })
                            }
                            className="absolute inset-0 cursor-pointer opacity-0"
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Kiểu nền chữ
                      </p>
                      <div className="flex gap-1">
                        {[
                          { id: "none" as const, label: "Trong suốt" },
                          { id: "cream" as const, label: "Kem" },
                          { id: "tape" as const, label: "Băng keo" },
                          { id: "dark" as const, label: "Nền tối" },
                        ].map((bg) => (
                          <button
                            key={bg.id}
                            type="button"
                            onClick={() =>
                              onUpdateItem(selectedItem.id, { textBg: bg.id })
                            }
                            className={`flex-1 rounded-full py-1 text-[10px] font-medium cursor-pointer ${
                              (selectedItem.textBg || "none") === bg.id
                                ? "bg-[#9D3D26] text-white"
                                : "bg-[#F5F3F0] text-[#56423D]"
                            }`}
                          >
                            {bg.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Note Paper Controls */}
                {selectedItem.type === "note" && (
                  <>
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Màu giấy ghi chú
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {NOTE_STYLES.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            title={st.label}
                            onClick={() =>
                              onUpdateItem(selectedItem.id, { noteStyle: st.id })
                            }
                            style={{ backgroundColor: st.swatch }}
                            className={`h-7 w-7 rounded-full border cursor-pointer ${
                              (selectedItem.noteStyle || "lined") === st.id
                                ? "scale-110 border-[#9D3D26] ring-2 ring-[#9D3D26]/30"
                                : "border-[#DDC0BA]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                        Cỡ chữ
                      </p>
                      <div className="flex gap-1">
                        {[
                          { id: "sm" as const, label: "Nhỏ" },
                          { id: "md" as const, label: "Vừa" },
                          { id: "lg" as const, label: "Lớn" },
                        ].map((sz) => (
                          <button
                            key={sz.id}
                            type="button"
                            onClick={() =>
                              onUpdateItem(selectedItem.id, { fontSize: sz.id })
                            }
                            className={`flex-1 rounded-full py-1 text-[11px] font-medium cursor-pointer ${
                              (selectedItem.fontSize || "md") === sz.id
                                ? "bg-[#9D3D26] text-white"
                                : "bg-[#F5F3F0] text-[#56423D]"
                            }`}
                          >
                            {sz.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Common Opacity & Lock */}
                <div>
                  <div className="mb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                    <span>Độ trong suốt (Opacity)</span>
                    <span>
                      {(selectedItem.opacity ?? 1) < 0.5
                        ? "Mờ nhẹ"
                        : (selectedItem.opacity ?? 1) < 0.9
                          ? "Vừa"
                          : "Rõ nét"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={1}
                    step={0.05}
                    value={selectedItem.opacity ?? 1}
                    onChange={(e) =>
                      onUpdateItem(selectedItem.id, {
                        opacity: Number(e.target.value),
                      })
                    }
                    className="w-full accent-[#9D3D26]"
                  />
                </div>

                <div className="flex gap-2">
                  {selectedItem.type === "sticker" && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateItem(selectedItem.id, { flipX: !selectedItem.flipX })
                      }
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DDC0BA] bg-[#FAF8F5] py-1.5 text-[11px] font-medium hover:bg-[#F5F3F0] cursor-pointer"
                    >
                      <FlipHorizontal2 className="h-3.5 w-3.5" />
                      <span>Lật ngang</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateItem(selectedItem.id, { locked: !selectedItem.locked })
                    }
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-1.5 text-[11px] font-medium cursor-pointer ${
                      selectedItem.locked
                        ? "border-amber-500 bg-amber-50 text-amber-800"
                        : "border-[#DDC0BA] bg-[#FAF8F5] text-[#1B1C1A]"
                    }`}
                  >
                    {selectedItem.locked ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      <Unlock className="h-3.5 w-3.5" />
                    )}
                    <span>{selectedItem.locked ? "Đã khóa" : "Khóa lớp"}</span>
                  </button>
                </div>
              </>
            ) : (
              /* CANVAS SETTINGS WHEN NOTHING SELECTED */
              <>
                <p className="text-xs font-semibold text-[#1B1C1A]">
                  Cài đặt Bàn giấy Studio
                </p>

                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                    Màu giấy nền
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {PAPER_SWATCHES.map((sw) => (
                      <button
                        key={sw.hex}
                        type="button"
                        title={sw.label}
                        onClick={() => onChangePaperColor(sw.hex)}
                        style={{ backgroundColor: sw.hex }}
                        className={`h-7 w-7 rounded-full border cursor-pointer ${
                          paperColor.toLowerCase() === sw.hex.toLowerCase()
                            ? "scale-110 border-[#9D3D26] ring-2 ring-[#9D3D26]/30"
                            : "border-[#DDC0BA]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                    Chất liệu bề mặt
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: "6px",
                    }}
                  >
                    {[
                      { id: "dots" as const, label: "Chấm bi" },
                      { id: "smooth" as const, label: "Giấy trơn" },
                      { id: "lined" as const, label: "Kẻ dòng" },
                      { id: "kraft" as const, label: "Giấy Kraft" },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onChangePaperTexture(t.id)}
                        className={`rounded-lg border py-1.5 text-[11px] font-medium cursor-pointer ${
                          paperTexture === t.id
                            ? "border-[#9D3D26] bg-[#9D3D26] text-white"
                            : "border-[#DDC0BA]/70 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A726C]">
                    Màu mực chủ đạo
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {INK_SWATCHES.map((sw) => (
                      <button
                        key={sw.hex}
                        type="button"
                        title={sw.label}
                        onClick={() => onChangeInkColor(sw.hex)}
                        style={{ backgroundColor: sw.hex }}
                        className={`h-7 w-7 rounded-full border cursor-pointer ${
                          inkColor.toLowerCase() === sw.hex.toLowerCase()
                            ? "scale-110 border-white ring-2 ring-[#9D3D26]"
                            : "border-[#DDC0BA]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-t border-[#EAE8E5] pt-3">
                  <button
                    type="button"
                    onClick={onToggleSmartGuides}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-[11px] font-medium cursor-pointer ${
                      smartGuides
                        ? "border-[#9D3D26]/50 bg-[#FADCD5]/40 text-[#9D3D26]"
                        : "border-[#DDC0BA]/70 bg-[#FAF8F5] text-[#56423D]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Magnet className="h-3.5 w-3.5" />
                      Đường gióng thông minh
                    </span>
                    <span>{smartGuides ? "Bật" : "Tắt"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onToggleSnapToGrid}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-[11px] font-medium cursor-pointer ${
                      snapToGrid
                        ? "border-[#9D3D26]/50 bg-[#FADCD5]/40 text-[#9D3D26]"
                        : "border-[#DDC0BA]/70 bg-[#FAF8F5] text-[#56423D]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Grid3X3 className="h-3.5 w-3.5" />
                      Hít thẳng theo lưới
                    </span>
                    <span>{snapToGrid ? "Bật" : "Tắt"}</span>
                  </button>
                </div>

                <div className="rounded-xl bg-[#FAF8F5] p-2.5 text-[11px] leading-relaxed text-[#56423D]">
                  <p className="font-semibold text-[#1B1C1A]">Mẹo thao tác nhanh:</p>
                  <p>• Giữ <strong>Space + Kéo</strong> để trượt bàn giấy</p>
                  <p>• <strong>Kéo khoanh</strong> nền trống để chọn nhiều thẻ</p>
                  <p>• Phím tắt: <strong>V</strong> Chọn · <strong>H</strong> Kéo · <strong>B</strong> Bút · <strong>E</strong> Tẩy · <strong>T</strong> Chữ</p>
                </div>
              </>
            )}
          </div>
        )}

        {/* ===================================================== */}
        {/* TAB 2: PHOTOSHOP-STYLE LAYERS PANEL                   */}
        {/* ===================================================== */}
        {tab === "layers" && (
          <div className="space-y-1.5">
            {/* Dedicated Doodle Layer */}
            {doodleCount > 0 && (
              <div className="flex items-center gap-2 rounded-xl border border-[#DDC0BA]/70 bg-[#FAF8F5] px-2.5 py-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#9D3D26]/10 text-[#9D3D26]">
                  <PenTool className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-[#1B1C1A]">
                    Lớp nét vẽ tay
                  </p>
                  <p className="text-[10px] text-[#56423D]">{doodleCount} nét vẽ</p>
                </div>
                <button
                  type="button"
                  onClick={onToggleDoodlesHidden}
                  title={doodlesHidden ? "Hiện nét vẽ" : "Ẩn nét vẽ"}
                  className="rounded p-1 text-[#56423D] hover:bg-white cursor-pointer"
                >
                  {doodlesHidden ? (
                    <EyeOff className="h-3.5 w-3.5 text-[#8A726C]" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClearDoodles}
                  title="Xóa hết nét vẽ"
                  className="rounded p-1 text-[#BA1A1A] hover:bg-white cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {layers.length === 0 ? (
              <p className="py-8 text-center text-xs text-[#8A726C]">
                Chưa có lớp nào trên bàn giấy.
              </p>
            ) : (
              layers.map((layer) => {
                const active =
                  selectedKey === layer.key || multiSelectedKeys.includes(layer.key);
                return (
                  <div
                    key={layer.key}
                    onClick={() => onSelectKey(layer.key)}
                    className={`flex items-center gap-2 rounded-xl border px-2 py-1.5 transition cursor-pointer ${
                      active
                        ? "border-[#9D3D26] bg-[#FADCD5]/45"
                        : "border-transparent bg-[#FAF8F5]/70 hover:border-[#DDC0BA] hover:bg-[#FAF8F5]"
                    } ${layer.hidden ? "opacity-50" : ""}`}
                  >
                    {/* Thumbnail / Icon */}
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#DDC0BA]/60 bg-white">
                      {layer.thumb && !isVideoUrl(layer.thumb) ? (
                        <img
                          src={layer.thumb}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : layer.kind === "photo" ? (
                        <ImageIcon className="h-3.5 w-3.5 text-[#9D3D26]" />
                      ) : layer.kind === "text" ? (
                        <Type className="h-3.5 w-3.5 text-[#1B1C1A]" />
                      ) : layer.kind === "note" ? (
                        <StickyNote className="h-3.5 w-3.5 text-[#9D3D26]" />
                      ) : layer.kind === "pin" ? (
                        <MapPin className="h-3.5 w-3.5 text-[#9D3D26]" />
                      ) : (
                        <Sticker className="h-3.5 w-3.5 text-[#4C6544]" />
                      )}
                    </div>

                    <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-[#1B1C1A]">
                      {layer.label}
                    </span>

                    {/* Layer Controls: Up, Down, Eye, Lock */}
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-0.5"
                    >
                      <button
                        type="button"
                        title="Đưa lớp lên trên"
                        onClick={() => {
                          if (layer.kind === "photo" && "photo" in layer) {
                            onBringPhotoFront(layer.photo);
                          } else if ("item" in layer) {
                            onUpdateItem(layer.id, { zIndex: maxZ + 1 });
                          }
                        }}
                        className="rounded p-1 text-[#56423D] hover:bg-white cursor-pointer"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        title="Đẩy lớp xuống dưới"
                        onClick={() => {
                          if (layer.kind === "photo" && "photo" in layer) {
                            onSendPhotoBack(layer.photo);
                          } else if ("item" in layer) {
                            onUpdateItem(layer.id, {
                              zIndex: Math.max(1, layer.zIndex - 2),
                            });
                          }
                        }}
                        className="rounded p-1 text-[#56423D] hover:bg-white cursor-pointer"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        title={layer.hidden ? "Hiện lớp" : "Ẩn lớp"}
                        onClick={() => {
                          if (layer.kind === "photo") {
                            upsertPhotoMeta(layer.id, { hidden: !layer.hidden });
                          } else {
                            onUpdateItem(layer.id, { hidden: !layer.hidden });
                          }
                        }}
                        className="rounded p-1 text-[#56423D] hover:bg-white cursor-pointer"
                      >
                        {layer.hidden ? (
                          <EyeOff className="h-3 w-3 text-[#8A726C]" />
                        ) : (
                          <Eye className="h-3 w-3" />
                        )}
                      </button>
                      <button
                        type="button"
                        title={layer.locked ? "Mở khóa" : "Khóa lớp"}
                        onClick={() => {
                          if (layer.kind === "photo") {
                            upsertPhotoMeta(layer.id, { locked: !layer.locked });
                          } else {
                            onUpdateItem(layer.id, { locked: !layer.locked });
                          }
                        }}
                        className="rounded p-1 text-[#56423D] hover:bg-white cursor-pointer"
                      >
                        {layer.locked ? (
                          <Lock className="h-3 w-3 text-amber-600" />
                        ) : (
                          <Unlock className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
