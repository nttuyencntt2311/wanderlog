"use client";

import { useEffect, useState } from "react";
import {
  ImagePlus,
  Moon,
  Sun,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  ArrowDown,
  Film,
} from "lucide-react";

export interface ExperiencePhoto {
  id: string;
  imageUrl: string;
  lat: number | null;
  lng: number | null;
  takenAt: string | null;
  provinceName: string | null;
  caption: string | null;
}

export type ExperienceMode = "cereal" | "cosmos" | "retro";

interface SignatureExperiencesViewProps {
  tripTitle: string;
  tripDescription: string | null;
  authorName: string;
  dateRangeLabel: string;
  totalDistanceKm: number;
  photos: ExperiencePhoto[];
  isOwner: boolean;
  onTriggerUpload: () => void;
  onUpdateCaption: (photoId: string, caption: string) => void;
}

const RETRO_FILTERS = [
  {
    id: "kodak",
    label: "Kodak Gold",
    css: "contrast(1.06) saturate(1.18) sepia(0.18) brightness(1.02)",
  },
  {
    id: "fuji",
    label: "Fuji 400",
    css: "contrast(1.08) saturate(1.05) hue-rotate(-6deg) brightness(1.01)",
  },
  {
    id: "ilford",
    label: "Ilford B&W",
    css: "grayscale(1) contrast(1.18) brightness(0.98)",
  },
  {
    id: "clean",
    label: "Màu gốc",
    css: "none",
  },
] as const;

function formatFilmDate(iso: string | null) {
  const d = iso ? new Date(iso) : new Date();
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `'${yy} ${mm} ${dd}`;
}

function formatReadableDate(iso: string | null, fallback: string) {
  if (!iso) return fallback;
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function SignatureExperiencesView({
  tripTitle,
  tripDescription,
  authorName,
  dateRangeLabel,
  totalDistanceKm,
  photos,
  isOwner,
  onTriggerUpload,
  onUpdateCaption,
}: SignatureExperiencesViewProps) {
  const [mode, setMode] = useState<ExperienceMode>("cereal");
  const [cosmosDark, setCosmosDark] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [retroFilterIdx, setRetroFilterIdx] = useState(0);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftCaption, setDraftCaption] = useState("");

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + photos.length) % photos.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, photos.length]);

  const startEditCaption = (p: ExperiencePhoto) => {
    if (!isOwner) return;
    setEditingId(p.id);
    setDraftCaption(p.caption || "");
  };

  const commitCaption = (photoId: string) => {
    onUpdateCaption(photoId, draftCaption.trim());
    setEditingId(null);
  };

  const activeRetroFilter = RETRO_FILTERS[retroFilterIdx];

  return (
    <div
      className="relative h-full w-full overflow-y-auto transition-colors duration-300"
      style={{
        backgroundColor:
          mode === "cosmos"
            ? cosmosDark
              ? "#0D0D0C"
              : "#FFFFFF"
            : mode === "cereal"
            ? "#FAF8F5"
            : mode === "retro"
            ? "#F5EFE6"
            : "#FAF8F5",
        color:
          mode === "cosmos" && cosmosDark ? "#F3F1ED" : "#181817",
      }}
    >
      {/* WHISPER-THIN FLOATING MODE SWITCHER — ZERO CLUTTER */}
      <div className="sticky top-4 z-40 flex justify-center px-4 pointer-events-none">
        <div
          className={`pointer-events-auto inline-flex items-center gap-1 rounded-full px-1.5 py-1 text-[12px] backdrop-blur-xl transition ${
            mode === "cosmos" && cosmosDark
              ? "border border-white/12 bg-black/70 text-white/80"
              : "border border-black/8 bg-white/88 text-[#56423D] shadow-[0_8px_30px_rgba(20,16,12,0.08)]"
          }`}
        >
          {(
            [
              { id: "cereal", label: "Cereal Story" },
              { id: "cosmos", label: "Cosmos" },
              { id: "retro", label: "Retro 35mm" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`rounded-full px-3.5 py-1.5 font-medium transition cursor-pointer ${
                  active
                    ? mode === "cosmos" && cosmosDark
                      ? "bg-white text-black"
                      : "bg-[#181817] text-white"
                    : "hover:opacity-100 opacity-75"
                }`}
              >
                {tab.label}
              </button>
            );
          })}

          {mode === "cosmos" && (
            <button
              type="button"
              onClick={() => setCosmosDark((v) => !v)}
              title="Đổi nền Sáng / Tối"
              className="ml-0.5 rounded-full p-1.5 opacity-70 transition hover:opacity-100 cursor-pointer"
            >
              {cosmosDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          )}

          {isOwner && (
            <button
              type="button"
              onClick={onTriggerUpload}
              title="Thêm ảnh mới"
              className="ml-0.5 rounded-full p-1.5 text-[#9D3D26] transition hover:bg-[#9D3D26]/10 cursor-pointer"
            >
              <ImagePlus className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* EMPTY STATE (CLEAN & ARTISTIC — ZERO DASHED BOXES) */}
      {photos.length === 0 ? (
        <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
          <p className="font-mono-meta text-[10px] uppercase tracking-[0.3em] opacity-50">
            WANDERLOG ARCHIVE
          </p>
          <h2 className="font-headline mt-3 text-[34px] font-normal italic">
            {tripTitle}
          </h2>
          <p className="mt-2 max-w-sm text-[13.5px] opacity-65">
            Tải vài tấm ảnh từ chuyến đi của bạn lên — không cần sắp xếp, bốn không gian nghệ thuật sẽ tự lên hình ngay lập tức.
          </p>
          {isOwner && (
            <button
              type="button"
              onClick={onTriggerUpload}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#181817] px-6 py-2.5 text-[12.5px] font-medium text-white transition hover:opacity-85 cursor-pointer"
            >
              <ImagePlus className="h-4 w-4" />
              <span>Chọn ảnh đầu tiên</span>
            </button>
          )}
        </div>
      ) : null}

      {/* ================================================================= */}
      {/* 1. COSMOS / VSCO JOURNAL — ULTRA-MINIMAL MUSEUM GALLERY           */}
      {/* ================================================================= */}
      {mode === "cosmos" && photos.length > 0 && (
        <div className="mx-auto max-w-[1380px] px-6 pb-28 pt-12 sm:px-10">
          <header className="mb-14 flex flex-col justify-between gap-4 border-b border-current/8 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.28em] opacity-45">
                ARCHIVE · {String(photos.length).padStart(2, "0")} FRAMES
              </p>
              <h1 className="font-headline mt-2 text-[36px] font-normal tracking-tight sm:text-[48px]">
                {tripTitle}
              </h1>
            </div>
            <div className="font-mono-meta text-[11px] tracking-wider opacity-50">
              {authorName} — {dateRangeLabel}
            </div>
          </header>

          {/* Pure borderless masonry wall */}
          <div className="columns-1 gap-8 space-y-10 sm:columns-2 lg:columns-3">
            {photos.map((photo, idx) => (
              <figure
                key={photo.id}
                className="group break-inside-avoid cursor-zoom-in"
                onClick={() => setLightboxIdx(idx)}
              >
                <div className="overflow-hidden bg-current/5">
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption || tripTitle}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 text-[11.5px]">
                  <span className="truncate opacity-65 group-hover:opacity-100 transition">
                    {photo.caption || photo.provinceName || "—"}
                  </span>
                  <span className="font-mono-meta shrink-0 text-[10px] opacity-35">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 2. CEREAL / NYTIMES — FULL-BLEED CINEMATIC SCROLLYTELLING         */}
      {/* ================================================================= */}
      {mode === "cereal" && photos.length > 0 && (
        <article className="-mt-12 pb-32">
          {/* Full-viewport Hero Cover */}
          <section className="relative flex min-h-[86vh] w-full flex-col justify-end overflow-hidden bg-[#161514] text-white">
            <img
              src={photos[0].imageUrl}
              alt={tripTitle}
              className="absolute inset-0 h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
            <div className="relative z-10 mx-auto w-full max-w-[960px] px-6 pb-16 pt-32 text-center">
              <p className="font-mono-meta text-[10.5px] uppercase tracking-[0.34em] text-white/75">
                A VISUAL ESSAY BY {authorName.toUpperCase()}
              </p>
              <h1 className="font-headline mt-4 text-[44px] font-normal italic leading-[1.08] tracking-tight sm:text-[66px]">
                {tripTitle}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/80">
                {tripDescription ||
                  `Hành trình ${photos.length} khung hình lưu giữ ánh sáng, nhịp sống và những đoạn đường đáng nhớ qua ${dateRangeLabel}.`}
              </p>
              <div className="mt-10 inline-flex items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.25em] text-white/65">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                <span>Cuộn để đọc phóng sự</span>
              </div>
            </div>
          </section>

          {/* Editorial Chapters flowing smoothly down */}
          <div className="mx-auto max-w-[1040px] space-y-24 px-6 pt-20 sm:px-10">
            {photos.slice(1).map((photo, idx) => {
              const isWide = idx % 3 === 0;
              const reverse = idx % 2 === 1;
              return isWide ? (
                <section key={photo.id} className="space-y-5">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#ECE8E1]">
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption || tripTitle}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.26em] text-[#9D3D26]">
                      CHƯƠNG {String(idx + 2).padStart(2, "0")} ·{" "}
                      {formatReadableDate(photo.takenAt, dateRangeLabel)}
                    </span>
                    {editingId === photo.id ? (
                      <input
                        autoFocus
                        value={draftCaption}
                        onChange={(e) => setDraftCaption(e.target.value)}
                        onBlur={() => commitCaption(photo.id)}
                        onKeyDown={(e) => e.key === "Enter" && commitCaption(photo.id)}
                        className="mt-2 w-full border-b border-[#9D3D26] bg-transparent text-center font-headline text-[22px] italic outline-none"
                      />
                    ) : (
                      <p
                        onClick={() => startEditCaption(photo)}
                        className={`mt-2 font-headline text-[22px] italic leading-relaxed text-[#1B1C1A] ${
                          isOwner ? "cursor-text hover:text-[#9D3D26]" : ""
                        }`}
                      >
                        {photo.caption ||
                          (isOwner
                            ? "Chạm để viết vài dòng kể lại khoảnh khắc này..."
                            : "Một khung hình tĩnh lặng giữa hành trình.")}
                      </p>
                    )}
                  </div>
                </section>
              ) : (
                <section
                  key={photo.id}
                  className={`grid grid-cols-1 items-center gap-10 md:grid-cols-12 ${
                    reverse ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="md:col-span-7 overflow-hidden bg-[#ECE8E1]">
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption || tripTitle}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-5 space-y-4">
                    <div className="font-mono-meta text-[10px] uppercase tracking-[0.26em] text-[#9D3D26]">
                      {String(idx + 2).padStart(2, "0")} ·{" "}
                      {photo.provinceName || formatReadableDate(photo.takenAt, dateRangeLabel)}
                    </div>
                    {editingId === photo.id ? (
                      <textarea
                        autoFocus
                        rows={3}
                        value={draftCaption}
                        onChange={(e) => setDraftCaption(e.target.value)}
                        onBlur={() => commitCaption(photo.id)}
                        className="w-full resize-none border-b border-[#9D3D26] bg-transparent font-headline text-[24px] italic leading-snug outline-none"
                      />
                    ) : (
                      <h3
                        onClick={() => startEditCaption(photo)}
                        className={`font-headline text-[26px] font-normal italic leading-snug text-[#1B1C1A] ${
                          isOwner ? "cursor-text hover:text-[#9D3D26]" : ""
                        }`}
                      >
                        {photo.caption ||
                          (isOwner
                            ? "Chạm để ghi chú lại cảm xúc ngay tại góc ảnh này..."
                            : `Khoảnh khắc tại ${tripTitle}`)}
                      </h3>
                    )}
                    <div className="h-px w-10 bg-[#1B1C1A]/20" />
                    <p className="font-mono-meta text-[10.5px] uppercase tracking-widest text-[#7A6B60]">
                      {formatReadableDate(photo.takenAt, dateRangeLabel)}
                    </p>
                  </div>
                </section>
              );
            })}

            {/* Colophon ending */}
            <footer className="border-t border-[#1B1C1A]/12 pt-12 text-center">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.3em] text-[#8A7A70]">
                HẾT PHÓNG SỰ · {photos.length} ẢNH · {totalDistanceKm} KM
              </p>
              <p className="font-headline mt-2 text-[20px] italic text-[#1B1C1A]">
                {tripTitle} — {authorName}
              </p>
            </footer>
          </div>
        </article>
      )}

      {/* ================================================================= */}
      {/* 3. RETRO / TEZZA — WARM ANALOG 35MM FILM FEED                     */}
      {/* ================================================================= */}
      {mode === "retro" && photos.length > 0 && (
        <div className="mx-auto max-w-[580px] px-5 pb-28 pt-10">
          {/* Header + 1-click Analog Film Stock Switcher */}
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#9D3D26]">
                35MM ROLL · {photos.length} EXP
              </p>
              <h1 className="font-headline mt-1 text-[30px] font-bold italic text-[#1E1C1A]">
                {tripTitle}
              </h1>
            </div>
            <button
              type="button"
              onClick={() =>
                setRetroFilterIdx((i) => (i + 1) % RETRO_FILTERS.length)
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CBB9] bg-[#FFFDF9] px-3.5 py-1.5 font-mono-meta text-[10.5px] font-medium text-[#56423D] shadow-2xs transition hover:border-[#9D3D26] cursor-pointer"
            >
              <Film className="h-3.5 w-3.5 text-[#9D3D26]" />
              <span>{activeRetroFilter.label}</span>
            </button>
          </div>

          {/* Horizontal 35mm Contact Strip Scrubber */}
          <div className="mb-10 flex items-center gap-2 overflow-x-auto no-scrollbar rounded-xl bg-[#1C1B1A] p-2.5">
            {photos.map((p, idx) => (
              <a
                key={`strip_${p.id}`}
                href={`#retro_${p.id}`}
                className="group relative h-12 w-16 shrink-0 overflow-hidden rounded-[3px] border border-white/15"
              >
                <img
                  src={p.imageUrl}
                  alt=""
                  className="h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
                  style={{ filter: activeRetroFilter.css }}
                />
                <span className="absolute bottom-0.5 right-1 font-mono-meta text-[8px] text-[#FFB4A2]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </div>

          {/* Intimate Analog Film Cards */}
          <div className="space-y-12">
            {photos.map((photo, idx) => {
              const liked = Boolean(likedIds[photo.id]);
              return (
                <article
                  key={photo.id}
                  id={`retro_${photo.id}`}
                  className="bg-[#FFFDF9] p-3.5 pb-5 shadow-[0_14px_34px_-14px_rgba(32,24,18,0.16)]"
                >
                  <div className="relative overflow-hidden bg-[#EAE3D7]">
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption || tripTitle}
                      loading="lazy"
                      className="w-full object-cover transition-all duration-300"
                      style={{ filter: activeRetroFilter.css }}
                    />
                    {/* Classic Orange Quartz Film Date Stamp */}
                    <span
                      className="pointer-events-none absolute bottom-3 right-3.5 font-mono-meta text-[12px] font-bold tracking-[0.18em]"
                      style={{
                        color: "#FF8A3D",
                        textShadow: "0 0 8px rgba(255,106,0,0.65)",
                      }}
                    >
                      {formatFilmDate(photo.takenAt)}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3 px-1">
                    <div className="min-w-0 flex-1">
                      <div className="font-mono-meta text-[10px] uppercase tracking-wider text-[#9A877D]">
                        FRAME {String(idx + 1).padStart(2, "0")}A
                        {photo.provinceName ? ` · ${photo.provinceName}` : ""}
                      </div>
                      {editingId === photo.id ? (
                        <input
                          autoFocus
                          value={draftCaption}
                          onChange={(e) => setDraftCaption(e.target.value)}
                          onBlur={() => commitCaption(photo.id)}
                          onKeyDown={(e) => e.key === "Enter" && commitCaption(photo.id)}
                          className="mt-1 w-full border-b border-[#9D3D26] bg-transparent font-headline text-[17px] italic outline-none"
                        />
                      ) : (
                        <p
                          onClick={() => startEditCaption(photo)}
                          className={`mt-1 font-headline text-[17px] italic text-[#23201E] ${
                            isOwner ? "cursor-text hover:text-[#9D3D26]" : ""
                          }`}
                        >
                          {photo.caption ||
                            (isOwner ? "Ghi lại 1 dòng cảm xúc ngắn..." : "Một ngày thật dễ chịu.")}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setLikedIds((prev) => ({ ...prev, [photo.id]: !prev[photo.id] }))
                      }
                      className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] transition cursor-pointer ${
                        liked
                          ? "bg-[#9D3D26]/12 text-[#9D3D26]"
                          : "text-[#8A7A70] hover:text-[#9D3D26]"
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* FULL-SCREEN MUSEUM LIGHTBOX (FOR COSMOS MODE) */}
      {lightboxIdx !== null && photos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[750] flex items-center justify-center bg-black/94 p-6 text-white backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute right-6 top-6 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length);
                }}
                className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/20 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % photos.length);
                }}
                className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/20 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[88vh] max-w-[90vw] flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[lightboxIdx].imageUrl}
              alt={photos[lightboxIdx].caption || tripTitle}
              className="max-h-[76vh] max-w-full object-contain"
            />
            <div className="text-center">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.26em] text-white/50">
                {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
                {photos[lightboxIdx].provinceName
                  ? ` · ${photos[lightboxIdx].provinceName}`
                  : ""}
              </div>
              <p className="font-headline mt-1 text-[18px] italic text-white/90">
                {photos[lightboxIdx].caption || tripTitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
