"use client";

import React, { useRef, useState } from "react";
import {
  Camera,
  Loader2,
  Plane,
  Plus,
  Receipt,
  Ship,
  Stamp,
  Trash2,
  X,
} from "lucide-react";
import type {
  WrapbookKeepsakeCorner,
  WrapbookMemoryArtifact,
} from "@/lib/open-scrapbook-types";
import { KeepsakeCardVisual } from "./KeepsakeStickerOverlay";

interface KeepsakeBuilderPopoverProps {
  tripId?: string;
  tripTitle: string;
  pageDate: string;
  pageLocation: string;
  accentHex: string;
  existingArtifacts: WrapbookMemoryArtifact[];
  onAddArtifact: (artifact: WrapbookMemoryArtifact) => void;
  onDeleteArtifact: (id: string) => void;
  onClose: () => void;
  showToast: (msg: string) => void;
}

export function KeepsakeBuilderPopover({
  tripId,
  tripTitle,
  pageDate,
  pageLocation,
  accentHex,
  existingArtifacts,
  onAddArtifact,
  onDeleteArtifact,
  onClose,
  showToast,
}: KeepsakeBuilderPopoverProps) {
  const [kind, setKind] = useState<WrapbookMemoryArtifact["kind"]>("ferry");
  const [corner, setCorner] = useState<WrapbookKeepsakeCorner>("bottom-right");
  const [scanning, setScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Form fields
  const [fromCode, setFromCode] = useState("RKG");
  const [fromCity, setFromCity] = useState("Rạch Giá");
  const [toCode, setToCode] = useState("NDU");
  const [toCity, setToCity] = useState(tripTitle.slice(0, 24) || "Đảo Nam Du");
  const [carrier, setCarrier] = useState("SUPERDONG EXPRESS");
  const [vesselName, setVesselName] = useState("SUPERDONG IX");
  const [departureTime, setDepartureTime] = useState("06:30");
  const [seat, setSeat] = useState("A12");
  const [date, setDate] = useState(pageDate || "16/12/2026");

  const [shopName, setShopName] = useState("Tiệm Cà Phê Biển");
  const [location, setLocation] = useState(pageLocation || tripTitle || "Việt Nam");
  const [itemsText, setItemsText] = useState("Cà phê sữa đá | 35.000đ\nNước dừa tươi | 30.000đ");
  const [total, setTotal] = useState("65.000đ");
  const [note, setNote] = useState("Nắng đẹp, gió mát lành");

  const [stampText, setStampText] = useState(tripTitle.toUpperCase().slice(0, 18) || "NAM DU");
  const [postalCode, setPostalCode] = useState("2026");

  const parsedItems = itemsText
    .split("\n")
    .map((line) => {
      const [name, price] = line.split("|").map((s) => s.trim());
      return { name: name || "", price: price || "" };
    })
    .filter((it) => it.name);

  const previewArtifact: WrapbookMemoryArtifact = {
    id: "preview",
    kind,
    x: 0,
    y: 0,
    rotation: kind === "postmark" ? -6 : -2,
    corner,
    accentColor: accentHex,
    fromCode,
    fromCity,
    toCode,
    toCity,
    carrier,
    vesselName,
    departureTime,
    seat,
    date,
    shopName,
    location,
    items: parsedItems,
    total,
    note,
    stampText,
    postalCode,
  };

  const handleSelectKind = (nextKind: WrapbookMemoryArtifact["kind"]) => {
    setKind(nextKind);
    if (nextKind === "ticket" && carrier === "SUPERDONG EXPRESS") {
      setFromCode("SGN");
      setFromCity("TP.HCM");
      setToCode("PQC");
      setToCity(tripTitle.slice(0, 24) || "Phú Quốc");
      setCarrier("VIETNAM AIRLINES");
      setVesselName("VN1821");
      setSeat("14A");
    } else if (nextKind === "ferry" && carrier === "VIETNAM AIRLINES") {
      setFromCode("RKG");
      setFromCity("Rạch Giá");
      setToCode("NDU");
      setToCity(tripTitle.slice(0, 24) || "Đảo Nam Du");
      setCarrier("SUPERDONG EXPRESS");
      setVesselName("SUPERDONG IX");
      setSeat("A12");
    }
  };

  const handleScanImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!tripId) {
      showToast("Chưa xác định được cuốn sổ để gọi AI quét ảnh.");
      return;
    }

    setScanning(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("Read failed"));
        reader.readAsDataURL(file);
      });

      const res = await fetch(`/api/trips/${encodeURIComponent(tripId)}/ai-keepsake`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: dataUrl,
          mimeType: file.type || "image/jpeg",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.mode === "missing-key") {
        showToast(data?.error || "Không quét được ảnh vé/hóa đơn.");
        return;
      }

      const ks = data?.keepsake;
      if (ks) {
        if (ks.kind) setKind(ks.kind);
        if (ks.fromCode) setFromCode(ks.fromCode);
        if (ks.fromCity) setFromCity(ks.fromCity);
        if (ks.toCode) setToCode(ks.toCode);
        if (ks.toCity) setToCity(ks.toCity);
        if (ks.carrier) setCarrier(ks.carrier);
        if (ks.vesselName) setVesselName(ks.vesselName);
        if (ks.departureTime) setDepartureTime(ks.departureTime);
        if (ks.seat) setSeat(ks.seat);
        if (ks.date) setDate(ks.date);
        if (ks.shopName) setShopName(ks.shopName);
        if (ks.location) setLocation(ks.location);
        if (Array.isArray(ks.items) && ks.items.length > 0) {
          setItemsText(
            ks.items
              .map((it: { name: string; price: string }) => `${it.name} | ${it.price}`)
              .join("\n")
          );
        }
        if (ks.total) setTotal(ks.total);
        if (ks.note) setNote(ks.note);
        if (ks.stampText) setStampText(ks.stampText);
        if (ks.postalCode) setPostalCode(ks.postalCode);
        showToast("AI đã đọc xong ảnh vé/hóa đơn — bấm Dán lên trang để thêm nhé!");
      }
    } catch {
      showToast("Không quét được ảnh lúc này, bạn điền tay nhanh bên dưới nhé.");
    } finally {
      setScanning(false);
    }
  };

  const handleAdd = () => {
    const created: WrapbookMemoryArtifact = {
      ...previewArtifact,
      id: `ks-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    };
    onAddArtifact(created);
    showToast("Đã dán thẻ lưu niệm lên trang!");
  };

  return (
    <div className="mb-2.5 mx-auto w-[min(450px,94vw)] max-h-[76vh] overflow-y-auto rounded-2xl border border-black/10 bg-white/98 p-4 shadow-xl backdrop-blur-md">
      <div className="mb-2.5 flex items-center justify-between">
        <span
          className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: accentHex }}
        >
          <Stamp className="h-3.5 w-3.5" />
          Thẻ lưu niệm tự dựng (Smart Keepsakes)
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* AI Scan Ticket/Receipt Button */}
      <div className="mb-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleScanImageFile}
        />
        <button
          type="button"
          disabled={scanning}
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-black/20 bg-[#FAF8F5] px-3 py-2 text-[11.5px] font-semibold text-[#1B1C1A] transition hover:bg-[#F3EFE9] disabled:opacity-55 cursor-pointer"
        >
          {scanning ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" style={{ color: accentHex }} />
          ) : (
            <Camera className="h-3.5 w-3.5" style={{ color: accentHex }} />
          )}
          <span>
            {scanning
              ? "AI đang đọc ảnh vé / hóa đơn..."
              : "Quét nhanh từ ảnh chụp vé tàu / máy bay / hóa đơn (AI)"}
          </span>
        </button>
      </div>

      {/* Type selector */}
      <div className="mb-3 grid grid-cols-4 gap-1.5">
        {(
          [
            { id: "ferry", label: "Vé tàu", icon: Ship },
            { id: "ticket", label: "Vé bay", icon: Plane },
            { id: "receipt", label: "Hóa đơn", icon: Receipt },
            { id: "postmark", label: "Dấu mộc", icon: Stamp },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = kind === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectKind(item.id)}
              style={
                active
                  ? { borderColor: accentHex, backgroundColor: `${accentHex}12`, color: accentHex }
                  : undefined
              }
              className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-semibold transition cursor-pointer ${
                active
                  ? ""
                  : "border-black/10 bg-[#FAF8F5] text-[#56423D] hover:border-black/25"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live Preview */}
      <div className="mb-3 flex items-center justify-center rounded-xl border border-black/8 bg-[#F5F0E8] py-3 px-2">
        <KeepsakeCardVisual artifact={previewArtifact} compact />
      </div>

      {/* Dynamic Fields */}
      {(kind === "ferry" || kind === "ticket") && (
        <div className="mb-3 grid grid-cols-2 gap-2 text-[11.5px]">
          <input
            value={carrier}
            onChange={(e) => setCarrier(e.target.value)}
            placeholder="Hãng tàu / bay"
            className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
          />
          <input
            value={vesselName}
            onChange={(e) => setVesselName(e.target.value)}
            placeholder="Số hiệu tàu / chuyến bay"
            className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
          />
          <input
            value={fromCode}
            onChange={(e) => setFromCode(e.target.value)}
            placeholder="Mã đi (RKG)"
            className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5 uppercase"
          />
          <input
            value={toCode}
            onChange={(e) => setToCode(e.target.value)}
            placeholder="Mã đến (NDU)"
            className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5 uppercase"
          />
          <input
            value={fromCity}
            onChange={(e) => setFromCity(e.target.value)}
            placeholder="Điểm đi"
            className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
          />
          <input
            value={toCity}
            onChange={(e) => setToCity(e.target.value)}
            placeholder="Điểm đến"
            className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
          />
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="Ngày đi"
            className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
          />
          <div className="grid grid-cols-2 gap-1.5">
            <input
              value={departureTime}
              onChange={(e) => setDepartureTime(e.target.value)}
              placeholder="Giờ"
              className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2 py-1.5"
            />
            <input
              value={seat}
              onChange={(e) => setSeat(e.target.value)}
              placeholder="Ghế"
              className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2 py-1.5"
            />
          </div>
        </div>
      )}

      {kind === "receipt" && (
        <div className="mb-3 space-y-2 text-[11.5px]">
          <div className="grid grid-cols-2 gap-2">
            <input
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder="Tên quán"
              className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
            />
            <input
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              placeholder="Tổng tiền (65.000đ)"
              className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
            />
          </div>
          <textarea
            rows={2}
            value={itemsText}
            onChange={(e) => setItemsText(e.target.value)}
            placeholder={"Tên món | Giá (mỗi dòng 1 món)"}
            className="w-full rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5 font-mono-meta text-[11px]"
          />
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ghi chú nhỏ cuối hóa đơn"
            className="w-full rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
          />
        </div>
      )}

      {kind === "postmark" && (
        <div className="mb-3 grid grid-cols-3 gap-2 text-[11.5px]">
          <input
            value={stampText}
            onChange={(e) => setStampText(e.target.value)}
            placeholder="Địa danh"
            className="col-span-2 rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5 uppercase"
          />
          <input
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            placeholder="Mã / Năm"
            className="rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
          />
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="Ngày đóng dấu"
            className="col-span-3 rounded-lg border border-black/10 bg-[#FAF8F5] px-2.5 py-1.5"
          />
        </div>
      )}

      {/* Corner picker */}
      <div className="mb-3 flex items-center justify-between gap-2 text-[11px] text-[#56423D]">
        <span>Góc dán trên trang:</span>
        <div className="flex items-center gap-1">
          {(
            [
              { id: "bottom-right", label: "Dưới phải" },
              { id: "bottom-left", label: "Dưới trái" },
              { id: "top-right", label: "Trên phải" },
              { id: "top-left", label: "Trên trái" },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCorner(c.id)}
              style={
                corner === c.id
                  ? { backgroundColor: accentHex, color: "#fff" }
                  : undefined
              }
              className={`rounded-lg px-2 py-1 text-[10px] font-medium cursor-pointer ${
                corner === c.id ? "" : "bg-[#FAF8F5] text-[#56423D] hover:bg-black/5"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        style={{ backgroundColor: accentHex }}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition hover:opacity-90 cursor-pointer"
      >
        <Plus className="h-4 w-4" />
        <span>Dán thẻ lưu niệm lên trang đang mở</span>
      </button>

      {existingArtifacts.length > 0 && (
        <div className="mt-3 border-t border-black/8 pt-2.5">
          <p className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-[0.14em] text-[#8A726C]">
            Đang dán trên trang này ({existingArtifacts.length})
          </p>
          <div className="space-y-1">
            {existingArtifacts.map((art) => (
              <div
                key={art.id}
                className="flex items-center justify-between rounded-lg bg-[#FAF8F5] px-2.5 py-1.5 text-[11px]"
              >
                <span className="truncate font-medium text-[#1B1C1A]">
                  {art.kind === "ferry"
                    ? `Vé tàu · ${art.fromCode || ""} → ${art.toCode || ""}`
                    : art.kind === "ticket"
                    ? `Vé bay · ${art.fromCode || ""} → ${art.toCode || ""}`
                    : art.kind === "receipt"
                    ? `Hóa đơn · ${art.shopName || "Quán"}`
                    : `Dấu mộc · ${art.stampText || "Postmark"}`}
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteArtifact(art.id)}
                  className="rounded p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
