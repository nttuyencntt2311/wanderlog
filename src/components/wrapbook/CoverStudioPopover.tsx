"use client";

import React, { useState } from "react";
import { Check, Image as ImageIcon, LayoutGrid, Palette, X } from "lucide-react";
import type {
  OpenPhotoItem,
  PhotoFocalPos,
  WrapbookCoverConfig,
  WrapbookCoverFontId,
  WrapbookCoverLayoutId,
  WrapbookCoverTextureId,
} from "@/lib/open-scrapbook-types";

interface CoverStudioPopoverProps {
  cover: WrapbookCoverConfig;
  tripTitle: string;
  photos: OpenPhotoItem[];
  accentHex: string;
  swatches: Array<{ id: string; name: string; hex: string }>;
  onChangeCover: (next: WrapbookCoverConfig) => void;
  onClose: () => void;
}

interface StudioCoverPreset {
  id: WrapbookCoverLayoutId;
  num: string;
  name: string;
  sub: string;
  presetColor: string;
  presetFoil: string;
  presetTexture: WrapbookCoverTextureId;
  presetFont: WrapbookCoverFontId;
}

const STUDIO_ARCHETYPES: StudioCoverPreset[] = [
  {
    id: "swiss",
    num: "01",
    name: "Swiss Grid",
    sub: "Hải đồ · Cột ảnh",
    presetColor: "#EAE5DC",
    presetFoil: "#152028",
    presetTexture: "paper",
    presetFont: "sans",
  },
  {
    id: "quarter-cloth",
    num: "02",
    name: "Gáy vải Nhật",
    sub: "Gáy 18% · Dập lõm",
    presetColor: "#F4F0E8",
    presetFoil: "#2A2D30",
    presetTexture: "paper",
    presetFont: "serif",
  },
  {
    id: "crop-editorial",
    num: "03",
    name: "Tạp chí Đại",
    sub: "Chữ tràn · Ảnh góc",
    presetColor: "#162B2B",
    presetFoil: "#F6F2E9",
    presetTexture: "clean",
    presetFont: "serif",
  },
  {
    id: "specimen",
    num: "04",
    name: "Hồ sơ Lưu trữ",
    sub: "Khung 3 ngăn · Triện",
    presetColor: "#173B5E",
    presetFoil: "#F3EFE6",
    presetTexture: "paper",
    presetFont: "serif",
  },
  {
    id: "brutalist",
    num: "05",
    name: "Chân trời 38/62",
    sub: "Cắt ngang · Tràn mép",
    presetColor: "#111111",
    presetFoil: "#FFFFFF",
    presetTexture: "clean",
    presetFont: "sans",
  },
  {
    id: "monolith",
    num: "06",
    name: "Dập nổi Vòm",
    sub: "Thủ công không ảnh",
    presetColor: "#C7BEB0",
    presetFoil: "#2B231D",
    presetTexture: "linen",
    presetFont: "editorial",
  },
];

const CLASSIC_LAYOUTS: Array<{
  id: WrapbookCoverLayoutId;
  name: string;
  sub: string;
}> = [
  { id: "classic", name: "Cổ điển", sub: "Khung giữa" },
  { id: "fullbleed", name: "Tràn viền", sub: "Ảnh phủ bìa" },
  { id: "arch", name: "Khung vòm", sub: "Vòm Kinfolk" },
  { id: "editorial", name: "Tạp chí", sub: "Chữ trên" },
  { id: "minimal", name: "Ép kim", sub: "Không ảnh" },
  { id: "polaroid", name: "Polaroid", sub: "Băng keo" },
];

const COVER_TEXTURES: Array<{ id: WrapbookCoverTextureId; name: string }> = [
  { id: "paper", name: "Giấy cotton" },
  { id: "linen", name: "Vải lanh" },
  { id: "leather", name: "Da lì" },
  { id: "clean", name: "Phẳng mờ" },
];

const COVER_FONTS: Array<{ id: WrapbookCoverFontId; name: string }> = [
  { id: "serif", name: "Cổ điển" },
  { id: "editorial", name: "Nghiêng" },
  { id: "sans", name: "Hiện đại" },
  { id: "mono", name: "Máy chữ" },
];

const FOIL_PRESETS = [
  { name: "Tự động", hex: "" },
  { name: "Mực đen", hex: "#152028" },
  { name: "Kem sáng", hex: "#F6F2E9" },
  { name: "Vàng đồng", hex: "#E4C997" },
  { name: "Đỏ san hô", hex: "#C8442C" },
  { name: "Nâu trầm", hex: "#2B231D" },
];

/** Visual mini-cover preview thumbnail for each of the 6 Stitch archetypes */
function MiniArchetypeThumb({
  id,
  previewImg,
}: {
  id: WrapbookCoverLayoutId;
  previewImg: string | null;
}) {
  if (id === "swiss") {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE5DC] p-2 text-[#152028] shadow-inner">
        <div className="absolute inset-y-0 left-[6%] w-[1px] bg-black/15" />
        <div className="text-[7px] font-extrabold leading-none tracking-tight">KYOTO<br />2026</div>
        <div className="absolute right-2 top-[34%] h-[42%] w-[44%] overflow-hidden bg-[#C7C0B3]">
          {previewImg && <img src={previewImg} alt="" className="h-full w-full object-cover" />}
        </div>
        <span className="absolute right-[50%] top-[33%] h-1.5 w-1.5 rounded-full bg-[#C8442C]" />
        <div className="absolute bottom-1.5 left-2 text-[10px] font-light leading-none">2026</div>
      </div>
    );
  }
  if (id === "quarter-cloth") {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4F0E8] text-[#2A2D30] shadow-inner">
        <div className="absolute inset-y-0 left-0 w-[19%] bg-[#1D3247]" />
        <div className="absolute top-2.5 right-2 text-[5.5px] font-medium tracking-[0.2em] uppercase">
          OUR SUNDAY
        </div>
        <div className="absolute right-2 bottom-2.5 h-[30%] w-[52%] overflow-hidden bg-[#DCD6CA] p-[1.5px] shadow-inner">
          {previewImg && <img src={previewImg} alt="" className="h-full w-full object-cover" />}
        </div>
      </div>
    );
  }
  if (id === "crop-editorial") {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#162B2B] text-[#F6F2E9] shadow-inner">
        <div className="px-1.5 pt-1 font-headline text-[16px] leading-[0.82] tracking-tight">
          <div>SALT</div>
          <div className="text-right">&amp; SUN</div>
        </div>
        <div className="absolute right-0 bottom-0 h-[44%] w-[58%] overflow-hidden bg-black/30">
          {previewImg && <img src={previewImg} alt="" className="h-full w-full object-cover" />}
        </div>
        <div className="absolute left-1.5 bottom-1.5 h-[2px] w-4 bg-[#E4C997]" />
      </div>
    );
  }
  if (id === "specimen") {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#173B5E] p-1.5 text-[#F3EFE6] shadow-inner">
        <div className="grid h-full w-full border border-[#F3EFE6]/60" style={{ gridTemplateRows: "16% 68% 16%" }}>
          <div className="flex items-center px-1 text-[4.5px] tracking-widest border-b border-[#F3EFE6]/45">
            ARCHIVE
          </div>
          <div className="p-1 overflow-hidden">
            <div className="h-full w-full overflow-hidden bg-black/25">
              {previewImg && <img src={previewImg} alt="" className="h-full w-full object-cover" />}
            </div>
          </div>
          <div className="grid grid-cols-3 border-t border-[#F3EFE6]/45" />
        </div>
      </div>
    );
  }
  if (id === "brutalist") {
    return (
      <div className="relative flex aspect-[3/4] w-full flex-col overflow-hidden bg-[#111111] text-white shadow-inner">
        <div className="flex h-[38%] flex-col justify-end px-1.5 pb-1">
          <div className="font-sans text-[12px] font-black leading-[0.85] tracking-tight">VOL 01</div>
        </div>
        <div className="h-[2px] w-full bg-[#D9532F]" />
        <div className="flex-1 overflow-hidden bg-neutral-700">
          {previewImg && <img src={previewImg} alt="" className="h-full w-full object-cover" />}
        </div>
      </div>
    );
  }
  // monolith
  return (
    <div className="relative flex aspect-[3/4] w-full flex-col items-center justify-between overflow-hidden bg-[#C7BEB0] py-2.5 px-2 text-[#2B231D] shadow-inner">
      <div className="font-editorial italic text-[6px] tracking-wider uppercase">NOTES</div>
      <svg viewBox="0 0 60 80" fill="none" className="h-[56%] w-auto opacity-60">
        <path d="M10 75 V32 A20 20 0 0 1 50 32 V75" stroke="#8C8274" strokeWidth="1.8" />
        <path d="M30 74 V22" stroke="#8C8274" strokeWidth="1.5" />
      </svg>
      <div className="h-[1px] w-4 bg-[#B69664]" />
    </div>
  );
}

export function CoverStudioPopover({
  cover,
  tripTitle,
  photos,
  accentHex,
  swatches,
  onChangeCover,
  onClose,
}: CoverStudioPopoverProps) {
  const [tab, setTab] = useState<"templates" | "style" | "photo">("templates");
  const activeLayout = cover.layout || "swiss";
  const activeTexture = cover.texture || "paper";
  const activeFont = cover.fontStyle || "serif";
  const activeFocal: PhotoFocalPos = cover.photoFocal || "center";
  const previewThumbUrl =
    (cover.coverPhotoId && photos.find((p) => p.photoId === cover.coverPhotoId)?.imageUrl) ||
    photos[0]?.imageUrl ||
    null;

  const isClassic = CLASSIC_LAYOUTS.some((l) => l.id === activeLayout);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/98 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-black/8 px-4 py-3">
        <div>
          <span
            className="block font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: accentHex }}
          >
            Thiết kế Bìa sổ
          </span>
          <span className="text-[11px] text-[#6D5D53]">
            Xem trước trực tiếp bên trái
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1.5 text-[#56423D] hover:bg-black/5 cursor-pointer"
          title="Đóng"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Clean 3-Tab Switcher */}
      <div className="grid shrink-0 grid-cols-3 gap-1 border-b border-black/8 bg-[#FAF8F5] p-1.5">
        {[
          { id: "templates" as const, label: "Mẫu bìa", icon: LayoutGrid },
          { id: "style" as const, label: "Màu & Chữ", icon: Palette },
          { id: "photo" as const, label: `Ảnh (${photos.length})`, icon: ImageIcon },
        ].map((item) => {
          const Icon = item.icon;
          const act = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                act
                  ? "bg-white text-[#1B1C1A] shadow-xs"
                  : "text-[#6D5D53] hover:text-[#1B1C1A]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" style={act ? { color: accentHex } : undefined} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scrollable Tab Body */}
      <div className="flex-1 overflow-y-auto p-3.5">
        {/* TAB 1: VISUAL COVER GALLERY */}
        {tab === "templates" && (
          <div className="space-y-4">
            <div>
              <span className="mb-2 block font-mono-meta text-[9.5px] font-semibold uppercase tracking-wider text-[#56423D]">
                Bộ sưu tập Artbook (6 mẫu chuẩn in)
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {STUDIO_ARCHETYPES.map((arch) => {
                  const act = activeLayout === arch.id;
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      onClick={() =>
                        onChangeCover({
                          ...cover,
                          layout: arch.id,
                          color: arch.presetColor,
                          foilColor: arch.presetFoil,
                          texture: arch.presetTexture,
                          fontStyle: arch.presetFont,
                          showRibbon: false,
                        })
                      }
                      style={act ? { borderColor: accentHex } : undefined}
                      className={`group flex flex-col overflow-hidden rounded-xl border p-1.5 text-left transition cursor-pointer ${
                        act
                          ? "bg-[#FAF8F5] ring-2 ring-[#9D3D26]/20"
                          : "border-black/10 bg-white hover:border-black/30"
                      }`}
                    >
                      <MiniArchetypeThumb id={arch.id} previewImg={previewThumbUrl} />
                      <div className="mt-1.5 px-0.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-semibold text-[#1B1C1A] truncate">
                            {arch.num} · {arch.name}
                          </span>
                          {act && <Check className="h-3 w-3 shrink-0" style={{ color: accentHex }} />}
                        </div>
                        <div className="text-[9.5px] text-[#7A6B62] truncate">{arch.sub}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-black/8 pt-3">
              <span className="mb-2 block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                Mẫu cơ bản khác
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {CLASSIC_LAYOUTS.map((l) => {
                  const act = activeLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => onChangeCover({ ...cover, layout: l.id })}
                      style={
                        act
                          ? { borderColor: accentHex, backgroundColor: `${accentHex}12` }
                          : undefined
                      }
                      className={`rounded-lg border px-2 py-1.5 text-left transition cursor-pointer ${
                        act
                          ? "text-[#1B1C1A]"
                          : "border-black/10 bg-[#FAF8F5] text-[#56423D] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11px] font-semibold leading-tight truncate">{l.name}</div>
                      <div className="text-[9px] text-[#7A6B62] truncate">{l.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COLORS, TEXTURES & TYPOGRAPHY */}
        {tab === "style" && (
          <div className="space-y-4">
            {/* Editable Texts */}
            <div className="space-y-2.5">
              <div>
                <label className="mb-1 block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Tiêu đề trên bìa
                </label>
                <input
                  type="text"
                  value={cover.customTitle ?? ""}
                  onChange={(e) => onChangeCover({ ...cover, customTitle: e.target.value })}
                  placeholder={tripTitle}
                  className="w-full rounded-xl border border-black/12 bg-[#FAF8F5] px-3 py-2 text-[12.5px] text-[#1B1C1A] focus:border-[#9D3D26] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Dòng phụ đề bìa
                </label>
                <input
                  type="text"
                  value={cover.subtitle || ""}
                  onChange={(e) => onChangeCover({ ...cover, subtitle: e.target.value })}
                  placeholder="Ví dụ: Nhật ký hành trình & tọa độ"
                  className="w-full rounded-xl border border-black/12 bg-[#FAF8F5] px-3 py-2 text-[12.5px] text-[#1B1C1A] focus:border-[#9D3D26] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Nhãn ấn bản / góc trên
                </label>
                <input
                  type="text"
                  value={cover.badgeText !== undefined ? cover.badgeText : "WANDERLOG EDITION"}
                  onChange={(e) => onChangeCover({ ...cover, badgeText: e.target.value })}
                  placeholder="WANDERLOG EDITION"
                  className="w-full rounded-xl border border-black/12 bg-[#FAF8F5] px-3 py-2 text-[12px] text-[#1B1C1A] focus:border-[#9D3D26] focus:outline-none"
                />
              </div>
            </div>

            {/* Cover Color */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Màu nền bìa cứng
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#56423D] cursor-pointer">
                  <span>Tự chọn</span>
                  <input
                    type="color"
                    value={cover.color || "#EAE5DC"}
                    onChange={(e) => onChangeCover({ ...cover, color: e.target.value })}
                    className="h-5 w-5 cursor-pointer rounded-full border border-black/15 bg-transparent p-0"
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "limestone", name: "Đá vôi", hex: "#EAE5DC" },
                  { id: "ivory", name: "Giấy ngà", hex: "#F4F0E8" },
                  { id: "forest", name: "Xanh rêu", hex: "#162B2B" },
                  { id: "prussian", name: "Lam Phổ", hex: "#173B5E" },
                  { id: "carbon", name: "Đen lì", hex: "#111111" },
                  { id: "clay", name: "Đất sét", hex: "#C7BEB0" },
                  ...swatches,
                ].map((sw) => {
                  const isAct = (cover.color || "").toLowerCase() === sw.hex.toLowerCase();
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => onChangeCover({ ...cover, color: sw.hex })}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition cursor-pointer ${
                        isAct
                          ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/30"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/20"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span>{sw.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Foil / Ink Color */}
            <div>
              <span className="mb-1.5 block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                Màu mực / Ép kim
              </span>
              <div className="flex flex-wrap gap-1.5">
                {FOIL_PRESETS.map((fp) => {
                  const act = (cover.foilColor || "").toLowerCase() === fp.hex.toLowerCase();
                  return (
                    <button
                      key={fp.name}
                      type="button"
                      onClick={() => onChangeCover({ ...cover, foilColor: fp.hex || undefined })}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition cursor-pointer ${
                        act
                          ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                          : "border-black/10 bg-[#FAF8F5] text-[#56423D] hover:border-black/25"
                      }`}
                    >
                      {fp.hex && (
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: fp.hex }}
                        />
                      )}
                      <span>{fp.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Texture & Font */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="mb-1.5 block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Chất liệu
                </span>
                <div className="grid grid-cols-2 gap-1">
                  {COVER_TEXTURES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onChangeCover({ ...cover, texture: t.id })}
                      className={`rounded-lg border px-1.5 py-1.5 text-[10.5px] font-medium cursor-pointer ${
                        activeTexture === t.id
                          ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                          : "border-black/10 bg-[#FAF8F5] text-[#56423D]"
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Kiểu chữ
                </span>
                <div className="grid grid-cols-2 gap-1">
                  {COVER_FONTS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onChangeCover({ ...cover, fontStyle: f.id })}
                      className={`rounded-lg border px-1.5 py-1.5 text-[10.5px] font-medium cursor-pointer ${
                        activeFont === f.id
                          ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                          : "border-black/10 bg-[#FAF8F5] text-[#56423D]"
                      }`}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {isClassic && (
              <label className="inline-flex items-center gap-2 text-[11.5px] font-medium text-[#56423D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={cover.showRibbon !== false}
                  onChange={(e) => onChangeCover({ ...cover, showRibbon: e.target.checked })}
                  className="h-3.5 w-3.5 rounded accent-[#9D3D26]"
                />
                <span>Hiện dải ruy-băng đánh dấu</span>
              </label>
            )}
          </div>
        )}

        {/* TAB 3: COVER PHOTO PICKER (Clean fixed-height 3-column grid — zero overlap!) */}
        {tab === "photo" && (
          <div className="space-y-3">
            {activeLayout === "monolith" || activeLayout === "minimal" ? (
              <div className="rounded-xl border border-black/10 bg-[#FAF8F5] p-3.5 text-[12px] text-[#56423D]">
                Mẫu bìa hiện tại là kiểu <strong>tối giản không ảnh</strong>. Bạn có thể chuyển sang mẫu có ảnh (như <strong>Swiss Grid</strong>, <strong>Gáy vải Nhật</strong> hoặc <strong>Chân trời 38/62</strong>) ở tab <strong>Mẫu bìa</strong>.
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Căn góc ảnh bìa
                  </span>
                  <div className="flex items-center gap-1">
                    {(["top", "center", "bottom"] as PhotoFocalPos[]).map((pos) => (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => onChangeCover({ ...cover, photoFocal: pos })}
                        className={`rounded-lg px-2 py-1 text-[10.5px] font-medium cursor-pointer ${
                          activeFocal === pos
                            ? "bg-[#1B1C1A] text-white"
                            : "bg-[#FAF8F5] text-[#6D5D53] hover:bg-black/5"
                        }`}
                      >
                        {pos === "top" ? "Trên" : pos === "bottom" ? "Dưới" : "Giữa"}
                      </button>
                    ))}
                    {cover.coverPhotoId && (
                      <button
                        type="button"
                        onClick={() => onChangeCover({ ...cover, coverPhotoId: null })}
                        className="ml-1 rounded-lg px-2 py-1 text-[10.5px] font-medium text-[#BA1A1A] hover:bg-[#BA1A1A]/10 cursor-pointer"
                      >
                        Bỏ ảnh
                      </button>
                    )}
                  </div>
                </div>

                {photos.length === 0 ? (
                  <div className="rounded-xl bg-[#FAF8F5] p-6 text-center text-[12px] text-[#6D5D53]">
                    Chưa có ảnh nào trong chuyến đi.
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {photos.map((ph) => {
                      const isAct = cover.coverPhotoId === ph.photoId;
                      return (
                        <button
                          key={ph.photoId}
                          type="button"
                          onClick={() => onChangeCover({ ...cover, coverPhotoId: ph.photoId })}
                          className={`relative h-24 w-full overflow-hidden rounded-xl border transition cursor-pointer ${
                            isAct
                              ? "border-[#9D3D26] ring-2 ring-[#9D3D26]/35"
                              : "border-black/10 hover:border-[#9D3D26]"
                          }`}
                        >
                          <img
                            src={ph.imageUrl}
                            alt={ph.caption || "Ảnh bìa"}
                            className="h-full w-full object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                          {isAct && (
                            <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#9D3D26] text-white shadow">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
