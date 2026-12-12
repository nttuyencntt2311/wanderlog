"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Sparkles,
  LayoutTemplate,
  ImagePlus,
  Printer,
  MapPin,
  Plane,
  Play,
  HeartHandshake,
  Loader2,
  Plus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Calendar,
  BookOpen,
  Check,
  X,
  Images,
  Receipt,
  Pause,
  BookMarked,
} from "lucide-react";
import { BlurHashImage } from "./BlurHashImage";
import type {
  OpenPhotoItem,
  WrapbookPage,
  WrapbookStyleId,
} from "@/lib/open-scrapbook-types";

export interface WrapbookStyleMeta {
  id: WrapbookStyleId;
  number: string;
  name: string;
  tagline: string;
  dark?: boolean;
  swatches: [string, string, string];
}

export const WRAPBOOK_STYLES: WrapbookStyleMeta[] = [
  {
    id: "kinfolk",
    number: "01",
    name: "Tạp chí Kinfolk",
    tagline: "Trang đôi hiện đại, nhẹ nhàng",
    swatches: ["#FAF8F5", "#1C1B1A", "#9D3D26"],
  },
  {
    id: "hobonichi",
    number: "02",
    name: "Sổ tay Hobonichi",
    tagline: "Giấy ô ly viết nhật ký hàng ngày",
    swatches: ["#FFFDF9", "#355B9F", "#FFF6D6"],
  },
  {
    id: "photobook",
    number: "03",
    name: "Sách ảnh Swiss",
    tagline: "Tờ đôi tối giản, nhiều khoảng thở",
    swatches: ["#FFFFFF", "#FAF8F5", "#9D3D26"],
  },
  {
    id: "cosmos",
    number: "04",
    name: "Collage Băng keo",
    tagline: "Ảnh dán nghiêng & giấy kraft",
    swatches: ["#FAF8F5", "#EADBC8", "#FFF6D6"],
  },
  {
    id: "airmail",
    number: "05",
    name: "Bưu thiếp & Vé tàu",
    tagline: "Viền thư máy bay & cuống vé",
    swatches: ["#FFFFFF", "#9D3D26", "#355B9F"],
  },
  {
    id: "cafe-receipt",
    number: "06",
    name: "Góc cà phê & Hóa đơn",
    tagline: "Phiếu thưởng thức & quán quen",
    swatches: ["#FAF8F5", "#EADBC8", "#9D3D26"],
  },
  {
    id: "darkroom",
    number: "07",
    name: "Phòng tối 35mm",
    tagline: "Dải phim Kodak nền tối sâu",
    dark: true,
    swatches: ["#1C1B1A", "#FFB4A2", "#EADBC8"],
  },
  {
    id: "gps-map",
    number: "08",
    name: "Lộ trình GPS",
    tagline: "Đường nối điểm dừng tròn",
    swatches: ["#F2F5F0", "#C2593F", "#FFF6D6"],
  },
  {
    id: "pantone",
    number: "09",
    name: "Bảng màu Pantone",
    tagline: "Moodboard sắc thái chuyến đi",
    swatches: ["#9D3D26", "#4C6544", "#355B9F"],
  },
  {
    id: "widescreen",
    number: "10",
    name: "Điện ảnh 21:9",
    tagline: "Toàn cảnh & ghi chép điện ảnh",
    swatches: ["#1C1B1A", "#FAF8F5", "#FFF6D6"],
  },
];

export function createDefaultWrapbookPage(
  tripTitle: string,
  photoIds: string[],
  style: WrapbookStyleId = "kinfolk",
  pageNumber = 1
): WrapbookPage {
  return {
    id: `wb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    style,
    title: pageNumber === 1 ? tripTitle : `Trang ${pageNumber}`,
    date: new Date().toLocaleDateString("vi-VN"),
    location: "Việt Nam",
    mood: "Bình yên",
    story: "",
    photoIds,
    extras: {
      fromCode: "SGN",
      toCode: "VN",
      flightNo: `WL-0${pageNumber}`,
      receiptLines: "Cà phê sữa đá · 45.000đ\nBánh ngọt · 35.000đ",
    },
  };
}

interface WrapbookStudioViewProps {
  tripTitle: string;
  authorName: string;
  totalDistanceKm: number;
  photos: OpenPhotoItem[];
  canEdit: boolean;
  canGuestbook: boolean;
  uploadingPhoto: boolean;
  pages: WrapbookPage[];
  activePageId: string;
  onChangePages: (nextPages: WrapbookPage[]) => void;
  onSelectPage: (pageId: string) => void;
  onUpdatePhotoCaption: (photoId: string, caption: string) => void;
  onExitToFreeform: () => void;
  onTriggerUpload: () => void;
  onStartTour: () => void;
  onOpenGuestbook: () => void;
}

function PhotoFrameCard({
  photo,
  canEdit,
  dark = false,
  aspectClass = "aspect-[4/3]",
  frameClass = "rounded-xl",
  tilt = 0,
  washi = false,
  filmStrip = false,
  onUpdateCaption,
  onRemoveFromPage,
}: {
  photo: OpenPhotoItem;
  canEdit: boolean;
  dark?: boolean;
  aspectClass?: string;
  frameClass?: string;
  tilt?: number;
  washi?: boolean;
  filmStrip?: boolean;
  onUpdateCaption: (caption: string) => void;
  onRemoveFromPage?: () => void;
}) {
  const [caption, setCaption] = useState(photo.caption || "");

  return (
    <figure
      className="group relative flex flex-col"
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      {washi && (
        <span
          className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 rotate-[-2deg] rounded-[2px] opacity-85"
          style={{
            backgroundColor: "rgba(218, 192, 165, 0.78)",
            boxShadow: "0 2px 5px rgba(35,31,29,0.1)",
          }}
        />
      )}

      <div
        className={`relative w-full overflow-hidden ${aspectClass} ${frameClass} ${
          filmStrip
            ? "border-y-[10px] border-x-[6px] border-[#11100F] bg-[#11100F]"
            : dark
            ? "bg-[#2A2927]"
            : "bg-[#EFECE6]"
        }`}
        style={{
          boxShadow: dark
            ? "0 14px 32px rgba(0,0,0,0.45)"
            : "0 10px 26px -8px rgba(35,31,29,0.16)",
        }}
      >
        <BlurHashImage
          src={photo.imageUrl}
          alt={caption || "Ảnh nhật ký"}
          blurhash={photo.blurHash}
          filmOverlay={photo.filmOverlay}
          flipX={photo.flipX}
          className="h-full w-full object-cover"
        />

        {canEdit && onRemoveFromPage && (
          <button
            type="button"
            onClick={onRemoveFromPage}
            title="Gỡ ảnh khỏi trang này"
            className="absolute right-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1B1A]/75 text-white opacity-0 backdrop-blur-sm transition hover:bg-[#9D3D26] group-hover:opacity-100 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Natural inline handwritten-feel caption directly below every photo */}
      <div className="mt-2 px-0.5">
        {canEdit ? (
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            onBlur={() => {
              if (caption.trim() !== (photo.caption || "").trim()) {
                onUpdateCaption(caption.trim());
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                (e.currentTarget as HTMLInputElement).blur();
              }
            }}
            placeholder="Viết chú thích cho tấm ảnh này..."
            className={`w-full border-b border-transparent bg-transparent py-0.5 font-serif-editorial text-[12.5px] italic outline-none transition focus:border-[#9D3D26]/50 ${
              dark
                ? "text-[#E4E2DF]/90 placeholder:text-[#A58B85]/60"
                : "text-[#4A3A34] placeholder:text-[#9C887E]/75"
            }`}
          />
        ) : caption ? (
          <figcaption
            className={`font-serif-editorial text-[12.5px] italic ${
              dark ? "text-[#E4E2DF]/85" : "text-[#56423D]"
            }`}
          >
            {caption}
          </figcaption>
        ) : null}
      </div>
    </figure>
  );
}

function AddPhotoDropBox({
  dark = false,
  compact = false,
  uploading = false,
  onUpload,
  onOpenLibrary,
  hasLibraryPhotos,
}: {
  dark?: boolean;
  compact?: boolean;
  uploading?: boolean;
  onUpload: () => void;
  onOpenLibrary: () => void;
  hasLibraryPhotos: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-dashed text-center transition ${
        compact ? "min-h-[150px] p-4" : "min-h-[260px] p-6"
      } ${
        dark
          ? "border-[#56423D] bg-[#242321]/70 text-[#DDC0BA]"
          : "border-[#D7C4B8] bg-[#F7F3EC]/75 text-[#6B544A]"
      }`}
    >
      <ImagePlus className="h-5 w-5 opacity-70" />
      <p className="text-[12px] font-medium">
        {compact ? "Thêm ảnh vào trang này" : "Trang này chưa có ảnh nào"}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={onUpload}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition cursor-pointer ${
            dark
              ? "bg-[#FFB4A2] text-[#611201] hover:bg-[#ffc6b8]"
              : "bg-[#9D3D26] text-white hover:bg-[#BD553B]"
          }`}
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <ImagePlus className="h-3.5 w-3.5" />
          )}
          <span>Tải ảnh lên</span>
        </button>

        {hasLibraryPhotos && (
          <button
            type="button"
            onClick={onOpenLibrary}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
              dark
                ? "border-[#56423D] bg-[#2A2927] text-[#E4E2DF] hover:border-[#FFB4A2]"
                : "border-[#D7C4B8] bg-white text-[#56423D] hover:border-[#9D3D26]"
            }`}
          >
            <Images className="h-3.5 w-3.5" />
            <span>Chọn ảnh đã có</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function WrapbookStudioView({
  tripTitle,
  authorName,
  totalDistanceKm,
  photos,
  canEdit,
  canGuestbook,
  uploadingPhoto,
  pages,
  activePageId,
  onChangePages,
  onSelectPage,
  onUpdatePhotoCaption,
  onExitToFreeform,
  onTriggerUpload,
  onStartTour,
  onOpenGuestbook,
}: WrapbookStudioViewProps) {
  const [stylePickerOpen, setStylePickerOpen] = useState(false);
  const [photoPickerOpen, setPhotoPickerOpen] = useState(false);
  const [showCover, setShowCover] = useState(true);
  const [coverColor, setCoverColor] = useState<string>("#8C3B28");
  const [coverSubtitle, setCoverSubtitle] = useState<string>("Nhật ký hành trình & kỷ niệm");
  const [autoFlip, setAutoFlip] = useState(false);

  const COVER_THEMES = [
    { hex: "#8C3B28", name: "Đất nung", text: "#FAF3E8", accent: "#E7C496" },
    { hex: "#354B3B", name: "Xanh thông", text: "#F4F6F0", accent: "#D5DFC8" },
    { hex: "#23354F", name: "Chàm đêm", text: "#F1F5FA", accent: "#BDD0EE" },
    { hex: "#252321", name: "Đen Charcoal", text: "#F6F2EC", accent: "#E6C79C" },
    { hex: "#E9DFD1", name: "Vải Linen", text: "#2A231F", accent: "#9D3D26" },
  ];
  const activeCover = COVER_THEMES.find((c) => c.hex === coverColor) || COVER_THEMES[0];

  const activeIndex = Math.max(
    0,
    pages.findIndex((p) => p.id === activePageId)
  );

  useEffect(() => {
    if (!autoFlip || showCover || pages.length <= 1) return;
    const timer = setInterval(() => {
      const nextIdx = (activeIndex + 1) % pages.length;
      onSelectPage(pages[nextIdx].id);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoFlip, showCover, pages, activeIndex, onSelectPage]);
  const page = pages[activeIndex] || pages[0];
  const isDark = page.style === "darkroom";

  const photoMap = useMemo(() => {
    const m = new Map<string, OpenPhotoItem>();
    for (const p of photos) m.set(p.photoId, p);
    return m;
  }, [photos]);

  const pagePhotos = useMemo(() => {
    return page.photoIds
      .map((id) => photoMap.get(id))
      .filter((p): p is OpenPhotoItem => Boolean(p));
  }, [page.photoIds, photoMap]);

  const unusedTripPhotos = useMemo(() => {
    const used = new Set(page.photoIds);
    return photos.filter((p) => !used.has(p.photoId));
  }, [photos, page.photoIds]);

  const updateCurrentPage = (patch: Partial<WrapbookPage>) => {
    onChangePages(
      pages.map((p) => (p.id === page.id ? { ...p, ...patch } : p))
    );
  };

  const updateExtras = (key: string, val: string) => {
    updateCurrentPage({
      extras: { ...(page.extras || {}), [key]: val },
    });
  };

  const handleAddPage = () => {
    const newPage = createDefaultWrapbookPage(
      tripTitle,
      [],
      page.style,
      pages.length + 1
    );
    onChangePages([...pages, newPage]);
    onSelectPage(newPage.id);
  };

  const handleDeleteCurrentPage = () => {
    if (pages.length <= 1) return;
    const next = pages.filter((p) => p.id !== page.id);
    onChangePages(next);
    onSelectPage(next[Math.max(0, activeIndex - 1)].id);
  };

  const handleRemovePhotoFromPage = (photoId: string) => {
    updateCurrentPage({
      photoIds: page.photoIds.filter((id) => id !== photoId),
    });
  };

  const handleTogglePhotoOnPage = (photoId: string) => {
    const exists = page.photoIds.includes(photoId);
    updateCurrentPage({
      photoIds: exists
        ? page.photoIds.filter((id) => id !== photoId)
        : [...page.photoIds, photoId],
    });
  };

  const activeStyleMeta =
    WRAPBOOK_STYLES.find((s) => s.id === page.style) || WRAPBOOK_STYLES[0];

  const firstGps = pagePhotos.find((p) => p.lat !== null && p.lng !== null);
  const gpsText = firstGps
    ? `${firstGps.lat!.toFixed(2)}°N · ${firstGps.lng!.toFixed(2)}°E`
    : `${totalDistanceKm.toFixed(0)} km`;

  // Adaptive photo grid class based on ACTUAL photo count (never forces empty slots!)
  const adaptiveGridCols =
    pagePhotos.length <= 1
      ? "grid-cols-1"
      : pagePhotos.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2";

  // Reusable clean diary writing block (Title + Date/Location/Mood + Free-flowing Journal Textarea)
  const renderDiaryColumn = (opts?: {
    cardBg?: string;
    borderCol?: string;
    lined?: boolean;
  }) => (
    <div
      className={`flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7 ${
        opts?.cardBg || ""
      }`}
      style={{
        border: opts?.borderCol ? `1px solid ${opts.borderCol}` : undefined,
      }}
    >
      <div className="space-y-4">
        {/* Page Number & Metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`font-mono-meta text-[10.5px] uppercase tracking-[0.16em] ${
              isDark ? "text-[#FFB4A2]" : "text-[#9D3D26]"
            }`}
          >
            TRANG {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(pages.length).padStart(2, "0")} · {activeStyleMeta.name.toUpperCase()}
          </span>

          {/* Editable Mood Pill */}
          <div
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium ${
              isDark
                ? "bg-[#343330] text-[#FFB4A2]"
                : "bg-[#FFF6D6] text-[#6B5020]"
            }`}
          >
            <span className="opacity-70">Tâm trạng:</span>
            {canEdit ? (
              <input
                type="text"
                value={page.mood}
                onChange={(e) => updateCurrentPage({ mood: e.target.value })}
                placeholder="Bình yên"
                className="w-24 bg-transparent font-semibold outline-none"
              />
            ) : (
              <span className="font-semibold">{page.mood}</span>
            )}
          </div>
        </div>

        {/* Editable Big Editorial Title */}
        <div>
          {canEdit ? (
            <input
              type="text"
              value={page.title}
              onChange={(e) => updateCurrentPage({ title: e.target.value })}
              placeholder="Đặt tiêu đề cho trang nhật ký này..."
              className={`w-full border-b border-transparent bg-transparent pb-1 font-serif-editorial text-[30px] sm:text-[36px] font-bold leading-tight tracking-tight outline-none transition focus:border-[#9D3D26]/40 ${
                isDark
                  ? "text-[#FAF8F5] placeholder:text-[#A58B85]/50"
                  : "text-[#1C1B1A] placeholder:text-[#A08E85]/60"
              }`}
            />
          ) : (
            <h1
              className={`font-serif-editorial text-[30px] sm:text-[36px] font-bold leading-tight tracking-tight ${
                isDark ? "text-[#FAF8F5]" : "text-[#1C1B1A]"
              }`}
            >
              {page.title || tripTitle}
            </h1>
          )}
        </div>

        {/* Editable Date & Location row */}
        <div
          className={`flex flex-wrap items-center gap-4 border-b pb-3.5 text-[12px] ${
            isDark
              ? "border-[#3F3E3B] text-[#DDC0BA]"
              : "border-[#E8DFD6] text-[#7A665C]"
          }`}
        >
          <label className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 opacity-70" />
            {canEdit ? (
              <input
                type="text"
                value={page.date}
                onChange={(e) => updateCurrentPage({ date: e.target.value })}
                placeholder="Ngày / tháng"
                className="w-28 bg-transparent font-mono-meta text-[11.5px] outline-none focus:underline"
              />
            ) : (
              <span className="font-mono-meta text-[11.5px]">{page.date}</span>
            )}
          </label>

          <label className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 opacity-70" />
            {canEdit ? (
              <input
                type="text"
                value={page.location}
                onChange={(e) => updateCurrentPage({ location: e.target.value })}
                placeholder="Địa điểm..."
                className="w-40 bg-transparent text-[12px] outline-none focus:underline"
              />
            ) : (
              <span>{page.location}</span>
            )}
          </label>
        </div>

        {/* Natural Journal Writing Area */}
        <div className="pt-1">
          {canEdit ? (
            <textarea
              value={page.story}
              onChange={(e) => updateCurrentPage({ story: e.target.value })}
              rows={7}
              placeholder="Viết nhật ký cho trang này... Hôm nay bạn đi đâu, gặp ai, món nào ngon hay khoảnh khắc nào khiến bạn nhớ mãi?"
              className={`w-full resize-y bg-transparent text-[14.5px] leading-[1.9] outline-none ${
                isDark
                  ? "text-[#E4E2DF]/90 placeholder:text-[#A58B85]/55"
                  : "text-[#2D2623] placeholder:text-[#9E8B81]/70"
              }`}
              style={
                opts?.lined
                  ? {
                      backgroundImage: isDark
                        ? "repeating-linear-gradient(transparent, transparent 27px, rgba(255,255,255,0.06) 28px)"
                        : "repeating-linear-gradient(transparent, transparent 27px, rgba(160,140,125,0.22) 28px)",
                      lineHeight: "28px",
                    }
                  : undefined
              }
            />
          ) : (
            <p
              className={`whitespace-pre-wrap text-[14.5px] leading-[1.9] ${
                isDark ? "text-[#E4E2DF]/90" : "text-[#2D2623]"
              }`}
            >
              {page.story || "Chưa có ghi chép cho trang này."}
            </p>
          )}
        </div>
      </div>

      {/* Subtle Author Footer */}
      <div
        className={`mt-6 flex items-center justify-between pt-3 font-mono-meta text-[10.5px] ${
          isDark ? "text-[#A58B85]" : "text-[#9A877D]"
        }`}
      >
        <span>{authorName}</span>
        <span>
          {pagePhotos.length} ảnh · {gpsText}
        </span>
      </div>
    </div>
  );

  // Reusable adaptive photo column that NEVER clones photos or shows awkward empty grids
  const renderPhotoColumn = (opts?: {
    tiltCards?: boolean;
    washi?: boolean;
    filmStrip?: boolean;
    rounded?: string;
    polaroidBg?: boolean;
  }) => (
    <div className="flex flex-col gap-4">
      {pagePhotos.length === 0 ? (
        canEdit ? (
          <AddPhotoDropBox
            dark={isDark}
            uploading={uploadingPhoto}
            onUpload={onTriggerUpload}
            onOpenLibrary={() => setPhotoPickerOpen(true)}
            hasLibraryPhotos={photos.length > 0}
          />
        ) : (
          <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-[#D7C4B8] text-[12px] text-[#8A726C]">
            Trang này chưa có ảnh
          </div>
        )
      ) : (
        <div className={`grid gap-4 ${adaptiveGridCols}`}>
          {pagePhotos.map((photo, idx) => {
            const isHero = pagePhotos.length === 1 || (pagePhotos.length === 3 && idx === 0);
            const tilt = opts?.tiltCards ? (idx % 2 === 0 ? -1.4 : 1.4) : 0;
            const inner = (
              <PhotoFrameCard
                photo={photo}
                canEdit={canEdit}
                dark={isDark}
                aspectClass={isHero ? "aspect-[4/3]" : "aspect-[4/3]"}
                frameClass={opts?.rounded || "rounded-xl"}
                tilt={tilt}
                washi={opts?.washi}
                filmStrip={opts?.filmStrip}
                onUpdateCaption={(cap) => onUpdatePhotoCaption(photo.photoId, cap)}
                onRemoveFromPage={
                  canEdit ? () => handleRemovePhotoFromPage(photo.photoId) : undefined
                }
              />
            );

            return (
              <div
                key={photo.photoId}
                className={`${isHero && pagePhotos.length === 3 ? "sm:col-span-2" : ""} ${
                  opts?.polaroidBg
                    ? "rounded-xl bg-white p-2.5 pb-3 shadow-md"
                    : ""
                }`}
              >
                {inner}
              </div>
            );
          })}
        </div>
      )}

      {/* Subtle inline add-more action when page already has photos */}
      {canEdit && pagePhotos.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            disabled={uploadingPhoto}
            onClick={onTriggerUpload}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
              isDark
                ? "border-[#56423D] bg-[#2A2927] text-[#E4E2DF] hover:border-[#FFB4A2]"
                : "border-[#DDD2C7] bg-white/80 text-[#56423D] hover:border-[#9D3D26] hover:text-[#9D3D26]"
            }`}
          >
            {uploadingPhoto ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <ImagePlus className="h-3.5 w-3.5" />
            )}
            <span>Thêm ảnh mới</span>
          </button>

          {unusedTripPhotos.length > 0 && (
            <button
              type="button"
              onClick={() => setPhotoPickerOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                isDark
                  ? "border-[#56423D] bg-transparent text-[#DDC0BA] hover:border-[#FFB4A2]"
                  : "border-[#DDD2C7] bg-transparent text-[#7A665C] hover:border-[#9D3D26] hover:text-[#9D3D26]"
              }`}
            >
              <Images className="h-3.5 w-3.5" />
              <span>Gắn thêm từ thư viện ({unusedTripPhotos.length})</span>
            </button>
          )}
        </div>
      )}
    </div>
  );

  // Page container styling per Wrapbook Style
  const spreadPaperStyle: React.CSSProperties =
    page.style === "hobonichi"
      ? {
          backgroundColor: "#FFFDF9",
          backgroundImage:
            "linear-gradient(to right, rgba(53,91,159,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,91,159,0.06) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }
      : page.style === "darkroom"
      ? { backgroundColor: "#1F1E1C", color: "#E4E2DF" }
      : page.style === "photobook"
      ? { backgroundColor: "#FFFFFF" }
      : page.style === "gps-map"
      ? {
          backgroundColor: "#F3F6F1",
          backgroundImage:
            "radial-gradient(rgba(91,117,83,0.16) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }
      : { backgroundColor: "#FFFDF9" };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflowY: "auto",
        backgroundColor: isDark ? "#151413" : "#F3EFE9",
        color: isDark ? "#E4E2DF" : "#1C1B1A",
      }}
    >
      <div className="mx-auto max-w-[1160px] px-4 pb-32 pt-6 sm:px-6">
        {/* TOP BOOK PAGE NAVIGATOR (Real Multi-Page Wrapbook Strip) */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setAutoFlip(false);
                setShowCover(true);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-meta text-[10.5px] font-semibold uppercase tracking-wider transition cursor-pointer ${
                showCover
                  ? "bg-[#9D3D26] text-white shadow-sm"
                  : isDark
                  ? "bg-[#2A2927] text-[#FFB4A2] hover:bg-[#343330]"
                  : "bg-white/90 text-[#9D3D26] border border-[#E5DBD0] hover:bg-white"
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>Bìa sổ</span>
            </button>

            {pages.map((p, idx) => {
              const isAct = !showCover && p.id === page.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => { setShowCover(false); onSelectPage(p.id); }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition cursor-pointer ${
                    isAct
                      ? isDark
                        ? "bg-[#FFB4A2] text-[#611201] font-semibold"
                        : "bg-[#1C1B1A] text-white font-semibold shadow-sm"
                      : isDark
                      ? "bg-[#242321] text-[#DDC0BA] hover:bg-[#343330]"
                      : "bg-white/75 text-[#56423D] border border-[#E5DBD0] hover:bg-white"
                  }`}
                >
                  <span>Trang {idx + 1}</span>
                </button>
              );
            })}

            {canEdit && (
              <button
                type="button"
                onClick={handleAddPage}
                className={`inline-flex items-center gap-1 rounded-full border border-dashed px-3 py-1.5 text-[12px] font-medium transition cursor-pointer ${
                  isDark
                    ? "border-[#56423D] text-[#FFB4A2] hover:border-[#FFB4A2]"
                    : "border-[#C9B7AA] text-[#9D3D26] hover:border-[#9D3D26] hover:bg-white"
                }`}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Thêm trang</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => onSelectPage(pages[activeIndex - 1].id)}
              className={`rounded-full p-1.5 transition disabled:opacity-30 cursor-pointer ${
                isDark
                  ? "bg-[#242321] text-[#E4E2DF] hover:bg-[#343330]"
                  : "bg-white/85 text-[#1C1B1A] border border-[#E5DBD0] hover:bg-white"
              }`}
              title="Trang trước"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={activeIndex >= pages.length - 1}
              onClick={() => onSelectPage(pages[activeIndex + 1].id)}
              className={`rounded-full p-1.5 transition disabled:opacity-30 cursor-pointer ${
                isDark
                  ? "bg-[#242321] text-[#E4E2DF] hover:bg-[#343330]"
                  : "bg-white/85 text-[#1C1B1A] border border-[#E5DBD0] hover:bg-white"
              }`}
              title="Trang tiếp"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            {!showCover && pages.length > 1 && (
              <button
                type="button"
                onClick={() => setAutoFlip((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                  autoFlip
                    ? "bg-[#4C6544] text-white"
                    : isDark
                    ? "bg-[#242321] text-[#B2CFA7] hover:bg-[#343330]"
                    : "bg-white/85 text-[#4C6544] border border-[#E5DBD0] hover:bg-white"
                }`}
              >
                {autoFlip ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
                <span>{autoFlip ? "Dừng lật" : "Tự lật trang"}</span>
              </button>
            )}
            {canEdit && pages.length > 1 && (
              <button
                type="button"
                onClick={handleDeleteCurrentPage}
                title="Xóa trang hiện tại"
                className={`ml-1 rounded-full p-1.5 transition cursor-pointer ${
                  isDark
                    ? "bg-[#242321] text-[#A58B85] hover:text-[#FFB4AB]"
                    : "bg-white/85 text-[#8A726C] border border-[#E5DBD0] hover:text-[#BA1A1A]"
                }`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ============================================================= */}
        {/* HARDCOVER LINEN WRAPBOOK COVER (CREATIVE BOOK MODE)           */}
        {/* ============================================================= */}
        {showCover ? (
          <div className="flex flex-col items-center justify-center py-6 sm:py-10">
            <div
              className="relative flex w-full max-w-[460px] aspect-[3/4] flex-col justify-between overflow-hidden rounded-r-[26px] rounded-l-[8px] p-8 sm:p-10 transition-all duration-300"
              style={{
                backgroundColor: activeCover.hex,
                color: activeCover.text,
                boxShadow:
                  "inset 18px 0 28px rgba(0,0,0,0.28), 0 28px 65px -16px rgba(28,22,18,0.42)",
              }}
            >
              {/* Bookbinding spine groove */}
              <div
                className="pointer-events-none absolute inset-y-0 left-5 w-[2px]"
                style={{ backgroundColor: "rgba(0,0,0,0.22)" }}
              />
              {/* Satin bookmark ribbon peeking at bottom */}
              <div
                className="pointer-events-none absolute bottom-0 right-12 h-14 w-5"
                style={{
                  backgroundColor: activeCover.accent,
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)",
                  opacity: 0.9,
                }}
              />

              <div className="pl-4 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.22em] opacity-80">
                <span>WANDERLOG EDITION</span>
                <span>{pages.length} TRANG · {photos.length} ẢNH</span>
              </div>

              <div className="pl-4 my-auto space-y-5">
                {photos[0] && (
                  <div className="mx-auto w-44 aspect-[4/3] overflow-hidden rounded-lg border-4 border-white/85 shadow-lg">
                    <BlurHashImage
                      src={photos[0].imageUrl}
                      alt={tripTitle}
                      blurhash={photos[0].blurHash}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="text-center space-y-2">
                  <div
                    className="mx-auto h-[1px] w-12"
                    style={{ backgroundColor: activeCover.accent }}
                  />
                  <h1 className="font-serif-editorial text-[34px] sm:text-[40px] font-bold leading-tight tracking-tight">
                    {tripTitle}
                  </h1>
                  {canEdit ? (
                    <input
                      type="text"
                      value={coverSubtitle}
                      onChange={(e) => setCoverSubtitle(e.target.value)}
                      className="w-full bg-transparent text-center font-serif-editorial text-[14px] italic opacity-85 outline-none focus:underline"
                    />
                  ) : (
                    <p className="font-serif-editorial text-[14px] italic opacity-85">
                      {coverSubtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="pl-4 flex items-center justify-between pt-4">
                <div className="font-mono-meta text-[10.5px] uppercase tracking-wider opacity-80">
                  {authorName}
                </div>
                <button
                  type="button"
                  onClick={() => setShowCover(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-[12px] font-semibold text-[#1C1B1A] shadow-md transition hover:scale-[1.03] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Mở cuốn sổ</span>
                </button>
              </div>
            </div>

            {/* Cover Linen Color Swatches */}
            <div className="mt-5 flex items-center gap-2.5 rounded-full border border-[#E5DBD0] bg-white/90 px-4 py-2 shadow-sm print:hidden">
              <span className="font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                Màu bìa vải
              </span>
              {COVER_THEMES.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  title={c.name}
                  onClick={() => setCoverColor(c.hex)}
                  className={`h-5 w-5 rounded-full border transition cursor-pointer ${
                    coverColor === c.hex
                      ? "scale-115 ring-2 ring-[#9D3D26] ring-offset-2 border-white"
                      : "border-black/15 hover:scale-110"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        ) : (
        <article
          className="relative overflow-hidden rounded-[26px] border"
          style={{
            ...spreadPaperStyle,
            borderColor: isDark ? "#3A3835" : "#E5DBD0",
            boxShadow: isDark
              ? "0 26px 64px rgba(0,0,0,0.55)"
              : "0 24px 60px -18px rgba(42,32,24,0.18), 0 4px 14px rgba(42,32,24,0.05)",
          }}
        >
          {/* Subtle Center Book Spine Crease (for 2-page spread styles) */}
          {["kinfolk", "photobook", "hobonichi", "darkroom"].includes(page.style) && (
            <div
              className="pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 z-10 w-8 -translate-x-1/2"
              style={{
                background: isDark
                  ? "linear-gradient(to right, transparent, rgba(0,0,0,0.45) 50%, transparent)"
                  : "linear-gradient(to right, transparent, rgba(35,28,22,0.06) 48%, rgba(255,255,255,0.4) 52%, transparent)",
              }}
            />
          )}

          {/* STYLE 05: AIRMAIL BORDER TOP & BOTTOM */}
          {page.style === "airmail" && (
            <div
              className="h-2.5 w-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #9D3D26 0 14px, transparent 14px 22px, #355B9F 22px 36px, transparent 36px 44px)",
              }}
            />
          )}

          {/* STYLE 10: WIDESCREEN CINEMATIC LAYOUT */}
          {page.style === "widescreen" ? (
            <div className="p-5 sm:p-7 space-y-6">
              {pagePhotos[0] ? (
                <div className="relative overflow-hidden rounded-2xl aspect-[21/9] bg-[#1C1B1A]">
                  <BlurHashImage
                    src={pagePhotos[0].imageUrl}
                    alt={pagePhotos[0].caption || page.title}
                    blurhash={pagePhotos[0].blurHash}
                    filmOverlay={pagePhotos[0].filmOverlay}
                    flipX={pagePhotos[0].flipX}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 font-mono-meta text-[10.5px] text-white backdrop-blur-md">
                    {gpsText} · 21:9
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="font-mono-meta text-[10px] uppercase tracking-widest text-[#FFB4A2]">
                      {page.date} · {page.location}
                    </div>
                    <div className="mt-1 font-serif-editorial text-[28px] sm:text-[34px] font-bold text-white">
                      {page.title || tripTitle}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">{renderDiaryColumn()}</div>
                <div className="lg:col-span-7 p-2 sm:p-4">{renderPhotoColumn()}</div>
              </div>
            </div>
          ) : page.style === "pantone" ? (
            /* STYLE 09: PANTONE MOODBOARD */
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { hex: "#9D3D26", label: "Đất nung", code: "TERRACOTTA" },
                  { hex: "#4C6544", label: "Xanh thông", code: "PINE SAGE" },
                  { hex: "#355B9F", label: "Chàm sương", code: "MIST INDIGO" },
                  { hex: "#EADBC8", label: "Giấy Kraft", code: "WARM KRAFT" },
                ].map((c) => (
                  <div
                    key={c.code}
                    className="overflow-hidden rounded-xl border border-[#EAE2D9] bg-white p-2 shadow-sm"
                  >
                    <div
                      className="h-14 w-full rounded-lg"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div className="mt-2 px-1">
                      <div className="text-[12px] font-semibold text-[#1C1B1A]">
                        {c.label}
                      </div>
                      <div className="font-mono-meta text-[9.5px] text-[#8A726C]">
                        PANTONE · {c.code}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">{renderDiaryColumn()}</div>
                <div className="lg:col-span-7 p-2">{renderPhotoColumn()}</div>
              </div>
            </div>
          ) : page.style === "airmail" ? (
            /* STYLE 05: AIRMAIL & BOARDING PASS */
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5DBD0] bg-[#FAF8F5] px-5 py-4">
                <div className="flex items-center gap-4">
                  <div>
                    <div className="font-mono-meta text-[9.5px] uppercase text-[#8A726C]">
                      Điểm đi
                    </div>
                    <input
                      type="text"
                      disabled={!canEdit}
                      value={page.extras?.fromCode || "SGN"}
                      onChange={(e) => updateExtras("fromCode", e.target.value)}
                      className="w-16 bg-transparent font-mono-meta text-[24px] font-bold text-[#1C1B1A] outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-[#9D3D26]">
                    <span className="h-[1px] w-10 bg-[#D7C4B8]" />
                    <Plane className="h-4 w-4" />
                    <span className="h-[1px] w-10 bg-[#D7C4B8]" />
                  </div>
                  <div>
                    <div className="font-mono-meta text-[9.5px] uppercase text-[#8A726C]">
                      Điểm đến
                    </div>
                    <input
                      type="text"
                      disabled={!canEdit}
                      value={page.extras?.toCode || "VN"}
                      onChange={(e) => updateExtras("toCode", e.target.value)}
                      className="w-16 bg-transparent font-mono-meta text-[24px] font-bold text-[#9D3D26] outline-none"
                    />
                  </div>
                </div>
                <div className="font-mono-meta text-[11px] text-[#355B9F]">
                  AIRMAIL POSTCARD · {page.extras?.flightNo || "WL-01"}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">{renderDiaryColumn({ lined: true })}</div>
                <div className="lg:col-span-7 p-2">{renderPhotoColumn({ polaroidBg: true })}</div>
              </div>
            </div>
          ) : page.style === "cafe-receipt" ? (
            /* STYLE 06: CAFE & THERMAL RECEIPT */
            <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                {renderDiaryColumn()}
                <div className="mx-2 rounded-xl border border-dashed border-[#D7C4B8] bg-white p-4 font-mono-meta text-[12px] shadow-sm">
                  <div className="mb-2 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#9D3D26]">
                    <Receipt className="h-3.5 w-3.5" />
                    <span>Phiếu thưởng thức · Món ngon</span>
                  </div>
                  {canEdit ? (
                    <textarea
                      rows={3}
                      value={page.extras?.receiptLines || ""}
                      onChange={(e) => updateExtras("receiptLines", e.target.value)}
                      placeholder={"Cà phê sữa đá · 45.000đ\nBánh sừng bò · 35.000đ"}
                      className="w-full resize-none bg-transparent leading-6 text-[#3E322D] outline-none"
                    />
                  ) : (
                    <div className="whitespace-pre-wrap leading-6 text-[#3E322D]">
                      {page.extras?.receiptLines}
                    </div>
                  )}
                </div>
              </div>
              <div className="lg:col-span-7 p-2">{renderPhotoColumn()}</div>
            </div>
          ) : page.style === "gps-map" ? (
            /* STYLE 08: GPS ROUTE MAP */
            <div className="p-6 sm:p-8 space-y-6">
              {pagePhotos.length > 0 && (
                <div className="flex flex-wrap items-center justify-around gap-4 rounded-2xl border border-[#DCE4D8] bg-white/75 px-5 py-5">
                  {pagePhotos.slice(0, 5).map((p, idx) => (
                    <div key={p.photoId} className="flex items-center gap-3">
                      <div className="flex flex-col items-center gap-1.5">
                        <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#9D3D26] shadow-md">
                          <BlurHashImage
                            src={p.imageUrl}
                            alt={p.caption || `Điểm ${idx + 1}`}
                            blurhash={p.blurHash}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="font-mono-meta text-[10px] text-[#56423D]">
                          Điểm {idx + 1}
                        </span>
                      </div>
                      {idx < Math.min(pagePhotos.length, 5) - 1 && (
                        <span className="hidden sm:inline-block w-10 border-t-2 border-dashed border-[#C2593F]/60" />
                      )}
                    </div>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">{renderDiaryColumn()}</div>
                <div className="lg:col-span-7 p-2">{renderPhotoColumn()}</div>
              </div>
            </div>
          ) : (
            /* STYLES 01 KINFOLK, 02 HOBONICHI, 03 PHOTOBOOK, 04 COSMOS, 07 DARKROOM */
            <div className="grid grid-cols-1 gap-6 p-5 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                {renderDiaryColumn({
                  lined: page.style === "hobonichi",
                  cardBg:
                    page.style === "cosmos"
                      ? "bg-[#EFE4D6]/85"
                      : undefined,
                })}
              </div>
              <div className="lg:col-span-7 p-1 sm:p-3">
                {renderPhotoColumn({
                  tiltCards: page.style === "cosmos",
                  washi: page.style === "cosmos",
                  polaroidBg: page.style === "cosmos",
                  filmStrip: page.style === "darkroom",
                  rounded:
                    page.style === "photobook"
                      ? "rounded-sm"
                      : page.style === "darkroom"
                      ? "rounded-none"
                      : "rounded-xl",
                })}
              </div>
            </div>
          )}

          {page.style === "airmail" && (
            <div
              className="h-2.5 w-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #9D3D26 0 14px, transparent 14px 22px, #355B9F 22px 36px, transparent 36px 44px)",
              }}
            />
          )}
        </article>
        )}
      </div>

      {/* STYLE PICKER POPOVER (10 WRAPBOOK STYLES) */}
      {stylePickerOpen && (
        <div
          className="fixed inset-0 z-[650] flex items-center justify-center bg-black/30 p-4 backdrop-blur-xs print:hidden"
          onClick={() => setStylePickerOpen(false)}
        >
          <div
            className="w-full max-w-[580px] rounded-3xl border border-[#E5DBD0] bg-[#FFFDF9] p-5 text-[#1C1B1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-serif-editorial text-[19px] font-bold">
                  Chọn phong cách trang Wrapbook
                </h3>
                <p className="text-[11.5px] text-[#7A665C]">
                  Mỗi trang trong cuốn sổ có thể mang một phong cách riêng
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStylePickerOpen(false)}
                className="rounded-full p-1.5 text-[#7A665C] hover:bg-[#F3ECE4] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid max-h-[62vh] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
              {WRAPBOOK_STYLES.map((st) => {
                const selected = page.style === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      updateCurrentPage({ style: st.id });
                      setStylePickerOpen(false);
                    }}
                    className={`flex flex-col rounded-2xl border p-3 text-left transition cursor-pointer ${
                      selected
                        ? "border-[#9D3D26] bg-white ring-2 ring-[#9D3D26]/15"
                        : "border-[#EAE2D9] bg-[#FAF7F2] hover:border-[#9D3D26]/50 hover:bg-white"
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono-meta text-[10px] font-semibold ${
                          st.dark
                            ? "bg-[#1C1B1A] text-[#FAF8F5]"
                            : "bg-[#EFEBE5] text-[#56423D]"
                        }`}
                      >
                        {st.number}
                      </span>
                      <div className="flex items-center gap-1">
                        {st.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="h-3 w-3 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-[#1C1B1A]">
                        {st.name}
                      </span>
                      {selected && <Check className="h-3.5 w-3.5 text-[#9D3D26]" />}
                    </div>
                    <span className="mt-0.5 text-[11px] text-[#7A665C]">
                      {st.tagline}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TRIP PHOTO LIBRARY PICKER MODAL (ATTACH EXISTING PHOTOS TO CURRENT PAGE) */}
      {photoPickerOpen && (
        <div
          className="fixed inset-0 z-[650] flex items-center justify-center bg-black/35 p-4 backdrop-blur-xs print:hidden"
          onClick={() => setPhotoPickerOpen(false)}
        >
          <div
            className="w-full max-w-[540px] rounded-3xl border border-[#E5DBD0] bg-[#FFFDF9] p-5 text-[#1C1B1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="font-serif-editorial text-[18px] font-bold">
                  Chọn ảnh gắn vào Trang {activeIndex + 1}
                </h3>
                <p className="text-[11.5px] text-[#7A665C]">
                  Bấm để thêm hoặc gỡ ảnh khỏi trang này
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPhotoPickerOpen(false)}
                className="rounded-full p-1.5 text-[#7A665C] hover:bg-[#F3ECE4] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid max-h-[55vh] grid-cols-3 gap-2.5 overflow-y-auto pr-1">
              {photos.map((p) => {
                const picked = page.photoIds.includes(p.photoId);
                return (
                  <button
                    key={p.photoId}
                    type="button"
                    onClick={() => handleTogglePhotoOnPage(p.photoId)}
                    className={`relative aspect-square overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                      picked
                        ? "border-[#9D3D26] ring-2 ring-[#9D3D26]/20"
                        : "border-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    <BlurHashImage
                      src={p.imageUrl}
                      alt={p.caption || "Ảnh"}
                      blurhash={p.blurHash}
                      className="h-full w-full object-cover"
                    />
                    {picked && (
                      <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#9D3D26] text-white shadow">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setPhotoPickerOpen(false)}
                className="rounded-full bg-[#1C1B1A] px-4 py-1.5 text-[12px] font-semibold text-white cursor-pointer"
              >
                Xong
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING BOTTOM WRAPBOOK DOCK */}
      <div
        className="print:hidden"
        style={{
          position: "fixed",
          bottom: 18,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 580,
        }}
      >
        <nav
          className="inline-flex items-center gap-1.5 rounded-full p-1.5 backdrop-blur-md"
          style={{
            backgroundColor: isDark
              ? "rgba(42,41,39,0.94)"
              : "rgba(255,255,255,0.95)",
            border: isDark ? "1px solid #56423D" : "1px solid #DDC0BA",
            boxShadow: "0 14px 36px rgba(0,0,0,0.16)",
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
            <span>Bàn vẽ tự do</span>
          </button>

          {canEdit && (
            <button
              type="button"
              onClick={() => setStylePickerOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold transition cursor-pointer ${
                isDark
                  ? "bg-[#343330] text-[#FFB4A2]"
                  : "border border-[#9D3D26]/30 bg-[#F5F3F0] text-[#9D3D26]"
              }`}
            >
              <LayoutTemplate className="h-3.5 w-3.5" />
              <span>Đổi kiểu trang</span>
            </button>
          )}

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
