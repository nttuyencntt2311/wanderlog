"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  X,
  Loader2,
  Trash2,
  Globe,
  Users,
  Lock,
  BookMarked,
  Images,
  Check,
  Sparkles,
  Star,
  ImagePlus,
} from "lucide-react";
import {
  processPhotoBeforeUpload,
  type ProcessedPhoto,
} from "@/lib/image-processor";

type FrameStyle =
  | "POLAROID"
  | "WRAPBOOK"
  | "PAPER"
  | "FILM"
  | "AIRMAIL"
  | "STAMP"
  | "ARCH"
  | "EDITORIAL";

interface StagedPhoto {
  id: string;
  fileName: string;
  previewUrl: string;
  processed: ProcessedPhoto;
  caption: string;
  frameStyle: FrameStyle;
  manualLat: string;
  manualLng: string;
}

interface ArchivePhotoOption {
  id: string;
  imageUrl: string;
  caption: string | null;
  provinceName: string | null;
}

interface TripUploaderProps {
  mode?: "inline" | "modal";
  open?: boolean;
  onClose?: () => void;
}

const PAPER_THEMES = [
  {
    id: "cream",
    label: "Kem ấm",
    paperColor: "#FAF8F5",
    inkColor: "#A9472F",
    spineColor: "#E4D7C8",
  },
  {
    id: "blush",
    label: "Hồng phấn",
    paperColor: "#FDF2F4",
    inkColor: "#9B4A62",
    spineColor: "#ECCFD6",
  },
  {
    id: "sage",
    label: "Xô thơm",
    paperColor: "#F2F5F0",
    inkColor: "#4C6544",
    spineColor: "#D6E2D0",
  },
  {
    id: "sky",
    label: "Xanh mây",
    paperColor: "#F0F6FA",
    inkColor: "#32589C",
    spineColor: "#D2E1EE",
  },
] as const;

const TEXTURE_OPTIONS = [
  { id: "dots", label: "Chấm bi" },
  { id: "grid", label: "Kẻ ô" },
  { id: "plain", label: "Giấy trơn" },
] as const;

const TITLE_IDEAS = [
  "Đà Lạt mùa sương",
  "Nhật ký bé mèo",
  "Cuối tuần cùng nhau",
  "Một năm đáng nhớ",
];

export function TripUploader({
  mode = "inline",
  open = true,
  onClose,
}: TripUploaderProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState<"PRIVATE" | "FRIENDS" | "PUBLIC">("PRIVATE");
  const [themeId, setThemeId] = useState<(typeof PAPER_THEMES)[number]["id"]>("cream");
  const [paperTexture, setPaperTexture] = useState<"dots" | "grid" | "plain">("dots");

  const [sourceTab, setSourceTab] = useState<"archive" | "upload">("archive");
  const [archivePhotos, setArchivePhotos] = useState<ArchivePhotoOption[]>([]);
  const [loadingArchive, setLoadingArchive] = useState(false);
  const [selectedArchiveIds, setSelectedArchiveIds] = useState<string[]>([]);

  const [stagedPhotos, setStagedPhotos] = useState<StagedPhoto[]>([]);
  const [customCover, setCustomCover] = useState<
    | { kind: "archive"; id: string; url: string }
    | { kind: "staged"; id: string; url: string }
    | { kind: "upload"; previewUrl: string; processed: ProcessedPhoto; fileName: string }
    | null
  >(null);
  const [processingFiles, setProcessingFiles] = useState(false);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const activeTheme = PAPER_THEMES.find((t) => t.id === themeId) || PAPER_THEMES[0];

  useEffect(() => {
    if (mode === "modal" && !open) return;
    let cancelled = false;
    setLoadingArchive(true);
    fetch("/api/memories?limit=60")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const list: ArchivePhotoOption[] = Array.isArray(data.memories)
          ? data.memories.map((m: ArchivePhotoOption) => ({
              id: m.id,
              imageUrl: m.imageUrl,
              caption: m.caption,
              provinceName: m.provinceName,
            }))
          : [];
        setArchivePhotos(list);
        if (list.length === 0) {
          setSourceTab("upload");
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingArchive(false);
      });
    return () => {
      cancelled = true;
    };
  }, [mode, open]);

  if (mode === "modal" && !open) return null;

  const toggleArchivePhoto = (photoId: string) => {
    setSelectedArchiveIds((prev) =>
      prev.includes(photoId) ? prev.filter((id) => id !== photoId) : [...prev, photoId]
    );
  };

  const allArchiveSelected =
    archivePhotos.length > 0 && selectedArchiveIds.length === archivePhotos.length;

  const toggleSelectAllArchive = () => {
    setSelectedArchiveIds(
      allArchiveSelected ? [] : archivePhotos.map((photo) => photo.id)
    );
  };

  const handleFilesSelected = async (incomingFiles: FileList | File[]) => {
    const fileArray = Array.from(incomingFiles).filter(
      (f) => f.type.startsWith("image/") || f.type.startsWith("video/")
    );
    if (fileArray.length === 0) return;

    setProcessingFiles(true);
    setStatus(`Đang xử lý ${fileArray.length} tệp...`);

    const newlyStaged: StagedPhoto[] = [];
    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      try {
        const processed = await processPhotoBeforeUpload(file);
        newlyStaged.push({
          id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          previewUrl: URL.createObjectURL(processed.uploadFile),
          processed,
          caption: "",
          frameStyle: "POLAROID",
          manualLat: processed.lat !== null ? processed.lat.toFixed(5) : "",
          manualLng: processed.lng !== null ? processed.lng.toFixed(5) : "",
        });
      } catch (err) {
        console.error("Không thể xử lý tệp:", file.name, err);
      }
    }

    setStagedPhotos((prev) => [...prev, ...newlyStaged]);
    setProcessingFiles(false);
    setStatus("");
  };

  const clearCustomCover = () => {
    setCustomCover((prev) => {
      if (prev?.kind === "upload") URL.revokeObjectURL(prev.previewUrl);
      return null;
    });
  };

  const handleCoverFileSelected = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setProcessingFiles(true);
    setStatus("Đang xử lý ảnh bìa riêng...");
    try {
      const processed = await processPhotoBeforeUpload(file);
      const previewUrl = URL.createObjectURL(processed.uploadFile);
      setCustomCover((prev) => {
        if (prev?.kind === "upload") URL.revokeObjectURL(prev.previewUrl);
        return { kind: "upload", previewUrl, processed, fileName: file.name };
      });
    } catch (err) {
      console.error("Không thể xử lý ảnh bìa:", err);
    } finally {
      setProcessingFiles(false);
      setStatus("");
    }
  };

  const removeStaged = (id: string) => {
    setStagedPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
    setCustomCover((prev) => (prev?.kind === "staged" && prev.id === id ? null : prev));
  };

  const totalSelectedCount = selectedArchiveIds.length + stagedPhotos.length;

  const previewCoverUrl =
    (customCover
      ? customCover.kind === "upload"
        ? customCover.previewUrl
        : customCover.url
      : null) ||
    (selectedArchiveIds.length > 0
      ? archivePhotos.find((p) => p.id === selectedArchiveIds[0])?.imageUrl
      : null) ||
    stagedPhotos[0]?.previewUrl ||
    null;

  const activeCoverArchiveId =
    customCover?.kind === "archive"
      ? customCover.id
      : !customCover && selectedArchiveIds.length > 0
      ? selectedArchiveIds[0]
      : null;

  const activeCoverStagedId =
    customCover?.kind === "staged"
      ? customCover.id
      : !customCover && selectedArchiveIds.length === 0 && stagedPhotos.length > 0
      ? stagedPhotos[0].id
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || loading) return;

    setLoading(true);
    try {
      let cachedSign: {
        apiKey: string;
        timestamp: number;
        folder: string;
        signature: string;
        cloudName: string;
      } | null = null;
      const getSign = async () => {
        if (cachedSign) return cachedSign;
        const signRes = await fetch("/api/cloudinary/sign", { method: "POST" });
        if (!signRes.ok) throw new Error("Không thể ký upload Cloudinary");
        cachedSign = await signRes.json();
        return cachedSign!;
      };

      let resolvedCoverUrl: string | undefined =
        customCover?.kind === "archive" ? customCover.url : undefined;

      if (customCover?.kind === "upload") {
        setStatus("Đang tải ảnh bìa riêng...");
        const sign = await getSign();
        const coverForm = new FormData();
        coverForm.append("file", customCover.processed.uploadFile, "cover.webp");
        coverForm.append("api_key", sign.apiKey);
        coverForm.append("timestamp", String(sign.timestamp));
        coverForm.append("folder", sign.folder);
        coverForm.append("signature", sign.signature);
        const coverRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sign.cloudName}/image/upload`,
          { method: "POST", body: coverForm }
        );
        const coverData = await coverRes.json();
        if (typeof coverData?.secure_url === "string") {
          resolvedCoverUrl = coverData.secure_url;
        }
      }

      setStatus("Đang đóng gáy cuốn Wrapbook mới...");
      const tripRes = await fetch("/api/trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || undefined,
          visibility,
          paperColor: activeTheme.paperColor,
          paperTexture,
          inkColor: activeTheme.inkColor,
          coverUrl: resolvedCoverUrl,
          existingPhotoIds: selectedArchiveIds,
        }),
      });
      if (!tripRes.ok) throw new Error("Không thể tạo Wrapbook");
      const trip = await tripRes.json();

      if (stagedPhotos.length > 0) {
        const sign = await getSign();

        const uploadedPhotos = [];
        let stagedCoverUrl: string | null = null;
        for (let i = 0; i < stagedPhotos.length; i++) {
          const item = stagedPhotos[i];
          setStatus(`Đang tải lên ảnh mới ${i + 1}/${stagedPhotos.length}...`);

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

          if (customCover?.kind === "staged" && customCover.id === item.id) {
            stagedCoverUrl = cloudData.secure_url;
          }

          const parsedLat = parseFloat(item.manualLat);
          const parsedLng = parseFloat(item.manualLng);
          uploadedPhotos.push({
            imageUrl: cloudData.secure_url,
            publicId: cloudData.public_id,
            blurhash: item.processed.blurhash,
            lat: !Number.isNaN(parsedLat) ? parsedLat : item.processed.lat,
            lng: !Number.isNaN(parsedLng) ? parsedLng : item.processed.lng,
            takenAt: item.processed.takenAt,
            caption: item.caption.trim() || null,
            frameStyle: item.frameStyle,
          });
        }

        setStatus("Đang sắp xếp ảnh vào trang sổ...");
        await fetch(`/api/trips/${trip.id}/photos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ photos: uploadedPhotos }),
        });

        if (stagedCoverUrl) {
          await fetch(`/api/trips/${trip.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ coverUrl: stagedCoverUrl }),
          });
        }
      }

      setTitle("");
      setDescription("");
      setSelectedArchiveIds([]);
      setStagedPhotos([]);
      clearCustomCover();
      setStatus("");
      onClose?.();
      router.push(`/trips/${trip.slug}?edit=1`);
      router.refresh();
    } catch (err) {
      console.error(err);
      setStatus("Có lỗi xảy ra khi tạo Wrapbook. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const textureStyle =
    paperTexture === "dots"
      ? {
          backgroundImage: `radial-gradient(${activeTheme.inkColor}24 1px, transparent 1px)`,
          backgroundSize: "14px 14px",
        }
      : paperTexture === "grid"
      ? {
          backgroundImage: `linear-gradient(${activeTheme.inkColor}14 1px, transparent 1px), linear-gradient(90deg, ${activeTheme.inkColor}14 1px, transparent 1px)`,
          backgroundSize: "18px 18px",
        }
      : {};

  const formContent = (
    <form onSubmit={handleSubmit} className="flex max-h-[88vh] flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#EAE2D9] bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F6EAE4] text-[#A9472F]">
            <BookMarked className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="font-headline text-[19px] font-semibold text-[#1B1C1A]">
              Tạo cuốn Wrapbook mới
            </h2>
            <p className="text-[12px] text-[#65463B]">
              Chọn phong cách giấy, gom ảnh từ Kho ký ức hoặc tải ảnh mới vào sổ.
            </p>
          </div>
        </div>
        {mode === "modal" && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#65463B] transition hover:bg-[#FAF8F5] hover:text-[#1B1C1A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* 2-Column Editorial Studio Body */}
      <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-[310px_1fr]">
        {/* LEFT COLUMN: LIVE 3D WRAPBOOK COVER PREVIEW & PAPER STYLE */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#EAE2D9] bg-[#FAF8F5] p-6 md:border-b-0 md:border-r">
          <div className="space-y-4">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#94877F]">
              Xem trước bìa sổ
            </p>

            {/* 3D Book Mockup */}
            <div className="mx-auto w-full max-w-[225px]">
              <div
                style={{
                  backgroundColor: activeTheme.paperColor,
                  ...textureStyle,
                }}
                className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-r-[18px] rounded-l-[5px] border border-[#EAE2D9] p-4 shadow-[6px_10px_24px_rgba(27,28,26,0.10)] transition-colors duration-300"
              >
                {/* Book Spine */}
                <div
                  style={{ backgroundColor: activeTheme.spineColor }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-3.5 border-r border-black/5"
                />

                {/* Top Meta */}
                <div className="relative flex items-center justify-between pl-2.5">
                  <span
                    style={{ color: activeTheme.inkColor }}
                    className="font-mono-meta text-[9px] font-semibold uppercase tracking-[0.2em]"
                  >
                    WANDERLOG
                  </span>
                  <span className="font-mono-meta text-[9px] text-[#94877F]">
                    {new Date().getFullYear()}
                  </span>
                </div>

                {/* Cover Photo Window */}
                <div className="group/cover relative my-2.5 ml-2.5 flex-1 overflow-hidden rounded-xl border border-black/5 bg-white/80 shadow-2xs">
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        void handleCoverFileSelected(f);
                        e.target.value = "";
                      }
                    }}
                  />
                  {previewCoverUrl ? (
                    <>
                      <img
                        src={previewCoverUrl}
                        alt="Ảnh bìa Wrapbook"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-gradient-to-t from-black/65 via-black/25 to-transparent p-2 opacity-0 transition group-hover/cover:opacity-100">
                        <button
                          type="button"
                          onClick={() => coverInputRef.current?.click()}
                          className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-[10px] font-semibold text-[#1B1C1A] shadow-xs transition hover:bg-white cursor-pointer"
                        >
                          <ImagePlus className="h-3 w-3 text-[#A9472F]" />
                          Đổi ảnh bìa
                        </button>
                        {customCover && (
                          <button
                            type="button"
                            onClick={clearCustomCover}
                            title="Gỡ ảnh bìa riêng"
                            className="flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => coverInputRef.current?.click()}
                      className="flex h-full w-full flex-col items-center justify-center p-3 text-center transition hover:bg-white cursor-pointer"
                    >
                      <Sparkles
                        style={{ color: activeTheme.inkColor }}
                        className="h-5 w-5 opacity-60"
                      />
                      <span className="mt-1.5 text-[10.5px] font-medium text-[#65463B]">
                        Chọn ảnh bìa riêng
                      </span>
                      <span className="mt-0.5 text-[9.5px] text-[#94877F]">
                        Tải từ máy hoặc bấm &ldquo;Đặt bìa&rdquo;
                      </span>
                    </button>
                  )}
                </div>

                {/* Book Title & Subtitle */}
                <div className="relative pl-2.5">
                  <p
                    style={{ color: activeTheme.inkColor }}
                    className="font-headline line-clamp-2 text-[17px] font-semibold leading-tight"
                  >
                    {title.trim() || "Cuốn sổ ký ức mới"}
                  </p>
                  {description.trim() && (
                    <p className="mt-1 line-clamp-1 text-[10.5px] text-[#65463B]">
                      {description.trim()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Paper Palette & Texture Controls */}
          <div className="space-y-3">
            <div>
              <p className="mb-1.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#94877F]">
                Màu giấy & mực
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {PAPER_THEMES.map((t) => {
                  const active = t.id === themeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeId(t.id)}
                      className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                        active
                          ? "border-[#A9472F] bg-white text-[#1B1C1A] shadow-2xs"
                          : "border-[#EAE2D9] bg-white/60 text-[#65463B] hover:bg-white"
                      }`}
                    >
                      <span
                        style={{
                          backgroundColor: t.paperColor,
                          borderColor: t.inkColor,
                        }}
                        className="h-3.5 w-3.5 shrink-0 rounded-full border-2"
                      />
                      <span className="truncate">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-1.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#94877F]">
                Chất liệu trang
              </p>
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#EAE2D9] bg-white p-1">
                {TEXTURE_OPTIONS.map((tex) => (
                  <button
                    key={tex.id}
                    type="button"
                    onClick={() => setPaperTexture(tex.id)}
                    className={`rounded-lg py-1 text-[11px] font-medium transition cursor-pointer ${
                      paperTexture === tex.id
                        ? "bg-[#1B1C1A] text-white"
                        : "text-[#65463B] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    {tex.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: FORM DETAILS & DUAL PHOTO PICKER */}
        <div className="flex flex-col gap-5 bg-white p-6">
          {/* Title + Quick Ideas */}
          <div className="space-y-2">
            <label className="block font-mono-meta text-[10.5px] uppercase tracking-[0.16em] text-[#65463B]">
              Tên cuốn Wrapbook
            </label>
            <input
              type="text"
              placeholder="VD: Đà Lạt mùa sương, Nhật ký bé mèo, Mùa hè 2026..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-[#EAE2D9] bg-[#FAF8F5]/60 px-3.5 py-2.5 text-[14px] text-[#1B1C1A] placeholder:text-[#94877F] focus:border-[#A9472F] focus:bg-white focus:outline-none"
              required
              autoFocus
            />
            {!title.trim() && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="text-[11px] text-[#94877F]">Gợi ý:</span>
                {TITLE_IDEAS.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => setTitle(idea)}
                    className="rounded-full border border-[#EAE2D9] bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] text-[#65463B] transition hover:border-[#A9472F]/50 hover:text-[#A9472F] cursor-pointer"
                  >
                    {idea}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Short Description + Visibility */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block font-mono-meta text-[10.5px] uppercase tracking-[0.16em] text-[#65463B]">
                Lời mở đầu ngắn (tùy chọn)
              </label>
              <input
                type="text"
                placeholder="Vài dòng ghi nhớ trên bìa sổ..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-[#EAE2D9] bg-[#FAF8F5]/60 px-3 py-2 text-[13px] text-[#1B1C1A] placeholder:text-[#94877F] focus:border-[#A9472F] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono-meta text-[10.5px] uppercase tracking-[0.16em] text-[#65463B]">
                Quyền xem sổ
              </label>
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#EAE2D9] bg-[#FAF8F5]/70 p-1">
                {(
                  [
                    { id: "PRIVATE", label: "Riêng tư", Icon: Lock },
                    { id: "FRIENDS", label: "Bạn bè", Icon: Users },
                    { id: "PUBLIC", label: "Công khai", Icon: Globe },
                  ] as const
                ).map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setVisibility(id)}
                    className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                      visibility === id
                        ? "bg-[#1B1C1A] text-white shadow-2xs"
                        : "text-[#65463B] hover:bg-white"
                    }`}
                  >
                    <Icon className="h-3 w-3 shrink-0" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dual Photo Source Switcher */}
          <div className="flex flex-1 flex-col space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] p-1">
                <button
                  type="button"
                  onClick={() => setSourceTab("archive")}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[12px] font-medium transition cursor-pointer ${
                    sourceTab === "archive"
                      ? "bg-white text-[#A9472F] shadow-2xs"
                      : "text-[#65463B] hover:text-[#1B1C1A]"
                  }`}
                >
                  <Images className="h-3.5 w-3.5 shrink-0" />
                  <span>Chọn từ Kho ký ức ({selectedArchiveIds.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSourceTab("upload")}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[12px] font-medium transition cursor-pointer ${
                    sourceTab === "upload"
                      ? "bg-white text-[#A9472F] shadow-2xs"
                      : "text-[#65463B] hover:text-[#1B1C1A]"
                  }`}
                >
                  <UploadCloud className="h-3.5 w-3.5 shrink-0" />
                  <span>Tải từ máy ({stagedPhotos.length})</span>
                </button>
              </div>

              {totalSelectedCount > 0 && (
                <span className="whitespace-nowrap font-mono-meta text-[11px] text-[#A9472F]">
                  Tổng {totalSelectedCount} ảnh
                </span>
              )}
            </div>

            {sourceTab === "archive" ? (
              <div className="min-h-[210px] rounded-2xl border border-[#EAE2D9] bg-[#FAF8F5]/50 p-3">
                {loadingArchive ? (
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <div
                        key={n}
                        className="aspect-square animate-pulse rounded-xl bg-[#EEE6DD]"
                      />
                    ))}
                  </div>
                ) : archivePhotos.length === 0 ? (
                  <div className="flex h-[190px] flex-col items-center justify-center text-center">
                    <p className="text-[13px] font-medium text-[#1B1C1A]">
                      Kho ký ức chưa có ảnh nào
                    </p>
                    <p className="mt-1 text-[12px] text-[#65463B]">
                      Chuyển sang tab Tải từ máy hoặc tạo sổ trống để trang trí trước.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSourceTab("upload")}
                      className="mt-3 rounded-xl border border-[#EAE2D9] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#A9472F] hover:border-[#A9472F] cursor-pointer"
                    >
                      Tải ảnh từ máy ngay
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-0.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={toggleSelectAllArchive}
                          className="whitespace-nowrap rounded-lg border border-[#EAE2D9] bg-white px-2.5 py-1 text-[11px] font-medium text-[#65463B] transition hover:border-[#A9472F] hover:text-[#A9472F] cursor-pointer"
                        >
                          {allArchiveSelected
                            ? "Bỏ chọn tất cả"
                            : `Chọn tất cả (${archivePhotos.length})`}
                        </button>
                        {selectedArchiveIds.length > 0 && !allArchiveSelected && (
                          <button
                            type="button"
                            onClick={() => setSelectedArchiveIds([])}
                            className="whitespace-nowrap text-[11px] text-[#94877F] transition hover:text-[#A9472F] cursor-pointer"
                          >
                            Bỏ chọn
                          </button>
                        )}
                      </div>
                      <span className="text-[10.5px] text-[#94877F]">
                        Rê chuột vào ảnh → bấm <strong className="font-medium text-[#65463B]">Đặt bìa</strong> để chọn bìa riêng
                      </span>
                    </div>

                    <div className="max-h-[210px] overflow-y-auto pr-1">
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                        {archivePhotos.map((photo) => {
                          const checked = selectedArchiveIds.includes(photo.id);
                          const orderIdx = selectedArchiveIds.indexOf(photo.id);
                          const isCover = activeCoverArchiveId === photo.id;
                          return (
                            <div
                              key={photo.id}
                              className={`group relative w-full aspect-square overflow-hidden rounded-xl border transition ${
                                checked
                                  ? "border-[#A9472F] ring-2 ring-[#A9472F]/80"
                                  : isCover
                                  ? "border-[#A9472F]/70 ring-1 ring-[#A9472F]/50"
                                  : "border-[#EAE2D9] hover:border-[#A9472F]/50"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => toggleArchivePhoto(photo.id)}
                                className="absolute inset-0 block h-full w-full cursor-pointer"
                              >
                                <img
                                  src={photo.imageUrl}
                                  alt={photo.caption || "Ký ức"}
                                  loading="lazy"
                                  className="absolute inset-0 h-full w-full object-cover"
                                />
                                <span
                                  className={`absolute right-1.5 top-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold transition ${
                                    checked
                                      ? "bg-[#A9472F] text-white shadow-xs"
                                      : "border border-white/80 bg-black/30 text-transparent group-hover:bg-black/50"
                                  }`}
                                >
                                  {checked ? orderIdx + 1 : <Check className="h-3 w-3" />}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  setCustomCover({
                                    kind: "archive",
                                    id: photo.id,
                                    url: photo.imageUrl,
                                  })
                                }
                                title="Chọn ảnh này làm bìa sổ"
                                className={`absolute bottom-1.5 left-1.5 z-10 inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[9.5px] font-semibold shadow-xs transition cursor-pointer ${
                                  isCover
                                    ? "bg-[#A9472F] text-white opacity-100"
                                    : "bg-black/60 text-white opacity-0 hover:bg-[#A9472F] group-hover:opacity-100"
                                }`}
                              >
                                <Star className={`h-2.5 w-2.5 ${isCover ? "fill-white" : ""}`} />
                                <span>{isCover ? "Bìa" : "Đặt bìa"}</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingOver(true);
                  }}
                  onDragLeave={() => setIsDraggingOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingOver(false);
                    if (e.dataTransfer.files?.length) {
                      void handleFilesSelected(e.dataTransfer.files);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-7 text-center transition ${
                    isDraggingOver
                      ? "border-[#A9472F] bg-[#F6EAE4]/60"
                      : "border-[#EAE2D9] bg-[#FAF8F5]/60 hover:border-[#A9472F]/60 hover:bg-[#FAF8F5]"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EAE4] text-[#A9472F]">
                    {processingFiles ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <UploadCloud className="h-5 w-5" />
                    )}
                  </div>
                  <p className="mt-2.5 text-[13px] font-semibold text-[#1B1C1A]">
                    Kéo thả ảnh, GIF hoặc video ngắn vào đây
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[#94877F]">
                    Tự động giữ ngày chụp, tọa độ GPS và tối ưu dung lượng
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,video/mp4,video/quicktime"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.length) {
                        void handleFilesSelected(e.target.files);
                        e.target.value = "";
                      }
                    }}
                  />
                </div>

                {stagedPhotos.length > 0 && (
                  <div className="max-h-[160px] overflow-y-auto pr-1">
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                      {stagedPhotos.map((item) => {
                        const isCover = activeCoverStagedId === item.id;
                        return (
                          <div
                            key={item.id}
                            className="group relative w-full aspect-square overflow-hidden rounded-xl border border-[#EAE2D9] bg-[#FAF8F5]"
                          >
                            <img
                              src={item.previewUrl}
                              alt={item.fileName}
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeStaged(item.id)}
                              aria-label="Xóa ảnh"
                              className="absolute right-1 top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setCustomCover({
                                  kind: "staged",
                                  id: item.id,
                                  url: item.previewUrl,
                                })
                              }
                              title="Chọn ảnh này làm bìa sổ"
                              className={`absolute bottom-1.5 left-1.5 z-10 inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[9.5px] font-semibold shadow-xs transition cursor-pointer ${
                                isCover
                                  ? "bg-[#A9472F] text-white opacity-100"
                                  : "bg-black/60 text-white opacity-0 hover:bg-[#A9472F] group-hover:opacity-100"
                              }`}
                            >
                              <Star className={`h-2.5 w-2.5 ${isCover ? "fill-white" : ""}`} />
                              <span>{isCover ? "Bìa" : "Đặt bìa"}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE2D9] bg-[#FAF8F5]/90 px-6 py-3.5">
        <div className="text-[12px] text-[#65463B]">
          {status ? (
            <span className="inline-flex items-center gap-1.5 text-[#A9472F]">
              {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {status}
            </span>
          ) : totalSelectedCount === 0 ? (
            <span>Bạn có thể tạo sổ trống trước rồi thêm ảnh sau.</span>
          ) : (
            <span>
              {customCover
                ? "Đã chọn ảnh bìa riêng — bạn vẫn có thể đổi lại bất cứ lúc nào."
                : 'Bấm vào bìa sổ hoặc nút "Đặt bìa" trên ảnh để chọn bìa riêng.'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mode === "modal" && onClose && (
            <button
              type="button"
              disabled={loading}
              onClick={onClose}
              className="rounded-xl border border-[#EAE2D9] bg-white px-4 py-2 text-[12.5px] font-medium text-[#65463B] hover:text-[#1B1C1A] cursor-pointer"
            >
              Hủy
            </button>
          )}
          <button
            type="submit"
            disabled={loading || processingFiles || !title.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A9472F] px-5 py-2 text-[13px] font-medium text-white shadow-xs transition hover:bg-[#8E3924] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>
              {totalSelectedCount > 0
                ? `Tạo Wrapbook (${totalSelectedCount} ảnh)`
                : "Tạo sổ trống & mở ngay"}
            </span>
          </button>
        </div>
      </div>
    </form>
  );

  if (mode === "inline") {
    return (
      <div className="overflow-hidden rounded-[24px] border border-[#EAE2D9] bg-white shadow-sm">
        {formContent}
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={() => !loading && onClose?.()}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-[26px] border border-[#EAE2D9] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {formContent}
      </div>
    </div>
  );
}