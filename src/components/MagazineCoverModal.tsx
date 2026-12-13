"use client";

import { useState } from "react";
import { X, Download, Loader2, Sparkles } from "lucide-react";

export interface CoverMakerPhoto {
  id: string;
  imageUrl: string;
  caption?: string | null;
}

interface MagazineCoverModalProps {
  open: boolean;
  onClose: () => void;
  tripTitle: string;
  authorName: string;
  dateLabel: string;
  photos: CoverMakerPhoto[];
}

type CoverEdition = "kinfolk" | "natgeo" | "vogue" | "a24";

const COVER_EDITIONS: { id: CoverEdition; label: string; badge: string }[] = [
  { id: "kinfolk", label: "Kinfolk", badge: "Tối giản kem" },
  { id: "vogue", label: "Vogue Travel", badge: "Tạp chí lớn" },
  { id: "natgeo", label: "Nat Geo", badge: "Viền vàng" },
  { id: "a24", label: "A24 Poster", badge: "Poster phim" },
];

function loadImg(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

function drawCoverFit(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const ir = img.width / img.height;
  const br = w / h;
  let dw = w;
  let dh = h;
  let ox = x;
  let oy = y;
  if (ir > br) {
    dw = h * ir;
    ox = x - (dw - w) / 2;
  } else {
    dh = w / ir;
    oy = y - (dh - h) / 2;
  }
  ctx.drawImage(img, ox, oy, dw, dh);
  ctx.restore();
}

export function MagazineCoverModal({
  open,
  onClose,
  tripTitle,
  authorName,
  dateLabel,
  photos,
}: MagazineCoverModalProps) {
  const [edition, setEdition] = useState<CoverEdition>("kinfolk");
  const [photoIdx, setPhotoIdx] = useState(0);
  const [headline, setHeadline] = useState(tripTitle);
  const [subtitle, setSubtitle] = useState("Một hành trình chậm qua ánh nắng & ký ức");
  const [issue, setIssue] = useState("ISSUE 01 · 2026");
  const [exporting, setExporting] = useState(false);

  if (!open) return null;

  const activePhoto = photos[photoIdx] || photos[0] || null;

  const handleExportPng = async () => {
    setExporting(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1440;
      const ctx = canvas.getContext("2d")!;

      const img = activePhoto ? await loadImg(activePhoto.imageUrl).catch(() => null) : null;

      if (edition === "kinfolk") {
        ctx.fillStyle = "#F7F3EB";
        ctx.fillRect(0, 0, 1080, 1440);
        ctx.fillStyle = "#1C1B1A";
        ctx.textAlign = "center";
        ctx.font = "400 112px Georgia, serif";
        ctx.fillText("K I N F O L K", 540, 165);
        ctx.font = "500 22px ui-monospace, SFMono-Regular, monospace";
        ctx.fillStyle = "#7A6B60";
        ctx.fillText(`${issue}   ·   WANDERLOG EDITION`, 540, 218);

        if (img) {
          drawCoverFit(ctx, img, 96, 270, 888, 920);
        } else {
          ctx.fillStyle = "#E5DDD1";
          ctx.fillRect(96, 270, 888, 920);
        }

        ctx.fillStyle = "#1C1B1A";
        ctx.font = "italic 600 54px Georgia, serif";
        ctx.fillText(headline.slice(0, 28), 540, 1285);
        ctx.fillStyle = "#6E5E55";
        ctx.font = "400 26px Georgia, serif";
        ctx.fillText(subtitle.slice(0, 48), 540, 1345);
      } else if (edition === "natgeo") {
        ctx.fillStyle = "#141414";
        ctx.fillRect(0, 0, 1080, 1440);
        if (img) drawCoverFit(ctx, img, 64, 64, 952, 1312);
        const grad = ctx.createLinearGradient(0, 0, 0, 1440);
        grad.addColorStop(0, "rgba(0,0,0,0.45)");
        grad.addColorStop(0.5, "rgba(0,0,0,0.05)");
        grad.addColorStop(1, "rgba(0,0,0,0.78)");
        ctx.fillStyle = grad;
        ctx.fillRect(64, 64, 952, 1312);

        // Signature Yellow Border
        ctx.strokeStyle = "#F5C518";
        ctx.lineWidth = 44;
        ctx.strokeRect(42, 42, 996, 1356);

        ctx.textAlign = "center";
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 42px ui-sans-serif, system-ui, sans-serif";
        ctx.fillText("NATIONAL  WANDERLOG", 540, 165);
        ctx.fillStyle = "#F5C518";
        ctx.font = "600 22px ui-monospace, monospace";
        ctx.fillText(issue, 540, 212);

        ctx.textAlign = "left";
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 72px Georgia, serif";
        ctx.fillText(headline.slice(0, 24), 116, 1220);
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.font = "400 30px ui-sans-serif, sans-serif";
        ctx.fillText(subtitle.slice(0, 44), 116, 1280);
      } else if (edition === "vogue") {
        ctx.fillStyle = "#181818";
        ctx.fillRect(0, 0, 1080, 1440);
        if (img) drawCoverFit(ctx, img, 0, 0, 1080, 1440);
        const grad = ctx.createLinearGradient(0, 0, 0, 1440);
        grad.addColorStop(0, "rgba(0,0,0,0.48)");
        grad.addColorStop(0.45, "rgba(0,0,0,0.05)");
        grad.addColorStop(1, "rgba(0,0,0,0.72)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 1440);

        ctx.textAlign = "center";
        ctx.fillStyle = "#FAF8F5";
        ctx.font = "700 185px Georgia, serif";
        ctx.fillText("VOGUE", 540, 235);
        ctx.font = "500 24px ui-monospace, monospace";
        ctx.fillText(`TRAVEL EDITION   ·   ${dateLabel}`, 540, 285);

        ctx.textAlign = "left";
        ctx.font = "italic 700 66px Georgia, serif";
        ctx.fillText(headline.slice(0, 24), 76, 1265);
        ctx.font = "400 28px ui-sans-serif, sans-serif";
        ctx.fillStyle = "rgba(255,255,255,0.86)";
        ctx.fillText(subtitle.slice(0, 44), 76, 1325);
      } else {
        // A24 CINEMA POSTER
        ctx.fillStyle = "#121110";
        ctx.fillRect(0, 0, 1080, 1440);
        if (img) drawCoverFit(ctx, img, 0, 0, 1080, 1440);
        const grad = ctx.createLinearGradient(0, 0, 0, 1440);
        grad.addColorStop(0, "rgba(0,0,0,0.55)");
        grad.addColorStop(0.5, "rgba(0,0,0,0.12)");
        grad.addColorStop(1, "rgba(0,0,0,0.88)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 1440);

        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(255,255,255,0.82)";
        ctx.font = "500 22px ui-monospace, monospace";
        ctx.fillText(`A FILM BY ${authorName.toUpperCase()}`, 540, 110);

        ctx.fillStyle = "#FAF8F5";
        ctx.font = "700 94px Georgia, serif";
        ctx.fillText(headline.toUpperCase().slice(0, 20), 540, 1170);

        ctx.fillStyle = "#E7C496";
        ctx.font = "italic 30px Georgia, serif";
        ctx.fillText(subtitle.slice(0, 48), 540, 1235);

        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.font = "500 18px ui-monospace, monospace";
        ctx.fillText(`WANDERLOG PICTURES   ·   ${issue}   ·   SHOT ON LOCATION`, 540, 1350);
      }

      const a = document.createElement("a");
      a.download = `wanderlog-cover-${edition}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[740] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-[#E5DBD0] bg-[#FAF8F5] shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Live Magazine Cover Preview */}
        <div className="flex items-center justify-center bg-[#EDE6DC] p-6 md:col-span-6">
          <div
            className="relative aspect-[3/4] w-full max-w-[330px] overflow-hidden shadow-[0_24px_55px_-14px_rgba(20,16,12,0.45)]"
            style={{
              backgroundColor: edition === "kinfolk" ? "#F7F3EB" : "#141414",
              border: edition === "natgeo" ? "14px solid #F5C518" : undefined,
            }}
          >
            {edition === "kinfolk" ? (
              <div className="flex h-full flex-col justify-between p-5 text-center text-[#1C1B1A]">
                <div>
                  <div className="font-headline text-[30px] tracking-[0.26em]">
                    KINFOLK
                  </div>
                  <div className="mt-0.5 font-mono-meta text-[8px] uppercase tracking-[0.22em] text-[#7A6B60]">
                    {issue} · WANDERLOG
                  </div>
                </div>
                <div className="my-3 flex-1 overflow-hidden bg-[#E5DDD1]">
                  {activePhoto && (
                    <img
                      src={activePhoto.imageUrl}
                      alt={headline}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div>
                  <div className="font-headline text-[18px] font-semibold italic leading-tight">
                    {headline}
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-[#6E5E55] line-clamp-1">
                    {subtitle}
                  </div>
                </div>
              </div>
            ) : (
              <>
                {activePhoto && (
                  <img
                    src={activePhoto.imageUrl}
                    alt={headline}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-black/45" />
                <div className="relative z-10 flex h-full flex-col justify-between p-5 text-white">
                  <div className="text-center">
                    {edition === "vogue" && (
                      <>
                        <div className="font-headline text-[54px] font-bold leading-none tracking-tight">
                          VOGUE
                        </div>
                        <div className="mt-1 font-mono-meta text-[8px] uppercase tracking-[0.26em] opacity-85">
                          TRAVEL EDITION · {dateLabel}
                        </div>
                      </>
                    )}
                    {edition === "natgeo" && (
                      <>
                        <div className="text-[13px] font-bold uppercase tracking-[0.28em]">
                          NATIONAL WANDERLOG
                        </div>
                        <div className="mt-1 font-mono-meta text-[8px] tracking-[0.2em] text-[#F5C518]">
                          {issue}
                        </div>
                      </>
                    )}
                    {edition === "a24" && (
                      <div className="font-mono-meta text-[8.5px] uppercase tracking-[0.28em] opacity-80">
                        A FILM BY {authorName.toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className={edition === "a24" ? "text-center" : "text-left"}>
                    <div
                      className={`font-headline font-bold leading-tight ${
                        edition === "a24"
                          ? "text-[28px] uppercase tracking-wider"
                          : "text-[24px] italic"
                      }`}
                    >
                      {headline}
                    </div>
                    <div
                      className={`mt-1 text-[11px] ${
                        edition === "a24" ? "italic text-[#E7C496]" : "text-white/85"
                      }`}
                    >
                      {subtitle}
                    </div>
                    {edition === "a24" && (
                      <div className="mt-3 font-mono-meta text-[7.5px] uppercase tracking-[0.22em] opacity-60">
                        WANDERLOG PICTURES · {issue}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex flex-col justify-between p-6 md:col-span-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#9D3D26]" />
                <h3 className="font-headline text-[20px] font-bold text-[#1C1B1A]">
                  Tạo Bìa Tạp chí & Poster Phim
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 text-[#7A665C] hover:bg-[#EFE7DE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 4 Editions */}
            <div className="grid grid-cols-2 gap-2">
              {COVER_EDITIONS.map((ed) => (
                <button
                  key={ed.id}
                  type="button"
                  onClick={() => setEdition(ed.id)}
                  className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                    edition === ed.id
                      ? "border-[#9D3D26] bg-[#FFF6F0] text-[#9D3D26]"
                      : "border-[#E5DBD0] bg-white text-[#1C1B1A] hover:border-[#9D3D26]/50"
                  }`}
                >
                  <div className="text-[12.5px] font-bold">{ed.label}</div>
                  <div className="text-[10.5px] opacity-65">{ed.badge}</div>
                </button>
              ))}
            </div>

            {/* Photo Picker Strip */}
            {photos.length > 0 && (
              <div>
                <label className="font-mono-meta text-[10px] uppercase tracking-wider text-[#7A665C]">
                  Chọn ảnh bìa ({photos.length} ảnh)
                </label>
                <div className="mt-1.5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {photos.map((ph, i) => (
                    <button
                      key={ph.id}
                      type="button"
                      onClick={() => setPhotoIdx(i)}
                      className={`h-14 w-12 shrink-0 overflow-hidden rounded-lg border-2 cursor-pointer ${
                        i === photoIdx ? "border-[#9D3D26]" : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={ph.imageUrl} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <div>
                <label className="font-mono-meta text-[10px] uppercase tracking-wider text-[#7A665C]">
                  Tiêu đề bìa
                </label>
                <input
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-2 text-[13px] font-semibold outline-none focus:border-[#9D3D26]"
                />
              </div>
              <div>
                <label className="font-mono-meta text-[10px] uppercase tracking-wider text-[#7A665C]">
                  Dòng phụ đề
                </label>
                <input
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-2 text-[12.5px] outline-none focus:border-[#9D3D26]"
                />
              </div>
              <div>
                <label className="font-mono-meta text-[10px] uppercase tracking-wider text-[#7A665C]">
                  Số xuất bản
                </label>
                <input
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-2 font-mono-meta text-[12px] outline-none focus:border-[#9D3D26]"
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={exporting || !activePhoto}
            onClick={handleExportPng}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1B1A] px-5 py-3 text-[13px] font-semibold text-white shadow-md transition hover:bg-[#9D3D26] disabled:opacity-50 cursor-pointer"
          >
            {exporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Đang xuất bìa 1080×1440...</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Tải Bìa Tạp chí (PNG nét cao)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
