"use client";

import { useMemo, useState } from "react";
import { Check, Search, Sparkles, X } from "lucide-react";
import {
  ALL_WRAPBOOK_TEMPLATES,
  TEMPLATES_BY_THEME,
  WRAPBOOK_THEMES,
  type WrapbookTemplateEntry,
  type WrapbookThemeId,
} from "./registry";

interface TemplateGalleryPopoverProps {
  activeTemplateId: string;
  bookAccentHex: string;
  templateScope: "book" | "page";
  onChangeScope: (scope: "book" | "page") => void;
  onSelectTemplate: (entry: WrapbookTemplateEntry, scope: "book" | "page") => void;
  onClose: () => void;
}

function TemplateMiniThumb({ item }: { item: WrapbookTemplateEntry }) {
  const engine = item.baseEngine;

  return (
    <div
      className="relative flex h-24 w-full flex-col justify-between overflow-hidden border-b border-black/8 p-2.5"
      style={{ backgroundColor: item.paper }}
    >
      {item.mode === "blueprint" ? (
        /* Auto-generated live preview for any new Blueprint template */
        <div
          className="absolute inset-0 flex flex-col justify-between p-2.5"
          style={{
            backgroundColor: item.paper,
            backgroundImage:
              item.grain === "dots"
                ? `radial-gradient(${item.accent}33 1px, transparent 1px)`
                : item.grain === "grid"
                ? `linear-gradient(${item.accent}1f 1px, transparent 1px), linear-gradient(90deg, ${item.accent}1f 1px, transparent 1px)`
                : undefined,
            backgroundSize: item.grain === "grid" ? "10px 10px" : "8px 8px",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-mono-meta text-[6.5px] font-bold uppercase tracking-wider"
              style={{ color: item.accent }}
            >
              {item.theme} · {item.num}
            </span>
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: item.accent }}
            />
          </div>
          <div className="grid grid-cols-12 items-center gap-1.5">
            <div className="col-span-5 space-y-1">
              <div
                className="h-2 w-full rounded-[2px] opacity-80"
                style={{ backgroundColor: item.accent }}
              />
              <div className="h-1 w-4/5 rounded-[1px] bg-black/25" />
              <div className="h-1 w-3/5 rounded-[1px] bg-black/15" />
            </div>
            <div
              className="col-span-7 h-11 rounded-[4px] border-2 border-white shadow-xs"
              style={{
                background: `linear-gradient(135deg, ${item.accent}55, ${item.accent}bb)`,
              }}
            />
          </div>
        </div>
      ) : (
        /* Preserved 10 bespoke handcrafted Travel template thumbnails */
        <>
          {engine === "editorial" && (
            <>
              <div className="flex items-center justify-between font-mono-meta text-[7px] text-[#8A726C]">
                <span>KINFOLK · 01</span>
                <span className="h-1.5 w-4 rounded-full bg-[#9D3D26]/70" />
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-5 space-y-1">
                  <div className="h-2 w-full rounded-[1px] bg-[#1B1C1A]/80" />
                  <div className="h-1 w-4/5 rounded-[1px] bg-[#1B1C1A]/30" />
                  <div className="h-1 w-3/5 rounded-[1px] bg-[#1B1C1A]/20" />
                </div>
                <div className="col-span-7 h-12 rounded-[2px] bg-gradient-to-br from-[#D8C5B4] to-[#8C705B]" />
              </div>
            </>
          )}
          {engine === "polaroid" && (
            <div className="wb-pat-dots absolute inset-0 flex items-center justify-center gap-2 p-2.5">
              <div className="h-14 w-12 -rotate-6 rounded-[1px] border border-black/5 bg-white p-1 shadow-sm">
                <div className="h-8 w-full bg-gradient-to-br from-[#D99B82] to-[#8C5B48]" />
                <div className="mx-auto mt-1 h-1 w-7 rounded bg-[#B34D34]/40" />
              </div>
              <div className="h-14 w-12 rotate-6 rounded-[1px] border border-black/5 bg-white p-1 shadow-sm">
                <div className="h-8 w-full bg-gradient-to-br from-[#9BB592] to-[#5B7553]" />
                <div className="mx-auto mt-1 h-1 w-6 rounded bg-[#4C6544]/40" />
              </div>
            </div>
          )}
          {engine === "airmail" && (
            <div className="wb-airmail-classic absolute inset-0 p-1.5">
              <div className="flex h-full w-full flex-col justify-between rounded-[2px] bg-[#FFF6D6] p-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-[7px] font-bold text-[#9D3D26]">
                    SGN → DLI
                  </span>
                  <span className="h-4 w-4 rounded-full border border-dashed border-[#355B9F]" />
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <div className="h-7 rounded-[1px] border border-white bg-gradient-to-br from-[#7FA686] to-[#4C6544] shadow-xs" />
                  <div className="space-y-1 pt-1">
                    <div className="h-[2px] w-full bg-[#8A726C]/40" />
                    <div className="h-[2px] w-4/5 bg-[#8A726C]/40" />
                    <div className="h-[2px] w-3/5 bg-[#9D3D26]/60" />
                  </div>
                </div>
              </div>
            </div>
          )}
          {engine === "film35mm" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#141311] p-2">
              <div className="flex items-center justify-between gap-1">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-2 rounded-[1px] bg-[#3B3630]" />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-0.5">
                <div className="h-9 rounded-[1px] border border-white/15 bg-gradient-to-br from-[#B57B42] to-[#523118]" />
                <div className="h-9 rounded-[1px] border border-[#E35345] bg-gradient-to-br from-[#5D6B59] to-[#262E24] ring-1 ring-[#E35345]/60" />
              </div>
              <div className="flex items-center justify-between font-mono-meta text-[6.5px] text-[#D79647]">
                <span>35MM · 12 LAYOUTS</span>
                <span>PORTRA 400</span>
              </div>
            </div>
          )}
          {engine === "gpsmap" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-[#EEF3EA] p-2">
              <svg
                viewBox="0 0 120 68"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <path
                  d="M 14 54 C 38 18, 72 52, 104 16"
                  stroke="#B44B32"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <circle cx="14" cy="54" r="3.5" fill="#B44B32" />
                <circle cx="60" cy="36" r="3.5" fill="#4C6544" />
                <circle cx="104" cy="16" r="3.5" fill="#355B9F" />
              </svg>
              <div className="relative z-10 flex items-center justify-between font-mono-meta text-[6.5px] font-bold text-[#4C6544]">
                <span>GPS ATLAS</span>
                <span>10 MAPS</span>
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <span className="h-5 w-7 rounded-[2px] border border-white bg-[#9BB592] shadow-xs" />
                <span className="h-5 w-7 rounded-[2px] border border-white bg-[#D99B82] shadow-xs" />
              </div>
            </div>
          )}
          {engine === "cafereceipt" && (
            <div className="absolute inset-0 flex items-center justify-between gap-1.5 bg-[#EADBC8] p-2">
              <div className="flex h-full w-1/2 flex-col justify-between rounded-[2px] bg-[#FCFBF7] p-1 font-mono-meta text-[5.5px] text-[#27221E] shadow-xs">
                <span className="text-center font-bold text-[#9D3D26]">POS #06</span>
                <span className="border-t border-dashed border-[#8E7B6B] pt-0.5 text-center">
                  165.000đ
                </span>
              </div>
              <div className="flex h-full w-1/2 flex-col justify-between">
                <span className="h-6 w-full rounded-[2px] border border-white bg-[#B57B54] shadow-xs" />
                <span className="h-4 w-full rounded-[2px] border border-[#E4D4A7] bg-[#FFF6D6]" />
              </div>
            </div>
          )}
          {engine === "swissjp" && (
            <div className="absolute inset-0 grid grid-cols-2 bg-[#FAF8F4]">
              <div className="flex flex-col justify-between bg-[#1C1B1A] p-1.5 font-mono-meta text-[5.5px] text-white">
                <span>07</span>
                <span className="flex h-3 w-3 items-center justify-center border border-white/70 text-[6px]">
                  静
                </span>
              </div>
              <div className="flex flex-col justify-between p-1.5">
                <div className="h-1 w-8 bg-[#1B1C1A]/80" />
                <div className="flex items-end gap-1">
                  <span className="h-6 w-7 bg-[#D6D2C9]" />
                  <span className="flex h-4 w-4 items-center justify-center border border-[#B53B27] text-[6px] text-[#B53B27]">
                    光
                  </span>
                </div>
              </div>
            </div>
          )}
          {engine === "pantone" && (
            <div className="absolute inset-0 grid grid-cols-3 gap-1 bg-[#FAF8F5] p-1.5">
              <div className="flex flex-col justify-between border border-black/10 bg-white p-0.5">
                <span className="flex-1 bg-[#9D3D26]" />
                <span className="mt-0.5 font-mono-meta text-[4.5px] text-[#2A2725]">#9D3D26</span>
              </div>
              <div className="flex flex-col justify-between border border-black/10 bg-white p-0.5">
                <span className="flex-1 bg-[#4C6544]" />
                <span className="mt-0.5 font-mono-meta text-[4.5px] text-[#2A2725]">#4C6544</span>
              </div>
              <div className="flex flex-col justify-between border border-black/10 bg-white p-0.5">
                <span className="flex-1 bg-[#32589C]" />
                <span className="mt-0.5 font-mono-meta text-[4.5px] text-[#2A2725]">#32589C</span>
              </div>
            </div>
          )}
          {engine === "hobonichi" && (
            <div
              className="absolute inset-0 flex flex-col justify-between bg-[#FFFDF5] p-1.5"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(132,148,160,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(132,148,160,0.22) 1px, transparent 1px)",
                backgroundSize: "7px 7px",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-[2px] bg-[#C77B72]/20 px-1 py-0.5 font-mono-meta text-[5px] font-bold text-[#C77B72]">
                  15 THG 02
                </span>
                <span className="h-1.5 w-6 rounded-full bg-[#FFF6D6]" />
              </div>
              <div className="flex items-center gap-1">
                <div className="flex-1 space-y-0.5 border-l border-[#C77B72]/50 pl-1">
                  <span className="block h-1 w-8 bg-[#343B42]/50" />
                  <span className="block h-1 w-6 bg-[#526F91]/50" />
                </div>
                <span className="h-5 w-6 rotate-2 border border-black/10 bg-white shadow-2xs" />
              </div>
            </div>
          )}
          {engine === "widescreen" && (
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-[#1A2D3D] via-[#243B4A] to-[#0D141C] p-1.5 text-white">
              <div className="flex justify-between font-mono-meta text-[4.5px] opacity-80">
                <span className="rounded-full bg-white/15 px-1">WL-10</span>
                <span className="text-[#E5B98A]">1,650M</span>
              </div>
              <div className="mx-auto flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white/50">
                <span className="h-1 w-1 rounded-full bg-[#E5B98A]" />
              </div>
              <div className="flex items-end justify-between gap-1">
                <span className="h-1.5 w-10 rounded-full bg-white/75" />
                <span className="h-3 w-7 rounded-[2px] border border-white/25 bg-white/15" />
              </div>
            </div>
          )}
        </>
      )}

      <span className="relative z-10 ml-auto inline-flex items-center rounded-full bg-white/90 px-1.5 py-0.5 font-mono-meta text-[8.5px] font-semibold text-[#1B1C1A] shadow-xs">
        {item.num}
      </span>
    </div>
  );
}

export function TemplateGalleryPopover({
  activeTemplateId,
  bookAccentHex,
  templateScope,
  onChangeScope,
  onSelectTemplate,
  onClose,
}: TemplateGalleryPopoverProps) {
  const [selectedTheme, setSelectedTheme] = useState<WrapbookThemeId | "all">("all");
  const [query, setQuery] = useState("");

  const visibleTemplates = useMemo(() => {
    const base =
      selectedTheme === "all"
        ? ALL_WRAPBOOK_TEMPLATES
        : TEMPLATES_BY_THEME[selectedTheme] || [];
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.vibe.toLowerCase().includes(q)
    );
  }, [selectedTheme, query]);

  const activeThemeMeta =
    selectedTheme === "all"
      ? null
      : WRAPBOOK_THEMES.find((t) => t.id === selectedTheme) || null;

  return (
    <div className="mx-auto mb-2.5 w-[min(760px,95vw)] rounded-2xl border border-[#EAE2D9] bg-white/98 p-4 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span
            className="block font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: bookAccentHex }}
          >
            Thư viện mẫu Wrapbook ({ALL_WRAPBOOK_TEMPLATES.length} mẫu · 12 chủ đề)
          </span>
          <span className="text-[11px] text-[#6D5D53]">
            Lọc theo chủ đề — giữ nguyên ảnh &amp; chữ của bạn khi đổi mẫu
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex rounded-full bg-[#F3EFE9] p-0.5 text-[10.5px] font-medium">
            <button
              type="button"
              onClick={() => onChangeScope("book")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                templateScope === "book"
                  ? "bg-[#1B1C1A] text-white"
                  : "text-[#56423D] hover:text-[#1B1C1A]"
              }`}
            >
              Cả cuốn sổ
            </button>
            <button
              type="button"
              onClick={() => onChangeScope("page")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                templateScope === "page"
                  ? "bg-[#1B1C1A] text-white"
                  : "text-[#56423D] hover:text-[#1B1C1A]"
              }`}
            >
              Chỉ trang này
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thư viện mẫu"
            className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Search + 12-Theme Filter Strip */}
      <div className="mb-3 space-y-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94877F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm mẫu theo tên hoặc phong cách (VD: Polaroid, Tạp chí, Film 35mm...)"
            className="w-full rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-[12px] text-[#1B1C1A] placeholder:text-[#94877F] focus:border-[#A9472F] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedTheme("all")}
            className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
              selectedTheme === "all"
                ? "bg-[#1B1C1A] text-white"
                : "border border-[#EAE2D9] bg-[#FAF8F5] text-[#65463B] hover:border-[#A9472F]/50"
            }`}
          >
            Tất cả ({ALL_WRAPBOOK_TEMPLATES.length})
          </button>
          {WRAPBOOK_THEMES.map((theme) => {
            const count = (TEMPLATES_BY_THEME[theme.id] || []).length;
            const active = selectedTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setSelectedTheme(theme.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#A9472F] text-white"
                    : "border border-[#EAE2D9] bg-white text-[#65463B] hover:border-[#A9472F]/50 hover:text-[#1B1C1A]"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: active ? "#FFFFFF" : theme.color }}
                />
                <span>{theme.shortName}</span>
                <span className="font-mono-meta text-[10px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Template Grid */}
      {visibleTemplates.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#EAE2D9] bg-[#FAF8F5]/70 px-6 py-8 text-center">
          <Sparkles className="h-5 w-5 text-[#A9472F]/70" />
          <p className="mt-2 text-[13px] font-semibold text-[#1B1C1A]">
            {activeThemeMeta
              ? `Chủ đề "${activeThemeMeta.name}" đang sẵn sàng thêm mẫu mới`
              : "Không tìm thấy mẫu phù hợp"}
          </p>
          <p className="mt-1 max-w-md text-[11.5px] text-[#65463B]">
            {activeThemeMeta
              ? `Thêm cấu hình mẫu vào themes/${activeThemeMeta.id}.ts để tự hiển thị tại đây, hoặc xem các mẫu đang có ở mục Tất cả.`
              : "Thử đổi từ khóa tìm kiếm hoặc chọn mục Tất cả."}
          </p>
          {selectedTheme !== "all" && (
            <button
              type="button"
              onClick={() => {
                setSelectedTheme("all");
                setQuery("");
              }}
              className="mt-3 rounded-full border border-[#EAE2D9] bg-white px-3.5 py-1 text-[11.5px] font-medium text-[#A9472F] hover:border-[#A9472F] cursor-pointer"
            >
              Xem tất cả mẫu hiện có
            </button>
          )}
        </div>
      ) : (
        <div className="grid max-h-[340px] grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4">
          {visibleTemplates.map((item) => {
            const isAct = activeTemplateId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTemplate(item, templateScope)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition cursor-pointer ${
                  isAct
                    ? "border-[#1B1C1A] bg-[#FAF8F5] ring-2 ring-[#1B1C1A]/15"
                    : "border-black/10 bg-white hover:border-black/30 hover:shadow-md"
                }`}
              >
                <TemplateMiniThumb item={item} />

                <div className="flex flex-1 flex-col justify-between gap-1 p-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[12px] font-semibold leading-tight text-[#1B1C1A]">
                      {item.name}
                    </span>
                    {isAct && <Check className="h-3.5 w-3.5 shrink-0 text-[#4C6544]" />}
                  </div>
                  <p className="line-clamp-2 text-[10px] leading-snug text-[#6D5D53]">
                    {item.vibe}
                  </p>
                  <span className="mt-1 inline-block font-mono-meta text-[9px] text-[#8A726C]">
                    {item.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
