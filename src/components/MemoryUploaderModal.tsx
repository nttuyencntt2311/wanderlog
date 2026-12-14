"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  UploadCloud,
  Heart,
  Loader2,
  Trash2,
  Hash,
  MapPin,
  Calendar,
  FolderPlus,
  Users,
  Lock,
  Globe,
  Check,
  Sparkles,
} from "lucide-react";
import {
  processPhotoBeforeUpload,
  type ProcessedPhoto,
} from "@/lib/image-processor";
import { normalizeTagName } from "@/lib/memory-categories";

export interface UploaderCategoryOption {
  id: string;
  name: string;
  color: string;
  subcategories: { id: string; name: string }[];
}

export interface UploaderCollectionOption {
  id: string;
  name: string;
}

export interface UploaderTripOption {
  id: string;
  title: string;
}

interface StagedMemory {
  id: string;
  fileName: string;
  previewUrl: string;
  processed: ProcessedPhoto;
  caption: string;
}

interface MemoryUploaderModalProps {
  open: boolean;
  onClose: () => void;
  onUploaded: () => void;
  categories: UploaderCategoryOption[];
  collections: UploaderCollectionOption[];
  trips: UploaderTripOption[];
  initialCategoryId?: string | null;
  initialFiles?: File[];
  onConsumedInitialFiles?: () => void;
}

export function MemoryUploaderModal({
  open,
  onClose,
  onUploaded,
  categories,
  collections,
  trips,
  initialCategoryId,
  initialFiles,
  onConsumedInitialFiles,
}: MemoryUploaderModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [staged, setStaged] = useState<StagedMemory[]>([]);
  const [processing, setProcessing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [primaryCategoryId, setPrimaryCategoryId] = useState<string | null>(null);
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [peopleInput, setPeopleInput] = useState("");
  const [peopleTags, setPeopleTags] = useState<string[]>([]);
  const [provinceName, setProvinceName] = useState("");
  const [takenDate, setTakenDate] = useState("");
  const [selectedCollectionIds, setSelectedCollectionIds] = useState<string[]>([]);
  const [selectedTripId, setSelectedTripId] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [visibility, setVisibility] = useState<"PRIVATE" | "FRIENDS" | "PUBLIC">("PRIVATE");

  const handleFilesRef = useRef<(files: FileList | File[]) => Promise<void>>(async () => {});

  useEffect(() => {
    if (open && initialCategoryId) {
      setSelectedCategoryIds((prev) =>
        prev.includes(initialCategoryId) ? prev : [initialCategoryId, ...prev]
      );
      setPrimaryCategoryId((prev) => prev || initialCategoryId);
    }
  }, [open, initialCategoryId]);

  useEffect(() => {
    if (open && initialFiles && initialFiles.length > 0) {
      const filesToProcess = [...initialFiles];
      onConsumedInitialFiles?.();
      void handleFilesRef.current(filesToProcess);
    }
  }, [open, initialFiles, onConsumedInitialFiles]);

  if (!open) return null;

  const handleFiles = async (files: FileList | File[]) => {
    const arr = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (arr.length === 0) return;
    setProcessing(true);
    setError(null);
    setStatus(`Đang tối ưu & đọc metadata cho ${arr.length} ảnh...`);

    const next: StagedMemory[] = [];
    for (let i = 0; i < arr.length; i++) {
      try {
        const processed = await processPhotoBeforeUpload(arr[i]);
        next.push({
          id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
          fileName: arr[i].name,
          previewUrl: URL.createObjectURL(processed.uploadFile),
          processed,
          caption: "",
        });
      } catch {
        // skip unreadable image
      }
    }
    setStaged((prev) => [...prev, ...next]);
    setProcessing(false);
    setStatus("");
  };
  handleFilesRef.current = handleFiles;

  const toggleCategory = (catId: string) => {
    setSelectedCategoryIds((prev) => {
      if (prev.includes(catId)) {
        const remaining = prev.filter((id) => id !== catId);
        if (primaryCategoryId === catId) {
          setPrimaryCategoryId(remaining[0] || null);
        }
        return remaining;
      }
      if (!primaryCategoryId) setPrimaryCategoryId(catId);
      return [...prev, catId];
    });
  };

  const toggleSubcategory = (subId: string) => {
    setSelectedSubcategoryIds((prev) =>
      prev.includes(subId) ? prev.filter((id) => id !== subId) : [...prev, subId]
    );
  };

  const addTag = () => {
    const clean = normalizeTagName(tagInput);
    if (!clean) return;
    setTags((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
    setTagInput("");
  };

  const addPerson = () => {
    const clean = peopleInput.trim();
    if (!clean) return;
    setPeopleTags((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
    setPeopleInput("");
  };

  const visibleSubcategories = categories
    .filter((c) => selectedCategoryIds.includes(c.id))
    .flatMap((c) => c.subcategories.map((s) => ({ ...s, catName: c.name })));

  const handleSubmit = async () => {
    if (staged.length === 0) {
      setError("Hãy chọn ít nhất 1 bức ảnh để lưu vào Kho ký ức.");
      return;
    }

    setUploading(true);
    setError(null);

    try {
      setStatus("Đang xin chữ ký tải ảnh...");
      const signRes = await fetch("/api/cloudinary/sign", { method: "POST" });
      if (!signRes.ok) throw new Error("Không thể kết nối kho lưu trữ ảnh.");
      const sign = await signRes.json();

      const uploadedPayloads = [];
      for (let i = 0; i < staged.length; i++) {
        const item = staged[i];
        setStatus(`Đang tải ảnh ${i + 1}/${staged.length}...`);
        const fd = new FormData();
        fd.append("file", item.processed.uploadFile, item.fileName);
        fd.append("api_key", sign.apiKey);
        fd.append("timestamp", String(sign.timestamp));
        fd.append("folder", sign.folder);
        fd.append("signature", sign.signature);

        const cloudRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sign.cloudName}/${item.processed.resourceType}/upload`,
          { method: "POST", body: fd }
        );
        if (!cloudRes.ok) throw new Error(`Tải ảnh ${item.fileName} thất bại.`);
        const cloudData = await cloudRes.json();

        const effectiveTakenAt = takenDate
          ? new Date(takenDate).toISOString()
          : item.processed.takenAt || null;

        uploadedPayloads.push({
          imageUrl: cloudData.secure_url,
          publicId: cloudData.public_id,
          blurhash: item.processed.blurhash || null,
          lat: item.processed.lat ?? null,
          lng: item.processed.lng ?? null,
          takenAt: effectiveTakenAt,
          provinceName: provinceName.trim() || null,
          caption: item.caption.trim() || null,
          visibility,
          isFavorite,
          peopleTags,
          categoryIds: selectedCategoryIds,
          primaryCategoryId,
          subcategoryIds: selectedSubcategoryIds,
          tags,
          collectionIds: selectedCollectionIds,
        });
      }

      setStatus("Đang lưu ký ức và phân loại...");
      const saveRes = await fetch("/api/memories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tripId: selectedTripId || null,
          photos: uploadedPayloads,
        }),
      });
      if (!saveRes.ok) {
        const errBody = await saveRes.json().catch(() => ({}));
        throw new Error(errBody.error || "Lưu ký ức thất bại.");
      }

      // Clean object URLs and reset
      staged.forEach((s) => URL.revokeObjectURL(s.previewUrl));
      setStaged([]);
      setStatus("");
      onUploaded();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Đã có lỗi xảy ra khi tải ảnh.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[650] flex items-center justify-center bg-black/55 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-[760px] flex-col overflow-hidden rounded-3xl border border-[#EAE2D9]/70 bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE2D9]/55 bg-white px-5 py-4">
          <div>
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#A9472F]">
              PERSONAL MEMORY ARCHIVE
            </p>
            <h2 className="font-headline text-[21px] font-semibold italic text-[#1B1C1A]">
              Lưu khoảnh khắc mới
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#56423D] hover:bg-black/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Dropzone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#EAE2D9] bg-white px-4 py-7 text-center transition hover:border-[#A9472F] hover:bg-[#FAF6F2]"
          >
            <UploadCloud className="h-7 w-7 text-[#A9472F]" />
            <p className="mt-2 text-[13.5px] font-medium text-[#1B1C1A]">
              Chọn 1 hoặc nhiều ảnh từ thiết bị
            </p>
            <p className="mt-0.5 text-[11.5px] text-[#6D5D53]">
              Ảnh thú cưng, cà phê, hẹn hò, gia đình, góc phòng hay du lịch — không cần tạo chuyến đi
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) handleFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>

          {/* Staged Photos Grid */}
          {staged.length > 0 && (
            <div className="space-y-2.5">
              <div className="font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                Ảnh đã chọn ({staged.length})
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {staged.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 rounded-2xl border border-[#EAE2D9]/60 bg-white p-2.5"
                  >
                    <img
                      src={item.previewUrl}
                      alt={item.fileName}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] font-medium text-[#56423D]">
                          {item.fileName}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            URL.revokeObjectURL(item.previewUrl);
                            setStaged((prev) => prev.filter((x) => x.id !== item.id));
                          }}
                          className="text-[#BA1A1A] hover:opacity-75 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={item.caption}
                        onChange={(e) =>
                          setStaged((prev) =>
                            prev.map((x) =>
                              x.id === item.id ? { ...x, caption: e.target.value } : x
                            )
                          )
                        }
                        placeholder="Viết vài dòng mô tả khoảnh khắc..."
                        className="w-full rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1 text-[12px] text-[#1B1C1A] focus:border-[#A9472F] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Layer 1: Main Categories (Multi-select + Primary) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                Lớp 1 · Chủ đề (chọn được nhiều chủ đề)
              </span>
              {primaryCategoryId && (
                <span className="text-[10.5px] text-[#A9472F]">
                  ★ Chủ đề chính: {categories.find((c) => c.id === primaryCategoryId)?.name}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => {
                const selected = selectedCategoryIds.includes(cat.id);
                const isPrimary = primaryCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    onDoubleClick={() => {
                      if (selected) setPrimaryCategoryId(cat.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                      selected
                        ? "border-transparent text-white shadow-xs"
                        : "border-[#EAE2D9]/80 bg-white text-[#1B1C1A] hover:border-[#A9472F]/50"
                    }`}
                    style={selected ? { backgroundColor: cat.color } : undefined}
                  >
                    {selected && <Check className="h-3 w-3" />}
                    <span>{cat.name}</span>
                    {isPrimary && <Sparkles className="h-3 w-3 opacity-90" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layer 2: Subcategories */}
          {visibleSubcategories.length > 0 && (
            <div className="space-y-2">
              <span className="block font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                Lớp 2 · Danh mục con
              </span>
              <div className="flex flex-wrap gap-1.5">
                {visibleSubcategories.map((sub) => {
                  const active = selectedSubcategoryIds.includes(sub.id);
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => toggleSubcategory(sub.id)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                        active
                          ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                          : "border-[#EAE2D9]/70 bg-white text-[#56423D] hover:border-[#1B1C1A]/40"
                      }`}
                    >
                      {sub.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Layer 3: Tags + People */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                <Hash className="h-3 w-3" /> Lớp 3 · Thẻ #tag
              </label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="vd: cutecat, weekend..."
                  className="flex-1 rounded-xl border border-[#EAE2D9]/80 bg-white px-3 py-1.5 text-[12px] focus:border-[#A9472F] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="rounded-xl bg-[#1B1C1A] px-3 py-1.5 text-[11.5px] font-medium text-white cursor-pointer"
                >
                  Thêm
                </button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 rounded-full bg-[#EFEEEB] px-2.5 py-0.5 text-[11px] font-medium text-[#56423D]"
                    >
                      #{t}
                      <button
                        type="button"
                        onClick={() => setTags((prev) => prev.filter((x) => x !== t))}
                        className="hover:text-[#BA1A1A] cursor-pointer"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                <Users className="h-3 w-3" /> Người xuất hiện (tùy chọn)
              </label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={peopleInput}
                  onChange={(e) => setPeopleInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addPerson();
                    }
                  }}
                  placeholder="vd: Mèo Mun, Minh, Mẹ..."
                  className="flex-1 rounded-xl border border-[#EAE2D9]/80 bg-white px-3 py-1.5 text-[12px] focus:border-[#A9472F] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addPerson}
                  className="rounded-xl bg-[#1B1C1A] px-3 py-1.5 text-[11.5px] font-medium text-white cursor-pointer"
                >
                  Thêm
                </button>
              </div>
              {peopleTags.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {peopleTags.map((p) => (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1 rounded-full bg-[#FADCD5]/65 px-2.5 py-0.5 text-[11px] font-medium text-[#A9472F]"
                    >
                      {p}
                      <button
                        type="button"
                        onClick={() => setPeopleTags((prev) => prev.filter((x) => x !== p))}
                        className="hover:text-[#BA1A1A] cursor-pointer"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Date, Place, Collection, Optional Trip */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-[11.5px] font-medium text-[#56423D]">
              <span className="flex items-center gap-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                <Calendar className="h-3 w-3" /> Ngày chụp (tùy chọn)
              </span>
              <input
                type="date"
                value={takenDate}
                onChange={(e) => setTakenDate(e.target.value)}
                className="w-full rounded-xl border border-[#EAE2D9]/80 bg-white px-3 py-1.5 text-[12.5px] text-[#1B1C1A]"
              />
            </label>
            <label className="space-y-1 text-[11.5px] font-medium text-[#56423D]">
              <span className="flex items-center gap-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                <MapPin className="h-3 w-3" /> Địa điểm (tùy chọn)
              </span>
              <input
                type="text"
                value={provinceName}
                onChange={(e) => setProvinceName(e.target.value)}
                placeholder="vd: Cần Thơ, Quán quen, Ở nhà..."
                className="w-full rounded-xl border border-[#EAE2D9]/80 bg-white px-3 py-1.5 text-[12.5px] text-[#1B1C1A]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {trips.length > 0 && (
              <label className="space-y-1 text-[11.5px] font-medium text-[#56423D]">
                <span className="flex items-center gap-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                  <FolderPlus className="h-3 w-3" /> Liên kết cuốn sổ (không bắt buộc)
                </span>
                <select
                  value={selectedTripId}
                  onChange={(e) => setSelectedTripId(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE2D9]/80 bg-white px-3 py-1.5 text-[12.5px] text-[#1B1C1A]"
                >
                  <option value="">Lưu độc lập trong Kho ký ức</option>
                  {trips.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {collections.length > 0 && (
              <div className="space-y-1">
                <span className="block font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                  Thêm vào Bộ sưu tập
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {collections.map((col) => {
                    const active = selectedCollectionIds.includes(col.id);
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() =>
                          setSelectedCollectionIds((prev) =>
                            prev.includes(col.id)
                              ? prev.filter((id) => id !== col.id)
                              : [...prev, col.id]
                          )
                        }
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                          active
                            ? "border-[#A9472F] bg-[#A9472F] text-white"
                            : "border-[#EAE2D9]/80 bg-white text-[#56423D]"
                        }`}
                      >
                        {col.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Privacy + Favorite */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EAE2D9]/60 bg-white px-3.5 py-2.5">
            <div className="inline-flex items-center gap-1">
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
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                    visibility === id
                      ? "bg-[#1B1C1A] text-white"
                      : "text-[#56423D] hover:bg-[#F3EFE9]"
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsFavorite((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium cursor-pointer ${
                isFavorite
                  ? "border-[#B84A62] bg-[#FDF2F4] text-[#B84A62]"
                  : "border-[#EAE2D9]/70 bg-[#FAF8F5] text-[#56423D]"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isFavorite ? "fill-current" : ""}`} />
              <span>Yêu thích</span>
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-[#BA1A1A]/30 bg-[#FFDAD6]/45 px-3.5 py-2 text-[12px] text-[#93000A]">
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#EAE2D9]/55 bg-white px-5 py-3.5">
          <span className="text-[11.5px] text-[#6D5D53]">
            {status || `${staged.length} ảnh sẵn sàng lưu`}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={uploading}
              className="rounded-full border border-[#EAE2D9] px-4 py-2 text-[12px] font-medium text-[#56423D] hover:bg-[#F5F3F0] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={uploading || processing || staged.length === 0}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#A9472F] px-5 py-2 text-[12px] font-semibold text-white transition hover:bg-[#82301C] disabled:opacity-50 cursor-pointer"
            >
              {(uploading || processing) && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{uploading ? "Đang lưu..." : "Lưu vào Kho ký ức"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
