"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  MapPin,
  X,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Loader2,
  Trash2,
  Globe,
  Users,
  Lock,
} from "lucide-react";
import {
  processPhotoBeforeUpload,
  type ProcessedPhoto,
} from "@/lib/image-processor";

type FrameStyle = "POLAROID" | "WRAPBOOK" | "PAPER" | "FILM" | "AIRMAIL" | "STAMP" | "ARCH" | "EDITORIAL";

interface StagedPhoto {
  id: string;
  fileName: string;
  previewUrl: string;
  processed: ProcessedPhoto;
  caption: string;
  frameStyle: FrameStyle;
  manualLat: string;
  manualLng: string;
  editingGps: boolean;
}

interface TripUploaderProps {
  mode?: "inline" | "modal";
  open?: boolean;
  onClose?: () => void;
}

const FRAME_LABELS: { value: FrameStyle; label: string }[] = [
  { value: "POLAROID", label: "Polaroid" },
  { value: "WRAPBOOK", label: "Wrapbook" },
  { value: "PAPER", label: "Giấy xé" },
  { value: "FILM", label: "Phim 35mm" },
  { value: "AIRMAIL", label: "Bưu thiếp" },
  { value: "STAMP", label: "Tem thư" },
  { value: "ARCH", label: "Khung vòm" },
  { value: "EDITORIAL", label: "Editorial" },
];

export function TripUploader({
  mode = "inline",
  open = true,
  onClose,
}: TripUploaderProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [visibility, setVisibility] = useState<"PUBLIC" | "FRIENDS" | "PRIVATE">(
    "PUBLIC"
  );
  const [stagedPhotos, setStagedPhotos] = useState<StagedPhoto[]>([]);
  const [processingFiles, setProcessingFiles] = useState(false);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  if (mode === "modal" && !open) return null;

  const handleFilesSelected = async (incomingFiles: FileList | File[]) => {
    const fileArray = Array.from(incomingFiles).filter((f) =>
      f.type.startsWith("image/")
    );
    if (fileArray.length === 0) return;

    setProcessingFiles(true);
    setStatus(`Đang đọc EXIF & nén WebP cho ${fileArray.length} ảnh...`);

    const newlyStaged: StagedPhoto[] = [];
    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      try {
        const processed = await processPhotoBeforeUpload(file);
        newlyStaged.push({
          id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          previewUrl: URL.createObjectURL(processed.webpBlob),
          processed,
          caption: "",
          frameStyle: "POLAROID",
          manualLat: processed.lat !== null ? processed.lat.toFixed(5) : "",
          manualLng: processed.lng !== null ? processed.lng.toFixed(5) : "",
          editingGps: false,
        });
      } catch (err) {
        console.error("Không thể xử lý ảnh:", file.name, err);
      }
    }

    setStagedPhotos((prev) => [...prev, ...newlyStaged]);
    setProcessingFiles(false);
    setStatus("");
  };

  const updateStaged = (id: string, patch: Partial<StagedPhoto>) => {
    setStagedPhotos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const removeStaged = (id: string) => {
    setStagedPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const totalOriginalKB = stagedPhotos.reduce(
    (sum, p) => sum + p.processed.originalSizeKB,
    0
  );
  const totalCompressedKB = stagedPhotos.reduce(
    (sum, p) => sum + p.processed.compressedSizeKB,
    0
  );
  const savingsPct =
    totalOriginalKB > 0
      ? Math.max(0, Math.round((1 - totalCompressedKB / totalOriginalKB) * 100))
      : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || stagedPhotos.length === 0) return;

    setLoading(true);
    try {
      setStatus("Đang tạo chuyến đi mới...");
      const tripRes = await fetch("/api/trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, visibility }),
      });
      if (!tripRes.ok) throw new Error("Không thể tạo chuyến đi");
      const trip = await tripRes.json();

      const signRes = await fetch("/api/cloudinary/sign", { method: "POST" });
      if (!signRes.ok) throw new Error("Không thể ký upload Cloudinary");
      const sign = await signRes.json();

      const uploadedPhotos = [];
      for (let i = 0; i < stagedPhotos.length; i++) {
        const item = stagedPhotos[i];
        setStatus(`Đang tải lên ảnh ${i + 1}/${stagedPhotos.length}...`);

        const formData = new FormData();
        const ext =
          item.processed.mediaKind === "video"
            ? item.fileName.split(".").pop() || "mp4"
            : item.processed.mediaKind === "gif"
            ? "gif"
            : "webp";
        formData.append("file", item.processed.uploadFile, `media_${i}.${ext}`);
        formData.append("api_key", sign.apiKey);
        formData.append("timestamp", String(sign.timestamp));
        formData.append("folder", sign.folder);
        formData.append("signature", sign.signature);

        const resourceEndpoint =
          item.processed.resourceType === "video" ? "video" : "image";
        const cloudRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sign.cloudName}/${resourceEndpoint}/upload`,
          { method: "POST", body: formData }
        );
        const cloudData = await cloudRes.json();

        const parsedLat = parseFloat(item.manualLat);
        const parsedLng = parseFloat(item.manualLng);
        const finalLat = !Number.isNaN(parsedLat)
          ? parsedLat
          : item.processed.lat;
        const finalLng = !Number.isNaN(parsedLng)
          ? parsedLng
          : item.processed.lng;

        uploadedPhotos.push({
          imageUrl: cloudData.secure_url,
          publicId: cloudData.public_id,
          blurhash: item.processed.blurhash,
          lat: finalLat,
          lng: finalLng,
          takenAt: item.processed.takenAt,
          caption: item.caption.trim() || null,
          frameStyle: item.frameStyle,
        });
      }

      setStatus("Đang lưu tọa độ và tính tổng quãng đường...");
      const saveRes = await fetch(`/api/trips/${trip.id}/photos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photos: uploadedPhotos }),
      });
      const result = await saveRes.json();

      setStatus(
        `Hoàn tất! Đã lưu ${uploadedPhotos.length} ảnh (${result.totalDistanceKm.toFixed(1)} km).`
      );
      setTitle("");
      setStagedPhotos([]);
      onClose?.();
      router.push(`/trips/${trip.slug}`);
      router.refresh();
    } catch (err) {
      console.error(err);
      setStatus("Có lỗi xảy ra khi tải lên. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const formContent = (
    <form onSubmit={handleSubmit} className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-white px-6 py-4">
        <div>
          <h2 className="font-editorial text-xl font-bold text-[#18181B]">
            Tạo nhật ký chuyến đi
          </h2>
          <p className="text-xs text-[#71717A]">
            Tự động đọc GPS EXIF & nén WebP ngay trên trình duyệt
          </p>
        </div>
        {mode === "modal" && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#71717A] transition hover:bg-[#FAF8F5] hover:text-[#18181B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 space-y-5 overflow-y-auto p-6">
        {/* Tên chuyến đi + Quyền riêng tư */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#71717A]">
              Tên chuyến đi
            </label>
            <input
              type="text"
              placeholder="VD: Đà Lạt mùa sương 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm text-[#18181B] outline-none transition focus:border-[#E05A47]"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#71717A]">
              Hiển thị
            </label>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E7E5E4] bg-white p-1">
              {(
                [
                  { id: "PUBLIC", label: "Công khai", icon: Globe },
                  { id: "FRIENDS", label: "Bạn bè", icon: Users },
                  { id: "PRIVATE", label: "Riêng tư", icon: Lock },
                ] as const
              ).map((opt) => {
                const Icon = opt.icon;
                const active = visibility === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setVisibility(opt.id)}
                    title={opt.label}
                    className={`flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-[#18181B] text-[#FAF8F5]"
                        : "text-[#71717A] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Vùng kéo thả ảnh */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingOver(true);
          }}
          onDragLeave={() => setIsDraggingOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDraggingOver(false);
            handleFilesSelected(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition cursor-pointer ${
            isDraggingOver
              ? "border-[#E05A47] bg-[#E05A47]/5"
              : "border-[#E7E5E4] bg-white/80 hover:border-[#E05A47]/60 hover:bg-white"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/mp4,video/webm,video/quicktime"
            onChange={(e) => {
              if (e.target.files) handleFilesSelected(e.target.files);
              e.target.value = "";
            }}
            className="hidden"
          />
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E05A47]/10 text-[#E05A47]">
            {processingFiles ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <UploadCloud className="h-6 w-6" />
            )}
          </div>
          <p className="mt-3 text-sm font-semibold text-[#18181B]">
            Kéo thả ảnh, GIF động hoặc video ngắn vào đây
          </p>
          <p className="mt-1 text-xs text-[#71717A]">
            Hỗ trợ ảnh gốc (tự đọc GPS), ảnh động GIF và video ngắn (MP4/MOV dưới 25MB)
          </p>
        </div>

        {/* Thanh thống kê nén WebP */}
        {stagedPhotos.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-xs text-emerald-900">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              Đã tối ưu {stagedPhotos.length} ảnh sang WebP
            </span>
            <span className="font-mono-meta font-semibold">
              {totalOriginalKB} KB → {totalCompressedKB} KB (-{savingsPct}%)
            </span>
          </div>
        )}

        {/* Danh sách ảnh đã chọn */}
        {stagedPhotos.length > 0 && (
          <div className="space-y-3">
            {stagedPhotos.map((item, idx) => {
              const hasGps =
                item.manualLat.trim() !== "" && item.manualLng.trim() !== "";
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E7E5E4] bg-white p-3.5 shadow-xs"
                >
                  <div className="flex gap-3.5">
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                      <img
                        src={item.previewUrl}
                        alt={item.fileName}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-1.5 top-1.5 rounded-full bg-[#18181B]/75 px-1.5 py-0.5 font-mono-meta text-[10px] text-white">
                        #{idx + 1}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {hasGps ? (
                            <button
                              type="button"
                              onClick={() =>
                                updateStaged(item.id, {
                                  editingGps: !item.editingGps,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono-meta text-[11px] text-emerald-700 border border-emerald-200 cursor-pointer"
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              {Number(item.manualLat).toFixed(4)},{" "}
                              {Number(item.manualLng).toFixed(4)}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                updateStaged(item.id, {
                                  editingGps: !item.editingGps,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 border border-amber-200 hover:bg-amber-100 cursor-pointer"
                            >
                              <AlertCircle className="h-3 w-3" />
                              Chưa có GPS — Ghim tay
                            </button>
                          )}
                          <span className="font-mono-meta text-[10px] text-[#71717A]">
                            {item.processed.compressedSizeKB} KB
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeStaged(item.id)}
                          className="rounded-full p-1 text-[#71717A] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Nhập tọa độ thủ công khi bấm Ghim tay */}
                      {item.editingGps && (
                        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#FAF8F5] p-2 border border-[#E7E5E4]">
                          <input
                            type="number"
                            step="any"
                            placeholder="Vĩ độ (VD: 11.9404)"
                            value={item.manualLat}
                            onChange={(e) =>
                              updateStaged(item.id, {
                                manualLat: e.target.value,
                              })
                            }
                            className="rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1 font-mono-meta text-xs outline-none focus:border-[#E05A47]"
                          />
                          <input
                            type="number"
                            step="any"
                            placeholder="Kinh độ (VD: 108.4583)"
                            value={item.manualLng}
                            onChange={(e) =>
                              updateStaged(item.id, {
                                manualLng: e.target.value,
                              })
                            }
                            className="rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1 font-mono-meta text-xs outline-none focus:border-[#E05A47]"
                          />
                        </div>
                      )}

                      {/* Chú thích nhật ký */}
                      <input
                        type="text"
                        placeholder="Viết vài dòng kỷ niệm cho tấm ảnh này..."
                        value={item.caption}
                        onChange={(e) =>
                          updateStaged(item.id, { caption: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1.5 text-xs text-[#18181B] outline-none focus:border-[#E05A47] focus:bg-white"
                      />

                      {/* Chọn kiểu khung trang trí */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] text-[#71717A]">Khung:</span>
                        {FRAME_LABELS.map((f) => (
                          <button
                            key={f.value}
                            type="button"
                            onClick={() =>
                              updateStaged(item.id, { frameStyle: f.value })
                            }
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition cursor-pointer ${
                              item.frameStyle === f.value
                                ? "bg-[#E05A47] text-white"
                                : "bg-[#FAF8F5] text-[#71717A] border border-[#E7E5E4] hover:text-[#18181B]"
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="border-t border-[#E7E5E4] bg-white px-6 py-4">
        {status && (
          <p className="mb-2.5 flex items-center gap-1.5 text-xs text-[#71717A]">
            <MapPin className="h-3.5 w-3.5 text-[#E05A47]" />
            {status}
          </p>
        )}
        <button
          type="submit"
          disabled={loading || processingFiles || stagedPhotos.length === 0 || !title.trim()}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#18181B] px-6 py-3 text-sm font-semibold text-[#FAF8F5] shadow-sm transition hover:bg-[#27272A] disabled:opacity-50 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Đang xuất bản nhật ký...</span>
            </>
          ) : (
            <span>
              Tạo chuyến đi & Lưu {stagedPhotos.length || ""} ảnh
            </span>
          )}
        </button>
      </div>
    </form>
  );

  if (mode === "modal") {
    return (
      <div className="fixed inset-0 z-50 flex justify-end bg-[#18181B]/45 backdrop-blur-sm">
        <div className="h-full w-full max-w-xl bg-[#FAF8F5] shadow-2xl">
          {formContent}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-3xl border border-[#E7E5E4] bg-[#FAF8F5] shadow-sm">
      {formContent}
    </div>
  );
}