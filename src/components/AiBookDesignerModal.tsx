"use client";

import { useState } from "react";
import {
  X,
  Sparkles,
  ImagePlus,
  Loader2,
  Wand2,
  Check,
  AlertCircle,
} from "lucide-react";
import type {
  OpenPhotoItem,
  WrapbookCoverConfig,
  WrapbookPage,
} from "@/lib/open-scrapbook-types";

interface AiBookDesignerModalProps {
  open: boolean;
  onClose: () => void;
  tripId: string;
  tripTitle: string;
  photos: OpenPhotoItem[];
  onTriggerUpload: () => void;
  onFallbackAutoStory: () => void;
  onApplyAiDesign: (result: {
    vibeName: string;
    cover: Partial<WrapbookCoverConfig>;
    pages: WrapbookPage[];
    photoCaptions: Record<string, string>;
  }) => void;
}

const PROMPT_CHIPS = [
  "Nhẹ nhàng kiểu phim nhựa Nhật, màu giấy ấm",
  "Tạp chí du lịch Kinfolk tối giản, sang trọng",
  "Food tour & cà phê vui nhộn cùng hội bạn",
  "Hoài niệm Sài Gòn 90s, băng keo washi & hóa đơn",
];

export function AiBookDesignerModal({
  open,
  onClose,
  tripId,
  tripTitle,
  photos,
  onTriggerUpload,
  onFallbackAutoStory,
  onApplyAiDesign,
}: AiBookDesignerModalProps) {
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState<"poetic" | "editorial" | "playful">("poetic");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleGenerate = async () => {
    if (photos.length === 0) {
      setError("Hãy tải ít nhất 1 tấm ảnh lên để AI quan sát và thiết kế nhé.");
      return;
    }

    setLoading(true);
    setError(null);
    setNotice(null);

    try {
      const res = await fetch(`/api/trips/${tripId}/ai-design`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, tone }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không thể kết nối AI lúc này.");
        return;
      }

      if (data.mode === "fallback") {
        setNotice(data.notice || "Đang dùng chế độ dàn trang nhanh.");
        onFallbackAutoStory();
        window.setTimeout(() => {
          onClose();
        }, 1600);
        return;
      }

      onApplyAiDesign({
        vibeName: data.vibeName || "AI Thiết kế",
        cover: data.cover || {},
        pages: data.pages || [],
        photoCaptions: data.photoCaptions || {},
      });
      onClose();
    } catch {
      setError("Mạng chập chờn — thử lại giúp mình nhé.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[700] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#E5DBD0] bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE0D5] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9D3D26]/12 text-[#9D3D26]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-serif-editorial text-[18px] font-bold text-[#1C1B1A]">
                AI Tự Thiết Kế từ Ảnh
              </h3>
              <p className="text-[11.5px] text-[#7A665C]">
                AI nhìn từng ảnh của “{tripTitle}” để phối màu giấy, bố cục & viết nhật ký
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#7A665C] hover:bg-[#F3ECE4] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-5">
          {/* Photo Strip */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-meta text-[10px] uppercase tracking-wider text-[#7A665C]">
                Ảnh AI sẽ quan sát ({Math.min(photos.length, 12)} / {photos.length} ảnh)
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTriggerUpload();
                }}
                className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#9D3D26] hover:underline cursor-pointer"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                Tải thêm ảnh
              </button>
            </div>

            {photos.length > 0 ? (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {photos.slice(0, 12).map((p) => (
                  <div
                    key={p.photoId}
                    className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#E5DBD0] bg-[#EFEAE2]"
                  >
                    <img
                      src={p.imageUrl}
                      alt={p.caption || "Ảnh chuyến đi"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTriggerUpload();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#DDC0BA] bg-white py-5 text-[13px] font-medium text-[#9D3D26] hover:bg-[#FFF8F4] cursor-pointer"
              >
                <ImagePlus className="h-4 w-4" />
                Tải ảnh chuyến đi lên trước để AI thiết kế
              </button>
            )}
          </div>

          {/* Creative Prompt Input */}
          <div>
            <label className="font-mono-meta text-[10px] uppercase tracking-wider text-[#7A665C]">
              Gu thiết kế bạn muốn (không bắt buộc)
            </label>
            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="VD: Thiết kế nhẹ nhàng kiểu phim nhựa Nhật, hoặc viết vui nhộn cho chuyến đi ăn cùng bạn..."
              className="mt-1.5 w-full resize-none rounded-2xl border border-[#E5DBD0] bg-white px-3.5 py-2.5 text-[13px] text-[#1C1B1A] outline-none placeholder:text-[#A49389] focus:border-[#9D3D26]"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PROMPT_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setPrompt(chip)}
                  className="rounded-full border border-[#E5DBD0] bg-white px-2.5 py-1 text-[11px] text-[#56423D] transition hover:border-[#9D3D26] hover:text-[#9D3D26] cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Tone Selector */}
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#EAE0D5] bg-white px-3.5 py-2.5">
            <span className="font-mono-meta text-[10px] uppercase tracking-wider text-[#7A665C]">
              Giọng viết nhật ký
            </span>
            <div className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] p-0.5 text-[11.5px] font-medium">
              {(
                [
                  { id: "poetic", label: "Thơ mộng" },
                  { id: "editorial", label: "Tạp chí" },
                  { id: "playful", label: "Vui nhộn" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id)}
                  className={`rounded-full px-3 py-1 transition cursor-pointer ${
                    tone === t.id
                      ? "bg-[#9D3D26] text-white"
                      : "text-[#56423D] hover:text-[#1C1B1A]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-[#BA1A1A]/25 bg-[#FFF0EE] px-3 py-2 text-[12px] text-[#BA1A1A]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {notice && (
            <div className="flex items-start gap-2 rounded-xl border border-[#4C6544]/25 bg-[#EEF5EC] px-3 py-2 text-[12px] text-[#354B3B]">
              <Check className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-[#EAE0D5] bg-white px-5 py-3.5">
          <span className="text-[11px] text-[#8A726C]">
            Có thể bấm Ctrl+Z để hoàn tác nếu muốn
          </span>
          <button
            type="button"
            disabled={loading || photos.length === 0}
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 rounded-full bg-[#9D3D26] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#BD553B] disabled:opacity-55 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>AI đang nhìn ảnh & thiết kế...</span>
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                <span>Thiết kế cuốn sổ ngay</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
