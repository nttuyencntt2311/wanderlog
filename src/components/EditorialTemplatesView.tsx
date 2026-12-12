"use client";

import { useRef, useState } from "react";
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
} from "lucide-react";
import { BlurHashImage } from "./BlurHashImage";
import type { OpenPhotoItem } from "@/lib/open-scrapbook-types";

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
  templateTexts: Record<string, string>;
  onChangeText: (key: string, value: string) => void;
  onUpdatePhotoCaption?: (photoId: string, caption: string) => void;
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
  className = "",
  dark = false,
  canEdit,
  onTriggerUpload,
  templateTexts,
  onChangeText,
  onUpdatePhotoCaption,
  hideCaptionBar = false,
}: {
  photos: OpenPhotoItem[];
  index: number;
  className?: string;
  dark?: boolean;
  canEdit: boolean;
  onTriggerUpload: () => void;
  templateTexts?: Record<string, string>;
  onChangeText?: (key: string, value: string) => void;
  onUpdatePhotoCaption?: (photoId: string, caption: string) => void;
  hideCaptionBar?: boolean;
}) {
  // NEVER duplicate photos across empty slots — each slot maps 1-to-1
  const photo = photos[index] ?? null;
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
      <div className={`group/slot relative h-full w-full overflow-hidden ${className}`}>
        <BlurHashImage
          src={photo.imageUrl}
          alt={savedCaption || `Ảnh ${index + 1}`}
          blurhash={photo.blurHash}
          filmOverlay={photo.filmOverlay}
          flipX={photo.flipX}
          className="h-full w-full object-cover"
        />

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
    <button
      type="button"
      disabled={!canEdit}
      onClick={onTriggerUpload}
      className={`flex h-full w-full flex-col items-center justify-center gap-1.5 border border-dashed text-[11px] font-medium transition ${
        dark
          ? "border-[#56423D] bg-[#242321]/90 text-[#DDC0BA] hover:border-[#FFB4A2] hover:bg-[#2A2927]"
          : "border-[#D7C4B8] bg-[#F5F1EA]/85 text-[#8A726C] hover:border-[#9D3D26] hover:bg-[#FAF7F2] hover:text-[#9D3D26]"
      } ${canEdit ? "cursor-pointer" : "cursor-default"} ${className}`}
    >
      <ImagePlus className="h-4 w-4 opacity-70" />
      <span>{canEdit ? `Thêm ảnh #${index + 1}` : `Khung #${index + 1}`}</span>
    </button>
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
  templateTexts,
  onChangeText,
  onUpdatePhotoCaption,
  onExitToFreeform,
  onOpenTemplatePicker,
  onSelectTemplate,
  onTriggerUpload,
  onStartTour,
  onOpenGuestbook,
}: EditorialTemplatesViewProps) {
  const isDark = templateId === "darkroom";
  const journalSectionRef = useRef<HTMLDivElement>(null);

  const t = (key: string, fallback: string, multiline = false) => (
    <EditableText
      value={templateTexts[`${templateId}:${key}`]}
      fallback={fallback}
      canEdit={canEdit}
      multiline={multiline}
      onSave={(val) => onChangeText(`${templateId}:${key}`, val)}
    />
  );

  const journalKey = `${templateId}:__journal_entries`;
  const journalEntries = parseJournalEntries(templateTexts[journalKey], tripTitle);

  const saveJournalEntries = (next: JournalEntry[]) => {
    onChangeText(journalKey, JSON.stringify(next));
  };

  const handleAddJournalEntry = () => {
    const today = new Date().toLocaleDateString("vi-VN");
    const next: JournalEntry[] = [
      ...journalEntries,
      {
        id: `entry_${Date.now()}`,
        date: today,
        heading: "Khoảnh khắc đáng nhớ mới",
        body: "Viết đôi dòng cảm xúc, địa điểm ghé qua hoặc kỷ niệm của bạn tại đây...",
      },
    ];
    saveJournalEntries(next);
    setTimeout(() => {
      journalSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  const handleUpdateJournalEntry = (
    id: string,
    patch: Partial<JournalEntry>
  ) => {
    saveJournalEntries(
      journalEntries.map((entry) =>
        entry.id === id ? { ...entry, ...patch } : entry
      )
    );
  };

  const handleDeleteJournalEntry = (id: string) => {
    saveJournalEntries(journalEntries.filter((entry) => entry.id !== id));
  };

  const firstGps = photos.find((p) => p.lat !== null && p.lng !== null);
  const gpsLabel = firstGps
    ? `${firstGps.lat!.toFixed(2)}°N · ${firstGps.lng!.toFixed(2)}°E`
    : "11.94°N · 108.44°E";

  const shadowStyle = isDark
    ? "0 20px 44px -12px rgba(0,0,0,0.55)"
    : "0 16px 36px -10px rgba(35,31,29,0.18), 0 4px 12px -2px rgba(35,31,29,0.06)";

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflowY: "auto",
        backgroundColor: isDark ? "#1C1B1A" : "#FAF8F5",
        color: isDark ? "#E4E2DF" : "#1B1C1A",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-5 pb-32 pt-6 lg:px-8">
        {/* COMPACT 10-TEMPLATE QUICK SWITCHER BAR (NO DUPLICATE HEADER) */}
        <div className="mb-6 flex items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {EDITORIAL_TEMPLATES.map((tpl) => {
              const active = tpl.id === templateId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onSelectTemplate?.(tpl.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                    active
                      ? isDark
                        ? "bg-[#FFB4A2] text-[#611201] font-semibold"
                        : "bg-[#1C1B1A] text-white font-semibold shadow-sm"
                      : isDark
                      ? "bg-[#242321] text-[#DDC0BA] hover:bg-[#343330]"
                      : "border border-[#E5DBD0] bg-white/80 text-[#56423D] hover:bg-white hover:border-[#9D3D26]/50"
                  }`}
                >
                  <span className="font-mono-meta text-[10px] opacity-70">{tpl.number}</span>
                  <span>{tpl.name}</span>
                </button>
              );
            })}
          </div>
          {canEdit && (
            <span
              className={`hidden xl:inline-flex shrink-0 items-center gap-1 text-[11px] ${
                isDark ? "text-[#DDC0BA]/70" : "text-[#8A726C]"
              }`}
            >
              <Pencil className="h-3 w-3" />
              <span>Nhấp trực tiếp vào tiêu đề, ghi chú & ảnh để sửa</span>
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
                  <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                    <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                      <PhotoSlot photos={photos} index={2} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
                    </div>
                    <div className="font-headline text-[15px] italic text-[#1B1C1A]">
                      {t("sub1", photos[2]?.caption || "02. Góc nhỏ buổi sáng")}
                    </div>
                  </div>
                  <div className="mt-6 space-y-2">
                    <div className="h-44 overflow-hidden rounded-[14px]" style={{ boxShadow: shadowStyle }}>
                      <PhotoSlot photos={photos} index={3} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                      <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
              <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
            </div>

            <div
              className="relative z-20 h-48 w-48 overflow-hidden rounded-full border-4 border-[#FAF8F5] lg:absolute lg:left-[675px] lg:top-14"
              style={{ boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
              <PhotoSlot photos={photos} index={2} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                <PhotoSlot photos={photos} index={3} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
              </div>
              <div className="mt-2 font-headline text-[15px] italic">
                {t("polaroidCap", photos[3]?.caption || "Khoảnh khắc đáng nhớ")}
              </div>
            </div>

            <div
              className="relative z-10 h-52 w-full max-w-[290px] overflow-hidden rounded-[20px] lg:absolute lg:right-6 lg:top-[245px]"
              style={{ boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={4} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
              <PhotoSlot photos={photos} index={5} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
            </div>

            <div
              className="relative z-20 h-52 w-full max-w-[240px] overflow-hidden rounded-[20px] lg:absolute lg:left-[340px] lg:top-[605px]"
              style={{ transform: "rotate(3deg)", boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={6} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
            </div>

            <div
              className="relative z-20 h-60 w-full max-w-[270px] overflow-hidden rounded-[20px] lg:absolute lg:right-12 lg:top-[555px]"
              style={{ transform: "rotate(-3deg)", boxShadow: shadowStyle }}
            >
              <PhotoSlot photos={photos} index={7} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                  <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
                </div>
                <div
                  className="absolute bottom-2 right-2 h-40 w-52 overflow-hidden rounded-[14px] border-4 border-[#FAF8F5]"
                  style={{ transform: "rotate(3deg)", boxShadow: shadowStyle }}
                >
                  <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                    <PhotoSlot photos={photos} index={0} dark canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                          <PhotoSlot photos={photos} index={idx} dark canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                  <PhotoSlot photos={photos} index={idx} dark canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                    <PhotoSlot photos={photos} index={pin.idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                  <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
              <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                      <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
              </div>
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="h-64 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
                </div>
              ))}
              {[4, 5, 6].map((idx) => (
                <div key={idx} className="h-48 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
                </div>
              ))}
              <div className="col-span-2 h-48 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                <PhotoSlot photos={photos} index={7} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                        <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                        <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                        <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
              <PhotoSlot photos={photos} index={0} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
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
                <PhotoSlot photos={photos} index={1} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 font-mono-meta text-[11px] text-[#1B1C1A]">
                  {gpsLabel}
                </span>
              </div>
              {[2, 3].map((idx) => (
                <div key={idx} className="h-56 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
                </div>
              ))}
              {[4, 5, 6, 7].map((idx) => (
                <div key={idx} className="h-48 overflow-hidden rounded-[20px]" style={{ boxShadow: shadowStyle }}>
                  <PhotoSlot photos={photos} index={idx} canEdit={canEdit} onTriggerUpload={onTriggerUpload} templateTexts={templateTexts} onChangeText={onChangeText} onUpdatePhotoCaption={onUpdatePhotoCaption} />
                </div>
              ))}
            </section>
          </div>
        )}
      </div>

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
            onClick={onStartTour}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
              isDark
                ? "text-[#B2CFA7] hover:bg-[#343330]"
                : "text-[#4C6544] hover:bg-[#F5F3F0]"
            }`}
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span className="hidden sm:inline">Phát</span>
          </button>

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
