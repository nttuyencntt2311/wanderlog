"use client";

import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  LayoutTemplate,
  ImagePlus,
  Printer,
  CloudSun,
  Feather,
  Heart,
  MapPin,
  Plane,
  Compass,
  Play,
  HeartHandshake,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  BookOpen,
  Calendar,
  Crop,
  Film,
  Images,
  X,
  Check,
  Save,
  Pause,
  ChevronLeft,
  ChevronRight,
  Palette,
  Receipt,
  ArrowUp,
  ArrowDown,
  Copy,
  ChevronDown,
  RefreshCw,
} from "lucide-react";
import { BlurHashImage } from "./BlurHashImage";
import { renderSvgArt } from "./StickerStudio";
import type { OpenPhotoItem, PhotoFocalPos } from "@/lib/open-scrapbook-types";

export type EditorialTemplateId =
  | "kinfolk"
  | "cosmos"
  | "airmail"
  | "darkroom"
  | "gps-map"
  | "cafe-receipt"
  | "photobook"
  | "pantone"
  | "hobonichi"
  | "widescreen";

export interface EditorialTemplateMeta {
  id: EditorialTemplateId;
  number: string;
  name: string;
  styleTag: string;
  dark?: boolean;
  swatches: [string, string, string];
}

export const EDITORIAL_TEMPLATES: EditorialTemplateMeta[] = [
  {
    id: "kinfolk",
    number: "01",
    name: "Tạp chí Kinfolk",
    styleTag: "Bìa tạp chí hiện đại",
    swatches: ["#FAF8F5", "#1C1B1A", "#9D3D26"],
  },
  {
    id: "cosmos",
    number: "02",
    name: "Collage Hiện đại",
    styleTag: "Cắt dán tự do Cosmos",
    swatches: ["#FAF8F5", "#EADBC8", "#FFF6D6"],
  },
  {
    id: "airmail",
    number: "03",
    name: "Vé tàu & Bưu thiếp",
    styleTag: "Boarding Pass Airmail",
    swatches: ["#FFFFFF", "#9D3D26", "#355B9F"],
  },
  {
    id: "darkroom",
    number: "04",
    name: "Bàn soi phim Darkroom",
    styleTag: "Dải phim 35mm phòng tối",
    dark: true,
    swatches: ["#1C1B1A", "#FFB4A2", "#EADBC8"],
  },
  {
    id: "gps-map",
    number: "05",
    name: "Bản đồ GPS & Ghim tròn",
    styleTag: "Lộ trình chấm tọa độ",
    swatches: ["#F2F5F0", "#C2593F", "#FFF6D6"],
  },
  {
    id: "cafe-receipt",
    number: "06",
    name: "Góc cà phê & Hóa đơn",
    styleTag: "Phiếu thưởng thức nhiệt",
    swatches: ["#FAF8F5", "#EADBC8", "#9D3D26"],
  },
  {
    id: "photobook",
    number: "07",
    name: "Sách ảnh Swiss-Japanese",
    styleTag: "Trang đôi tối giản",
    swatches: ["#FFFFFF", "#FAF8F5", "#9D3D26"],
  },
  {
    id: "pantone",
    number: "08",
    name: "Moodboard Pantone",
    styleTag: "Bảng màu Are.na",
    swatches: ["#9D3D26", "#4C6544", "#355B9F"],
  },
  {
    id: "hobonichi",
    number: "09",
    name: "Sổ tay Hobonichi",
    styleTag: "Giấy ô ly dòng thời gian",
    swatches: ["#FFFDF9", "#355B9F", "#FFF6D6"],
  },
  {
    id: "widescreen",
    number: "10",
    name: "Điện ảnh Widescreen",
    styleTag: "Toàn cảnh & GPS HUD",
    swatches: ["#1C1B1A", "#FAF8F5", "#FFF6D6"],
  },
];

interface EditorialTemplatesViewProps {
  templateId: EditorialTemplateId;
  tripTitle: string;
  authorName: string;
  totalDistanceKm: number;
  photos: OpenPhotoItem[];
  canEdit: boolean;
  canGuestbook: boolean;
  uploadingPhoto: boolean;
  savingState?: "idle" | "saving" | "saved";
  onSaveNow?: () => void;
  onDeleteTripPhoto?: (photoId: string) => Promise<void>;
  templateTexts: Record<string, string>;
  templatePhotoMap?: Record<string, string>;
  templateFocalMap?: Record<string, PhotoFocalPos>;
  onChangeText: (key: string, value: string) => void;
  onChangeTemplatePhotoMap?: (next: Record<string, string>) => void;
  onChangeTemplateFocalMap?: (next: Record<string, PhotoFocalPos>) => void;
  onUpdatePhotoCaption?: (photoId: string, caption: string) => void;
  onCyclePhotoFilter?: (photoId: string) => void;
  onSwitchToWrapbook?: () => void;
  onExitToFreeform: () => void;
  onOpenTemplatePicker: () => void;
  onSelectTemplate?: (id: EditorialTemplateId) => void;
  onTriggerUpload: () => void;
  onStartTour: () => void;
  onOpenGuestbook: () => void;
}

interface JournalEntry {
  id: string;
  date: string;
  heading: string;
  body: string;
}

function parseJournalEntries(raw: string | undefined, tripTitle: string): JournalEntry[] {
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as JournalEntry[];
    } catch {
      // fall through
    }
  }
  const today = new Date().toLocaleDateString("vi-VN");
  return [
    {
      id: "entry_default_1",
      date: today,
      heading: `Ghi chép về ${tripTitle}`,
      body: "Nhấp vào đây để viết lại câu chuyện, cảm xúc hoặc những điều đáng nhớ nhất trong ngày hôm nay...",
    },
  ];
}

type ExtraBlockKind =
  | "asymmetric"
  | "timeline"
  | "postcard"
  | "pantone"
  | "milestone"
  | "chapter"
  | "trio"
  | "filmstrip"
  | "polaroid"
  | "panorama"
  | "foodspot"
  | "quote";

const TEMPLATE_NATIVE_BLOCKS: Record<EditorialTemplateId, ExtraBlockKind[]> = {
  kinfolk: ["asymmetric", "chapter", "quote"],
  cosmos: ["polaroid", "asymmetric", "quote"],
  airmail: ["postcard", "milestone", "quote"],
  darkroom: ["filmstrip", "panorama", "asymmetric"],
  "gps-map": ["milestone", "asymmetric", "postcard"],
  "cafe-receipt": ["foodspot", "polaroid", "timeline"],
  photobook: ["asymmetric", "pantone", "panorama"],
  pantone: ["pantone", "asymmetric", "quote"],
  hobonichi: ["timeline", "polaroid", "foodspot"],
  widescreen: ["panorama", "filmstrip", "asymmetric"],
};

const ALL_BLOCK_CATALOG: {
  kind: ExtraBlockKind;
  label: string;
  desc: string;
}[] = [
  { kind: "asymmetric", label: "Bất đối xứng 1+2", desc: "1 ảnh lớn + 2 ảnh dọc chuẩn tạp chí" },
  { kind: "timeline", label: "Mốc giờ Hobonichi", desc: "Giấy ô ly kèm giờ Sáng–Chiều–Tối" },
  { kind: "postcard", label: "Bưu thiếp & Tem thư", desc: "Viền thư máy bay, ảnh trái + chữ phải" },
  { kind: "pantone", label: "Thẻ màu Pantone", desc: "3 khung ảnh kèm bảng mã màu ký ức" },
  { kind: "milestone", label: "Chặng đường GPS", desc: "3 điểm dừng nối nét đứt trên lộ trình" },
  { kind: "chapter", label: "Chương Bài viết", desc: "Cột nhật ký dài cạnh 2 khung ảnh" },
  { kind: "panorama", label: "Toàn cảnh 21:9", desc: "Ảnh ngang tràn viền kiểu điện ảnh" },
  { kind: "filmstrip", label: "Dải phim 35mm", desc: "3 khung phim đục lỗ Kodak cổ điển" },
  { kind: "polaroid", label: "Collage Polaroid", desc: "3 tấm ảnh dán nghiêng & băng keo" },
  { kind: "foodspot", label: "Hóa đơn & Quán ăn", desc: "Bill giấy nhiệt kèm ảnh món ngon" },
  { kind: "quote", label: "Trích dẫn nổi bật", desc: "Câu nói đọng lại của chuyến đi" },
];

interface MagazineExtraBlock {
  id: string;
  kind: ExtraBlockKind;
  title: string;
  meta: string;
  body: string;
  baseSlot: number;
  theme?: "cream" | "terracotta" | "forest" | "charcoal";
}

function parseExtraBlocks(raw?: string): MagazineExtraBlock[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MagazineExtraBlock[]) : [];
  } catch {
    return [];
  }
}

function EditableText({
  value,
  fallback,
  canEdit,
  onSave,
  className = "",
  multiline = false,
  showPen = true,
}: {
  value?: string;
  fallback: string;
  canEdit: boolean;
  onSave: (val: string) => void;
  className?: string;
  multiline?: boolean;
  showPen?: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value ?? fallback);
  const display = value !== undefined && value !== "" ? value : fallback;

  if (!canEdit) {
    return <span className={className}>{display}</span>;
  }

  if (editing) {
    if (multiline || display.length > 52) {
      return (
        <textarea
          autoFocus
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            setEditing(false);
            onSave(draft.trim());
          }}
          className={`w-full rounded-lg border border-[#9D3D26]/60 bg-white/95 px-2.5 py-1.5 text-[#1B1C1A] shadow-sm outline-none ${className}`}
        />
      );
    }
    return (
      <input
        autoFocus
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          setEditing(false);
          onSave(draft.trim());
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setEditing(false);
            onSave(draft.trim());
          }
          if (e.key === "Escape") {
            setEditing(false);
          }
        }}
        className={`w-full min-w-[120px] rounded-lg border border-[#9D3D26]/60 bg-white/95 px-2 py-0.5 text-[#1B1C1A] shadow-sm outline-none ${className}`}
      />
    );
  }

  return (
    <span
      title="Nhấp để viết / chỉnh sửa"
      onClick={(e) => {
        e.stopPropagation();
        setDraft(display);
        setEditing(true);
      }}
      className={`group/edit inline-flex max-w-full cursor-text items-baseline gap-1 rounded px-0.5 transition hover:bg-[#9D3D26]/10 hover:underline hover:decoration-dashed hover:underline-offset-4 ${className}`}
    >
      <span className="whitespace-pre-wrap">{display}</span>
      {showPen && (
        <Pencil className="inline h-3 w-3 shrink-0 opacity-35 transition group-hover/edit:opacity-90" />
      )}
    </span>
  );
}

function PhotoSlot({
  photos,
  index,
  templateId,
  className = "",
  dark = false,
  canEdit,
  onTriggerUpload,
  templateTexts,
  templatePhotoMap,
  templateFocalMap,
  dragSlotIndex,
  dragOverSlotIndex,
  onStartDragSlot,
  onDragOverSlot,
  onDropOnSlot,
  onOpenSlotPicker,
  onCycleSlotFocal,
  onClearSlot,
  onChangeText,
  onUpdatePhotoCaption,
  onCyclePhotoFilter,
  hideCaptionBar = false,
}: {
  photos: OpenPhotoItem[];
  index: number;
  templateId?: EditorialTemplateId;
  className?: string;
  dark?: boolean;
  canEdit: boolean;
  onTriggerUpload: () => void;
  templateTexts?: Record<string, string>;
  templatePhotoMap?: Record<string, string>;
  templateFocalMap?: Record<string, PhotoFocalPos>;
  dragSlotIndex?: number | null;
  dragOverSlotIndex?: number | null;
  onStartDragSlot?: (idx: number) => void;
  onDragOverSlot?: (idx: number) => void;
  onDropOnSlot?: (idx: number) => void;
  onOpenSlotPicker?: (idx: number) => void;
  onCycleSlotFocal?: (idx: number) => void;
  onClearSlot?: (idx: number) => void;
  onChangeText?: (key: string, value: string) => void;
  onUpdatePhotoCaption?: (photoId: string, caption: string) => void;
  onCyclePhotoFilter?: (photoId: string) => void;
  hideCaptionBar?: boolean;
}) {
  const slotKey = `${templateId || "tpl"}:${index}`;
  const mappedId = templatePhotoMap?.[slotKey];
  // "__empty__" explicitly marks a cleared slot; otherwise fall back 1-to-1 to photos[index]
  const photo =
    mappedId === "__empty__"
      ? null
      : mappedId
      ? photos.find((p) => p.photoId === mappedId) ?? null
      : photos[index] ?? null;

  const focal: PhotoFocalPos = templateFocalMap?.[slotKey] || "center";
  const isDropTarget = dragOverSlotIndex === index && dragSlotIndex !== index;

  const [editingCap, setEditingCap] = useState(false);
  const savedCaption = photo
    ? (templateTexts?.[`photo_cap:${photo.photoId}`] ?? photo.caption ?? "")
    : "";
  const [capDraft, setCapDraft] = useState(savedCaption);

  if (photo) {
    const saveCaption = () => {
      const cleaned = capDraft.trim();
      setEditingCap(false);
      onChangeText?.(`photo_cap:${photo.photoId}`, cleaned);
      onUpdatePhotoCaption?.(photo.photoId, cleaned);
    };

    return (
      <div
        draggable={canEdit}
        onDragStart={() => onStartDragSlot?.(index)}
        onDragOver={(e) => {
          e.preventDefault();
          onDragOverSlot?.(index);
        }}
        onDrop={(e) => {
          e.preventDefault();
          onDropOnSlot?.(index);
        }}
        className={`group/slot relative h-full w-full overflow-hidden transition ${
          isDropTarget ? "ring-2 ring-[#9D3D26] ring-inset" : ""
        } ${className}`}
      >
        <BlurHashImage
          src={photo.imageUrl}
          alt={savedCaption || `Ảnh ${index + 1}`}
          blurhash={photo.blurHash}
          filmOverlay={photo.filmOverlay}
          flipX={photo.flipX}
          objectPosition={focal}
          className="h-full w-full object-cover"
        />

        {/* Quiet Hover Micro-Toolbar: Pick Photo, Crop Focal, Film Filter, Clear */}
        {canEdit && (
          <div className="absolute right-2 top-2 z-20 flex items-center gap-1 rounded-full bg-[#1C1B1A]/78 px-1.5 py-1 text-white opacity-0 backdrop-blur-md transition group-hover/slot:opacity-100">
            {onOpenSlotPicker && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenSlotPicker(index);
                }}
                title="Đổi ảnh cho ô này"
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/15 cursor-pointer"
              >
                <Images className="h-3 w-3" />
              </button>
            )}
            {onCycleSlotFocal && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onCycleSlotFocal(index);
                }}
                title={`Căn cắt: ${focal === "top" ? "Trên" : focal === "bottom" ? "Dưới" : "Giữa"}`}
                className="flex h-6 items-center gap-0.5 rounded-full px-1.5 text-[10px] font-medium hover:bg-white/15 cursor-pointer"
              >
                <Crop className="h-3 w-3" />
                <span>{focal === "top" ? "Trên" : focal === "bottom" ? "Dưới" : "Giữa"}</span>
              </button>
            )}
            {onCyclePhotoFilter && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onCyclePhotoFilter(photo.photoId);
                }}
                title="Đổi màu phim"
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/15 cursor-pointer"
              >
                <Film className="h-3 w-3" />
              </button>
            )}
            {onClearSlot && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClearSlot(index);
                }}
                title="Gỡ ảnh khỏi ô này"
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#9D3D26] cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}

        {!hideCaptionBar && (savedCaption || canEdit) && (
          <div
            className={`absolute inset-x-0 bottom-0 z-10 p-2 transition ${
              savedCaption || editingCap
                ? "opacity-100"
                : "opacity-0 group-hover/slot:opacity-100"
            }`}
          >
            {editingCap ? (
              <input
                autoFocus
                value={capDraft}
                onChange={(e) => setCapDraft(e.target.value)}
                onBlur={saveCaption}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveCaption();
                  if (e.key === "Escape") setEditingCap(false);
                }}
                placeholder="Viết chú thích cho tấm ảnh này..."
                className="w-full rounded-lg border border-[#9D3D26]/60 bg-white/95 px-2.5 py-1 text-[11.5px] text-[#1B1C1A] shadow-md outline-none"
              />
            ) : (
              <button
                type="button"
                disabled={!canEdit}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!canEdit) return;
                  setCapDraft(savedCaption);
                  setEditingCap(true);
                }}
                className={`flex w-full items-center gap-1.5 rounded-lg px-2.5 py-1 text-left text-[11px] backdrop-blur-md transition ${
                  savedCaption
                    ? "bg-[#1C1B1A]/72 text-[#FAF8F5] hover:bg-[#1C1B1A]/88"
                    : "bg-white/88 text-[#56423D] hover:bg-white"
                } ${canEdit ? "cursor-text" : "cursor-default"}`}
              >
                <Pencil className="h-3 w-3 shrink-0 opacity-75" />
                <span className="truncate font-serif-editorial italic">
                  {savedCaption || "Ghi chú thích ảnh..."}
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        if (!canEdit) return;
        e.preventDefault();
        onDragOverSlot?.(index);
      }}
      onDrop={(e) => {
        if (!canEdit) return;
        e.preventDefault();
        onDropOnSlot?.(index);
      }}
      className={`flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed p-2 text-center text-[11px] font-medium transition ${
        isDropTarget
          ? "border-[#9D3D26] bg-[#9D3D26]/10"
          : dark
          ? "border-[#56423D] bg-[#242321]/90 text-[#DDC0BA]"
          : "border-[#D7C4B8] bg-[#F5F1EA]/85 text-[#8A726C]"
      } ${className}`}
    >
      <ImagePlus className="h-4 w-4 opacity-70" />
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {canEdit ? (
          <>
            <button
              type="button"
              onClick={onTriggerUpload}
              className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition cursor-pointer ${
                dark
                  ? "bg-[#FFB4A2] text-[#611201] hover:bg-[#ffc6b8]"
                  : "bg-[#9D3D26] text-white hover:bg-[#BD553B]"
              }`}
            >
              Tải ảnh
            </button>
            {photos.length > 0 && onOpenSlotPicker && (
              <button
                type="button"
                onClick={() => onOpenSlotPicker(index)}
                className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition cursor-pointer ${
                  dark
                    ? "border-[#56423D] bg-[#2A2927] text-[#E4E2DF] hover:border-[#FFB4A2]"
                    : "border-[#D7C4B8] bg-white text-[#56423D] hover:border-[#9D3D26]"
                }`}
              >
                Chọn ảnh
              </button>
            )}
          </>
        ) : (
          <span>Khung #{index + 1}</span>
        )}
      </div>
    </div>
  );
}

export function EditorialTemplatesView({
  templateId,
  tripTitle,
  authorName,
  totalDistanceKm,
  photos,
  canEdit,
  canGuestbook,
  uploadingPhoto,
  savingState = "idle",
  onSaveNow,
  onDeleteTripPhoto,
  templateTexts,
  templatePhotoMap = {},
  templateFocalMap = {},
  onChangeText,
  onChangeTemplatePhotoMap,
  onChangeTemplateFocalMap,
  onUpdatePhotoCaption,
  onCyclePhotoFilter,
  onSwitchToWrapbook,
  onExitToFreeform,
  onOpenTemplatePicker,
  onSelectTemplate,
  onTriggerUpload,
  onStartTour,
  onOpenGuestbook,
}: EditorialTemplatesViewProps) {
  const isDark = templateId === "darkroom";
  const [pickerSlotIdx, setPickerSlotIdx] = useState<number | null>(null);
  const extraBlocksKey = `${templateId}:__extra_blocks`;
  const extraBlocks = parseExtraBlocks(templateTexts[extraBlocksKey]);

  const saveExtraBlocks = (next: MagazineExtraBlock[]) => {
    onChangeText(extraBlocksKey, JSON.stringify(next));
  };

  const [slideshowOpen, setSlideshowOpen] = useState(false);
  const [slideshowIdx, setSlideshowIdx] = useState(0);
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  const [confirmDeletePhotoId, setConfirmDeletePhotoId] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        onSaveNow?.();
        return;
      }
      if (e.key === "Escape") {
        if (slideshowOpen) setSlideshowOpen(false);
        if (pickerSlotIdx !== null) setPickerSlotIdx(null);
        setConfirmDeletePhotoId(null);
        return;
      }
      if (slideshowOpen && photos.length > 1) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setSlideshowIdx((i) => (i + 1) % photos.length);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setSlideshowIdx((i) => (i - 1 + photos.length) % photos.length);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [slideshowOpen, pickerSlotIdx, photos.length, onSaveNow]);

  useEffect(() => {
    if (!slideshowOpen || !slideshowPlaying || photos.length <= 1) return;
    const timer = setInterval(() => {
      setSlideshowIdx((i) => (i + 1) % photos.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [slideshowOpen, slideshowPlaying, photos.length]);

  const handleAddExtraBlock = (kind: ExtraBlockKind) => {
    const nextSlot =
      extraBlocks.reduce((m, b) => Math.max(m, b.baseSlot + 4), 20);
    const id = `blk_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
    const block: MagazineExtraBlock =
      kind === "asymmetric"
        ? {
            id,
            kind,
            title: "Trang ảnh Bất đối xứng",
            meta: `${tripTitle} · GALLERY SPREAD`,
            body: "Một khung hình chủ đạo lớn đi cùng hai khoảnh khắc chi tiết bên cạnh.",
            baseSlot: nextSlot,
          }
        : kind === "timeline"
        ? {
            id,
            kind,
            title: "Nhật ký theo mốc giờ",
            meta: new Date().toLocaleDateString("vi-VN"),
            body: "08:30 · Cà phê sáng & dạo phố\n14:15 · Ghé điểm dừng yêu thích\n19:00 · Ăn tối & ngắm phố lên đèn",
            baseSlot: nextSlot,
          }
        : kind === "postcard"
        ? {
            id,
            kind,
            title: `Gửi từ ${tripTitle}`,
            meta: "PAR AVION · AIRMAIL",
            body: "Viết vài dòng bưu thiếp gửi lại cho chính mình của năm sau...",
            baseSlot: nextSlot,
          }
        : kind === "pantone"
        ? {
            id,
            kind,
            title: "Bảng màu của chặng này",
            meta: "COLOR ARCHIVE · 2026",
            body: "Đất nung ấm · Xanh thông · Vàng nắng chiều",
            baseSlot: nextSlot,
          }
        : kind === "milestone"
        ? {
            id,
            kind,
            title: "3 chặng dừng chân đáng nhớ",
            meta: totalDistanceKm > 0 ? `${totalDistanceKm} KM ROUTE` : "GPS MILESTONES",
            body: "Chặng 01 · Khởi hành | Chặng 02 · Điểm dừng chính | Chặng 03 · Hoàng hôn",
            baseSlot: nextSlot,
          }
        : kind === "chapter"
        ? {
            id,
            kind,
            title: "Chương tiếp theo của hành trình",
            meta: new Date().toLocaleDateString("vi-VN"),
            body: "Nhấp để viết thêm nhật ký, câu chuyện hoặc cảm xúc ở chặng này...",
            baseSlot: nextSlot,
          }
        : kind === "filmstrip"
        ? {
            id,
            kind,
            title: "Cuộn phim 35mm · Ký ức đường phố",
            meta: "KODAK PORTRA 400",
            body: "",
            baseSlot: nextSlot,
          }
        : kind === "polaroid"
        ? {
            id,
            kind,
            title: "Góc dán Polaroid & Băng keo",
            meta: "SCRAPBOOK COLLAGE",
            body: "Những tấm hình chụp vội mà nhìn lại vẫn thấy ấm lòng.",
            baseSlot: nextSlot,
          }
        : kind === "panorama"
        ? {
            id,
            kind,
            title: "Khung hình toàn cảnh 21:9",
            meta: `${tripTitle} · CINEMA FRAME`,
            body: "Góc nhìn rộng nhất của chuyến đi hôm ấy.",
            baseSlot: nextSlot,
          }
        : kind === "foodspot"
        ? {
            id,
            kind,
            title: "Góc quán quen & Món ngon",
            meta: "FOOD & CAFE LOG",
            body: "Cà phê sữa đá · 45.000đ\nBánh ngọt nóng · 35.000đ\nĐánh giá: 10/10 nên quay lại!",
            baseSlot: nextSlot,
          }
        : kind === "trio"
        ? {
            id,
            kind,
            title: "Bộ ảnh mở rộng",
            meta: "3 KHUNG HÌNH",
            body: "",
            baseSlot: nextSlot,
          }
        : {
            id,
            kind: "quote",
            title: "Ghi chú biên tập",
            meta: authorName,
            body: "“Có những khoảnh khắc chỉ cần nhìn lại một tấm ảnh là nhớ trọn cả mùi nắng và gió hôm đó.”",
            baseSlot: nextSlot,
            theme:
              extraBlocks.length % 4 === 1
                ? "terracotta"
                : extraBlocks.length % 4 === 2
                ? "forest"
                : extraBlocks.length % 4 === 3
                ? "charcoal"
                : "cream",
          };
    saveExtraBlocks([...extraBlocks, block]);
  };

  const handleUpdateExtraBlock = (
    id: string,
    patch: Partial<MagazineExtraBlock>
  ) => {
    saveExtraBlocks(
      extraBlocks.map((b) => (b.id === id ? { ...b, ...patch } : b))
    );
  };

  const handleDeleteExtraBlock = (id: string) => {
    saveExtraBlocks(extraBlocks.filter((b) => b.id !== id));
  };

  const [templateMenuOpen, setTemplateMenuOpen] = useState(false);
  const [addBlockMenuOpen, setAddBlockMenuOpen] = useState(false);

  const handleMoveExtraBlock = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= extraBlocks.length) return;
    const next = [...extraBlocks];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    saveExtraBlocks(next);
  };

  const handleDuplicateExtraBlock = (blk: MagazineExtraBlock) => {
    const nextBase =
      extraBlocks.reduce((m, b) => Math.max(m, b.baseSlot + 4), 20);
    const clone: MagazineExtraBlock = {
      ...blk,
      id: `sec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      baseSlot: nextBase,
    };
    const idx = extraBlocks.findIndex((b) => b.id === blk.id);
    const next = [...extraBlocks];
    next.splice(idx + 1, 0, clone);
    saveExtraBlocks(next);
  };

  const handleCycleBlockKind = (blk: MagazineExtraBlock) => {
    const order: ExtraBlockKind[] = [
      "asymmetric",
      "timeline",
      "postcard",
      "pantone",
      "milestone",
      "chapter",
      "panorama",
      "filmstrip",
      "polaroid",
      "foodspot",
      "quote",
    ];
    const nextKind = order[(order.indexOf(blk.kind) + 1) % order.length];
    handleUpdateExtraBlock(blk.id, { kind: nextKind });
  };
  const [dragSlotIndex, setDragSlotIndex] = useState<number | null>(null);
  const [dragOverSlotIndex, setDragOverSlotIndex] = useState<number | null>(null);

  const resolveSlotPhotoId = (idx: number): string => {
    const key = `${templateId}:${idx}`;
    if (key in templatePhotoMap) return templatePhotoMap[key];
    return photos[idx]?.photoId || "__empty__";
  };

  const handleAssignSlotPhoto = (idx: number, photoId: string) => {
    const key = `${templateId}:${idx}`;
    onChangeTemplatePhotoMap?.({ ...templatePhotoMap, [key]: photoId });
    setPickerSlotIdx(null);
  };

  const handleClearSlot = (idx: number) => {
    const key = `${templateId}:${idx}`;
    onChangeTemplatePhotoMap?.({ ...templatePhotoMap, [key]: "__empty__" });
  };

  const handleDropOnSlot = (targetIdx: number) => {
    if (dragSlotIndex === null || dragSlotIndex === targetIdx) {
      setDragSlotIndex(null);
      setDragOverSlotIndex(null);
      return;
    }
    const fromKey = `${templateId}:${dragSlotIndex}`;
    const toKey = `${templateId}:${targetIdx}`;
    const fromId = resolveSlotPhotoId(dragSlotIndex);
    const toId = resolveSlotPhotoId(targetIdx);
    onChangeTemplatePhotoMap?.({
      ...templatePhotoMap,
      [fromKey]: toId,
      [toKey]: fromId,
    });
    const fromFocal = templateFocalMap[fromKey] || "center";
    const toFocal = templateFocalMap[toKey] || "center";
    onChangeTemplateFocalMap?.({
      ...templateFocalMap,
      [fromKey]: toFocal,
      [toKey]: fromFocal,
    });
    setDragSlotIndex(null);
    setDragOverSlotIndex(null);
  };

  const handleCycleSlotFocal = (idx: number) => {
    const key = `${templateId}:${idx}`;
    const cur = templateFocalMap[key] || "center";
    const next: PhotoFocalPos =
      cur === "center" ? "top" : cur === "top" ? "bottom" : "center";
    onChangeTemplateFocalMap?.({ ...templateFocalMap, [key]: next });
  };

  const t = (key: string, fallback: string, multiline = false) => (
    <EditableText
      value={templateTexts[`${templateId}:${key}`]}
      fallback={fallback}
      canEdit={canEdit}
      multiline={multiline}
      onSave={(val) => onChangeText(`${templateId}:${key}`, val)}
    />
  );

  const firstGps = photos.find((p) => p.lat !== null && p.lng !== null);
  const gpsLabel = firstGps
    ? `${firstGps.lat!.toFixed(2)}°N · ${firstGps.lng!.toFixed(2)}°E`
    : "11.94°N · 108.44°E";

  const shadowStyle = isDark
    ? "0 20px 44px -12px rgba(0,0,0,0.55)"
    : "0 16px 36px -10px rgba(35,31,29,0.18), 0 4px 12px -2px rgba(35,31,29,0.06)";

  return (
    <div
      className="wb-print-unlock"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflowY: "auto",
        backgroundColor: isDark ? "#1C1B1A" : "#FAF8F5",
        color: isDark ? "#E4E2DF" : "#1B1C1A",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-5 pb-48 pt-6 lg:px-8">
        {/* SLEEK EDITORIAL MAGAZINE HEADER — ZERO SCROLLBAR CLUTTER */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex flex-wrap items-center gap-2">
            {onSwitchToWrapbook && (
              <div
                className={`inline-flex shrink-0 items-center rounded-full p-0.5 text-[11.5px] font-medium ${
                  isDark
                    ? "border border-[#3F3E3B] bg-[#242321]"
                    : "border border-[#E2D8CE] bg-white/95 shadow-2xs"
                }`}
              >
                <button
                  type="button"
                  onClick={onSwitchToWrapbook}
                  className={`rounded-full px-3 py-1 transition cursor-pointer ${
                    isDark
                      ? "text-[#DDC0BA] hover:text-white"
                      : "text-[#56423D] hover:text-[#9D3D26]"
                  }`}
                >
                  Sổ mở đôi
                </button>
                <span className="rounded-full bg-[#9D3D26] px-3 py-1 font-semibold text-white">
                  Mẫu tạp chí
                </span>
              </div>
            )}

            {/* Clean Magazine Template Dropdown */}
            <div className="relative">
              {(() => {
                const curIdx = Math.max(
                  0,
                  EDITORIAL_TEMPLATES.findIndex((x) => x.id === templateId),
                );
                const curTpl = EDITORIAL_TEMPLATES[curIdx] || EDITORIAL_TEMPLATES[0];
                const prevTpl =
                  EDITORIAL_TEMPLATES[
                    (curIdx - 1 + EDITORIAL_TEMPLATES.length) % EDITORIAL_TEMPLATES.length
                  ];
                const nextTpl =
                  EDITORIAL_TEMPLATES[(curIdx + 1) % EDITORIAL_TEMPLATES.length];
                return (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onSelectTemplate?.(prevTpl.id)}
                      title={`Mẫu trước: ${prevTpl.name}`}
                      className={`rounded-full p-1.5 transition cursor-pointer ${
                        isDark
                          ? "border border-[#3F3E3B] bg-[#242321] text-[#DDC0BA] hover:bg-[#343330]"
                          : "border border-[#E2D8CE] bg-white text-[#56423D] hover:border-[#9D3D26] hover:text-[#9D3D26]"
                      }`}
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setTemplateMenuOpen((v) => !v)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                        isDark
                          ? "border-[#4A4642] bg-[#262422] text-[#FAF8F5] hover:border-[#FFB4A2]"
                          : "border-[#DDD0C4] bg-white text-[#1C1B1A] shadow-2xs hover:border-[#9D3D26]"
                      }`}
                    >
                      <span className="flex items-center gap-0.5">
                        {curTpl.swatches.map((sw, i) => (
                          <span
                            key={i}
                            className="h-2.5 w-2.5 rounded-full border border-black/15"
                            style={{ backgroundColor: sw }}
                          />
                        ))}
                      </span>
                      <span className="font-mono-meta text-[10px] opacity-65">
                        {curTpl.number}
                      </span>
                      <span>{curTpl.name}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 opacity-65 transition-transform ${
                          templateMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectTemplate?.(nextTpl.id)}
                      title={`Mẫu tiếp: ${nextTpl.name}`}
                      className={`rounded-full p-1.5 transition cursor-pointer ${
                        isDark
                          ? "border border-[#3F3E3B] bg-[#242321] text-[#DDC0BA] hover:bg-[#343330]"
                          : "border border-[#E2D8CE] bg-white text-[#56423D] hover:border-[#9D3D26] hover:text-[#9D3D26]"
                      }`}
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })()}

              {templateMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setTemplateMenuOpen(false)}
                  />
                  <div
                    className={`absolute left-0 top-11 z-50 w-[340px] sm:w-[480px] rounded-2xl border p-3 shadow-2xl ${
                      isDark
                        ? "border-[#3F3E3B] bg-[#22201E] text-[#FAF8F5]"
                        : "border-[#E5DBD0] bg-[#FFFDF9] text-[#1C1B1A]"
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between px-1">
                      <span className="font-mono-meta text-[10px] uppercase tracking-widest opacity-65">
                        Chọn 1 trong 10 ấn phẩm tạp chí
                      </span>
                      <button
                        type="button"
                        onClick={() => setTemplateMenuOpen(false)}
                        className="rounded-full p-1 opacity-65 hover:opacity-100 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="grid max-h-[60vh] grid-cols-1 gap-1.5 overflow-y-auto no-scrollbar sm:grid-cols-2">
                      {EDITORIAL_TEMPLATES.map((tpl) => {
                        const active = tpl.id === templateId;
                        return (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => {
                              onSelectTemplate?.(tpl.id);
                              setTemplateMenuOpen(false);
                            }}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition cursor-pointer ${
                              active
                                ? isDark
                                  ? "border-[#FFB4A2] bg-[#34302D]"
                                  : "border-[#9D3D26] bg-[#FFF6F0]"
                                : isDark
                                ? "border-[#33312E] bg-[#2A2826] hover:border-[#56423D]"
                                : "border-[#EFE7DE] bg-white hover:border-[#9D3D26]/50"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                                <span className="font-mono-meta text-[10px] text-[#9D3D26]">
                                  {tpl.number}
                                </span>
                                <span className="truncate">{tpl.name}</span>
                              </div>
                              <div className="mt-0.5 truncate text-[10.5px] opacity-65">
                                {tpl.styleTag}
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-0.5">
                              {tpl.swatches.map((sw, i) => (
                                <span
                                  key={i}
                                  className="h-3 w-3 rounded-full border border-black/15"
                                  style={{ backgroundColor: sw }}
                                />
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {canEdit && (
            <span
              className={`hidden md:inline-flex shrink-0 items-center gap-1 text-[11px] ${
                isDark ? "text-[#DDC0BA]/65" : "text-[#8A726C]"
              }`}
            >
              <Pencil className="h-3 w-3" />
              <span>Nhấp trực tiếp vào chữ & ảnh để sửa</span>
            </span>
          )}
        </div>

        {/* ========================================================= */}
        {/* MẪU 01 — TẠP CHÍ KINFOLK (HIỆN ĐẠI)                       */}
        {/* ========================================================= */}
        {templateId === "kinfolk" && (
          <div className="space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1B1C1A]/20 pb-4">
              <div>
                <div className="font-mono-meta text-[11px] uppercase tracking-widest text-[#9D3D26]">
                  {t("kicker", `WANDERLOG ZINE · SỐ 01 · ${photos.length} KHUNG HÌNH`)}
                </div>
                <h1 className="mt-2 font-headline text-[34px] font-bold italic leading-none text-[#1B1C1A] lg:text-[42px]">
                  {t("title", tripTitle)}
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6D6] px-3.5 py-1.5 text-[11px] font-medium text-[#1B1C1A]">
                  <CloudSun className="h-3.5 w-3.5 text-[#9D3D26]" />
                  {t("mood", "Tâm trạng: Thảnh thơi · 22°C")}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#DDC0BA] bg-white px-3 py-1.5 font-mono-meta text-[11px]">
                  {totalDistanceKm > 0 ? `${totalDistanceKm} KM` : "EDITION 2026"}
                </span>
              </div>
            </div>

            <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="relative lg:col-span-7">
                <div
                  className="relative h-[520px] overflow-hidden rounded-[14px] bg-[#1C1B1A]"
                  style={{ boxShadow: shadowStyle }}
                >
                  <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
                    <div className="max-w-md">
                      <div className="font-mono-meta text-[11px] uppercase tracking-widest opacity-85">
                        {t("chapter", "CHƯƠNG I · KHỞI HÀNH")}
                      </div>
                      <h2 className="mt-1 font-headline text-[26px] font-semibold italic leading-tight">
                        {t("heroCap", photos[0]?.caption || "Những khoảnh khắc mở đầu đầy nắng")}
                      </h2>
                    </div>
                    <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5 font-mono-meta text-[11px] backdrop-blur-md">
                      {gpsLabel}
                    </span>
                  </div>
                </div>

                {/* Overlapping Tilted Mini Polaroid */}
                <div
                  className="hidden sm:block absolute -bottom-6 -right-4 z-20 w-44 rounded-[3px] bg-white p-2 pb-3"
                  style={{ transform: "rotate(4deg)", boxShadow: shadowStyle }}
                >
                  <div
                    className="mx-auto -mt-3.5 mb-1.5 h-3.5 w-12 rounded-[2px]"
                    style={{ backgroundColor: "rgba(194, 89, 63, 0.55)" }}
                  />
                  <div className="h-28 w-full overflow-hidden rounded-[2px]">
                    <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                  </div>
                  <div className="mt-1.5 truncate font-headline text-[11px] italic text-[#1B1C1A]">
                    {t("miniCap", photos[1]?.caption || "06:15 · Khoảnh khắc nhỏ")}
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <article
                  className="space-y-3 rounded-[14px] bg-[#1C1B1A] p-6 text-[#E4E2DF]"
                  style={{ boxShadow: shadowStyle }}
                >
                  <div className="flex items-center justify-between font-mono-meta text-[11px] text-[#FFB4A2]">
                    <span>GHI CHÚ BIÊN TẬP</span>
                    <Feather className="h-4 w-4" />
                  </div>
                  <p className="font-headline text-[18px] italic leading-relaxed">
                    <EditableText
                      value={templateTexts["kinfolk:quote"]}
                      fallback="“Không cần những trang nhật ký thẳng tắp. Chỉ cần một tấm ảnh lớn giữ nhịp, vài lát cắt nhỏ bên lề và một dòng tâm trạng thật thà.”"
                      canEdit={canEdit}
                      multiline
                      onSave={(v) => onChangeText("kinfolk:quote", v)}
                    />
                  </p>
                  <span className="block font-mono-meta text-[11px] opacity-75">
                    {authorName} · {photos.length} khung hình
                  </span>
                </article>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="h-44 overflow-hidden rounded-[14px]" style={{ boxShadow: shadowStyle }}>
                      <PhotoSlot photos={photos} index={2} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                    </div>
                    <div className="font-headline text-[15px] italic text-[#1B1C1A]">
                      {t("sub1", photos[2]?.caption || "02. Góc nhỏ buổi sáng")}
                    </div>
                  </div>
                  <div className="mt-6 space-y-2">
                    <div className="h-44 overflow-hidden rounded-[14px]" style={{ boxShadow: shadowStyle }}>
                      <PhotoSlot photos={photos} index={3} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                    </div>
                    <div className="font-headline text-[15px] italic text-[#1B1C1A]">
                      {t("sub2", photos[3]?.caption || "03. Ánh chiều muộn")}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-4 border-t border-[#1B1C1A]/15 pt-5">
              <div className="flex items-center justify-between font-mono-meta text-[11px]">
                <span className="uppercase tracking-widest text-[#56423D]">
                  BỘ SƯU TẬP KHUNG HÌNH · 04 — 10
                </span>
                <span className="uppercase text-[#9D3D26]">{tripTitle}</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                {[4, 5, 6, 7, 8, 9, 10].map((idx, i) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="h-32 overflow-hidden rounded-[6px]">
                      <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                    </div>
                    <span className="block truncate font-mono-meta text-[11px] text-[#56423D]">
                      0{i + 4} · {photos[idx]?.caption || `Khung ${i + 4}`}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* MẪU 02 — COLLAGE HIỆN ĐẠI (COSMOS)                        */}
        {/* ========================================================= */}
        {templateId === "cosmos" && (
          <div className="relative flex flex-col gap-6 lg:block lg:min-h-[960px]">
            <div className="relative z-30 max-w-[360px] lg:absolute lg:left-6 lg:top-6">
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#30312F] px-3 py-1 font-mono-meta text-[11px] text-[#F2F0ED]">
                <Sparkles className="h-3.5 w-3.5 text-[#FFB4A2]" />
                COLLAGE · {photos.length || 8} KHOẢNH KHẮC
              </span>
              <h1 className="font-headline text-[38px] font-bold italic leading-none text-[#1B1C1A]">
                {t("title", tripTitle)}
              </h1>
            </div>

            <div
              className="relative z-10 h-[370px] w-full max-w-[320px] overflow-hidden rounded-[20px] lg:absolute lg:left-[410px] lg:top-4"
              style={{ boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
            </div>

            <div
              className="relative z-20 h-48 w-48 overflow-hidden rounded-full border-4 border-[#FAF8F5] lg:absolute lg:left-[675px] lg:top-14"
              style={{ boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
            </div>

            <div
              className="relative z-30 inline-flex items-center gap-2 self-start rounded-full bg-[#FFF6D6] px-4 py-2.5 lg:absolute lg:right-10 lg:top-6"
              style={{ transform: "rotate(3deg)", boxShadow: shadowStyle }}
            >
              <Heart className="h-4 w-4 text-[#9D3D26]" />
              <span className="font-headline text-[15px] italic">
                {t("mood", "Tâm trạng: Bình yên")}
              </span>
            </div>

            <div
              className="relative z-20 h-[330px] w-full max-w-[260px] overflow-hidden rounded-[20px] lg:absolute lg:left-8 lg:top-44"
              style={{ transform: "rotate(-2deg)", boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={2} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
            </div>

            <div
              className="relative z-30 w-full max-w-[220px] rounded-[3px] bg-white p-2.5 pb-4 lg:absolute lg:left-[235px] lg:top-[315px]"
              style={{ transform: "rotate(4deg)", boxShadow: shadowStyle }}
            >
              <div
                className="mx-auto -mt-4 mb-1.5 h-3.5 w-12 rounded-[2px]"
                style={{ backgroundColor: "rgba(194, 89, 63, 0.55)" }}
              />
              <div className="h-40 w-full overflow-hidden rounded-[2px]">
                <PhotoSlot photos={photos} index={3} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
              </div>
              <div className="mt-2 font-headline text-[15px] italic">
                {t("polaroidCap", photos[3]?.caption || "Khoảnh khắc đáng nhớ")}
              </div>
            </div>

            <div
              className="relative z-10 h-52 w-full max-w-[290px] overflow-hidden rounded-[20px] lg:absolute lg:right-6 lg:top-[245px]"
              style={{ boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={4} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
            </div>

            <div
              className="relative z-20 w-full max-w-[285px] rounded-[14px] bg-[#EADBC8] p-5 lg:absolute lg:left-[495px] lg:top-[430px]"
              style={{ transform: "rotate(-2deg)", boxShadow: shadowStyle }}
            >
              <span className="mb-1 block font-mono-meta text-[11px] uppercase text-[#9D3D26]">
                GHI CHÚ TỰ DO
              </span>
              <p className="font-headline text-[15px] italic leading-snug text-[#1B1C1A]">
                <EditableText
                  value={templateTexts["cosmos:note"]}
                  fallback="“Cắt dán tự do không khung viền cứng nhắc — ảnh tròn, ảnh dọc, băng keo và chữ viết tay.”"
                  canEdit={canEdit}
                  multiline
                  onSave={(v) => onChangeText("cosmos:note", v)}
                />
              </p>
            </div>

            <div
              className="relative z-10 h-60 w-full max-w-[300px] overflow-hidden rounded-[20px] lg:absolute lg:left-14 lg:top-[575px]"
              style={{ boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={5} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
            </div>

            <div
              className="relative z-20 h-52 w-full max-w-[240px] overflow-hidden rounded-[20px] lg:absolute lg:left-[340px] lg:top-[605px]"
              style={{ transform: "rotate(3deg)", boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={6} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
            </div>

            <div
              className="relative z-20 h-60 w-full max-w-[270px] overflow-hidden rounded-[20px] lg:absolute lg:right-12 lg:top-[555px]"
              style={{ transform: "rotate(-3deg)", boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={7} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
            </div>

            <div
              className="relative z-30 inline-flex items-center gap-2 self-start rounded-full border border-[#DDC0BA] bg-white px-4 py-2 lg:absolute lg:left-[535px] lg:top-[810px]"
              style={{ boxShadow: shadowStyle }}
            >
              <MapPin className="h-4 w-4 text-[#9D3D26]" />
              <span className="font-mono-meta text-[11px]">
                {gpsLabel} · {tripTitle.toUpperCase()}
              </span>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* MẪU 03 — VÉ TÀU & BƯU THIẾP AIRMAIL                       */}
        {/* ========================================================= */}
        {templateId === "airmail" && (
          <div className="space-y-10">
            <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div
                className="overflow-hidden rounded-[20px] border border-[#DDC0BA]/60 bg-white lg:col-span-7"
                style={{ boxShadow: shadowStyle }}
              >
                <div
                  style={{
                    height: 8,
                    background:
                      "repeating-linear-gradient(-45deg, #C2593F 0px, #C2593F 10px, #FAF8F5 10px, #FAF8F5 18px, #32589C 18px, #32589C 28px, #FAF8F5 28px, #FAF8F5 36px)",
                  }}
                />
                <div className="space-y-6 p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-meta text-[11px] uppercase tracking-widest text-[#355B9F]">
                      WANDERLOG AIRMAIL · BOARDING PASS
                    </span>
                    <span className="rounded-full bg-[#FFF6D6] px-3 py-1 text-[11px] font-medium">
                      {t("mood", "Tâm trạng: Hoài niệm")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-y border-dashed border-[#DDC0BA] py-5">
                    <div>
                      <span className="font-mono-meta text-[11px] text-[#56423D]">ĐIỂM ĐI</span>
                      <div className="font-headline text-[36px] font-bold leading-none text-[#1B1C1A]">
                        {t("fromCode", "SGN")}
                      </div>
                      <span className="text-[13px] text-[#56423D]">{t("fromCity", "Khởi hành")}</span>
                    </div>
                    <div className="flex flex-1 items-center justify-center gap-2 text-[#9D3D26]">
                      <div className="h-px flex-1 bg-[#DDC0BA]" />
                      <Plane className="h-5 w-5" />
                      <div className="h-px flex-1 bg-[#DDC0BA]" />
                    </div>
                    <div className="text-right">
                      <span className="font-mono-meta text-[11px] text-[#56423D]">ĐIỂM ĐẾN</span>
                      <div className="font-headline text-[36px] font-bold leading-none text-[#9D3D26]">
                        {t("toCode", "VN")}
                      </div>
                      <span className="text-[13px] text-[#56423D]">{t("toCity", tripTitle)}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 font-mono-meta text-[11px]">
                    <div>
                      <span className="block text-[#56423D]">HÀNH TRÌNH</span>
                      <strong className="text-[#1B1C1A]">{tripTitle}</strong>
                    </div>
                    <div>
                      <span className="block text-[#56423D]">CHUYẾN</span>
                      <strong className="text-[#1B1C1A]">{t("flight", "WL-042")}</strong>
                    </div>
                    <div>
                      <span className="block text-[#56423D]">HÀNH KHÁCH</span>
                      <strong className="text-[#1B1C1A]">{authorName}</strong>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    height: 8,
                    background:
                      "repeating-linear-gradient(-45deg, #C2593F 0px, #C2593F 10px, #FAF8F5 10px, #FAF8F5 18px, #32589C 18px, #32589C 28px, #FAF8F5 28px, #FAF8F5 36px)",
                  }}
                />
              </div>

              <div className="relative h-[360px] lg:col-span-5">
                <div className="h-64 w-full overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
                <div
                  className="absolute bottom-2 right-2 h-40 w-52 overflow-hidden rounded-[14px] border-4 border-[#FAF8F5]"
                  style={{ transform: "rotate(3deg)", boxShadow: shadowStyle }}
                >
                  <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
                <div
                  className="absolute bottom-6 left-2 rounded-full bg-[#30312F] px-3.5 py-2 font-mono-meta text-[11px] text-[#F2F0ED]"
                  style={{ transform: "rotate(-3deg)", boxShadow: shadowStyle }}
                >
                  VN · {gpsLabel}
                </div>
              </div>
            </section>

            <section className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {[2, 3, 4, 5, 6, 7].map((idx, i) => (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-[20px] ${i < 4 ? "h-52" : "h-44"} ${
                    i === 1 || i === 3 ? "sm:mt-6" : ""
                  }`}
                  style={{ boxShadow: shadowStyle }}
                >
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              ))}
              <div
                className="flex flex-col justify-between rounded-[20px] bg-[#EADBC8] p-5 sm:col-span-2"
                style={{ boxShadow: shadowStyle }}
              >
                <span className="font-mono-meta text-[11px] uppercase text-[#9D3D26]">
                  LỜI NHẮN BƯU THIẾP
                </span>
                <p className="font-headline text-[18px] italic text-[#1B1C1A]">
                  <EditableText
                    value={templateTexts["airmail:note"]}
                    fallback="“Giữ lại vé tàu, cuống thẻ lên máy bay và những tấm ảnh đẹp nhất của hành trình.”"
                    canEdit={canEdit}
                    multiline
                    onSave={(v) => onChangeText("airmail:note", v)}
                  />
                </p>
                <span className="font-mono-meta text-[11px] text-[#56423D]">
                  {authorName} · 2026
                </span>
              </div>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* MẪU 04 — BÀN SOI PHIM DARKROOM (35MM)                     */}
        {/* ========================================================= */}
        {templateId === "darkroom" && (
          <div className="space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#56423D]/60 pb-5">
              <div>
                <span className="font-mono-meta text-[11px] uppercase tracking-widest text-[#FFB4A2]">
                  CONTACT SHEET · KODAK PORTRA 400
                </span>
                <h1 className="mt-1 font-headline text-[34px] font-bold italic text-[#E4E2DF] lg:text-[42px]">
                  {t("title", tripTitle)}
                </h1>
              </div>
              <div className="flex items-center gap-2 font-mono-meta text-[11px]">
                <span className="rounded-full border border-[#56423D] bg-[#2A2927] px-3 py-1.5 text-[#FFB4A2]">
                  f/2.8 · 1/250s
                </span>
                <span className="rounded-full border border-[#56423D] bg-[#2A2927] px-3 py-1.5 text-[#E4E2DF]">
                  {t("mood", "Tâm trạng: Trầm lắng")}
                </span>
              </div>
            </div>

            <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div
                  className="rounded-[6px] border-2 border-[#FFB4A2] bg-[#2A2927] p-3"
                  style={{ transform: "rotate(-1.5deg)", boxShadow: shadowStyle }}
                >
                  <div className="h-80 overflow-hidden rounded-[2px]">
                    <PhotoSlot photos={photos} index={0} dark canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono-meta text-[11px]">
                    <span className="text-[#FFB4A2]">★ CHỌN IN · 11A</span>
                    <span className="text-[#DDC0BA]">{gpsLabel}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                {[
                  { indices: [1, 2, 3], rot: "1deg" },
                  { indices: [4, 5, 6], rot: "-1deg" },
                ].map((strip, si) => (
                  <div
                    key={si}
                    className="rounded-[6px] border border-[#56423D]/60 bg-[#242321] p-3"
                    style={{ transform: `rotate(${strip.rot})`, boxShadow: shadowStyle }}
                  >
                    <div
                      className="mb-2"
                      style={{
                        height: 8,
                        backgroundImage:
                          "repeating-linear-gradient(to right, transparent 0px, transparent 10px, rgba(250,248,245,0.22) 10px, rgba(250,248,245,0.22) 20px, transparent 20px, transparent 30px)",
                      }}
                    />
                    <div className="grid grid-cols-3 gap-2.5">
                      {strip.indices.map((idx) => (
                        <div key={idx} className="h-36 overflow-hidden rounded-[2px]">
                          <PhotoSlot photos={photos} index={idx} dark canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                        </div>
                      ))}
                    </div>
                    <div
                      className="mt-2"
                      style={{
                        height: 8,
                        backgroundImage:
                          "repeating-linear-gradient(to right, transparent 0px, transparent 10px, rgba(250,248,245,0.22) 10px, rgba(250,248,245,0.22) 20px, transparent 20px, transparent 30px)",
                      }}
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-2 items-center gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {[7, 8, 9, 10, 11].map((idx) => (
                <div key={idx} className="h-32 overflow-hidden rounded-[2px] border border-[#56423D]">
                  <PhotoSlot photos={photos} index={idx} dark canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              ))}
              <div
                className="col-span-2 rounded-[3px] bg-[#EADBC8] p-4 text-[#1B1C1A]"
                style={{ transform: "rotate(1.5deg)", boxShadow: shadowStyle }}
              >
                <span className="block font-mono-meta text-[11px] uppercase text-[#9D3D26]">
                  TÚI PHIM · LAB SÀI GÒN
                </span>
                <p className="mt-1 font-headline text-[14px] italic">
                  {t("labNote", `“${photos.length || 12} khung hình đã scan độ phân giải cao.”`)}
                </p>
              </div>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* MẪU 05 — BẢN ĐỒ GPS & GHIM ẢNH TRÒN                       */}
        {/* ========================================================= */}
        {templateId === "gps-map" && (
          <div className="space-y-8">
            <section
              className="relative h-[520px] overflow-hidden rounded-[20px] border border-[#DDC0BA]/70 bg-[#F2F5F0] p-6"
              style={{ boxShadow: shadowStyle }}
            >
              <svg viewBox="0 0 1000 460" className="h-full w-full opacity-90" aria-hidden="true">
                <path
                  d="M120 340 C260 120, 440 380, 560 200 C680 60, 810 260, 900 140"
                  fill="none"
                  stroke="#C2593F"
                  strokeWidth="4"
                  strokeDasharray="10 8"
                />
              </svg>

              <div
                className="absolute left-6 top-6 rounded-[14px] bg-white/90 px-5 py-3.5 backdrop-blur-md"
                style={{ boxShadow: shadowStyle }}
              >
                <span className="font-mono-meta text-[11px] uppercase text-[#9D3D26]">
                  {totalDistanceKm} KM · {Math.max(4, photos.length)} ĐIỂM DỪNG
                </span>
                <h1 className="font-headline text-[22px] font-semibold italic text-[#1B1C1A]">
                  {t("title", `Lộ trình ${tripTitle}`)}
                </h1>
              </div>

              <div
                className="absolute right-6 top-6 flex items-center gap-1.5 rounded-full bg-[#FFF6D6] px-4 py-2 text-[11px] font-medium"
                style={{ boxShadow: shadowStyle }}
              >
                <Compass className="h-4 w-4 text-[#9D3D26]" />
                {t("mood", "Tâm trạng: Phiêu lưu")}
              </div>

              {[
                { idx: 0, pos: "bottom-12 left-12", label: photos[0]?.caption || "Điểm 1", highlight: false },
                { idx: 1, pos: "top-32 left-1/3 hidden sm:flex", label: photos[1]?.caption || "Điểm 2", highlight: false },
                { idx: 2, pos: "bottom-20 left-1/2 hidden md:flex", label: photos[2]?.caption || "Điểm 3", highlight: false },
                { idx: 3, pos: "top-28 right-12", label: photos[3]?.caption || "Điểm 4", highlight: true },
              ].map((pin) => (
                <div key={pin.idx} className={`absolute flex flex-col items-center ${pin.pos}`}>
                  <div
                    className={`overflow-hidden rounded-full border-4 ${
                      pin.highlight ? "h-28 w-28 border-[#9D3D26]" : "h-24 w-24 border-white"
                    }`}
                    style={{ boxShadow: shadowStyle }}
                  >
                    <PhotoSlot photos={photos} index={pin.idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                  </div>
                  <span
                    className={`mt-1.5 max-w-[140px] truncate rounded-full px-2.5 py-0.5 font-mono-meta text-[11px] ${
                      pin.highlight ? "bg-[#9D3D26] text-white" : "bg-white text-[#1B1C1A]"
                    }`}
                    style={{ boxShadow: shadowStyle }}
                  >
                    {pin.idx + 1} · {pin.label}
                  </span>
                </div>
              ))}
            </section>

            <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[4, 5, 6, 7].map((idx) => (
                <div key={idx} className="h-36 overflow-hidden rounded-[14px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              ))}
              <div
                className="col-span-2 flex flex-col justify-between rounded-[14px] border border-[#DDC0BA]/60 bg-white p-4"
                style={{ boxShadow: shadowStyle }}
              >
                <span className="font-mono-meta text-[11px] uppercase text-[#9D3D26]">
                  GHI CHÚ LỘ TRÌNH
                </span>
                <p className="font-headline text-[14px] italic text-[#1B1C1A]">
                  <EditableText
                    value={templateTexts["gps-map:note"]}
                    fallback="“Ảnh tự động gắn ghim tròn ngay trên bản đồ theo tọa độ EXIF của chuyến đi.”"
                    canEdit={canEdit}
                    multiline
                    onSave={(v) => onChangeText("gps-map:note", v)}
                  />
                </p>
              </div>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* MẪU 06 — GÓC CÀ PHÊ & HÓA ĐƠN NHIỆT                       */}
        {/* ========================================================= */}
        {templateId === "cafe-receipt" && (
          <div className="space-y-10">
            <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div
                className="relative h-[470px] overflow-hidden rounded-[20px] lg:col-span-5"
                style={{ boxShadow: shadowStyle }}
              >
                <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="font-mono-meta text-[11px] uppercase opacity-85">
                    {t("time", "08:30 SÁNG · FOOD TOUR")}
                  </span>
                  <h1 className="mt-1 font-headline text-[28px] font-semibold italic">
                    {t("title", tripTitle)}
                  </h1>
                </div>
              </div>

              <div
                className="space-y-4 rounded-[14px] border border-dashed border-[#DDC0BA] bg-white p-6 lg:col-span-4"
                style={{ boxShadow: shadowStyle }}
              >
                <div className="border-b border-dashed border-[#DDC0BA] pb-3 text-center">
                  <span className="font-mono-meta text-[11px] uppercase tracking-widest text-[#9D3D26]">
                    PHIẾU THƯỞNG THỨC
                  </span>
                  <h2 className="mt-1 font-headline text-[18px] italic">{t("receiptTitle", tripTitle)}</h2>
                </div>
                <div className="space-y-2.5 font-mono-meta text-[12px] text-[#1B1C1A]">
                  <div className="flex justify-between gap-2">
                    <span>{t("item1", "Bạc xỉu nóng ít đá")}</span>
                    <span>{t("price1", "45.000đ")}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>{t("item2", "Bánh sừng bò bơ")}</span>
                    <span>{t("price2", "35.000đ")}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>{t("item3", "Trà ô long đặc sản")}</span>
                    <span>{t("price3", "50.000đ")}</span>
                  </div>
                </div>
                <div className="flex justify-between border-t border-dashed border-[#DDC0BA] pt-3 font-mono-meta text-[11px] font-bold text-[#9D3D26]">
                  <span>ĐÁNH GIÁ: 5/5 ★</span>
                  <span>{t("total", "TỔNG: 130.000đ")}</span>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-3">
                <div className="space-y-2 rounded-[14px] bg-[#EADBC8] p-5" style={{ boxShadow: shadowStyle }}>
                  <span className="font-mono-meta text-[11px] uppercase text-[#9D3D26]">TÂM TRẠNG</span>
                  <p className="font-headline text-[15px] italic text-[#1B1C1A]">
                    <EditableText
                      value={templateTexts["cafe-receipt:mood"]}
                      fallback="“Ấm áp bên khung cửa kính, mùi cà phê rang mới thoang thoảng cả buổi sáng.”"
                      canEdit={canEdit}
                      multiline
                      onSave={(v) => onChangeText("cafe-receipt:mood", v)}
                    />
                  </p>
                </div>
                <div
                  className="mx-auto h-48 w-48 overflow-hidden rounded-full border-4 border-white"
                  style={{ boxShadow: shadowStyle }}
                >
                  <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              </div>
            </section>

            <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[2, 3, 4, 5, 6, 7, 8].map((idx, i) => (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-[20px] ${i < 4 ? "h-48" : "h-44"}`}
                  style={{ boxShadow: shadowStyle }}
                >
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              ))}
              <div
                className="flex flex-col justify-between rounded-[20px] bg-[#FFF6D6] p-5"
                style={{ boxShadow: shadowStyle }}
              >
                <span className="font-mono-meta text-[11px] uppercase text-[#9D3D26]">QUÁN QUEN</span>
                <p className="font-headline text-[14px] italic text-[#1B1C1A]">
                  {t("closing", "“Lưu lại những quán ngon đáng quay lại nhất chuyến đi.”")}
                </p>
              </div>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* MẪU 07 — SÁCH ẢNH SWISS-JAPANESE                          */}
        {/* ========================================================= */}
        {templateId === "photobook" && (
          <section
            className="grid grid-cols-1 overflow-hidden rounded-[14px] border border-[#DDC0BA]/60 bg-white lg:grid-cols-12"
            style={{ boxShadow: shadowStyle }}
          >
            <div className="relative h-[500px] lg:col-span-6 lg:h-[670px]">
              <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
              <div className="absolute left-6 top-6 rounded-full bg-white/90 px-3.5 py-1.5 font-mono-meta text-[11px] text-[#1B1C1A] backdrop-blur-md">
                {t("pill", `Tâm trạng: Tự do · ${tripTitle}`)}
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[#DDC0BA]/50 p-8 sm:p-12 lg:col-span-6 lg:border-l lg:border-t-0">
              <div className="flex items-center justify-between font-mono-meta text-[11px] text-[#56423D]">
                <span>CHƯƠNG 02 · PHÓNG SỰ ẢNH</span>
                <span>TRANG 12 — 13</span>
              </div>

              <div className="my-8 space-y-4">
                <h1 className="font-headline text-[34px] font-bold italic leading-tight text-[#1B1C1A] lg:text-[40px]">
                  {t("title", tripTitle)}
                </h1>
                <p className="text-[14px] leading-relaxed text-[#56423D]">
                  <EditableText
                    value={templateTexts["photobook:story"]}
                    fallback="Mỗi khúc cua mở ra một khoảng trời mới, nơi ánh sáng sớm và nhịp sống chậm rãi biến chuyến đi thành những trang sách ảnh không bao giờ cũ."
                    canEdit={canEdit}
                    multiline
                    onSave={(v) => onChangeText("photobook:story", v)}
                  />
                </p>
              </div>

              <div className="space-y-3">
                <span className="block font-mono-meta text-[11px] uppercase text-[#9D3D26]">
                  BẢN MỤC LỤC ẢNH · 06 KHUNG
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {[1, 2, 3, 4, 5, 6].map((idx) => (
                    <div key={idx} className="h-24 overflow-hidden rounded-[3px]">
                      <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* MẪU 08 — MOODBOARD PANTONE (ARE.NA)                       */}
        {/* ========================================================= */}
        {templateId === "pantone" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono-meta text-[11px] uppercase tracking-widest text-[#9D3D26]">
                  MOODBOARD · ARE.NA STYLE
                </span>
                <h1 className="mt-1 font-headline text-[34px] font-bold italic text-[#1B1C1A] lg:text-[40px]">
                  {t("title", `Bảng màu · ${tripTitle}`)}
                </h1>
              </div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6D6] px-4 py-2 text-[11px] font-medium"
                style={{ boxShadow: shadowStyle }}
              >
                <CloudSun className="h-4 w-4 text-[#4C6544]" />
                {t("mood", "Tâm trạng: Bình yên · 20°C")}
              </span>
            </div>

            <section className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {[
                { name: "Đất nung", code: "PANTONE · TERRACOTTA", hex: "#9D3D26" },
                { name: "Xanh thông", code: "PANTONE · PINE SAGE", hex: "#4C6544" },
                { name: "Chàm sương", code: "PANTONE · MIST INDIGO", hex: "#355B9F" },
                { name: "Giấy Kraft", code: "PANTONE · WARM KRAFT", hex: "#EADBC8" },
              ].map((sw) => (
                <div
                  key={sw.code}
                  className="space-y-2.5 rounded-[14px] bg-white p-3"
                  style={{ boxShadow: shadowStyle }}
                >
                  <div className="h-32 rounded-[8px]" style={{ backgroundColor: sw.hex }} />
                  <div className="font-mono-meta text-[11px]">
                    <strong className="text-[#1B1C1A]">{sw.name}</strong>
                    <span className="block text-[#56423D]">{sw.code}</span>
                  </div>
                </div>
              ))}
            </section>

            <section className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              <div className="col-span-2 h-64 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
              </div>
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="h-64 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              ))}
              {[4, 5, 6].map((idx) => (
                <div key={idx} className="h-48 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              ))}
              <div className="col-span-2 h-48 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                <PhotoSlot photos={photos} index={7} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
              </div>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* MẪU 09 — SỔ TAY HOBONICHI (TIMELINE)                      */}
        {/* ========================================================= */}
        {templateId === "hobonichi" && (
          <article
            className="mx-auto max-w-[1120px] space-y-8 rounded-[20px] border border-[#DDC0BA]/70 p-6 sm:p-10"
            style={{
              backgroundColor: "#FFFDF9",
              backgroundImage:
                "linear-gradient(to right, rgba(50,88,156,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(50,88,156,0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              boxShadow: shadowStyle,
            }}
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDC0BA]/50 pb-4">
              <div>
                <span className="font-mono-meta text-[11px] uppercase text-[#9D3D26]">
                  HOBONICHI TECHO · NHẬT KÝ HÀNH TRÌNH
                </span>
                <h1 className="mt-1 font-headline text-[34px] font-bold italic text-[#1B1C1A] lg:text-[40px]">
                  {t("title", `Một ngày chậm ở ${tripTitle}`)}
                </h1>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6D6] px-3.5 py-1.5 text-[11px] font-medium">
                <Feather className="h-3.5 w-3.5 text-[#9D3D26]" />
                {t("mood", "Tâm trạng: Sâu lắng")}
              </span>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
                <div className="pt-1 font-mono-meta text-[11px] font-semibold text-[#9D3D26] md:col-span-2">
                  06:15 AM
                </div>
                <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12 md:col-span-10">
                  <div className="space-y-2 sm:col-span-7">
                    <h2 className="font-headline text-[19px] font-semibold italic">
                      {t("t1", "Khởi đầu ngày mới")}
                    </h2>
                    <p className="text-[13px] leading-relaxed text-[#56423D]">
                      {t("d1", "Dạo bước sớm khi không khí còn mát lạnh và ánh nắng đầu tiên vừa ló dạng.")}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:col-span-5">
                    {[0, 1].map((idx) => (
                      <div key={idx} className="h-28 overflow-hidden rounded-[6px]" style={{ boxShadow: shadowStyle }}>
                        <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 items-start gap-6 border-t border-[#DDC0BA]/40 pt-6 md:grid-cols-12">
                <div className="pt-1 font-mono-meta text-[11px] font-semibold text-[#4C6544] md:col-span-2">
                  09:00 AM
                </div>
                <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12 md:col-span-10">
                  <div className="grid grid-cols-2 gap-2.5 sm:col-span-5">
                    {[2, 3].map((idx) => (
                      <div key={idx} className="h-28 overflow-hidden rounded-[6px]" style={{ boxShadow: shadowStyle }}>
                        <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 sm:col-span-7">
                    <h2 className="font-headline text-[19px] font-semibold italic">
                      {t("t2", "Cà phê & điểm dừng chân")}
                    </h2>
                    <p className="text-[13px] leading-relaxed text-[#56423D]">
                      {t("d2", "Ghé quán quen, thưởng thức đồ uống ấm và ghi lại vài dòng cảm xúc.")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 items-start gap-6 border-t border-[#DDC0BA]/40 pt-6 md:grid-cols-12">
                <div className="pt-1 font-mono-meta text-[11px] font-semibold text-[#355B9F] md:col-span-2">
                  20:30 PM
                </div>
                <div className="space-y-3 md:col-span-10">
                  <h2 className="font-headline text-[19px] font-semibold italic">
                    {t("t3", "Trang ảnh cuối ngày")}
                  </h2>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[4, 5, 6, 7].map((idx) => (
                      <div key={idx} className="h-32 overflow-hidden rounded-[6px]" style={{ boxShadow: shadowStyle }}>
                        <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* ========================================================= */}
        {/* MẪU 10 — ĐIỆN ẢNH WIDESCREEN & GPS HUD                    */}
        {/* ========================================================= */}
        {templateId === "widescreen" && (
          <div className="space-y-8">
            <section
              className="relative h-[440px] overflow-hidden rounded-[20px] bg-[#1C1B1A]"
              style={{ boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25" />
              <div className="absolute left-6 right-6 top-6 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 font-mono-meta text-[11px] text-white backdrop-blur-md">
                  {gpsLabel}
                </span>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 font-mono-meta text-[11px] text-white backdrop-blur-md">
                    {totalDistanceKm} KM · 35MM
                  </span>
                  <span className="rounded-full bg-[#FFF6D6] px-3.5 py-1.5 text-[11px] font-medium text-[#1B1C1A]">
                    {t("mood", "Tâm trạng: Tự do")}
                  </span>
                </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 max-w-2xl text-white">
                <span className="font-mono-meta text-[11px] uppercase tracking-widest opacity-85">
                  TOÀN CẢNH ĐIỆN ẢNH · 35MM F/2.8
                </span>
                <h1 className="mt-1 font-headline text-[34px] font-bold italic lg:text-[42px]">
                  {t("title", tripTitle)}
                </h1>
              </div>
            </section>

            <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="relative col-span-2 h-56 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 font-mono-meta text-[11px] text-[#1B1C1A]">
                  {gpsLabel}
                </span>
              </div>
              {[2, 3].map((idx) => (
                <div key={idx} className="h-56 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              ))}
              {[4, 5, 6, 7].map((idx) => (
                <div key={idx} className="h-48 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} templateId={templateId} templatePhotoMap={templatePhotoMap} templateFocalMap={templateFocalMap} dragSlotIndex={dragSlotIndex} dragOverSlotIndex={dragOverSlotIndex} onStartDragSlot={setDragSlotIndex} onDragOverSlot={setDragOverSlotIndex} onDropOnSlot={handleDropOnSlot} onOpenSlotPicker={setPickerSlotIdx} onCycleSlotFocal={handleCycleSlotFocal} onClearSlot={handleClearSlot} onUpdatePhotoCaption={onUpdatePhotoCaption} onCyclePhotoFilter={onCyclePhotoFilter} />
                </div>
              ))}
            </section>
          </div>
        )}
        {/* ========================================================= */}
        {/* EXTENSIBLE MAGAZINE CHAPTERS — 6 DIVERSE EDITORIAL BLOCKS */}
        {extraBlocks.length > 0 && (
          <div className="mt-12 space-y-10">
            {extraBlocks.map((blk, idx) => {
              const quoteTheme = blk.theme || "cream";
              const isDarkBlock =
                blk.kind === "filmstrip" ||
                (blk.kind === "quote" &&
                  (quoteTheme === "terracotta" ||
                    quoteTheme === "forest" ||
                    quoteTheme === "charcoal"));

              const isMinimalSwiss = templateId === "photobook" || templateId === "pantone";
              const cardStyleClass =
                blk.kind === "panorama"
                  ? "border-transparent bg-[#141312] text-white p-0"
                  : blk.kind === "filmstrip"
                  ? isDark
                    ? "border-[#34322E] bg-[#171615] text-[#FAF8F5]"
                    : "border-[#D8CFC4] bg-[#24211F] text-[#FAF8F5]"
                  : blk.kind === "quote"
                  ? quoteTheme === "terracotta"
                    ? "border-[#7E2F1C] bg-[#9D3D26] text-[#FAF3E8]"
                    : quoteTheme === "forest"
                    ? "border-[#2E4234] bg-[#354B3B] text-[#F4F6F0]"
                    : quoteTheme === "charcoal"
                    ? "border-[#363432] bg-[#1E1D1B] text-[#FAF8F5]"
                    : isDark
                    ? "border-[#383633] bg-[#242321] text-[#FAF8F5]"
                    : "border-[#E5D7C8] bg-[#FAF5EB] text-[#1C1B1A]"
                  : isDark
                  ? "border-[#33312E] bg-[#232220]/95 text-[#FAF8F5]"
                  : blk.kind === "polaroid"
                  ? "border-[#E6DACB] bg-[#F7F1E7] text-[#1C1B1A]"
                  : blk.kind === "foodspot"
                  ? "border-[#EAE0D5] bg-[#FCF9F4] text-[#1C1B1A]"
                  : "border-[#EAE2D9] bg-white text-[#1C1B1A]";

              const commonSlotProps = {
                photos,
                dark: isDark || isDarkBlock,
                canEdit,
                onTriggerUpload,
                templateTexts,
                onChangeText,
                templateId,
                templatePhotoMap,
                templateFocalMap,
                dragSlotIndex,
                dragOverSlotIndex,
                onStartDragSlot: setDragSlotIndex,
                onDragOverSlot: setDragOverSlotIndex,
                onDropOnSlot: handleDropOnSlot,
                onOpenSlotPicker: setPickerSlotIdx,
                onCycleSlotFocal: handleCycleSlotFocal,
                onClearSlot: handleClearSlot,
                onUpdatePhotoCaption,
                onCyclePhotoFilter,
              };

              return (
                <section
                  key={blk.id}
                  className={`group/blk relative overflow-hidden rounded-[24px] border shadow-sm break-inside-avoid ${
                    blk.kind === "panorama" ? "" : "p-6 sm:p-8"
                  } ${cardStyleClass}`}
                >
                  {canEdit && (
                    <div className="absolute right-4 top-4 z-30 flex items-center gap-1 rounded-full bg-[#1C1B1A]/85 p-1 text-white opacity-0 shadow-lg backdrop-blur-md transition group-hover/blk:opacity-100 print:hidden">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveExtraBlock(idx, -1)}
                        title="Đưa lên trên"
                        className="rounded-full p-1.5 hover:bg-white/15 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === extraBlocks.length - 1}
                        onClick={() => handleMoveExtraBlock(idx, 1)}
                        title="Đưa xuống dưới"
                        className="rounded-full p-1.5 hover:bg-white/15 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCycleBlockKind(blk)}
                        title="Đổi kiểu bố cục khối này"
                        className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-medium hover:bg-white/15 cursor-pointer"
                      >
                        <RefreshCw className="h-3 w-3" />
                        <span>Đổi kiểu</span>
                      </button>
                      {blk.kind === "quote" && (
                        <button
                          type="button"
                          title="Đổi tông màu"
                          onClick={() => {
                            const order: Array<"cream" | "terracotta" | "forest" | "charcoal"> = [
                              "cream",
                              "terracotta",
                              "forest",
                              "charcoal",
                            ];
                            const next = order[(order.indexOf(quoteTheme) + 1) % order.length];
                            handleUpdateExtraBlock(blk.id, { theme: next });
                          }}
                          className="rounded-full p-1.5 hover:bg-white/15 cursor-pointer"
                        >
                          <Palette className="h-3 w-3" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDuplicateExtraBlock(blk)}
                        title="Nhân bản khối này"
                        className="rounded-full p-1.5 hover:bg-white/15 cursor-pointer"
                      >
                        <Copy className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteExtraBlock(blk.id)}
                        title="Xóa khối này"
                        className="rounded-full p-1.5 hover:bg-[#BA1A1A] cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  )}

                  {/* 0A. ASYMMETRIC 1+2 EDITORIAL SPREAD */}
                  {blk.kind === "asymmetric" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-current/12 pb-3">
                        <div>
                          <div className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#9D3D26]">
                            <EditableText
                              value={blk.meta}
                              fallback="GALLERY SPREAD"
                              canEdit={canEdit}
                              onSave={(v) => handleUpdateExtraBlock(blk.id, { meta: v })}
                            />
                          </div>
                          <h3 className="mt-1 font-headline text-[24px] font-bold italic leading-tight">
                            <EditableText
                              value={blk.title}
                              fallback="Trang ảnh Bất đối xứng"
                              canEdit={canEdit}
                              onSave={(v) => handleUpdateExtraBlock(blk.id, { title: v })}
                            />
                          </h3>
                        </div>
                        <p className="max-w-sm text-[13px] opacity-75">
                          <EditableText
                            value={blk.body}
                            fallback="Một khung hình lớn đi cùng hai góc nhỏ bên cạnh."
                            canEdit={canEdit}
                            onSave={(v) => handleUpdateExtraBlock(blk.id, { body: v })}
                          />
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                        <div className={`lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden ${isMinimalSwiss ? "rounded-xs" : "rounded-2xl"}`}>
                          <PhotoSlot {...commonSlotProps} index={blk.baseSlot} />
                        </div>
                        <div className="lg:col-span-5 grid grid-cols-2 gap-4 lg:grid-cols-1">
                          <div className={`aspect-[16/10] overflow-hidden ${isMinimalSwiss ? "rounded-xs" : "rounded-2xl"}`}>
                            <PhotoSlot {...commonSlotProps} index={blk.baseSlot + 1} />
                          </div>
                          <div className={`aspect-[16/10] overflow-hidden ${isMinimalSwiss ? "rounded-xs" : "rounded-2xl"}`}>
                            <PhotoSlot {...commonSlotProps} index={blk.baseSlot + 2} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 0B. HOBONICHI GRID TIMELINE */}
                  {blk.kind === "timeline" && (
                    <div
                      className="rounded-xl p-5 sm:p-6"
                      style={{
                        backgroundImage: isDark
                          ? "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)"
                          : "linear-gradient(to right, rgba(53,91,159,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,91,159,0.09) 1px, transparent 1px)",
                        backgroundSize: "22px 22px",
                      }}
                    >
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#355B9F]/20 pb-3">
                        <h3 className="font-headline text-[22px] font-bold">
                          <EditableText
                            value={blk.title}
                            fallback="Nhật ký theo mốc giờ"
                            canEdit={canEdit}
                            onSave={(v) => handleUpdateExtraBlock(blk.id, { title: v })}
                          />
                        </h3>
                        <span className="rounded-full bg-[#355B9F]/12 px-3 py-1 font-mono-meta text-[10px] font-semibold text-[#355B9F]">
                          <EditableText
                            value={blk.meta}
                            fallback="HOBONICHI LOG"
                            canEdit={canEdit}
                            onSave={(v) => handleUpdateExtraBlock(blk.id, { meta: v })}
                          />
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
                        <div className="lg:col-span-5 whitespace-pre-line font-mono-meta text-[12.5px] leading-8 opacity-90">
                          <EditableText
                            value={blk.body}
                            fallback={"08:30 · Cà phê sáng\n14:15 · Dạo phố\n19:00 · Ăn tối"}
                            multiline
                            canEdit={canEdit}
                            onSave={(v) => handleUpdateExtraBlock(blk.id, { body: v })}
                          />
                        </div>
                        <div className="lg:col-span-7 grid grid-cols-3 gap-3">
                          {[0, 1, 2].map((off) => (
                            <div key={off} className="space-y-1.5">
                              <div className="aspect-[3/4] overflow-hidden rounded-lg border border-current/10">
                                <PhotoSlot {...commonSlotProps} index={blk.baseSlot + off} />
                              </div>
                              <div className="font-mono-meta text-[9.5px] uppercase tracking-wider opacity-60 text-center">
                                {off === 0 ? "08:30 AM" : off === 1 ? "02:15 PM" : "07:00 PM"}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 0C. AIRMAIL POSTCARD & STAMP */}
                  {blk.kind === "postcard" && (
                    <div className="overflow-hidden rounded-xl border border-current/15">
                      <div
                        className="h-2 w-full"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(-45deg, #9D3D26 0 12px, transparent 12px 20px, #355B9F 20px 32px, transparent 32px 40px)",
                        }}
                      />
                      <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12">
                        <div className="lg:col-span-7 aspect-[16/10] overflow-hidden rounded-lg">
                          <PhotoSlot {...commonSlotProps} index={blk.baseSlot} />
                        </div>
                        <div className="lg:col-span-5 flex flex-col justify-between border-t border-dashed border-current/20 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="font-mono-meta text-[9.5px] uppercase tracking-[0.2em] text-[#355B9F]">
                                <EditableText
                                  value={blk.meta}
                                  fallback="PAR AVION · AIRMAIL"
                                  canEdit={canEdit}
                                  onSave={(v) => handleUpdateExtraBlock(blk.id, { meta: v })}
                                />
                              </div>
                              <h3 className="mt-1 font-headline text-[22px] font-bold italic">
                                <EditableText
                                  value={blk.title}
                                  fallback="Gửi từ chuyến đi"
                                  canEdit={canEdit}
                                  onSave={(v) => handleUpdateExtraBlock(blk.id, { title: v })}
                                />
                              </h3>
                            </div>
                            <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-sm border border-dashed border-[#9D3D26]/60 text-[8px] font-mono-meta text-[#9D3D26]">
                              <span>VN</span>
                              <span>POST</span>
                            </div>
                          </div>
                          <p className="mt-4 text-[13.5px] leading-relaxed opacity-85">
                            <EditableText
                              value={blk.body}
                              fallback="Viết vài dòng bưu thiếp gửi lại cho chính mình..."
                              multiline
                              canEdit={canEdit}
                              onSave={(v) => handleUpdateExtraBlock(blk.id, { body: v })}
                            />
                          </p>
                          <div className="mt-4 border-t border-current/15 pt-2 font-mono-meta text-[10px] opacity-60">
                            {authorName} · {tripTitle}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 0D. PANTONE COLOR SWATCH GALLERY */}
                  {blk.kind === "pantone" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-headline text-[22px] font-bold">
                          <EditableText
                            value={blk.title}
                            fallback="Bảng màu của chặng này"
                            canEdit={canEdit}
                            onSave={(v) => handleUpdateExtraBlock(blk.id, { title: v })}
                          />
                        </h3>
                        <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] opacity-65">
                          <EditableText
                            value={blk.meta}
                            fallback="PANTONE ARCHIVE"
                            canEdit={canEdit}
                            onSave={(v) => handleUpdateExtraBlock(blk.id, { meta: v })}
                          />
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {[
                          { code: "PANTONE 17-1450", name: "Đất nung chiều", hex: "#9D3D26" },
                          { code: "PANTONE 16-5815", name: "Xanh rêu thông", hex: "#4C6544" },
                          { code: "PANTONE 14-0935", name: "Nắng bơ ấm", hex: "#D6A85A" },
                        ].map((sw, off) => (
                          <div
                            key={sw.code}
                            className={`overflow-hidden border shadow-xs ${
                              isDark
                                ? "border-[#383633] bg-[#1C1B1A]"
                                : "border-[#E5DDD3] bg-white"
                            }`}
                          >
                            <div className="aspect-square overflow-hidden">
                              <PhotoSlot {...commonSlotProps} index={blk.baseSlot + off} />
                            </div>
                            <div className="flex items-center justify-between px-3.5 py-3">
                              <div>
                                <div className="font-mono-meta text-[10px] font-bold tracking-wider">
                                  {sw.code}
                                </div>
                                <div className="text-[11.5px] opacity-70">{sw.name}</div>
                              </div>
                              <span
                                className="h-5 w-5 rounded-full border border-black/15"
                                style={{ backgroundColor: sw.hex }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 0E. GPS ROUTE MILESTONES */}
                  {blk.kind === "milestone" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-headline text-[22px] font-bold">
                          <EditableText
                            value={blk.title}
                            fallback="3 chặng dừng chân đáng nhớ"
                            canEdit={canEdit}
                            onSave={(v) => handleUpdateExtraBlock(blk.id, { title: v })}
                          />
                        </h3>
                        <span className="font-mono-meta text-[10px] uppercase tracking-widest text-[#9D3D26]">
                          <EditableText
                            value={blk.meta}
                            fallback="GPS MILESTONES"
                            canEdit={canEdit}
                            onSave={(v) => handleUpdateExtraBlock(blk.id, { meta: v })}
                          />
                        </span>
                      </div>
                      <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-3">
                        <div className="pointer-events-none hidden sm:block absolute left-16 right-16 top-20 h-0 border-t-2 border-dashed border-[#9D3D26]/40" />
                        {[0, 1, 2].map((off) => (
                          <div key={off} className="relative z-10 flex flex-col items-center text-center">
                            <div className="h-40 w-40 overflow-hidden rounded-full border-4 border-[#9D3D26]/80 shadow-md">
                              <PhotoSlot {...commonSlotProps} index={blk.baseSlot + off} />
                            </div>
                            <span className="mt-3 rounded-full bg-[#9D3D26]/12 px-2.5 py-0.5 font-mono-meta text-[10px] font-semibold text-[#9D3D26]">
                              CHẶNG 0{off + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="text-center text-[13px] opacity-75">
                        <EditableText
                          value={blk.body}
                          fallback="Chặng 01 · Khởi hành | Chặng 02 · Điểm dừng chính | Chặng 03 · Hoàng hôn"
                          canEdit={canEdit}
                          onSave={(v) => handleUpdateExtraBlock(blk.id, { body: v })}
                        />
                      </p>
                    </div>
                  )}

                  {/* 1. CHAPTER */}
                  {blk.kind === "chapter" && (
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
                      <div className="lg:col-span-5 border-l-2 border-[#9D3D26]/45 pl-5 space-y-3">
                        <div className="font-mono-meta text-[10.5px] uppercase tracking-widest text-[#9D3D26]">
                          <EditableText
                            value={blk.meta}
                            fallback="CHƯƠNG MỚI"
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { meta: val })}
                          />
                        </div>
                        <h3 className="font-serif-editorial text-[28px] font-bold leading-snug">
                          <EditableText
                            value={blk.title}
                            fallback="Tiêu đề chương..."
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { title: val })}
                          />
                        </h3>
                        <div className="text-[14px] leading-relaxed opacity-85">
                          <EditableText
                            value={blk.body}
                            fallback="Viết nhật ký cho chặng này..."
                            canEdit={canEdit}
                            multiline
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { body: val })}
                          />
                        </div>
                      </div>
                      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[0, 1].map((offset) => (
                          <div key={offset} className="aspect-[4/3] overflow-hidden rounded-2xl">
                            <PhotoSlot {...commonSlotProps} index={blk.baseSlot + offset} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 2. FILMSTRIP 35MM DARKROOM */}
                  {blk.kind === "filmstrip" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-[#34322E] pb-3 font-mono-meta text-[10px] tracking-[0.2em] text-[#FFB4A2]">
                        <span>
                          <EditableText
                            value={blk.meta}
                            fallback="KODAK PORTRA 400"
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { meta: val })}
                          />
                        </span>
                        <div className="hidden sm:flex items-center gap-2">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <span key={i} className="h-2.5 w-4 rounded-[2px] bg-[#2D2B28] border border-[#46423D]" />
                          ))}
                        </div>
                        <span>35MM</span>
                      </div>
                      <h3 className="font-serif-editorial text-[22px] font-bold text-[#FAF8F5]">
                        <EditableText
                          value={blk.title}
                          fallback="Cuộn phim 35mm"
                          canEdit={canEdit}
                          onSave={(val) => handleUpdateExtraBlock(blk.id, { title: val })}
                        />
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[0, 1, 2].map((offset) => (
                          <div key={offset} className="space-y-1.5">
                            <div className="aspect-[4/3] overflow-hidden border-y-[8px] border-x-[4px] border-[#0E0D0C] bg-[#0E0D0C]">
                              <PhotoSlot {...commonSlotProps} index={blk.baseSlot + offset} />
                            </div>
                            <div className="flex justify-between font-mono-meta text-[9.5px] text-[#FFB4A2]/75 px-1">
                              <span>{String(idx * 3 + offset + 1).padStart(2, "0")}A</span>
                              <span>PORTRA 400</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 3. POLAROID & WASHI KRAFT COLLAGE */}
                  {blk.kind === "polaroid" && (
                    <div className="relative space-y-5">
                      <div className="pointer-events-none absolute -top-2 right-4 rotate-12 opacity-75">
                        {renderSvgArt("sunflower", 54)}
                      </div>
                      <div className="space-y-1">
                        <div className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#9D3D26]">
                          <EditableText
                            value={blk.meta}
                            fallback="SCRAPBOOK COLLAGE"
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { meta: val })}
                          />
                        </div>
                        <h3 className="font-serif-editorial text-[24px] font-bold">
                          <EditableText
                            value={blk.title}
                            fallback="Góc dán Polaroid & Băng keo"
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { title: val })}
                          />
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                        {[0, 1, 2].map((offset) => {
                          const tilt = offset === 0 ? "-2deg" : offset === 1 ? "1.5deg" : "-1.2deg";
                          const tapeBg =
                            offset === 0
                              ? "rgba(194,89,63,0.68)"
                              : offset === 1
                              ? "rgba(76,101,68,0.62)"
                              : "rgba(53,91,159,0.58)";
                          return (
                            <div
                              key={offset}
                              className="relative rounded-md bg-white p-2.5 pb-6 shadow-md transition hover:rotate-0"
                              style={{ transform: `rotate(${tilt})` }}
                            >
                              <span
                                className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-[2px]"
                                style={{ backgroundColor: tapeBg }}
                              />
                              <div className="aspect-[4/3] overflow-hidden rounded-xs">
                                <PhotoSlot {...commonSlotProps} index={blk.baseSlot + offset} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 4. FULL-BLEED PANORAMA 21:9 CINEMA BANNER */}
                  {blk.kind === "panorama" && (
                    <div className="relative">
                      <div className="aspect-[21/9] w-full overflow-hidden">
                        <PhotoSlot {...commonSlotProps} index={blk.baseSlot} />
                      </div>
                      <div className="flex flex-wrap items-end justify-between gap-4 bg-[#181716] px-6 py-4 text-white">
                        <div>
                          <div className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#FFB4A2]">
                            <EditableText
                              value={blk.meta}
                              fallback="CINEMA FRAME 21:9"
                              canEdit={canEdit}
                              onSave={(val) => handleUpdateExtraBlock(blk.id, { meta: val })}
                            />
                          </div>
                          <h3 className="mt-0.5 font-serif-editorial text-[24px] font-bold">
                            <EditableText
                              value={blk.title}
                              fallback="Khung hình toàn cảnh"
                              canEdit={canEdit}
                              onSave={(val) => handleUpdateExtraBlock(blk.id, { title: val })}
                            />
                          </h3>
                        </div>
                        <p className="max-w-md text-[13px] italic text-white/75">
                          <EditableText
                            value={blk.body}
                            fallback="Góc nhìn rộng nhất của chuyến đi hôm ấy."
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { body: val })}
                          />
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 5. FOOD & CAFE THERMAL RECEIPT + 2 SQUARE PHOTOS */}
                  {blk.kind === "foodspot" && (
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
                      <div className="relative lg:col-span-5 rounded-2xl border border-dashed border-[#CDB9A6] bg-white p-5 shadow-xs space-y-3">
                        <div className="pointer-events-none absolute -top-3 -right-3 rotate-6">
                          {renderSvgArt("iced-coffee", 50)}
                        </div>
                        <div className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] font-bold uppercase tracking-wider text-[#9D3D26]">
                          <Receipt className="h-3.5 w-3.5" />
                          <span>
                            <EditableText
                              value={blk.meta}
                              fallback="FOOD & CAFE LOG"
                              canEdit={canEdit}
                              onSave={(val) => handleUpdateExtraBlock(blk.id, { meta: val })}
                            />
                          </span>
                        </div>
                        <h3 className="font-serif-editorial text-[22px] font-bold text-[#1C1B1A]">
                          <EditableText
                            value={blk.title}
                            fallback="Góc quán quen & Món ngon"
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { title: val })}
                          />
                        </h3>
                        <div className="whitespace-pre-wrap border-t border-dashed border-[#E5DBD0] pt-3 font-mono-meta text-[12.5px] leading-7 text-[#4A3A34]">
                          <EditableText
                            value={blk.body}
                            fallback="Cà phê sữa đá · 45.000đ"
                            canEdit={canEdit}
                            multiline
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { body: val })}
                          />
                        </div>
                      </div>
                      <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                        {[0, 1].map((offset) => (
                          <div key={offset} className="aspect-square overflow-hidden rounded-2xl shadow-sm">
                            <PhotoSlot {...commonSlotProps} index={blk.baseSlot + offset} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* LEGACY TRIO SUPPORT */}
                  {blk.kind === "trio" && (
                    <div className="space-y-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-serif-editorial text-[20px] font-bold">
                          <EditableText
                            value={blk.title}
                            fallback="Bộ ảnh mở rộng"
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { title: val })}
                          />
                        </h3>
                        <span className="font-mono-meta text-[10.5px] opacity-65">
                          <EditableText
                            value={blk.meta}
                            fallback="3 KHUNG HÌNH"
                            canEdit={canEdit}
                            onSave={(val) => handleUpdateExtraBlock(blk.id, { meta: val })}
                          />
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[0, 1, 2].map((offset) => (
                          <div key={offset} className="aspect-[4/3] overflow-hidden rounded-2xl">
                            <PhotoSlot {...commonSlotProps} index={blk.baseSlot + offset} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 6. COLORED EDITORIAL PULL-QUOTE */}
                  {blk.kind === "quote" && (
                    <div className="relative mx-auto max-w-[780px] py-4 text-center space-y-3">
                      <div className="pointer-events-none absolute -bottom-3 -right-2 opacity-75">
                        {renderSvgArt("sparkle-stars", 52)}
                      </div>
                      <div className="font-mono-meta text-[10px] uppercase tracking-[0.24em] opacity-75">
                        <EditableText
                          value={blk.title}
                          fallback="TRÍCH DẪN HÀNH TRÌNH"
                          canEdit={canEdit}
                          onSave={(val) => handleUpdateExtraBlock(blk.id, { title: val })}
                        />
                      </div>
                      <blockquote className="font-serif-editorial text-[23px] sm:text-[28px] italic leading-relaxed">
                        <EditableText
                          value={blk.body}
                          fallback="Viết một câu trích dẫn hoặc suy ngẫm đáng nhớ..."
                          canEdit={canEdit}
                          multiline
                          onSave={(val) => handleUpdateExtraBlock(blk.id, { body: val })}
                        />
                      </blockquote>
                      <div className="font-mono-meta text-[11px] opacity-75">
                        —{" "}
                        <EditableText
                          value={blk.meta}
                          fallback={authorName}
                          canEdit={canEdit}
                          onSave={(val) => handleUpdateExtraBlock(blk.id, { meta: val })}
                        />
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {/* SLEEK EDITORIAL DIVIDER TO APPEND NEW MAGAZINE SECTIONS */}
        {canEdit && (
          <div className="relative mt-12 flex flex-col items-center print:hidden">
            <div className="flex w-full items-center gap-4">
              <div
                className={`h-px flex-1 ${
                  isDark ? "bg-[#383633]" : "bg-[#E2D8CE]"
                }`}
              />
              <button
                type="button"
                onClick={() => setAddBlockMenuOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[12px] font-medium transition cursor-pointer ${
                  addBlockMenuOpen
                    ? "border-[#9D3D26] bg-[#9D3D26] text-white shadow-sm"
                    : isDark
                    ? "border-[#45423E] bg-[#242321] text-[#E4E2DF] hover:border-[#FFB4A2] hover:text-[#FFB4A2]"
                    : "border-[#DDD0C4] bg-white text-[#4A3A34] shadow-2xs hover:border-[#9D3D26] hover:text-[#9D3D26]"
                }`}
              >
                <Plus className={`h-3.5 w-3.5 transition-transform ${addBlockMenuOpen ? "rotate-45" : ""}`} />
                <span>{addBlockMenuOpen ? "Đóng chọn khối" : "Thêm phần mới cho tạp chí"}</span>
              </button>
              <div
                className={`h-px flex-1 ${
                  isDark ? "bg-[#383633]" : "bg-[#E2D8CE]"
                }`}
              />
            </div>

            {addBlockMenuOpen && (() => {
              const nativeKinds = TEMPLATE_NATIVE_BLOCKS[templateId] || ["asymmetric", "chapter", "quote"];
              const nativeItems = nativeKinds
                .map((k) => ALL_BLOCK_CATALOG.find((c) => c.kind === k))
                .filter((x): x is (typeof ALL_BLOCK_CATALOG)[number] => Boolean(x));
              const otherItems = ALL_BLOCK_CATALOG.filter((c) => !nativeKinds.includes(c.kind));
              return (
                <div
                  className={`mt-4 w-full max-w-[820px] space-y-4 rounded-2xl border p-4 shadow-xl ${
                    isDark
                      ? "border-[#3F3E3B] bg-[#22201E] text-[#FAF8F5]"
                      : "border-[#E5DBD0] bg-white text-[#1C1B1A]"
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center gap-1.5 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9D3D26]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Khớp nhất với mẫu tạp chí đang mở</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {nativeItems.map((item) => (
                        <button
                          key={item.kind}
                          type="button"
                          onClick={() => {
                            handleAddExtraBlock(item.kind);
                            setAddBlockMenuOpen(false);
                          }}
                          className={`flex flex-col items-start rounded-xl border-2 p-3 text-left transition cursor-pointer ${
                            isDark
                              ? "border-[#FFB4A2]/50 bg-[#2E2A27] hover:border-[#FFB4A2]"
                              : "border-[#9D3D26]/35 bg-[#FFF8F3] hover:border-[#9D3D26]"
                          }`}
                        >
                          <span className="text-[12.5px] font-bold">{item.label}</span>
                          <span className="mt-0.5 text-[11px] opacity-75">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 font-mono-meta text-[10px] uppercase tracking-[0.18em] opacity-55">
                      Các kiểu bố cục khác (có thể phối tự do)
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {otherItems.map((item) => (
                        <button
                          key={item.kind}
                          type="button"
                          onClick={() => {
                            handleAddExtraBlock(item.kind);
                            setAddBlockMenuOpen(false);
                          }}
                          className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isDark
                              ? "border-[#34322E] bg-[#292725] hover:border-[#FFB4A2]/60"
                              : "border-[#EFE7DE] bg-[#FAF8F5] hover:border-[#9D3D26]/60 hover:bg-white"
                          }`}
                        >
                          <span className="text-[12px] font-semibold">{item.label}</span>
                          <span className="mt-0.5 text-[10.5px] opacity-65">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Dedicated bottom spacer so the floating dock NEVER overlaps the add-block bar */}
        <div className="h-28 print:hidden" />
      </div>

      {/* IN-PLACE CINEMATIC MAGAZINE SLIDESHOW OVERLAY (NEVER JUMPS TO FREEFORM!) */}
      {slideshowOpen && photos.length > 0 && (
        <div
          className="fixed inset-0 z-[720] flex flex-col items-center justify-center bg-[#141312]/95 p-6 text-white backdrop-blur-md print:hidden"
          onClick={() => setSlideshowOpen(false)}
        >
          <div
            className="relative flex w-full max-w-[960px] flex-col items-center gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between text-[12px] text-white/75">
              <span className="font-mono-meta uppercase tracking-[0.2em]">
                {tripTitle} · {slideshowIdx + 1} / {photos.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlideshowPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-[11.5px] font-medium text-white hover:bg-white/22 cursor-pointer"
                >
                  {slideshowPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                  <span>{slideshowPlaying ? "Tạm dừng" : "Tiếp tục"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSlideshowOpen(false)}
                  className="rounded-full bg-white/12 p-2 text-white hover:bg-white/25 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex w-full items-center justify-center">
              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={() => setSlideshowIdx((i) => (i - 1 + photos.length) % photos.length)}
                  className="absolute left-2 z-20 rounded-full bg-black/50 p-2.5 text-white hover:bg-black/80 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <div className="aspect-[16/10] w-full max-h-[68vh] overflow-hidden rounded-2xl bg-black shadow-2xl">
                <BlurHashImage
                  src={photos[slideshowIdx % photos.length].imageUrl}
                  alt={photos[slideshowIdx % photos.length].caption || tripTitle}
                  blurhash={photos[slideshowIdx % photos.length].blurHash}
                  filmOverlay={photos[slideshowIdx % photos.length].filmOverlay}
                  className="h-full w-full object-contain"
                />
              </div>

              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={() => setSlideshowIdx((i) => (i + 1) % photos.length)}
                  className="absolute right-2 z-20 rounded-full bg-black/50 p-2.5 text-white hover:bg-black/80 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            <p className="font-serif-editorial text-[18px] italic text-white/90 text-center">
              {photos[slideshowIdx % photos.length].caption || tripTitle}
            </p>
          </div>
        </div>
      )}

            {/* SLOT PHOTO PICKER MODAL */}
      {pickerSlotIdx !== null && (
        <div
          className="fixed inset-0 z-[660] flex items-center justify-center bg-black/35 p-4 backdrop-blur-xs print:hidden"
          onClick={() => setPickerSlotIdx(null)}
        >
          <div
            className="w-full max-w-[540px] rounded-3xl border border-[#E5DBD0] bg-[#FFFDF9] p-5 text-[#1C1B1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="font-serif-editorial text-[18px] font-bold">
                  Chọn ảnh cho Khung #{pickerSlotIdx + 1}
                </h3>
                <p className="text-[11.5px] text-[#7A665C]">
                  Bạn cũng có thể kéo-thả trực tiếp giữa 2 khung để đổi vị trí ảnh
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPickerSlotIdx(null)}
                className="rounded-full p-1.5 text-[#7A665C] hover:bg-[#F3ECE4] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid max-h-[55vh] grid-cols-3 gap-2.5 overflow-y-auto pr-1">
              {photos.map((p) => {
                const picked = resolveSlotPhotoId(pickerSlotIdx) === p.photoId;
                return (
                  <div
                    key={p.photoId}
                    className={`group/thumb relative aspect-square overflow-hidden rounded-xl border-2 transition ${
                      picked
                        ? "border-[#9D3D26] ring-2 ring-[#9D3D26]/20"
                        : "border-transparent opacity-90 hover:opacity-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleAssignSlotPhoto(pickerSlotIdx, p.photoId)}
                      className="h-full w-full cursor-pointer"
                    >
                      <BlurHashImage
                        src={p.imageUrl}
                        alt={p.caption || "Ảnh"}
                        blurhash={p.blurHash}
                        className="h-full w-full object-cover"
                      />
                    </button>
                    {picked && (
                      <span className="pointer-events-none absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#9D3D26] text-white shadow">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                    {canEdit && onDeleteTripPhoto && (
                      confirmDeletePhotoId === p.photoId ? (
                        <div className="absolute inset-x-1 bottom-1 z-20 flex items-center justify-between gap-1 rounded-lg bg-[#BA1A1A] px-1.5 py-1 text-[10px] font-semibold text-white shadow">
                          <button
                            type="button"
                            onClick={async (e) => {
                              e.stopPropagation();
                              await onDeleteTripPhoto(p.photoId);
                              setConfirmDeletePhotoId(null);
                            }}
                            className="underline cursor-pointer"
                          >
                            Xóa hẳn
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirmDeletePhotoId(null);
                            }}
                            className="opacity-85 hover:opacity-100 cursor-pointer"
                          >
                            Hủy
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          title="Xóa hẳn ảnh khỏi chuyến đi"
                          onClick={(e) => {
                            e.stopPropagation();
                            setConfirmDeletePhotoId(p.photoId);
                          }}
                          className="absolute bottom-1.5 right-1.5 z-20 rounded-full bg-black/65 p-1 text-white opacity-0 transition group-hover/thumb:opacity-100 hover:bg-[#BA1A1A] cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setPickerSlotIdx(null);
                  onTriggerUpload();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D7C4B8] px-3.5 py-1.5 text-[12px] font-medium text-[#56423D] hover:border-[#9D3D26] hover:text-[#9D3D26] cursor-pointer"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span>Tải ảnh mới từ máy</span>
              </button>
              <button
                type="button"
                onClick={() => setPickerSlotIdx(null)}
                className="rounded-full bg-[#1C1B1A] px-4 py-1.5 text-[12px] font-semibold text-white cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING BOTTOM EDITORIAL STUDIO DOCK */}
      <div
        className="print:hidden"
        style={{
          position: "fixed",
          bottom: 18,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 520,
        }}
      >
        <nav
          className="inline-flex items-center gap-1.5 rounded-full p-1.5 backdrop-blur-md"
          style={{
            backgroundColor: isDark ? "rgba(42,41,39,0.94)" : "rgba(255,255,255,0.94)",
            border: isDark ? "1px solid #56423D" : "1px solid #DDC0BA",
            boxShadow: "0 14px 36px rgba(0,0,0,0.18)",
          }}
        >
          <button
            type="button"
            onClick={onExitToFreeform}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold transition cursor-pointer ${
              isDark
                ? "bg-[#FFB4A2] text-[#611201]"
                : "bg-[#9D3D26] text-white hover:bg-[#BD553B]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Về Tự do</span>
          </button>

          <button
            type="button"
            onClick={onOpenTemplatePicker}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold transition cursor-pointer ${
              isDark
                ? "bg-[#343330] text-[#FFB4A2]"
                : "border border-[#9D3D26]/35 bg-[#F5F3F0] text-[#9D3D26]"
            }`}
          >
            <LayoutTemplate className="h-3.5 w-3.5" />
            <span>10 mẫu</span>
          </button>

          {canEdit && (
            <button
              type="button"
              disabled={uploadingPhoto}
              onClick={onTriggerUpload}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
                isDark
                  ? "text-[#E4E2DF] hover:bg-[#343330]"
                  : "text-[#1B1C1A] hover:bg-[#F5F3F0]"
              }`}
            >
              {uploadingPhoto ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ImagePlus className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">Thêm ảnh</span>
            </button>
          )}



          <button
            type="button"
            onClick={() => {
              if (photos.length === 0) return;
              setSlideshowIdx(0);
              setSlideshowPlaying(true);
              setSlideshowOpen(true);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
              isDark
                ? "text-[#B2CFA7] hover:bg-[#343330]"
                : "text-[#4C6544] hover:bg-[#F5F3F0]"
            }`}
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span className="hidden sm:inline">Phát ảnh</span>
          </button>

          {canEdit && onSaveNow && (
            <button
              type="button"
              onClick={onSaveNow}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-semibold transition cursor-pointer ${
                savingState === "saved"
                  ? "bg-[#EBF4EA] text-[#3B5934]"
                  : isDark
                  ? "bg-[#343330] text-[#E4E2DF] hover:bg-[#43413d]"
                  : "bg-[#F5F1EB] text-[#1C1B1A] hover:bg-[#EBE4DA]"
              }`}
            >
              {savingState === "saving" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : savingState === "saved" ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span>
                {savingState === "saving"
                  ? "Đang lưu"
                  : savingState === "saved"
                  ? "Đã lưu"
                  : "Lưu"}
              </span>
            </button>
          )}

          {canGuestbook && (
            <button
              type="button"
              onClick={onOpenGuestbook}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
                isDark
                  ? "text-[#E4E2DF] hover:bg-[#343330]"
                  : "text-[#1B1C1A] hover:bg-[#F5F3F0]"
              }`}
            >
              <HeartHandshake className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lưu bút</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
              isDark
                ? "text-[#E4E2DF] hover:bg-[#343330]"
                : "text-[#1B1C1A] hover:bg-[#F5F3F0]"
            }`}
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">In PDF</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
