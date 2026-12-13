"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  X,
  Download,
  Sparkles,
  Route,
  MapPin,
  Calendar,
  Loader2,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
} from "lucide-react";

interface WrappedPhoto {
  id: string;
  imageUrl: string;
  lat: number | null;
  lng: number | null;
  takenAt: string | null;
  caption?: string | null;
  provinceName?: string | null;
}

interface TripWrappedModalProps {
  open: boolean;
  onClose: () => void;
  trip: {
    title: string;
    totalDistanceKm: number;
    authorName: string;
    dateRangeLabel: string;
  };
  photos: WrappedPhoto[];
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.clip();

  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  let offsetX = x;
  let offsetY = y;

  if (imgRatio > boxRatio) {
    drawW = h * imgRatio;
    offsetX = x - (drawW - w) / 2;
  } else {
    drawH = w / imgRatio;
    offsetY = y - (drawH - h) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
}

function playPageTurnChime(ctx: AudioContext) {
  try {
    const now = ctx.currentTime;
    // Soft warm acoustic note + faint paper brush
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(392, now);
    osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.18);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  } catch {
    // Ignore autoplay errors
  }
}

export function TripWrappedModal({
  open,
  onClose,
  trip,
  photos,
}: TripWrappedModalProps) {
  const [exporting, setExporting] = useState(false);
  const [mode, setMode] = useState<"cinema" | "story">("cinema");
  const [slideIdx, setSlideIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const padGainRef = useRef<GainNode | null>(null);
  const padOscsRef = useRef<OscillatorNode[]>([]);

  // Total slides: 0 = Intro GPS Map Route, 1..N = Photos (max 12), last = Outro stats
  const cinemaPhotos = useMemo(() => photos.slice(0, 12), [photos]);
  const totalSlides = cinemaPhotos.length + 2;

  const gpsPoints = useMemo(() => {
    const valid = photos.filter((p) => p.lat !== null && p.lng !== null);
    if (valid.length === 0) {
      // Decorative fallback arc if no GPS
      return [
        { x: 18, y: 74, label: "Khởi hành" },
        { x: 46, y: 44, label: trip.title },
        { x: 80, y: 26, label: "Điểm dừng" },
      ];
    }
    const lats = valid.map((p) => p.lat as number);
    const lngs = valid.map((p) => p.lng as number);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const spanLat = Math.max(maxLat - minLat, 0.01);
    const spanLng = Math.max(maxLng - minLng, 0.01);

    return valid.slice(0, 10).map((p, i) => ({
      x: 14 + (((p.lng as number) - minLng) / spanLng) * 72,
      y: 80 - (((p.lat as number) - minLat) / spanLat) * 58,
      label: p.provinceName || `Điểm ${i + 1}`,
    }));
  }, [photos, trip.title]);

  const routeSvgPath = useMemo(() => {
    if (gpsPoints.length === 0) return "";
    return gpsPoints
      .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(" ");
  }, [gpsPoints]);

  // Reset slide on open
  useEffect(() => {
    if (open) {
      setSlideIdx(0);
      setPlaying(true);
    }
  }, [open]);

  // Auto-advance Cinema slides
  useEffect(() => {
    if (!open || mode !== "cinema" || !playing) return;
    const duration = slideIdx === 0 ? 3800 : 4200;
    const t = window.setTimeout(() => {
      setSlideIdx((prev) => (prev + 1) % totalSlides);
    }, duration);
    return () => window.clearTimeout(t);
  }, [open, mode, playing, slideIdx, totalSlides]);

  // Gentle synthesized ambient chord pad + subtle slide transition chime
  useEffect(() => {
    if (!open || mode !== "cinema" || muted || !playing) {
      padOscsRef.current.forEach((o) => {
        try {
          o.stop();
        } catch {}
      });
      padOscsRef.current = [];
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }

      // Warm lo-fi Maj7 chord pad (C4, E4, G4, B4) at very gentle volume
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.018, ctx.currentTime + 1.2);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(620, ctx.currentTime);
      filter.connect(master);
      master.connect(ctx.destination);
      padGainRef.current = master;

      const freqs = [261.63, 329.63, 392.0, 493.88];
      const oscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.connect(filter);
        osc.start();
        return osc;
      });
      padOscsRef.current = oscs;

      return () => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {}
        });
        padOscsRef.current = [];
      };
    } catch {
      return;
    }
  }, [open, mode, muted, playing]);

  // Subtle chime on slide advance when unmuted
  useEffect(() => {
    if (!open || mode !== "cinema" || muted || !audioCtxRef.current) return;
    playPageTurnChime(audioCtxRef.current);
  }, [slideIdx, open, mode, muted]);

  if (!open) return null;

  const heroPhoto = photos[0];
  const secondaryPhotos = photos.slice(1, 3);
  const gpsCount = photos.filter((p) => p.lat !== null && p.lng !== null).length;

  const handleDownloadStory = async () => {
    setExporting(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext("2d")!;

      ctx.fillStyle = "#FAF8F5";
      ctx.fillRect(0, 0, 1080, 1920);
      ctx.fillStyle = "#DCD8D0";
      for (let x = 28; x < 1080; x += 36) {
        for (let y = 28; y < 1920; y += 36) {
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const stripeColors = ["#E05A47", "#FAF8F5", "#3B82F6", "#FAF8F5"];
      for (let i = 0; i < 36; i++) {
        ctx.fillStyle = stripeColors[i % stripeColors.length];
        ctx.fillRect(i * 32, 0, 24, 14);
      }

      ctx.fillStyle = "#E05A47";
      ctx.font = "600 26px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText("WANDERLOG · TRIP WRAPPED", 80, 110);

      ctx.fillStyle = "#18181B";
      ctx.font = "700 72px Georgia, serif";
      const words = trip.title.split(" ");
      let line = "";
      let titleY = 205;
      for (const word of words) {
        const testLine = line ? `${line} ${word}` : word;
        if (ctx.measureText(testLine).width > 920 && line) {
          ctx.fillText(line, 80, titleY);
          line = word;
          titleY += 86;
        } else {
          line = testLine;
        }
      }
      if (line) ctx.fillText(line, 80, titleY);

      ctx.fillStyle = "#71717A";
      ctx.font = "500 28px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(`${trip.authorName} · ${trip.dateRangeLabel}`, 80, titleY + 58);

      const photoBoxTop = titleY + 110;
      ctx.save();
      ctx.shadowColor = "rgba(24, 24, 27, 0.14)";
      ctx.shadowBlur = 38;
      ctx.shadowOffsetY = 18;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(76, photoBoxTop, 928, 760, 28);
      ctx.fill();
      ctx.restore();

      if (heroPhoto) {
        try {
          const heroImg = await loadImage(heroPhoto.imageUrl);
          drawCoverImage(ctx, heroImg, 108, photoBoxTop + 32, 864, 620, 18);
        } catch {
          ctx.fillStyle = "#E7E5E4";
          ctx.fillRect(108, photoBoxTop + 32, 864, 620);
        }
      }

      ctx.fillStyle = "#71717A";
      ctx.font = "italic 30px Georgia, serif";
      ctx.fillText(
        `"Lưu giữ ${photos.length} khoảnh khắc đáng nhớ"`,
        112,
        photoBoxTop + 712,
      );

      const subTop = photoBoxTop + 800;
      if (secondaryPhotos.length > 0) {
        for (let i = 0; i < secondaryPhotos.length; i++) {
          const x = i === 0 ? 76 : 556;
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.roundRect(x, subTop, 448, 280, 22);
          ctx.fill();
          try {
            const subImg = await loadImage(secondaryPhotos[i].imageUrl);
            drawCoverImage(ctx, subImg, x + 16, subTop + 16, 416, 248, 14);
          } catch {}
        }
      }

      const statsTop = 1520;
      ctx.fillStyle = "#18181B";
      ctx.beginPath();
      ctx.roundRect(76, statsTop, 928, 260, 32);
      ctx.fill();

      const stats = [
        { label: "QUÃNG ĐƯỜNG", value: `${trip.totalDistanceKm} km` },
        { label: "ĐIỂM DỪNG GPS", value: `${gpsCount} điểm` },
        { label: "SỐ ẢNH LƯU", value: `${photos.length} ảnh` },
      ];

      stats.forEach((stat, idx) => {
        const colX = 128 + idx * 300;
        ctx.fillStyle = "#A1A1AA";
        ctx.font = "500 22px ui-monospace, SFMono-Regular, monospace";
        ctx.fillText(stat.label, colX, statsTop + 95);

        ctx.fillStyle = idx === 0 ? "#E05A47" : "#FAF8F5";
        ctx.font = "700 50px Georgia, serif";
        ctx.fillText(stat.value, colX, statsTop + 170);
      });

      ctx.fillStyle = "#71717A";
      ctx.font = "500 24px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText("Tạo bởi WanderLog · Bản đồ ký ức du lịch", 80, 1855);

      const link = document.createElement("a");
      link.download = `wanderlog-wrapped-${trip.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } finally {
      setExporting(false);
    }
  };

  const activePhoto =
    slideIdx > 0 && slideIdx <= cinemaPhotos.length
      ? cinemaPhotos[slideIdx - 1]
      : null;

  return (
    <div className="fixed inset-0 z-[760] flex items-center justify-center bg-[#141312]/80 p-4 backdrop-blur-md">
      <style>{`
        @keyframes wlKenBurns {
          0% { transform: scale(1.0) translate(0%, 0%); }
          100% { transform: scale(1.12) translate(-1.8%, -1.4%); }
        }
        @keyframes wlDrawRoute {
          0% { stroke-dashoffset: 320; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes wlFadeUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="relative flex w-full max-w-[420px] flex-col items-center gap-3.5">
        {/* Top Mode Switcher + Close */}
        <div className="flex w-full items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-black/50 p-1 text-[11.5px] font-medium text-white/80 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setMode("cinema")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition cursor-pointer ${
                mode === "cinema" ? "bg-[#9D3D26] text-white" : "hover:text-white"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Phim hành trình</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("story")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition cursor-pointer ${
                mode === "story" ? "bg-[#9D3D26] text-white" : "hover:text-white"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Ảnh Story 9:16</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#18181B] shadow-md transition hover:scale-105 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ============================================================= */}
        {/* MODE 1: TRIP CINEMA (KEN BURNS + GPS ROUTE + AMBIENT AUDIO)   */}
        {/* ============================================================= */}
        {mode === "cinema" ? (
          <div className="relative aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-[28px] border border-white/15 bg-[#181615] text-white shadow-2xl">
            {/* Story Progress Segments */}
            <div className="absolute inset-x-4 top-3.5 z-30 flex items-center gap-1">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/25 cursor-pointer"
                >
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      i < slideIdx
                        ? "w-full bg-white"
                        : i === slideIdx
                        ? "w-full bg-[#FFB4A2]"
                        : "w-0 bg-transparent"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Audio & Playback Controls Top Right */}
            <div className="absolute right-4 top-7 z-30 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                title={muted ? "Bật nhạc nền dịu nhẹ" : "Tắt âm thanh"}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white/90 backdrop-blur-md hover:bg-black/70 cursor-pointer"
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-[#FFB4A2]" />}
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                title={playing ? "Tạm dừng" : "Phát tiếp"}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white/90 backdrop-blur-md hover:bg-black/70 cursor-pointer"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            </div>

            {/* SLIDE 0: ANIMATED GPS ROUTE MAP INTRO */}
            {slideIdx === 0 && (
              <div
                key="cinema_intro"
                className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#231F1D] via-[#1C1A18] to-[#121110] p-6 pt-16"
              >
                <div style={{ animation: "wlFadeUp 0.7s ease-out both" }}>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9D3D26]/30 px-3 py-1 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#FFB4A2]">
                    <Sparkles className="h-3 w-3" /> WANDERLOG CINEMA
                  </span>
                  <h2 className="font-serif-editorial mt-3 text-[30px] font-bold leading-tight text-[#FAF8F5]">
                    {trip.title}
                  </h2>
                  <p className="font-mono-meta mt-1.5 text-[11px] text-[#C8BEB5]">
                    {trip.authorName} · {trip.dateRangeLabel}
                  </p>
                </div>

                {/* Animated Vintage SVG Flight / GPS Route */}
                <div className="relative my-auto h-64 w-full rounded-2xl border border-white/10 bg-[#25211E]/90 p-4 shadow-inner">
                  <div className="font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#FFB4A2]/80">
                    LỘ TRÌNH KÝ ỨC · {gpsPoints.length} ĐIỂM DỪNG
                  </div>
                  <svg viewBox="0 0 100 100" className="h-full w-full">
                    {/* Subtle vintage grid */}
                    <path
                      d="M 0 25 H 100 M 0 50 H 100 M 0 75 H 100 M 25 0 V 100 M 50 0 V 100 M 75 0 V 100"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="0.4"
                    />
                    {/* Animated dashed route line */}
                    <path
                      d={routeSvgPath}
                      fill="none"
                      stroke="#E06D4F"
                      strokeWidth="1.6"
                      strokeDasharray="3.2 2.2"
                      strokeLinecap="round"
                      style={{
                        strokeDasharray: "320",
                        animation: "wlDrawRoute 2.4s ease-out forwards",
                      }}
                    />
                    {gpsPoints.map((pt, idx) => (
                      <g key={idx}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="3.2"
                          fill="#FFB4A2"
                          opacity="0.28"
                        />
                        <circle cx={pt.x} cy={pt.y} r="1.7" fill="#FAF8F5" />
                      </g>
                    ))}
                  </svg>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono-meta text-[11px] text-[#D8CFC7]">
                  <span>{trip.totalDistanceKm} km hành trình</span>
                  <span>{photos.length} khung hình</span>
                </div>
              </div>
            )}

            {/* SLIDES 1..N: KEN BURNS PHOTO MEMORY SLIDES */}
            {activePhoto && (
              <div key={`cinema_ph_${activePhoto.id}`} className="relative h-full w-full overflow-hidden">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.caption || trip.title}
                  className="h-full w-full object-cover"
                  style={{
                    animation: playing ? "wlKenBurns 4.5s ease-out forwards" : undefined,
                  }}
                />
                {/* Warm cinematic vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" />

                {/* Top left chapter indicator */}
                <div className="absolute left-4 top-8 z-20 rounded-full bg-black/45 px-2.5 py-1 font-mono-meta text-[10px] tracking-wider text-white/90 backdrop-blur-md">
                  {String(slideIdx).padStart(2, "0")} / {String(cinemaPhotos.length).padStart(2, "0")}
                </div>

                {/* Bottom poetic caption */}
                <div
                  className="absolute inset-x-5 bottom-14 z-20"
                  style={{ animation: "wlFadeUp 0.75s ease-out both" }}
                >
                  <div className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#FFB4A2]">
                    {activePhoto.takenAt
                      ? new Date(activePhoto.takenAt).toLocaleDateString("vi-VN")
                      : trip.dateRangeLabel}
                    {activePhoto.provinceName ? ` · ${activePhoto.provinceName}` : ""}
                  </div>
                  <p className="font-serif-editorial mt-1.5 text-[22px] italic leading-snug text-white drop-shadow">
                    {activePhoto.caption || `Khoảnh khắc tại ${trip.title}`}
                  </p>
                </div>
              </div>
            )}

            {/* FINAL SLIDE: OUTRO SUMMARY */}
            {slideIdx === totalSlides - 1 && (
              <div
                key="cinema_outro"
                className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#2A1D19] to-[#141312] p-7 text-center"
              >
                <div style={{ animation: "wlFadeUp 0.7s ease-out both" }} className="space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#9D3D26]/30 text-[#FFB4A2]">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.25em] text-[#FFB4A2]">
                    KHÉP LẠI HÀNH TRÌNH
                  </p>
                  <h3 className="font-serif-editorial text-[28px] font-bold leading-tight text-[#FAF8F5]">
                    {trip.title}
                  </h3>
                  <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                    <div>
                      <div className="font-serif-editorial text-[20px] font-bold text-[#FFB4A2]">
                        {trip.totalDistanceKm}
                      </div>
                      <div className="font-mono-meta text-[9px] text-white/65">KM</div>
                    </div>
                    <div>
                      <div className="font-serif-editorial text-[20px] font-bold">
                        {photos.length}
                      </div>
                      <div className="font-mono-meta text-[9px] text-white/65">ẢNH</div>
                    </div>
                    <div>
                      <div className="font-serif-editorial text-[20px] font-bold">
                        {gpsCount}
                      </div>
                      <div className="font-mono-meta text-[9px] text-white/65">GPS</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSlideIdx(0);
                      setPlaying(true);
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#9D3D26] px-5 py-2 text-[12px] font-semibold text-white hover:bg-[#BD553B] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Xem lại từ đầu
                  </button>
                </div>
              </div>
            )}

            {/* Prev / Next Bottom Controls */}
            <div className="absolute inset-x-4 bottom-3.5 z-30 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSlideIdx((s) => (s - 1 + totalSlides) % totalSlides)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md hover:bg-black/70 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-meta text-[10px] text-white/75">
                {muted ? "Nhấn loa để nghe nhạc nền" : "Đang phát nhạc nền dịu nhẹ"}
              </span>
              <button
                type="button"
                onClick={() => setSlideIdx((s) => (s + 1) % totalSlides)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md hover:bg-black/70 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          /* ============================================================= */
          /* MODE 2: STATIC 9:16 STORY CARD + PNG EXPORT                   */
          /* ============================================================= */
          <>
            <div className="relative flex aspect-[9/16] w-full max-w-[340px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#E7E5E4] bg-[#FAF8F5] p-5 shadow-2xl">
              <div className="airmail-border absolute inset-x-0 top-0 h-1.5" />

              <div className="pt-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E05A47]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#E05A47]">
                  <Sparkles className="h-3 w-3" /> Trip Wrapped
                </div>
                <h2 className="font-editorial mt-2 text-2xl font-bold leading-tight text-[#18181B]">
                  {trip.title}
                </h2>
                <p className="font-mono-meta mt-1 text-[11px] text-[#71717A]">
                  {trip.authorName} · {trip.dateRangeLabel}
                </p>
              </div>

              <div className="my-3 space-y-2.5">
                {heroPhoto ? (
                  <div className="rounded-2xl border border-[#E7E5E4] bg-white p-2 pb-4 shadow-md -rotate-1">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100">
                      <img
                        src={heroPhoto.imageUrl}
                        alt={trip.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="font-editorial mt-2 text-center text-xs italic text-[#71717A]">
                      “Lưu giữ {photos.length} khoảnh khắc đáng nhớ”
                    </p>
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-[#D6D3D1] text-xs text-[#71717A]">
                    Chưa có ảnh trong chuyến đi
                  </div>
                )}

                {secondaryPhotos.length > 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    {secondaryPhotos.map((p) => (
                      <div
                        key={p.id}
                        className="overflow-hidden rounded-xl border border-[#E7E5E4] bg-white p-1 shadow-sm"
                      >
                        <img
                          src={p.imageUrl}
                          alt="Kỷ niệm"
                          className="aspect-[4/3] w-full rounded-lg object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#18181B] p-3.5 text-[#FAF8F5]">
                <div>
                  <div className="flex items-center gap-1 text-[9px] text-[#A1A1AA]">
                    <Route className="h-2.5 w-2.5 text-[#E05A47]" /> QUÃNG ĐƯỜNG
                  </div>
                  <div className="font-editorial mt-0.5 text-base font-bold text-[#E05A47]">
                    {trip.totalDistanceKm} km
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[9px] text-[#A1A1AA]">
                    <MapPin className="h-2.5 w-2.5" /> GPS
                  </div>
                  <div className="font-editorial mt-0.5 text-base font-bold">
                    {gpsCount} điểm
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[9px] text-[#A1A1AA]">
                    <Calendar className="h-2.5 w-2.5" /> ẢNH
                  </div>
                  <div className="font-editorial mt-0.5 text-base font-bold">
                    {photos.length}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadStory}
              disabled={exporting}
              className="inline-flex w-full max-w-[340px] items-center justify-center gap-2 rounded-full bg-[#E05A47] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#c84b39] disabled:opacity-60 cursor-pointer"
            >
              {exporting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Đang xuất ảnh 1080×1920...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Tải ảnh Story 9:16 (PNG nét cao)
                </>
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
