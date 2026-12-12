"use client";

import { useState } from "react";
import { X, Download, Sparkles, Route, MapPin, Calendar, Loader2 } from "lucide-react";

interface WrappedPhoto {
  id: string;
  imageUrl: string;
  lat: number | null;
  lng: number | null;
  takenAt: string | null;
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
  radius: number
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

export function TripWrappedModal({
  open,
  onClose,
  trip,
  photos,
}: TripWrappedModalProps) {
  const [exporting, setExporting] = useState(false);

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

      // Nền giấy ấm + dot grid tinh tế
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

      // Viền trang trí trên cùng kiểu airmail
      const stripeColors = ["#E05A47", "#FAF8F5", "#3B82F6", "#FAF8F5"];
      for (let i = 0; i < 36; i++) {
        ctx.fillStyle = stripeColors[i % stripeColors.length];
        ctx.fillRect(i * 32, 0, 24, 14);
      }

      // Nhãn thương hiệu trên cùng
      ctx.fillStyle = "#E05A47";
      ctx.font = "600 26px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText("WANDERLOG · TRIP WRAPPED", 80, 110);

      // Tiêu đề chuyến đi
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

      // Tác giả & ngày
      ctx.fillStyle = "#71717A";
      ctx.font = "500 28px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(`${trip.authorName} · ${trip.dateRangeLabel}`, 80, titleY + 58);

      // Khung ảnh chính kiểu Polaroid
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
        photoBoxTop + 712
      );

      // Hàng 2 ảnh phụ (nếu có)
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
          } catch {
            // fallback
          }
        }
      }

      // Khối thống kê Trip Wrapped dưới cùng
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

      // Footer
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/65 p-4 backdrop-blur-sm">
      <div className="relative flex w-full max-w-md flex-col items-center gap-4">
        <button
          onClick={onClose}
          aria-label="Đóng"
          className="absolute -top-2 right-0 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#18181B] shadow-md transition hover:scale-105 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Thẻ xem trước tỷ lệ 9:16 chuẩn Story */}
        <div className="relative aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[28px] border border-[#E7E5E4] bg-[#FAF8F5] shadow-2xl flex flex-col justify-between p-5">
          {/* Viền airmail trên cùng */}
          <div className="airmail-border absolute inset-x-0 top-0 h-1.5" />

          {/* Header Story */}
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

          {/* Collage Polaroid */}
          <div className="my-3 space-y-2.5">
            {heroPhoto ? (
              <div className="rounded-2xl bg-white p-2 pb-4 shadow-md -rotate-1 border border-[#E7E5E4]">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100">
                  <img
                    src={heroPhoto.imageUrl}
                    alt={trip.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="font-editorial mt-2 text-center text-xs italic text-[#71717A]">
                  {photos.length} khoảnh khắc trên hành trình
                </p>
              </div>
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-[#E7E5E4] bg-white text-xs text-[#71717A]">
                Chưa có ảnh bìa
              </div>
            )}

            {secondaryPhotos.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {secondaryPhotos.map((p, idx) => (
                  <div
                    key={p.id}
                    className={`rounded-xl bg-white p-1.5 shadow-sm border border-[#E7E5E4] ${
                      idx === 0 ? "rotate-1" : "-rotate-1"
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-lg">
                      <img
                        src={p.imageUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Thống kê Story */}
          <div className="rounded-2xl bg-[#18181B] p-4 text-[#FAF8F5]">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="flex items-center justify-center gap-1 font-mono-meta text-[9px] uppercase text-zinc-400">
                  <Route className="h-2.5 w-2.5 text-[#E05A47]" /> Quãng đường
                </p>
                <p className="font-editorial mt-1 text-lg font-bold text-[#E05A47]">
                  {trip.totalDistanceKm} km
                </p>
              </div>
              <div className="border-x border-zinc-800">
                <p className="flex items-center justify-center gap-1 font-mono-meta text-[9px] uppercase text-zinc-400">
                  <MapPin className="h-2.5 w-2.5" /> Điểm GPS
                </p>
                <p className="font-editorial mt-1 text-lg font-bold">
                  {gpsCount}
                </p>
              </div>
              <div>
                <p className="flex items-center justify-center gap-1 font-mono-meta text-[9px] uppercase text-zinc-400">
                  <Calendar className="h-2.5 w-2.5" /> Ảnh lưu
                </p>
                <p className="font-editorial mt-1 text-lg font-bold">
                  {photos.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Nút tải ảnh */}
        <button
          onClick={handleDownloadStory}
          disabled={exporting}
          className="inline-flex w-full max-w-[340px] items-center justify-center gap-2 rounded-full bg-[#E05A47] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#c94c3a] disabled:opacity-60 cursor-pointer"
        >
          {exporting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          <span>{exporting ? "Đang xuất ảnh 1080×1920..." : "Tải ảnh Story"}</span>
        </button>
      </div>
    </div>
  );
}
