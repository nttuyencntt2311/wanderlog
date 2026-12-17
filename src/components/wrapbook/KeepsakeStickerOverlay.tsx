"use client";

import React from "react";
import { Plane, RotateCw, Ship, Trash2 } from "lucide-react";
import type {
  WrapbookKeepsakeCorner,
  WrapbookMemoryArtifact,
} from "@/lib/open-scrapbook-types";

const CORNER_CLASSES: Record<WrapbookKeepsakeCorner, string> = {
  "bottom-right": "bottom-5 right-5",
  "bottom-left": "bottom-5 left-5",
  "top-right": "top-12 right-5",
  "top-left": "top-12 left-5",
};

const CORNER_ORDER: WrapbookKeepsakeCorner[] = [
  "bottom-right",
  "bottom-left",
  "top-right",
  "top-left",
];

export function KeepsakeCardVisual({
  artifact,
  compact = false,
}: {
  artifact: WrapbookMemoryArtifact;
  compact?: boolean;
}) {
  const accent = artifact.accentColor || "#9D3D26";

  if (artifact.kind === "postmark") {
    return (
      <div
        className={`relative select-none flex items-center gap-2 ${
          compact ? "scale-90 origin-center" : ""
        }`}
      >
        <div
          style={{ borderColor: accent, color: accent }}
          className="relative flex h-[92px] w-[92px] flex-col items-center justify-center rounded-full border-[2.5px] bg-[#FAF6EE]/80 text-center shadow-xs backdrop-blur-[1px]"
        >
          <div
            style={{ borderColor: accent }}
            className="absolute inset-[5px] rounded-full border border-dashed opacity-75"
          />
          <span className="font-mono-meta text-[7.5px] font-bold uppercase tracking-[0.2em]">
            VIETNAM POST
          </span>
          <span className="mt-0.5 max-w-[72px] truncate font-editorial text-[11px] font-bold uppercase tracking-wider">
            {artifact.stampText || artifact.location || "NAM DU"}
          </span>
          <div
            style={{ backgroundColor: accent }}
            className="my-1 h-[1px] w-11 opacity-55"
          />
          <span className="font-mono-meta text-[8.5px] font-semibold tracking-wider">
            {artifact.date || "16.12.2026"}
          </span>
          {artifact.postalCode && (
            <span className="font-mono-meta text-[7px] opacity-75">
              ★ {artifact.postalCode}
            </span>
          )}
        </div>
        <svg
          width="38"
          height="36"
          viewBox="0 0 38 36"
          fill="none"
          className="opacity-70"
          aria-hidden="true"
        >
          {[5, 13, 21, 29].map((y) => (
            <path
              key={y}
              d={`M1 ${y} Q 9 ${y - 4}, 18 ${y} T 37 ${y}`}
              stroke={accent}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>
    );
  }

  if (artifact.kind === "receipt") {
    const items =
      artifact.items && artifact.items.length > 0
        ? artifact.items
        : [
            { name: "Cà phê sữa đá", price: "35.000đ" },
            { name: "Nước dừa tươi", price: "30.000đ" },
          ];
    return (
      <div
        className={`relative w-[196px] bg-[#FFFDF8] px-3.5 py-3 text-[#2B241E] shadow-[0_8px_22px_rgba(24,18,12,0.16)] border border-[#E5DDD0] ${
          compact ? "scale-90 origin-center" : ""
        }`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 6px 0, transparent 4px, #FFFDF8 4.5px)",
          backgroundSize: "12px 100%",
        }}
      >
        <div className="border-b border-dashed border-[#C7B9A5] pb-1.5 text-center">
          <div className="font-mono-meta text-[10px] font-bold uppercase tracking-[0.14em] truncate">
            {artifact.shopName || "QUÁN CÀ PHÊ BIỂN"}
          </div>
          {(artifact.location || artifact.date) && (
            <div className="mt-0.5 font-mono-meta text-[8px] text-[#7D6C5B] truncate">
              {[artifact.location, artifact.date].filter(Boolean).join(" · ")}
            </div>
          )}
        </div>
        <div className="my-2 space-y-1 font-mono-meta text-[9px]">
          {items.slice(0, 5).map((item, idx) => (
            <div key={idx} className="flex items-baseline justify-between gap-2">
              <span className="truncate">{item.name}</span>
              <span className="shrink-0 font-semibold">{item.price}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-dashed border-[#C7B9A5] pt-1.5 flex items-baseline justify-between font-mono-meta text-[10px] font-bold">
          <span>TỔNG CỘNG</span>
          <span style={{ color: accent }}>{artifact.total || "65.000đ"}</span>
        </div>
        {artifact.note && (
          <p className="mt-1.5 text-center font-editorial italic text-[9.5px] text-[#6E5C4E]">
            “{artifact.note}”
          </p>
        )}
      </div>
    );
  }

  // Ferry or Flight boarding pass
  const isFerry = artifact.kind === "ferry";
  return (
    <div
      className={`relative w-[228px] overflow-hidden rounded-xl border border-[#DFD5C7] bg-[#FFFDF9] text-[#221D1A] shadow-[0_8px_24px_rgba(24,18,12,0.16)] ${
        compact ? "scale-90 origin-center" : ""
      }`}
    >
      <div
        style={{ backgroundColor: accent }}
        className="flex items-center justify-between px-3 py-1.5 text-white"
      >
        <span className="inline-flex items-center gap-1.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.16em] truncate">
          {isFerry ? <Ship className="h-3 w-3 shrink-0" /> : <Plane className="h-3 w-3 shrink-0" />}
          {artifact.carrier || (isFerry ? "TÀU CAO TỐC" : "BOARDING PASS")}
        </span>
        <span className="font-mono-meta text-[8px] opacity-90 shrink-0">
          {artifact.vesselName || (isFerry ? "EXPRESS" : "ECONOMY")}
        </span>
      </div>

      <div className="px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-mono-meta text-[16px] font-bold leading-none tracking-wider">
              {(artifact.fromCode || (isFerry ? "RKG" : "SGN")).toUpperCase()}
            </div>
            <div className="mt-0.5 text-[8.5px] text-[#7A6B60] truncate max-w-[74px]">
              {artifact.fromCity || (isFerry ? "Rạch Giá" : "TP.HCM")}
            </div>
          </div>

          <div className="flex flex-1 flex-col items-center">
            <div className="flex w-full items-center gap-1">
              <span className="h-[1px] flex-1 border-t border-dashed border-[#BFAEA0]" />
              {isFerry ? (
                <Ship className="h-3 w-3 shrink-0" style={{ color: accent }} />
              ) : (
                <Plane className="h-3 w-3 shrink-0" style={{ color: accent }} />
              )}
              <span className="h-[1px] flex-1 border-t border-dashed border-[#BFAEA0]" />
            </div>
            {artifact.departureTime && (
              <span className="mt-0.5 font-mono-meta text-[8px] font-semibold text-[#6D5D53]">
                {artifact.departureTime}
              </span>
            )}
          </div>

          <div className="text-right">
            <div className="font-mono-meta text-[16px] font-bold leading-none tracking-wider">
              {(artifact.toCode || (isFerry ? "NDU" : "PQC")).toUpperCase()}
            </div>
            <div className="mt-0.5 text-[8.5px] text-[#7A6B60] truncate max-w-[74px]">
              {artifact.toCity || (isFerry ? "Đảo Nam Du" : "Phú Quốc")}
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between border-t border-dashed border-[#D8CBB9] pt-1.5 font-mono-meta text-[8px] uppercase text-[#6D5D53]">
          <div>
            <span className="opacity-65">NGÀY </span>
            <strong className="text-[#221D1A]">{artifact.date || "16/12/2026"}</strong>
          </div>
          <div>
            <span className="opacity-65">GHẾ </span>
            <strong className="text-[#221D1A]">{artifact.seat || "A12"}</strong>
          </div>
        </div>
      </div>

      {/* Decorative barcode footer */}
      <div className="flex h-3.5 items-stretch gap-[1.5px] bg-[#F6F1E8] px-3 py-1 opacity-55">
        {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 3, 1].map(
          (w, idx) => (
            <span
              key={idx}
              style={{ flexGrow: w }}
              className={idx % 2 === 0 ? "bg-[#221D1A]" : "bg-transparent"}
            />
          )
        )}
      </div>
    </div>
  );
}

export function KeepsakeStickerOverlay({
  artifacts,
  canEdit,
  onUpdateArtifact,
  onDeleteArtifact,
}: {
  artifacts?: WrapbookMemoryArtifact[];
  canEdit: boolean;
  onUpdateArtifact: (id: string, updater: (a: WrapbookMemoryArtifact) => WrapbookMemoryArtifact) => void;
  onDeleteArtifact: (id: string) => void;
}) {
  if (!artifacts || artifacts.length === 0) return null;

  return (
    <>
      {artifacts.map((art, idx) => {
        const corner: WrapbookKeepsakeCorner =
          art.corner || CORNER_ORDER[idx % CORNER_ORDER.length];
        const nextCorner =
          CORNER_ORDER[(CORNER_ORDER.indexOf(corner) + 1) % CORNER_ORDER.length];
        return (
          <div
            key={art.id}
            style={{ transform: `rotate(${art.rotation || 0}deg)` }}
            className={`group/ks absolute z-20 transition-transform duration-200 ${CORNER_CLASSES[corner]}`}
            onClick={(e) => e.stopPropagation()}
          >
            <KeepsakeCardVisual artifact={art} />
            {canEdit && (
              <div className="no-print absolute -top-3 right-1 flex items-center gap-1 rounded-full border border-black/10 bg-white/95 px-1.5 py-0.5 shadow-md opacity-0 transition group-hover/ks:opacity-100">
                <button
                  type="button"
                  title="Đổi góc dán"
                  onClick={() =>
                    onUpdateArtifact(art.id, (prev) => ({
                      ...prev,
                      corner: nextCorner,
                    }))
                  }
                  className="rounded-full px-1.5 py-0.5 font-mono-meta text-[9px] font-semibold text-[#56423D] hover:bg-black/5 cursor-pointer"
                >
                  Đổi góc
                </button>
                <button
                  type="button"
                  title="Xoay nhẹ"
                  onClick={() =>
                    onUpdateArtifact(art.id, (prev) => ({
                      ...prev,
                      rotation: prev.rotation === 0 ? -3 : prev.rotation === -3 ? 3 : 0,
                    }))
                  }
                  className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
                >
                  <RotateCw className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  title="Gỡ thẻ lưu niệm"
                  onClick={() => onDeleteArtifact(art.id)}
                  className="rounded-full p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
