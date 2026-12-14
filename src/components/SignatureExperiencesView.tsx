"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ImagePlus,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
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
  const [revealedChapters, setRevealedChapters] = useState<Record<number, boolean>>({ 0: true });
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftCaption, setDraftCaption] = useState("");

  const chapters = useMemo(() => {
    if (photos.length === 0) return [];
    const grouped: {
      title: string;
      subtitle: string;
      location: string | null;
      items: { photo: ExperiencePhoto; globalIdx: number }[];
    }[] = [];

    const hasMeta = photos.some((p) => Boolean(p.takenAt || p.provinceName));
    if (hasMeta) {
      const bucketMap = new Map<string, number>();
      photos.forEach((photo, globalIdx) => {
        const dayKey = photo.takenAt
          ? formatReadableDate(photo.takenAt, dateRangeLabel)
          : photo.provinceName || `Chặng ${Math.floor(globalIdx / 3) + 1}`;
        const key = `${dayKey}__${photo.provinceName || ""}`;
        let idx = bucketMap.get(key);
        if (idx === undefined) {
          idx = grouped.length;
          bucketMap.set(key, idx);
          grouped.push({
            title: photo.provinceName || `Chặng ${String(idx + 1).padStart(2, "0")}`,
            subtitle: photo.takenAt ? formatReadableDate(photo.takenAt, dateRangeLabel) : dateRangeLabel,
            location: photo.provinceName,
            items: [],
          });
        }
        grouped[idx].items.push({ photo, globalIdx });
      });
    } else {
      const chunkSize = photos.length <= 4 ? 2 : 3;
      for (let i = 0; i < photos.length; i += chunkSize) {
        const chIdx = grouped.length;
        grouped.push({
          title: `Chặng ${String(chIdx + 1).padStart(2, "0")}`,
          subtitle: dateRangeLabel,
          location: null,
          items: photos.slice(i, i + chunkSize).map((photo, offset) => ({
            photo,
            globalIdx: i + offset,
          })),
        });
      }
    }
    return grouped;
  }, [photos, dateRangeLabel]);

  // Scroll-reveal for each journey chapter
  useEffect(() => {
    if (chapters.length === 0) return;
    setRevealedChapters((prev) => (prev[0] ? prev : { ...prev, 0: true }));
    const nodes = document.querySelectorAll<HTMLElement>("[data-journey-chapter]");
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-journey-chapter"));
          if (Number.isNaN(idx)) return;
          if (entry.isIntersecting) {
            setRevealedChapters((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
            setActiveChapterIdx(idx);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    );
    nodes.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapters.length]);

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
          i === null ? null : (i - 1 + photos.length) % photos.length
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

  const activeLightboxPhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <div className="relative min-h-[calc(100vh-56px)] w-full bg-[#FAF8F5] text-[#181817]">
      {photos.length === 0 ? (
        <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
          <p className="font-mono-meta text-[10px] uppercase tracking-[0.3em] text-[#8A726C]">
            WANDERLOG · HÀNH TRÌNH
          </p>
          <h2 className="font-headline mt-3 text-[34px] font-normal italic text-[#1B1C1A]">
            {tripTitle}
          </h2>
          <p className="mt-2 max-w-sm text-[13.5px] text-[#56423D]">
            Tải những tấm ảnh đầu tiên của chuyến đi lên để WanderLog tự sắp xếp thành từng chặng hành trình theo ngày và tọa độ GPS.
          </p>
          {isOwner && (
            <button
              type="button"
              onClick={onTriggerUpload}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#181817] px-6 py-2.5 text-[12.5px] font-medium text-white transition hover:bg-[#9D3D26] cursor-pointer"
            >
              <ImagePlus className="h-4 w-4" />
              <span>Chọn ảnh đầu tiên</span>
            </button>
          )}
        </div>
      ) : (
        <div className="relative mx-auto max-w-[1060px] px-5 pb-32 pt-10 sm:px-10">
          {/* Editorial Journey Header */}
          <header className="mb-14 border-b border-[#DDC0BA]/55 pb-9 text-center">
            <p className="font-mono-meta text-[10.5px] uppercase tracking-[0.28em] text-[#9D3D26]">
              NHẬT KÝ HÀNH TRÌNH · {dateRangeLabel}
            </p>
            <h1 className="font-headline mt-3 text-[38px] font-normal italic leading-[1.1] tracking-tight text-[#1B1C1A] sm:text-[54px]">
              {tripTitle}
            </h1>
            {tripDescription && (
              <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-relaxed text-[#56423D]">
                {tripDescription}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#DDC0BA]/70 bg-white/85 px-5 py-2 font-mono-meta text-[11px] text-[#56423D] shadow-xs">
                <span>{chapters.length} chặng</span>
                <span>·</span>
                <span>{photos.length} khung hình</span>
                {totalDistanceKm > 0 && (
                  <>
                    <span>·</span>
                    <span className="font-semibold text-[#9D3D26]">{totalDistanceKm} km</span>
                  </>
                )}
                <span>·</span>
                <span>{authorName}</span>
              </div>
              {isOwner && (
                <button
                  type="button"
                  onClick={onTriggerUpload}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1B1C1A] px-4 py-2 text-[11.5px] font-medium text-white transition hover:bg-[#9D3D26] cursor-pointer"
                >
                  <ImagePlus className="h-3.5 w-3.5" />
                  <span>Thêm ảnh</span>
                </button>
              )}
            </div>
          </header>

          {/* Subtle Side Chapter Progress Rail (Desktop) */}
          {chapters.length > 1 && (
            <aside
              aria-label="Tiến độ các chặng hành trình"
              className="fixed right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-[#DDC0BA]/60 bg-white/80 px-2 py-3 shadow-sm backdrop-blur-md xl:flex"
            >
              {chapters.map((ch, idx) => {
                const active = activeChapterIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    title={`${String(idx + 1).padStart(2, "0")} · ${ch.title}`}
                    onClick={() => {
                      const el = document.querySelector(`[data-journey-chapter="${idx}"]`);
                      el?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? "h-6 w-2 bg-[#9D3D26]"
                        : "h-2 w-2 bg-[#DDC0BA] hover:bg-[#9D3D26]/60"
                    }`}
                  />
                );
              })}
            </aside>
          )}

          {/* Vertical Story Spine + Scroll-Revealed Chapters */}
          <div className="relative pl-6 sm:pl-10">
            <div className="pointer-events-none absolute bottom-8 left-2 top-3 w-[1.5px] bg-gradient-to-b from-[#9D3D26] via-[#DDC0BA] to-transparent sm:left-3.5" />

            <div className="space-y-16 sm:space-y-24">
              {chapters.map((chapter, chIdx) => {
                const isVisible = Boolean(revealedChapters[chIdx]);
                return (
                  <section
                    key={chIdx}
                    data-journey-chapter={chIdx}
                    className={`relative scroll-mt-24 transition-all duration-700 ease-out will-change-transform ${
                      isVisible
                        ? "translate-y-0 scale-100 opacity-100"
                        : "translate-y-8 scale-[0.95] opacity-0"
                    }`}
                  >
                    <span
                      className={`absolute -left-[22px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAF8F5] shadow-xs transition-all duration-500 sm:-left-[34px] ${
                        isVisible ? "scale-100 bg-[#9D3D26]" : "scale-75 bg-[#DDC0BA]"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9D3D26]">
                          CHẶNG {String(chIdx + 1).padStart(2, "0")} · {chapter.subtitle}
                        </span>
                        <h2 className="font-headline mt-1 text-[26px] font-normal italic text-[#1B1C1A] sm:text-[32px]">
                          {chapter.title}
                        </h2>
                      </div>
                      {chapter.location && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#DDC0BA]/60 bg-white px-3 py-1 font-mono-meta text-[10.5px] text-[#56423D]">
                          <MapPin className="h-3 w-3 text-[#9D3D26]" />
                          {chapter.location}
                        </span>
                      )}
                    </div>

                    <div
                      className={`grid gap-6 ${
                        chapter.items.length === 1
                          ? "grid-cols-1"
                          : chapter.items.length === 2
                            ? "grid-cols-1 sm:grid-cols-2"
                            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                      }`}
                    >
                      {chapter.items.map(({ photo, globalIdx }, itemIdx) => (
                        <figure
                          key={photo.id}
                          style={{ transitionDelay: `${Math.min(itemIdx * 90, 270)}ms` }}
                          className={`group overflow-hidden rounded-2xl border border-[#DDC0BA]/50 bg-white p-2.5 shadow-[0_12px_30px_-16px_rgba(32,24,18,0.18)] transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_20px_38px_-16px_rgba(32,24,18,0.28)] ${
                            isVisible
                              ? "translate-y-0 scale-100 opacity-100"
                              : "translate-y-6 scale-[0.96] opacity-0"
                          }`}
                        >
                          <div
                            onClick={() => setLightboxIdx(globalIdx)}
                            className={`relative overflow-hidden rounded-xl bg-[#EFEEEB] cursor-zoom-in ${
                              chapter.items.length === 1 ? "aspect-[16/10]" : "aspect-[4/3]"
                            }`}
                          >
                            <img
                              src={photo.imageUrl}
                              alt={photo.caption || tripTitle}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                            <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/55 px-2.5 py-0.5 font-mono-meta text-[9.5px] text-white backdrop-blur-sm">
                              {String(globalIdx + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <figcaption className="px-1.5 pb-1 pt-3">
                            {editingId === photo.id ? (
                              <input
                                type="text"
                                autoFocus
                                value={draftCaption}
                                onChange={(e) => setDraftCaption(e.target.value)}
                                onBlur={() => commitCaption(photo.id)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") commitCaption(photo.id);
                                  if (e.key === "Escape") setEditingId(null);
                                }}
                                placeholder="Viết vài dòng cho khoảnh khắc này..."
                                className="w-full rounded-lg border border-[#9D3D26]/40 bg-[#FAF8F5] px-2.5 py-1 text-[13px] text-[#1B1C1A] focus:outline-none"
                              />
                            ) : (
                              <p
                                onClick={() => startEditCaption(photo)}
                                className={`text-[13.5px] leading-relaxed text-[#2A2725] ${
                                  isOwner ? "cursor-text hover:text-[#9D3D26]" : ""
                                }`}
                              >
                                {photo.caption ||
                                  (isOwner
                                    ? "Bấm để thêm ghi chú kỷ niệm cho khung hình này..."
                                    : "Một khoảnh khắc đáng nhớ trên hành trình.")}
                              </p>
                            )}
                            <div className="mt-2 flex items-center justify-between font-mono-meta text-[10px] text-[#8A726C]">
                              <span>
                                {photo.provinceName ||
                                  (photo.lat !== null && photo.lng !== null
                                    ? `${photo.lat.toFixed(3)}, ${photo.lng.toFixed(3)}`
                                    : "Chưa gắn GPS")}
                              </span>
                              <span>{formatReadableDate(photo.takenAt, dateRangeLabel)}</span>
                            </div>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN LIGHTBOX */}
      {activeLightboxPhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[700] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Đóng"
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20 cursor-pointer"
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
                aria-label="Ảnh trước"
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % photos.length);
                }}
                aria-label="Ảnh sau"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxPhoto.imageUrl}
              alt={activeLightboxPhoto.caption || tripTitle}
              className="max-h-[78vh] max-w-full rounded-lg object-contain shadow-2xl"
            />
            <div className="text-center text-white/90">
              {activeLightboxPhoto.caption && (
                <p className="text-[14px] font-medium">{activeLightboxPhoto.caption}</p>
              )}
              <p className="mt-1 font-mono-meta text-[11px] text-white/60">
                {String(lightboxIdx + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
                {activeLightboxPhoto.provinceName ? ` · ${activeLightboxPhoto.provinceName}` : ""}
                {" · "}
                {formatReadableDate(activeLightboxPhoto.takenAt, dateRangeLabel)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
