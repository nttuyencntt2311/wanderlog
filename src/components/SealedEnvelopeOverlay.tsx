"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, X, Copy, Check, Mail } from "lucide-react";

interface SealedEnvelopeOverlayProps {
  open: boolean;
  tripTitle: string;
  authorName: string;
  dateLabel: string;
  heroPhotoUrl: string | null;
  secretNote: string;
  onEnterTrip: () => void;
}

export function SealedEnvelopeOverlay({
  open,
  tripTitle,
  authorName,
  dateLabel,
  heroPhotoUrl,
  secretNote,
  onEnterTrip,
}: SealedEnvelopeOverlayProps) {
  const [stage, setStage] = useState<"sealed" | "opening" | "opened">("sealed");

  if (!open) return null;

  const handleBreakSeal = () => {
    if (stage !== "sealed") return;
    setStage("opening");
    window.setTimeout(() => {
      setStage("opened");
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-[800] flex items-center justify-center bg-[#181513]/82 p-4 backdrop-blur-md">
      <style>{`
        @keyframes wlCardRise {
          0% { opacity: 0; transform: translateY(42px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes wlSealPulse {
          0%, 100% { transform: scale(1); box-shadow: 0 10px 26px rgba(157,61,38,0.45); }
          50% { transform: scale(1.05); box-shadow: 0 14px 34px rgba(157,61,38,0.65); }
        }
      `}</style>

      {stage !== "opened" ? (
        <div className="relative flex w-full max-w-[460px] flex-col items-center">
          {/* Tactile Paper Envelope */}
          <div
            onClick={handleBreakSeal}
            className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#F5EDE1] shadow-[0_32px_70px_-12px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-1"
            style={{
              backgroundImage:
                "radial-gradient(rgba(120,96,74,0.08) 1px, transparent 0)",
              backgroundSize: "14px 14px",
            }}
          >
            {/* Subtle airmail trim on top edge */}
            <div
              className="h-2 w-full opacity-80"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #9D3D26 0 12px, transparent 12px 20px, #355B9F 20px 32px, transparent 32px 40px)",
              }}
            />

            {/* Top triangular envelope flap */}
            <div
              className="absolute inset-x-0 top-2 h-[54%] origin-top transition-all duration-700"
              style={{
                background: "linear-gradient(180deg, #EFE3D2 0%, #E7D8C3 100%)",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                transform: stage === "opening" ? "rotateX(170deg)" : "rotateX(0deg)",
                filter: "drop-shadow(0 6px 12px rgba(45,32,20,0.12))",
              }}
            />

            {/* Bottom diagonal fold lines */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%]"
              style={{
                background:
                  "linear-gradient(to top, rgba(226,211,192,0.75), rgba(245,237,225,0.2))",
                clipPath: "polygon(0 100%, 50% 18%, 100% 100%)",
              }}
            />

            {/* Vintage corner postage stamp */}
            <div className="pointer-events-none absolute right-5 top-6 flex h-12 w-10 flex-col items-center justify-center rounded-[3px] border border-dashed border-[#9D3D26]/55 bg-[#FAF5EC]/90 font-mono-meta text-[7.5px] font-bold text-[#9D3D26]">
              <span>VN</span>
              <span>POST</span>
              <span className="text-[6.5px] opacity-70">2026</span>
            </div>

            {/* Sender label top-left */}
            <div className="pointer-events-none absolute left-5 top-6 font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#7A6658]">
              TỪ {authorName}
            </div>

            {/* 3D Embossed Terracotta Wax Seal */}
            <div className="absolute left-1/2 top-[51%] z-20 -translate-x-1/2 -translate-y-1/2">
              <div
                className={`flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-[#B85037]/80 bg-gradient-to-br from-[#B5482E] via-[#9D3D26] to-[#742817] text-[#FAF3E8] transition-all duration-500 ${
                  stage === "opening" ? "scale-125 opacity-0" : ""
                }`}
                style={{
                  animation: stage === "sealed" ? "wlSealPulse 2.4s ease-in-out infinite" : undefined,
                }}
              >
                <span className="font-headline text-[24px] font-bold italic leading-none">
                  W
                </span>
                <span className="mt-0.5 font-mono-meta text-[7px] uppercase tracking-[0.22em] opacity-85">
                  SEALED
                </span>
              </div>
            </div>

            {/* Envelope bottom calligraphy */}
            <div className="pointer-events-none absolute inset-x-6 bottom-5 text-center">
              <p className="font-headline text-[19px] font-semibold italic text-[#2B2420]">
                {tripTitle}
              </p>
              <p className="mt-0.5 font-mono-meta text-[9.5px] uppercase tracking-[0.22em] text-[#8A7566]">
                Chạm vào dấu sáp đỏ để bóc thư
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onEnterTrip}
            className="mt-4 font-mono-meta text-[11px] text-white/60 underline-offset-4 hover:text-white hover:underline cursor-pointer"
          >
            Bỏ qua, mở thẳng cuốn sổ
          </button>
        </div>
      ) : (
        /* OPENED KEEPSAKE LETTER CARD */
        <div
          className="relative w-full max-w-[440px] overflow-hidden rounded-[26px] border border-[#E5D7C6] bg-[#FAF7F1] p-6 text-[#1C1B1A] shadow-2xl"
          style={{ animation: "wlCardRise 0.55s cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#9D3D26]">
              <Sparkles className="h-3.5 w-3.5" /> THƯ KỶ NIỆM TỪ {authorName}
            </span>
            <span className="font-mono-meta text-[10px] text-[#8A7566]">{dateLabel}</span>
          </div>

          {heroPhotoUrl && (
            <div className="mb-5 overflow-hidden rounded-xl bg-white p-2 pb-3.5 shadow-md -rotate-1 border border-[#EAE0D5]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EFEAE2]">
                <img
                  src={heroPhotoUrl}
                  alt={tripTitle}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}

          <h2 className="font-headline text-[26px] font-bold italic leading-tight text-[#1C1B1A]">
            {tripTitle}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4E3E37]">
            “{secretNote || "Gửi bạn một mảnh kỷ niệm nhỏ từ chuyến đi này. Mở cuốn sổ bên trong để xem trọn bộ ảnh và nhật ký nhé!"}”
          </p>

          <button
            type="button"
            onClick={onEnterTrip}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9D3D26] px-6 py-3 text-[13px] font-semibold text-white shadow-md transition hover:bg-[#BD553B] cursor-pointer"
          >
            <span>Mở cuốn sổ hành trình</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

interface EnvelopeShareModalProps {
  open: boolean;
  onClose: () => void;
  tripSlug: string;
  tripTitle: string;
  authorName: string;
  onPreviewEnvelope: (note: string) => void;
}

export function EnvelopeShareModal({
  open,
  onClose,
  tripSlug,
  tripTitle,
  authorName,
  onPreviewEnvelope,
}: EnvelopeShareModalProps) {
  const [note, setNote] = useState(
    `Gửi bạn một chút nắng gió từ chuyến đi ${tripTitle} — chạm vào dấu sáp để xem trọn cuốn sổ nhé!`,
  );
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/trips/${tripSlug}?envelope=1&note=${encodeURIComponent(
          note.trim(),
        )}`
      : `/trips/${tripSlug}?envelope=1`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <div
      className="fixed inset-0 z-[720] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E5DBD0] bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAE0D5] bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-[#9D3D26]" />
            <h3 className="font-headline text-[18px] font-bold text-[#1C1B1A]">
              Gửi Phong bì Niêm phong Sáp
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#7A665C] hover:bg-[#F3ECE4] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-[12.5px] leading-relaxed text-[#56423D]">
            Người nhận mở link này sẽ thấy một <strong>phong bì giấy đóng dấu sáp đỏ</strong> từ{" "}
            <strong>{authorName}</strong> — chạm vào dấu sáp để bóc thư rồi mới mở cuốn sổ.
          </p>

          <div>
            <label className="font-mono-meta text-[10px] uppercase tracking-wider text-[#7A665C]">
              Lời nhắn bí mật bên trong phong bì
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mt-1.5 w-full resize-none rounded-2xl border border-[#E5DBD0] bg-white px-3.5 py-2.5 text-[13px] text-[#1C1B1A] outline-none focus:border-[#9D3D26]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onPreviewEnvelope(note);
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#9D3D26]/40 bg-white px-4 py-2.5 text-[12.5px] font-semibold text-[#9D3D26] hover:bg-[#FFF7F2] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Xem thử bóc thư</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#9D3D26] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#BD553B] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Đã chép link!" : "Chép link phong bì"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
