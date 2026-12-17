"use client";

import { useState } from "react";
import {
  X,
  Plus,
  Copy,
  Trash2,
  GripVertical,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";
import type { OpenPhotoItem, WrapbookPage } from "@/lib/open-scrapbook-types";

export function PageStoryboardModal({
  open,
  pages,
  activePageId,
  photoMap,
  accentHex,
  canEdit,
  onSelectPage,
  onReorderPages,
  onDuplicatePage,
  onDeletePage,
  onAddPage,
  onClose,
}: {
  open: boolean;
  pages: WrapbookPage[];
  activePageId: string;
  photoMap: Map<string, OpenPhotoItem>;
  accentHex: string;
  canEdit: boolean;
  onSelectPage: (pageId: string) => void;
  onReorderPages: (fromIdx: number, toIdx: number) => void;
  onDuplicatePage: (index: number) => void;
  onDeletePage: (index: number) => void;
  onAddPage: () => void;
  onClose: () => void;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[700] flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-[960px] flex-col overflow-hidden rounded-3xl border border-black/10 bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#EAE2D9] bg-white px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span
              style={{ backgroundColor: `${accentHex}18`, color: accentHex }}
              className="flex h-8 w-8 items-center justify-center rounded-xl"
            >
              <LayoutGrid className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-headline text-[16px] font-bold text-[#1B1C1A]">
                Tổng quan cuốn sổ ({pages.length} trang)
              </h3>
              <p className="text-[11.5px] text-[#6D5D53]">
                {canEdit
                  ? "Kéo thả thẻ trang để đổi thứ tự, hoặc bấm vào trang để mở ngay."
                  : "Chọn bất kỳ trang nào để nhảy tới nhanh."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {canEdit && (
              <button
                type="button"
                onClick={onAddPage}
                style={{ backgroundColor: accentHex }}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-xs transition hover:opacity-90 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Thêm trang</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-1.5 text-[#56423D] transition hover:bg-black/5 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Grid of page cards */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
            {pages.map((pg, idx) => {
              const isAct = pg.id === activePageId;
              const isOver = overIndex === idx && dragIndex !== null && dragIndex !== idx;
              const pagePhotos = (pg.photoIds || [])
                .map((id) => photoMap.get(id))
                .filter((p): p is OpenPhotoItem => Boolean(p));

              return (
                <div
                  key={pg.id}
                  draggable={canEdit}
                  onDragStart={() => setDragIndex(idx)}
                  onDragOver={(e) => {
                    if (!canEdit) return;
                    e.preventDefault();
                    if (overIndex !== idx) setOverIndex(idx);
                  }}
                  onDragLeave={() => {
                    if (overIndex === idx) setOverIndex(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (canEdit && dragIndex !== null && dragIndex !== idx) {
                      onReorderPages(dragIndex, idx);
                    }
                    setDragIndex(null);
                    setOverIndex(null);
                  }}
                  onDragEnd={() => {
                    setDragIndex(null);
                    setOverIndex(null);
                  }}
                  style={
                    isAct
                      ? { borderColor: accentHex, boxShadow: `0 0 0 2px ${accentHex}33` }
                      : isOver
                      ? { borderColor: accentHex }
                      : undefined
                  }
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition ${
                    isAct
                      ? ""
                      : isOver
                      ? "scale-[1.02] border-dashed"
                      : "border-[#EAE2D9] hover:border-black/25"
                  } ${dragIndex === idx ? "opacity-45" : ""}`}
                >
                  {/* Top bar of card */}
                  <div className="flex items-center justify-between border-b border-black/5 bg-[#FAF8F5]/80 px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1 font-mono-meta text-[10.5px] font-semibold text-[#56423D]">
                      {canEdit && (
                        <GripVertical className="h-3 w-3 cursor-grab text-[#94877F]" />
                      )}
                      Trang {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono-meta text-[9.5px] text-[#94877F]">
                      {pagePhotos.length} ảnh
                    </span>
                  </div>

                  {/* Preview thumbnail area */}
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPage(pg.id);
                      onClose();
                    }}
                    style={{ backgroundColor: pg.paperBg || "#FAF8F5" }}
                    className="relative aspect-[4/5] w-full overflow-hidden p-2.5 text-left transition hover:brightness-[0.98] cursor-pointer"
                  >
                    {pagePhotos.length === 0 ? (
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-dashed border-black/15 text-[11px] text-[#94877F]">
                        <span>Trang trống</span>
                      </div>
                    ) : pagePhotos.length === 1 ? (
                      <div className="h-full w-full overflow-hidden rounded-lg">
                        <img
                          src={pagePhotos[0].imageUrl}
                          alt={pg.title || "Trang"}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className={`grid h-full w-full gap-1 overflow-hidden rounded-lg ${
                          pagePhotos.length === 2
                            ? "grid-cols-2"
                            : pagePhotos.length === 3
                            ? "grid-cols-2 grid-rows-2"
                            : "grid-cols-2 grid-rows-2"
                        }`}
                      >
                        {pagePhotos.slice(0, 4).map((ph, pIdx) => (
                          <div
                            key={`${ph.photoId}-${pIdx}`}
                            className={`relative overflow-hidden rounded-sm ${
                              pagePhotos.length === 3 && pIdx === 0 ? "col-span-2" : ""
                            }`}
                          >
                            <img
                              src={ph.imageUrl}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                            {pIdx === 3 && pagePhotos.length > 4 && (
                              <span className="absolute inset-0 flex items-center justify-center bg-black/50 font-mono-meta text-[11px] font-bold text-white">
                                +{pagePhotos.length - 4}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </button>

                  {/* Footer actions */}
                  <div className="flex items-center justify-between gap-1 border-t border-black/5 px-2.5 py-1.5">
                    <span className="truncate text-[10.5px] font-medium text-[#1B1C1A]">
                      {pg.title || `Trang ${String(idx + 1).padStart(2, "0")}`}
                    </span>
                    {canEdit && (
                      <div className="flex shrink-0 items-center gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => onReorderPages(idx, idx - 1)}
                          title="Đưa lên trước"
                          className="rounded-md p-1 text-[#6D5D53] hover:bg-black/5 disabled:opacity-25 cursor-pointer"
                        >
                          <ArrowLeft className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === pages.length - 1}
                          onClick={() => onReorderPages(idx, idx + 1)}
                          title="Đưa ra sau"
                          className="rounded-md p-1 text-[#6D5D53] hover:bg-black/5 disabled:opacity-25 cursor-pointer"
                        >
                          <ArrowRight className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDuplicatePage(idx)}
                          title="Nhân bản trang"
                          className="rounded-md p-1 text-[#6D5D53] hover:bg-black/5 cursor-pointer"
                        >
                          <Copy className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          disabled={pages.length <= 1}
                          onClick={() => onDeletePage(idx)}
                          title="Xóa trang"
                          className="rounded-md p-1 text-[#6D5D53] hover:bg-[#FFDAD6]/50 hover:text-[#BA1A1A] disabled:opacity-25 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
