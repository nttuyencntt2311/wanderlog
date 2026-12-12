"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  MapPin,
  Calendar,
  Route,
  Map as MapIcon,
  LayoutGrid,
  Sparkles,
  Globe,
  Users,
  Lock,
  GripVertical,
  Image as ImageIcon,
  Pencil,
  Check,
  Stamp,
} from "lucide-react";
import { BlurHashImage } from "./BlurHashImage";
import { TripWrappedModal } from "./TripWrappedModal";

export type FrameStyle = "POLAROID" | "EDITORIAL" | "POSTCARD";

export interface PhotoItem {
  id: string;
  imageUrl: string;
  blurhash: string | null;
  lat: number | null;
  lng: number | null;
  takenAt: string | null;
  provinceName?: string | null;
  caption: string | null;
  frameStyle?: string | null;
  sortOrder: number;
}

interface ScrollytellingTripProps {
  trip: {
    id: string;
    title: string;
    totalDistanceKm: number;
    visibility: "PUBLIC" | "FRIENDS" | "PRIVATE" | string;
    authorName: string;
    startDate: string | null;
    endDate: string | null;
  };
  photos: PhotoItem[];
  isOwner: boolean;
}

const VISIBILITY_META: Record<
  string,
  { label: string; icon: typeof Globe; cls: string }
> = {
  PUBLIC: {
    label: "Công khai",
    icon: Globe,
    cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  FRIENDS: {
    label: "Bạn bè",
    icon: Users,
    cls: "bg-sky-50 text-sky-700 border-sky-200",
  },
  PRIVATE: {
    label: "Riêng tư",
    icon: Lock,
    cls: "bg-stone-100 text-stone-700 border-stone-200",
  },
};

function normalizeFrame(style?: string | null): FrameStyle {
  if (style === "EDITORIAL" || style === "POSTCARD" || style === "POLAROID") {
    return style;
  }
  return "POLAROID";
}

function formatDateRange(start: string | null, end: string | null): string {
  if (!start) return "Chưa rõ ngày";
  const s = new Date(start);
  const fmt = (d: Date) =>
    d.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  if (!end) return fmt(s);
  const e = new Date(end);
  if (fmt(s) === fmt(e)) return fmt(s);
  return `${fmt(s)} – ${fmt(e)}`;
}

export function ScrollytellingTrip({
  trip,
  photos: initialPhotos,
  isOwner,
}: ScrollytellingTripProps) {
  const [photos, setPhotos] = useState<PhotoItem[]>(initialPhotos);
  const [showMap, setShowMap] = useState<boolean>(true);
  const [wrappedOpen, setWrappedOpen] = useState<boolean>(false);
  const [activePhotoId, setActivePhotoId] = useState<string | null>(
    initialPhotos[0]?.id ?? null
  );
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [editingCaptionId, setEditingCaptionId] = useState<string | null>(null);
  const [captionDraft, setCaptionDraft] = useState("");
  const [savingNotice, setSavingNotice] = useState<string | null>(null);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, HTMLElement>>(new Map());
  const pendingFlyToRef = useRef<[number, number] | null>(null);

  const gpsPhotos = useMemo(
    () => photos.filter((p) => p.lat !== null && p.lng !== null),
    [photos]
  );

  const dateRangeLabel = useMemo(
    () => formatDateRange(trip.startDate, trip.endDate),
    [trip.startDate, trip.endDate]
  );

  const visInfo = VISIBILITY_META[trip.visibility] || VISIBILITY_META.PRIVATE;
  const VisIcon = visInfo.icon;

  // 1. Khởi tạo bản đồ MapLibre khi chế độ Bản đồ đang bật
  useEffect(() => {
    if (!showMap || !mapContainerRef.current) return;

    const initialCenter: [number, number] =
      pendingFlyToRef.current ||
      (gpsPhotos.length > 0
        ? [gpsPhotos[0].lng!, gpsPhotos[0].lat!]
        : [106.0, 14.0]);

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: initialCenter,
      zoom: pendingFlyToRef.current ? 14 : gpsPhotos.length > 0 ? 11 : 5,
    });

    map.addControl(new maplibregl.NavigationControl(), "top-right");

    map.on("load", () => {
      if (gpsPhotos.length > 1) {
        map.addSource("route", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: {
              type: "LineString",
              coordinates: gpsPhotos.map((p) => [p.lng!, p.lat!]),
            },
          },
        });

        map.addLayer({
          id: "route-line",
          type: "line",
          source: "route",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": "#E05A47",
            "line-width": 3,
            "line-dasharray": [2, 2],
          },
        });
      }

      markersRef.current.clear();
      gpsPhotos.forEach((photo, idx) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className =
          "flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#18181B] font-mono text-xs font-bold text-[#FAF8F5] shadow-md transition-transform hover:scale-110 cursor-pointer";
        el.textContent = String(idx + 1);
        el.onclick = () => {
          setActivePhotoId(photo.id);
          document
            .getElementById(`photo-${photo.id}`)
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        };

        markersRef.current.set(photo.id, el);
        new maplibregl.Marker({ element: el })
          .setLngLat([photo.lng!, photo.lat!])
          .addTo(map);
      });

      if (pendingFlyToRef.current) {
        map.flyTo({
          center: pendingFlyToRef.current,
          zoom: 14,
          speed: 1.25,
          essential: true,
        });
        pendingFlyToRef.current = null;
      }
    });

    mapRef.current = map;

    const resizeTimer = setTimeout(() => map.resize(), 250);
    return () => {
      clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, [showMap, gpsPhotos]);

  // 2. Highlight marker đang active trên bản đồ
  useEffect(() => {
    markersRef.current.forEach((el, id) => {
      if (id === activePhotoId) {
        el.style.backgroundColor = "#E05A47";
        el.style.transform = "scale(1.2)";
        el.style.zIndex = "10";
      } else {
        el.style.backgroundColor = "#18181B";
        el.style.transform = "scale(1)";
        el.style.zIndex = "1";
      }
    });
  }, [activePhotoId]);

  // 3. IntersectionObserver cho Scrollytelling khi Bản đồ đang Bật
  useEffect(() => {
    if (!showMap) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-photo-id");
            if (!id) continue;
            setActivePhotoId(id);

            const target = photos.find((p) => p.id === id);
            if (target?.lat !== null && target?.lng !== null && target && mapRef.current) {
              mapRef.current.flyTo({
                center: [target.lng!, target.lat!],
                zoom: 14,
                speed: 1.15,
                essential: true,
              });
            }
          }
        }
      },
      { threshold: 0.55 }
    );

    const cards = document.querySelectorAll("[data-photo-id]");
    cards.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [photos, showMap]);

  const showToast = (msg: string) => {
    setSavingNotice(msg);
    setTimeout(() => setSavingNotice(null), 2200);
  };

  // Bấm nút "Xem trên bản đồ" trên từng thẻ ảnh
  const handleViewOnMap = (photo: PhotoItem) => {
    setActivePhotoId(photo.id);
    if (photo.lat !== null && photo.lng !== null) {
      if (showMap && mapRef.current) {
        mapRef.current.flyTo({
          center: [photo.lng, photo.lat],
          zoom: 14.5,
          speed: 1.25,
          essential: true,
        });
      } else {
        pendingFlyToRef.current = [photo.lng, photo.lat];
        setShowMap(true);
      }
    } else {
      setShowMap(true);
    }
  };

  // Đổi kiểu khung trang trí (Polaroid / Editorial / Postcard)
  const handleChangeFrame = async (photoId: string, style: FrameStyle) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, frameStyle: style } : p))
    );
    if (!isOwner) return;
    try {
      await fetch(`/api/photos/${photoId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ frameStyle: style }),
      });
      showToast("Đã lưu kiểu khung ảnh");
    } catch {
      // keep optimistic state
    }
  };

  // Lưu chú thích chỉnh sửa trực tiếp
  const handleSaveCaption = async (photoId: string) => {
    const cleaned = captionDraft.trim();
    setPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, caption: cleaned || null } : p))
    );
    setEditingCaptionId(null);
    if (!isOwner) return;
    try {
      await fetch(`/api/photos/${photoId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caption: cleaned }),
      });
      showToast("Đã cập nhật chú thích");
    } catch {
      // ignore
    }
  };

  // Kéo thả sắp xếp thứ tự ảnh (Scrapbook Mode)
  const handleDropOnCard = async (targetId: string) => {
    if (!draggedId || draggedId === targetId) {
      setDraggedId(null);
      return;
    }

    const fromIndex = photos.findIndex((p) => p.id === draggedId);
    const toIndex = photos.findIndex((p) => p.id === targetId);
    if (fromIndex < 0 || toIndex < 0) return;

    const reordered = [...photos];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);

    setPhotos(reordered);
    setDraggedId(null);

    if (!isOwner) return;
    try {
      await fetch(`/api/trips/${trip.id}/photos/reorder`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedPhotoIds: reordered.map((p) => p.id) }),
      });
      showToast("Đã lưu thứ tự sổ ảnh");
    } catch {
      // ignore
    }
  };

  const renderPhotoCard = (photo: PhotoItem, index: number) => {
    const frame = normalizeFrame(photo.frameStyle);
    const isActive = showMap && activePhotoId === photo.id;
    const tiltClass =
      frame === "POLAROID" && !showMap
        ? index % 2 === 0
          ? "-rotate-1 hover:rotate-0"
          : "rotate-1 hover:rotate-0"
        : "";
    const formattedDate = photo.takenAt
      ? new Date(photo.takenAt).toLocaleDateString("vi-VN", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })
      : null;

    const gpsLabel =
      photo.lat !== null && photo.lng !== null
        ? `${photo.lat.toFixed(4)}°N, ${photo.lng.toFixed(4)}°E`
        : "Chưa có tọa độ GPS";

    const frameToolbar = (
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
        <div className="flex items-center gap-1">
          {!showMap && isOwner && (
            <span
              title="Kéo thả để đổi vị trí"
              className="mr-1 inline-flex cursor-grab items-center text-[#71717A] active:cursor-grabbing"
            >
              <GripVertical className="h-4 w-4" />
            </span>
          )}
          {(["POLAROID", "EDITORIAL", "POSTCARD"] as FrameStyle[]).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => handleChangeFrame(photo.id, st)}
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium transition cursor-pointer ${
                frame === st
                  ? "bg-[#18181B] text-[#FAF8F5]"
                  : "bg-[#FAF8F5] text-[#71717A] border border-[#E7E5E4] hover:text-[#18181B]"
              }`}
            >
              {st === "POLAROID"
                ? "Polaroid"
                : st === "EDITORIAL"
                  ? "Editorial"
                  : "Postcard"}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleViewOnMap(photo)}
          className="inline-flex items-center gap-1 rounded-full bg-[#E05A47]/10 px-2.5 py-1 text-[11px] font-semibold text-[#E05A47] transition hover:bg-[#E05A47] hover:text-white cursor-pointer"
        >
          <MapPin className="h-3 w-3" />
          <span>Xem trên bản đồ</span>
        </button>
      </div>
    );

    const captionBlock =
      editingCaptionId === photo.id ? (
        <div className="mt-2.5 flex items-center gap-1.5">
          <input
            type="text"
            value={captionDraft}
            onChange={(e) => setCaptionDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSaveCaption(photo.id);
              if (e.key === "Escape") setEditingCaptionId(null);
            }}
            autoFocus
            className="flex-1 rounded-lg border border-[#E05A47] bg-white px-2.5 py-1 text-xs text-[#18181B] outline-none"
          />
          <button
            type="button"
            onClick={() => handleSaveCaption(photo.id)}
            className="rounded-lg bg-[#18181B] p-1.5 text-white cursor-pointer"
          >
            <Check className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div className="mt-2.5 flex items-start justify-between gap-2">
          <p
            className={
              frame === "POLAROID"
                ? "font-editorial text-sm italic leading-relaxed text-[#18181B]"
                : "text-sm leading-relaxed text-[#18181B]"
            }
          >
            {photo.caption ||
              (photo.provinceName
                ? `Kỷ niệm tại ${photo.provinceName}`
                : `Khoảnh khắc #${index + 1}`)}
          </p>
          {isOwner && (
            <button
              type="button"
              onClick={() => {
                setEditingCaptionId(photo.id);
                setCaptionDraft(photo.caption || "");
              }}
              title="Sửa chú thích"
              className="shrink-0 rounded-full p-1 text-[#71717A] opacity-0 transition group-hover:opacity-100 hover:bg-[#FAF8F5] hover:text-[#18181B] cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      );

    // 1. Kiểu Editorial
    if (frame === "EDITORIAL") {
      return (
        <article
          key={photo.id}
          id={`photo-${photo.id}`}
          data-photo-id={photo.id}
          draggable={!showMap && isOwner}
          onDragStart={() => setDraggedId(photo.id)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDropOnCard(photo.id)}
          className={`group overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
            isActive ? "ring-2 ring-[#E05A47] shadow-md" : "shadow-xs"
          } ${draggedId === photo.id ? "opacity-50" : ""}`}
        >
          {frameToolbar}
          <div className="relative overflow-hidden rounded-2xl">
            <BlurHashImage
              src={photo.imageUrl}
              blurhash={photo.blurhash}
              alt={photo.caption || `Ảnh ${index + 1}`}
              className="aspect-[4/3] w-full"
            />
            <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#18181B]/55 px-3 py-2 text-[11px] text-white backdrop-blur-md">
              <span className="font-mono-meta font-semibold">
                #{index + 1} · {formattedDate || "Nhật ký"}
              </span>
              <span className="font-mono-meta text-[10px] text-white/90">
                {gpsLabel}
              </span>
            </div>
          </div>
          <div className="px-1 pt-1">{captionBlock}</div>
        </article>
      );
    }

    // 2. Kiểu Postcard
    if (frame === "POSTCARD") {
      return (
        <article
          key={photo.id}
          id={`photo-${photo.id}`}
          data-photo-id={photo.id}
          draggable={!showMap && isOwner}
          onDragStart={() => setDraggedId(photo.id)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDropOnCard(photo.id)}
          className={`group relative overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#FFFDF9] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
            isActive ? "ring-2 ring-[#E05A47] shadow-md" : "shadow-sm"
          } ${draggedId === photo.id ? "opacity-50" : ""}`}
        >
          <div className="airmail-border h-1.5 w-full" />
          <div className="p-4">
            {frameToolbar}
            <div className="relative overflow-hidden rounded-xl border border-[#E7E5E4]">
              <BlurHashImage
                src={photo.imageUrl}
                blurhash={photo.blurhash}
                alt={photo.caption || `Ảnh ${index + 1}`}
                className="aspect-[4/3] w-full"
              />
              {/* Con dấu bưu thiếp vintage */}
              <div className="absolute right-2.5 top-2.5 flex flex-col items-center rounded-md border-2 border-dashed border-[#E05A47]/80 bg-[#FAF8F5]/95 px-2 py-1 text-[#E05A47] shadow-xs">
                <Stamp className="h-3.5 w-3.5" />
                <span className="font-mono-meta text-[8px] font-bold tracking-widest">
                  AIRMAIL
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-b border-dashed border-[#E7E5E4] pb-2 font-mono-meta text-[11px] text-[#71717A]">
              <span>{gpsLabel}</span>
              {formattedDate && <span>{formattedDate}</span>}
            </div>
            {captionBlock}
          </div>
          <div className="airmail-border h-1.5 w-full opacity-70" />
        </article>
      );
    }

    // 3. Kiểu Polaroid (mặc định)
    return (
      <article
        key={photo.id}
        id={`photo-${photo.id}`}
        data-photo-id={photo.id}
        draggable={!showMap && isOwner}
        onDragStart={() => setDraggedId(photo.id)}
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => handleDropOnCard(photo.id)}
        className={`group rounded-2xl border border-[#E7E5E4] bg-white p-3.5 pb-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${tiltClass} ${
          isActive ? "ring-2 ring-[#E05A47] shadow-lg" : "shadow-md"
        } ${draggedId === photo.id ? "opacity-50" : ""}`}
      >
        {frameToolbar}
        <BlurHashImage
          src={photo.imageUrl}
          blurhash={photo.blurhash}
          alt={photo.caption || `Ảnh ${index + 1}`}
          className="aspect-[4/3] w-full rounded-lg border border-[#E7E5E4]/60"
        />
        <div className="mt-3 flex items-center justify-between font-mono-meta text-[11px] text-[#71717A]">
          <span className="font-semibold text-[#18181B]">#{index + 1}</span>
          {formattedDate && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {formattedDate}
            </span>
          )}
        </div>
        {captionBlock}
      </article>
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Thông báo lưu nhanh */}
      {savingNotice && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full bg-[#18181B] px-4 py-2 text-xs font-medium text-[#FAF8F5] shadow-lg">
          {savingNotice}
        </div>
      )}

      {/* Trip Hero & Recap Header */}
      <section className="mb-8 rounded-3xl border border-[#E7E5E4] bg-white/95 p-6 shadow-xs backdrop-blur-xs sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1 text-xs font-medium text-[#18181B]">
                Nhật ký của {trip.authorName}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${visInfo.cls}`}
              >
                <VisIcon className="h-3 w-3" />
                {visInfo.label}
              </span>
            </div>

            <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
              {trip.title}
            </h1>

            {/* Stats Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#E7E5E4] px-3.5 py-1.5 font-mono-meta text-xs text-[#18181B]">
                <Route className="h-3.5 w-3.5 text-[#E05A47]" />
                {trip.totalDistanceKm} km
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#E7E5E4] px-3.5 py-1.5 font-mono-meta text-xs text-[#18181B]">
                <ImageIcon className="h-3.5 w-3.5 text-[#71717A]" />
                {photos.length} ảnh ({gpsPhotos.length} có GPS)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#E7E5E4] px-3.5 py-1.5 font-mono-meta text-xs text-[#18181B]">
                <Calendar className="h-3.5 w-3.5 text-[#71717A]" />
                {dateRangeLabel}
              </span>
            </div>
          </div>

          {/* Controls: Trip Wrapped + Segmented Map Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setWrappedOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#E05A47] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#c94c3a] cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>Tạo thẻ Trip Wrapped</span>
            </button>

            <div
              role="group"
              aria-label="Bật tắt bản đồ"
              className="inline-flex items-center rounded-full border border-[#E7E5E4] bg-[#FAF8F5] p-1"
            >
              <button
                type="button"
                onClick={() => setShowMap(false)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  !showMap
                    ? "bg-[#18181B] text-[#FAF8F5] shadow-xs"
                    : "text-[#71717A] hover:text-[#18181B]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Bản đồ: Tắt</span>
              </button>
              <button
                type="button"
                onClick={() => setShowMap(true)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  showMap
                    ? "bg-[#18181B] text-[#FAF8F5] shadow-xs"
                    : "text-[#71717A] hover:text-[#18181B]"
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" />
                <span>Bản đồ: Bật</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Workspace chính: Chế độ Scrapbook toàn màn hình vs Split-Screen Scrollytelling */}
      {photos.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#E7E5E4] bg-white/70 p-12 text-center text-sm text-[#71717A]">
          Chuyến đi này chưa có ảnh nào.
        </div>
      ) : !showMap ? (
        <section className="space-y-4 transition-all duration-300">
          {isOwner && (
            <p className="text-xs text-[#71717A]">
              Mẹo: Kéo thả các tấm ảnh để sắp xếp bố cục sổ ảnh, hoặc chọn khung{" "}
              <strong className="text-[#18181B]">
                Polaroid / Editorial / Postcard
              </strong>{" "}
              trực tiếp trên từng thẻ.
            </p>
          )}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => renderPhotoCard(photo, index))}
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 gap-8 transition-all duration-300 lg:grid-cols-12">
          {/* Cột trái (45%): Nhật ký ảnh cuộn */}
          <div className="order-2 space-y-8 lg:order-1 lg:col-span-5">
            {photos.map((photo, index) => renderPhotoCard(photo, index))}
          </div>

          {/* Cột phải (55%): Bản đồ MapLibre cố định */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="sticky top-22 h-[65vh] w-full overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white shadow-sm lg:h-[80vh]">
              <div ref={mapContainerRef} className="h-full w-full" />
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#18181B]/80 px-3.5 py-1.5 font-mono-meta text-[11px] text-[#FAF8F5] backdrop-blur-md">
                {gpsPhotos.length > 0
                  ? `${gpsPhotos.length} điểm dừng trên lộ trình`
                  : "Chưa có ảnh gắn GPS"}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trip Wrapped 9:16 Modal */}
      <TripWrappedModal
        open={wrappedOpen}
        onClose={() => setWrappedOpen(false)}
        trip={{
          title: trip.title,
          totalDistanceKm: trip.totalDistanceKm,
          authorName: trip.authorName,
          dateRangeLabel,
        }}
        photos={photos}
      />
    </div>
  );
}