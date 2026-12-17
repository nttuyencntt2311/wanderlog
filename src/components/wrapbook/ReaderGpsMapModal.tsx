"use client";

import React, { useMemo, useState } from "react";
import { Compass, MapPin, Navigation, X } from "lucide-react";
import type { OpenPhotoItem, WrapbookPage } from "@/lib/open-scrapbook-types";

interface ReaderGpsMapModalProps {
  open: boolean;
  onClose: () => void;
  tripTitle: string;
  totalDistanceKm: number;
  accentHex: string;
  photos: OpenPhotoItem[];
  pages: WrapbookPage[];
  onJumpToPage: (pageId: string) => void;
}

interface GpsStop {
  id: string;
  lat: number;
  lng: number;
  imageUrl: string;
  label: string;
  pageId: string | null;
  pageNumber: number | null;
}

export function ReaderGpsMapModal({
  open,
  onClose,
  tripTitle,
  totalDistanceKm,
  accentHex,
  photos,
  pages,
  onJumpToPage,
}: ReaderGpsMapModalProps) {
  const stops = useMemo<GpsStop[]>(() => {
    const pageByPhoto = new Map<string, { id: string; num: number }>();
    pages.forEach((pg, idx) => {
      (pg.photoIds || []).forEach((pid) => {
        if (!pageByPhoto.has(pid)) {
          pageByPhoto.set(pid, { id: pg.id, num: idx + 1 });
        }
      });
    });

    const out: GpsStop[] = [];
    for (const ph of photos) {
      if (ph.lat === null || ph.lng === null) continue;
      const tooClose = out.some(
        (s) => Math.hypot((s.lat - ph.lat!) * 111_320, (s.lng - ph.lng!) * 111_320) < 120
      );
      if (tooClose) continue;
      const pgRef = pageByPhoto.get(ph.photoId) || null;
      out.push({
        id: ph.photoId,
        lat: ph.lat,
        lng: ph.lng,
        imageUrl: ph.imageUrl,
        label: ph.caption?.trim() || `Điểm dừng #${out.length + 1}`,
        pageId: pgRef?.id ?? null,
        pageNumber: pgRef?.num ?? null,
      });
      if (out.length >= 24) break;
    }
    return out;
  }, [photos, pages]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = stops.find((s) => s.id === selectedId) || stops[0] || null;

  const projected = useMemo(() => {
    if (stops.length === 0) return [];
    const lats = stops.map((s) => s.lat);
    const lngs = stops.map((s) => s.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const padLat = Math.max(0.012, (maxLat - minLat) * 0.2);
    const padLng = Math.max(0.012, (maxLng - minLng) * 0.2);
    const w = 560;
    const h = 300;
    return stops.map((s, idx) => {
      const x =
        38 +
        ((s.lng - (minLng - padLng)) / Math.max(0.0001, maxLng - minLng + padLng * 2)) *
          (w - 76);
      const y =
        h -
        38 -
        ((s.lat - (minLat - padLat)) / Math.max(0.0001, maxLat - minLat + padLat * 2)) *
          (h - 76);
      return { ...s, x, y, index: idx + 1 };
    });
  }, [stops]);

  if (!open) return null;

  const polyline = projected.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <div
      className="fixed inset-0 z-[900] flex items-center justify-center bg-black/55 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-[660px] flex-col overflow-hidden rounded-3xl border border-black/10 bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/10 bg-white px-5 py-3.5">
          <div>
            <p
              className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: accentHex }}
            >
              <Compass className="h-3.5 w-3.5" />
              Lộ trình GPS · {stops.length} điểm dừng
              {totalDistanceKm > 0 ? ` · ${totalDistanceKm.toFixed(1)} km` : ""}
            </p>
            <h3 className="mt-0.5 font-editorial text-[19px] font-semibold text-[#1B1C1A]">
              {tripTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#56423D] hover:bg-black/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-5 space-y-4">
          {stops.length === 0 ? (
            <div className="rounded-2xl border border-black/10 bg-white p-8 text-center text-[13px] text-[#6D5D53]">
              Chuyến đi này chưa có ảnh nào gắn tọa độ GPS.
            </div>
          ) : (
            <>
              <div className="overflow-hidden rounded-2xl border border-[#E3D9C9] bg-[#F5EFE4] p-2">
                <svg viewBox="0 0 560 300" className="h-auto w-full block">
                  {[0.2, 0.4, 0.6, 0.8].map((f) => (
                    <React.Fragment key={f}>
                      <line
                        x1="18"
                        y1={300 * f}
                        x2="542"
                        y2={300 * f}
                        stroke="#E2D8C7"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />
                      <line
                        x1={560 * f}
                        y1="18"
                        x2={560 * f}
                        y2="282"
                        stroke="#E2D8C7"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />
                    </React.Fragment>
                  ))}
                  {projected.length > 1 && (
                    <polyline
                      points={polyline}
                      fill="none"
                      stroke={accentHex}
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.75"
                    />
                  )}
                  {projected.map((pt) => {
                    const isSel = selected?.id === pt.id;
                    return (
                      <g
                        key={pt.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedId(pt.id)}
                      >
                        {isSel && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="16"
                            fill={accentHex}
                            opacity="0.2"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSel ? 11 : 9}
                          fill={isSel ? "#1B1C1A" : accentHex}
                          stroke="#FAF6EE"
                          strokeWidth="2.5"
                        />
                        <text
                          x={pt.x}
                          y={pt.y + 3.5}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="700"
                          fill="#FFFFFF"
                          fontFamily="ui-monospace, monospace"
                        >
                          {pt.index}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {selected && (
                <div className="flex items-center gap-3.5 rounded-2xl border border-black/10 bg-white p-3 shadow-xs">
                  <img
                    src={selected.imageUrl}
                    alt={selected.label}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-editorial text-[15px] font-semibold text-[#1B1C1A]">
                      {selected.label}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 font-mono-meta text-[10.5px] text-[#7D6D62]">
                      <MapPin className="h-3 w-3 shrink-0" style={{ color: accentHex }} />
                      <span>
                        {selected.lat.toFixed(4)}°N · {selected.lng.toFixed(4)}°E
                      </span>
                    </div>
                  </div>
                  {selected.pageId && (
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToPage(selected.pageId!);
                        onClose();
                      }}
                      style={{ backgroundColor: accentHex }}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white transition hover:opacity-90 cursor-pointer"
                    >
                      <Navigation className="h-3 w-3" />
                      <span>Trang {String(selected.pageNumber).padStart(2, "0")}</span>
                    </button>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {projected.map((pt) => {
                  const isSel = selected?.id === pt.id;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setSelectedId(pt.id)}
                      className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isSel
                          ? "border-[#1B1C1A] bg-white shadow-xs"
                          : "border-black/8 bg-white/70 hover:bg-white"
                      }`}
                    >
                      <span
                        style={{ backgroundColor: isSel ? "#1B1C1A" : accentHex }}
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono-meta text-[10px] font-bold text-white"
                      >
                        {pt.index}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12px] font-semibold text-[#1B1C1A]">
                          {pt.label}
                        </span>
                        <span className="block font-mono-meta text-[9.5px] text-[#8A726C]">
                          {pt.lat.toFixed(4)}°N, {pt.lng.toFixed(4)}°E
                        </span>
                      </span>
                      {pt.pageNumber && (
                        <span className="shrink-0 font-mono-meta text-[10px] text-[#6D5D53]">
                          T.{String(pt.pageNumber).padStart(2, "0")}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
