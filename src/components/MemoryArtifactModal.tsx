"use client";

import { useState } from "react";
import { X, Plane, Receipt, Plus, Trash2, Sparkles } from "lucide-react";
import type { WrapbookMemoryArtifact } from "@/lib/open-scrapbook-types";

interface MemoryArtifactModalProps {
  open: boolean;
  onClose: () => void;
  defaultPassenger?: string;
  defaultDate?: string;
  onAddArtifact: (artifact: WrapbookMemoryArtifact) => void;
}

const TICKET_PRESETS = [
  {
    label: "Bay SGN → DLI",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "DLI",
    toCity: "Đà Lạt",
    carrier: "VN 1384 · VIETNAM AIRLINES",
    seat: "14A",
    accentColor: "#9D3D26",
  },
  {
    label: "Tàu SE2 Bắc Nam",
    fromCode: "HAN",
    fromCity: "Ga Hà Nội",
    toCode: "DAD",
    toCity: "Ga Đà Nẵng",
    carrier: "SE2 · ĐƯỜNG SẮT VIỆT NAM",
    seat: "TOA 04 · 12",
    accentColor: "#355B9F",
  },
  {
    label: "Bay HAN → PQC",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "PQC",
    toCity: "Phú Quốc",
    carrier: "VJ 453 · SUNSHINE FLIGHT",
    seat: "08F",
    accentColor: "#4C6544",
  },
];

const RECEIPT_PRESETS = [
  {
    label: "Cà phê Đà Lạt",
    shopName: "TIỆM CÀ PHÊ TÚI MƠ TO",
    location: "Hẻm 31 Sào Nam, Đà Lạt",
    items: [
      { name: "Bạc xỉu nóng", price: "55.000đ" },
      { name: "Trà đào cam sả", price: "60.000đ" },
      { name: "Bánh croissant bơ", price: "48.000đ" },
    ],
    total: "163.000đ",
    note: "Cảm ơn bạn đã ghé thăm một chiều nhiều sương!",
  },
  {
    label: "Phở sáng Hà Nội",
    shopName: "PHỞ GIA TRUYỀN BÁT ĐÀN",
    location: "49 Bát Đàn, Hoàn Kiếm",
    items: [
      { name: "Phở tái nạm", price: "60.000đ" },
      { name: "Quẩy giòn (đĩa)", price: "10.000đ" },
      { name: "Trà đá vỉa hè", price: "5.000đ" },
    ],
    total: "75.000đ",
    note: "Ăn sáng sớm mới chuẩn vị phố cổ.",
  },
];

export function renderMemoryArtifactCard(
  artifact: WrapbookMemoryArtifact,
  compact = false,
) {
  if (artifact.kind === "ticket") {
    const accent = artifact.accentColor || "#9D3D26";
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-[#DFD3C3] bg-[#FFFDF8] text-[#1C1B1A] shadow-[0_10px_24px_rgba(30,22,16,0.18)] ${
          compact ? "w-[238px]" : "w-[290px]"
        }`}
      >
        {/* Top carrier band */}
        <div
          className="flex items-center justify-between px-3.5 py-2 text-white"
          style={{ backgroundColor: accent }}
        >
          <span className="font-mono-meta text-[8.5px] font-semibold uppercase tracking-[0.18em] truncate">
            {artifact.carrier || "WANDERLOG AIR"}
          </span>
          <Plane className="h-3 w-3 shrink-0 opacity-90" />
        </div>

        {/* Route row */}
        <div className="px-3.5 py-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-serif-editorial text-[22px] font-bold leading-none tracking-tight">
                {artifact.fromCode || "SGN"}
              </div>
              <div className="mt-0.5 text-[9.5px] text-[#7A6A60] truncate max-w-[82px]">
                {artifact.fromCity || "Khởi hành"}
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center">
              <div className="flex w-full items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
                <span className="h-[1px] flex-1 border-t border-dashed border-[#C7B8A8]" />
                <Plane className="h-3 w-3 text-[#7A6A60]" />
                <span className="h-[1px] flex-1 border-t border-dashed border-[#C7B8A8]" />
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
              </div>
              <span className="mt-0.5 font-mono-meta text-[8px] uppercase tracking-widest text-[#9A877D]">
                BOARDING PASS
              </span>
            </div>

            <div className="text-right">
              <div className="font-serif-editorial text-[22px] font-bold leading-none tracking-tight">
                {artifact.toCode || "DLI"}
              </div>
              <div className="mt-0.5 text-[9.5px] text-[#7A6A60] truncate max-w-[82px]">
                {artifact.toCity || "Điểm đến"}
              </div>
            </div>
          </div>

          {/* Perforated tear line with side notches */}
          <div className="relative my-2.5 border-t border-dashed border-[#D6C8B8]">
            <span className="absolute -left-5 -top-2 h-4 w-4 rounded-full bg-[#EFE7DB] shadow-inner" />
            <span className="absolute -right-5 -top-2 h-4 w-4 rounded-full bg-[#EFE7DB] shadow-inner" />
          </div>

          {/* Passenger / Date / Seat + Mini Barcode */}
          <div className="flex items-end justify-between gap-2">
            <div className="space-y-1 font-mono-meta text-[8.5px]">
              <div>
                <span className="text-[#9A877D]">HÀNH KHÁCH: </span>
                <span className="font-semibold text-[#1C1B1A]">
                  {artifact.passenger || "WANDERER"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span>
                  <span className="text-[#9A877D]">NGÀY: </span>
                  <span className="font-semibold">{artifact.date || "12/12/2026"}</span>
                </span>
                <span>
                  <span className="text-[#9A877D]">GHẾ: </span>
                  <span className="font-bold" style={{ color: accent }}>
                    {artifact.seat || "14A"}
                  </span>
                </span>
              </div>
            </div>

            {/* Crisp vector barcode */}
            <div className="flex h-7 items-stretch gap-[1.5px] opacity-80">
              {[2, 1, 3, 1, 2, 1, 1, 3, 1, 2, 1, 2].map((w, i) => (
                <span
                  key={i}
                  className="bg-[#1C1B1A]"
                  style={{ width: `${w}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // THERMAL CAFE / FOOD RECEIPT
  const items = artifact.items || [];
  return (
    <div
      className={`relative bg-[#FCFBF7] px-4 py-4 text-[#23211F] shadow-[0_12px_26px_rgba(30,22,16,0.16)] ${
        compact ? "w-[205px]" : "w-[235px]"
      }`}
      style={{
        clipPath:
          "polygon(0% 2%, 4% 0%, 8% 2%, 12% 0%, 16% 2%, 20% 0%, 24% 2%, 28% 0%, 32% 2%, 36% 0%, 40% 2%, 44% 0%, 48% 2%, 52% 0%, 56% 2%, 60% 0%, 64% 2%, 68% 0%, 72% 2%, 76% 0%, 80% 2%, 84% 0%, 88% 2%, 92% 0%, 96% 2%, 100% 0%, 100% 98%, 96% 100%, 92% 98%, 88% 100%, 84% 98%, 80% 100%, 76% 98%, 72% 100%, 68% 98%, 64% 100%, 60% 98%, 56% 100%, 52% 98%, 48% 100%, 44% 98%, 40% 100%, 36% 98%, 32% 100%, 28% 98%, 24% 100%, 20% 98%, 16% 100%, 12% 98%, 8% 100%, 4% 98%, 0% 100%)",
        backgroundImage:
          "radial-gradient(rgba(120,96,74,0.06) 1px, transparent 0)",
        backgroundSize: "10px 10px",
      }}
    >
      <div className="text-center border-b border-dashed border-[#BFAEA0] pb-2">
        <div className="font-mono-meta text-[10.5px] font-bold uppercase tracking-[0.12em]">
          {artifact.shopName || "TIỆM CÀ PHÊ NHỎ"}
        </div>
        {artifact.location && (
          <div className="mt-0.5 font-mono-meta text-[8.5px] text-[#7A6B60]">
            {artifact.location}
          </div>
        )}
        <div className="mt-0.5 font-mono-meta text-[8px] text-[#9A877D]">
          {artifact.date || "12/12/2026"} · BILL #042
        </div>
      </div>

      <div className="my-2.5 space-y-1.5 font-mono-meta text-[9.5px]">
        {items.map((it, idx) => (
          <div key={idx} className="flex items-baseline justify-between gap-2">
            <span className="truncate">{it.name}</span>
            <span className="shrink-0 font-semibold">{it.price}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-dashed border-[#BFAEA0] pt-2 font-mono-meta text-[10.5px] font-bold">
        <span>TỔNG CỘNG</span>
        <span className="text-[#9D3D26]">{artifact.total || "120.000đ"}</span>
      </div>

      {artifact.note && (
        <p className="mt-2 text-center font-serif-editorial text-[10px] italic text-[#6D5D53]">
          “{artifact.note}”
        </p>
      )}
    </div>
  );
}

export function MemoryArtifactModal({
  open,
  onClose,
  defaultPassenger = "WANDERER",
  defaultDate = "12/12/2026",
  onAddArtifact,
}: MemoryArtifactModalProps) {
  const [tab, setTab] = useState<"ticket" | "receipt">("ticket");

  // Ticket form state
  const [fromCode, setFromCode] = useState("SGN");
  const [fromCity, setFromCity] = useState("TP. Hồ Chí Minh");
  const [toCode, setToCode] = useState("DLI");
  const [toCity, setToCity] = useState("Đà Lạt");
  const [carrier, setCarrier] = useState("VN 1384 · VIETNAM AIRLINES");
  const [seat, setSeat] = useState("14A");
  const [passenger, setPassenger] = useState(defaultPassenger);
  const [ticketDate, setTicketDate] = useState(defaultDate);
  const [accentColor, setAccentColor] = useState("#9D3D26");

  // Receipt form state
  const [shopName, setShopName] = useState("TIỆM CÀ PHÊ TÚI MƠ TO");
  const [location, setLocation] = useState("Hẻm 31 Sào Nam, Đà Lạt");
  const [receiptDate, setReceiptDate] = useState(defaultDate);
  const [items, setItems] = useState([
    { name: "Bạc xỉu nóng", price: "55.000đ" },
    { name: "Trà đào cam sả", price: "60.000đ" },
    { name: "Bánh croissant bơ", price: "48.000đ" },
  ]);
  const [total, setTotal] = useState("163.000đ");
  const [note, setNote] = useState("Một buổi chiều nhiều sương và rất bình yên.");

  if (!open) return null;

  const previewArtifact: WrapbookMemoryArtifact =
    tab === "ticket"
      ? {
          id: "preview",
          kind: "ticket",
          fromCode,
          fromCity,
          toCode,
          toCity,
          carrier,
          seat,
          passenger,
          date: ticketDate,
          accentColor,
          x: 56,
          y: 62,
          rotation: -3,
        }
      : {
          id: "preview",
          kind: "receipt",
          shopName,
          location,
          date: receiptDate,
          items,
          total,
          note,
          x: 64,
          y: 52,
          rotation: 3,
        };

  const handleConfirm = () => {
    onAddArtifact({
      ...previewArtifact,
      id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[760] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E5DBD0] bg-[#FAF8F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8DFD5] bg-white px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#9D3D26]" />
            <h3 className="font-serif-editorial text-[17px] font-bold text-[#1C1B1A]">
              Tạo vật phẩm kỷ niệm dán lên sổ
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#56423D] hover:bg-[#F3EDE6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode tabs */}
        <div className="flex items-center gap-2 border-b border-[#EFE7DE] bg-[#FAF7F2] px-5 py-2.5">
          <button
            type="button"
            onClick={() => setTab("ticket")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition cursor-pointer ${
              tab === "ticket"
                ? "bg-[#9D3D26] text-white shadow-xs"
                : "bg-white text-[#56423D] border border-[#E5DBD0] hover:text-[#1C1B1A]"
            }`}
          >
            <Plane className="h-3.5 w-3.5" />
            <span>Cuống vé máy bay / Tàu</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("receipt")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition cursor-pointer ${
              tab === "receipt"
                ? "bg-[#9D3D26] text-white shadow-xs"
                : "bg-white text-[#56423D] border border-[#E5DBD0] hover:text-[#1C1B1A]"
            }`}
          >
            <Receipt className="h-3.5 w-3.5" />
            <span>Hóa đơn quán (Thermal Bill)</span>
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-12">
          {/* Form Column */}
          <div className="space-y-3 md:col-span-7 max-h-[58vh] overflow-y-auto pr-1">
            {tab === "ticket" ? (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {TICKET_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setFromCode(p.fromCode);
                        setFromCity(p.fromCity);
                        setToCode(p.toCode);
                        setToCity(p.toCity);
                        setCarrier(p.carrier);
                        setSeat(p.seat);
                        setAccentColor(p.accentColor);
                      }}
                      className="rounded-full border border-[#E5DBD0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#56423D] hover:border-[#9D3D26] hover:text-[#9D3D26] cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Mã đi (VD: SGN)
                    </label>
                    <input
                      value={fromCode}
                      onChange={(e) => setFromCode(e.target.value.toUpperCase().slice(0, 5))}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[13px] font-semibold outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Mã đến (VD: DLI)
                    </label>
                    <input
                      value={toCode}
                      onChange={(e) => setToCode(e.target.value.toUpperCase().slice(0, 5))}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[13px] font-semibold outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Thành phố đi
                    </label>
                    <input
                      value={fromCity}
                      onChange={(e) => setFromCity(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[12.5px] outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Thành phố đến
                    </label>
                    <input
                      value={toCity}
                      onChange={(e) => setToCity(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[12.5px] outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                    Hãng bay / Chuyến tàu
                  </label>
                  <input
                    value={carrier}
                    onChange={(e) => setCarrier(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[12.5px] outline-none focus:border-[#9D3D26]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Ngày đi
                    </label>
                    <input
                      value={ticketDate}
                      onChange={(e) => setTicketDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-2.5 py-1.5 text-[12px] outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Số ghế
                    </label>
                    <input
                      value={seat}
                      onChange={(e) => setSeat(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-2.5 py-1.5 text-[12px] outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Hành khách
                    </label>
                    <input
                      value={passenger}
                      onChange={(e) => setPassenger(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-2.5 py-1.5 text-[12px] outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <span className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                    Màu cuống vé:
                  </span>
                  {["#9D3D26", "#355B9F", "#4C6544", "#252321", "#B45309"].map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setAccentColor(hex)}
                      className={`h-5 w-5 rounded-full border-2 cursor-pointer ${
                        accentColor === hex ? "border-[#1C1B1A] scale-110" : "border-white"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {RECEIPT_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setShopName(p.shopName);
                        setLocation(p.location);
                        setItems(p.items);
                        setTotal(p.total);
                        setNote(p.note);
                      }}
                      className="rounded-full border border-[#E5DBD0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#56423D] hover:border-[#9D3D26] hover:text-[#9D3D26] cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Tên quán
                    </label>
                    <input
                      value={shopName}
                      onChange={(e) => setShopName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[12.5px] font-semibold outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Địa chỉ / Khu vực
                    </label>
                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[12.5px] outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Món đã gọi
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setItems((prev) => [...prev, { name: "Món mới", price: "45.000đ" }])
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9D3D26] hover:underline cursor-pointer"
                    >
                      <Plus className="h-3 w-3" /> Thêm món
                    </button>
                  </div>
                  {items.map((it, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <input
                        value={it.name}
                        onChange={(e) =>
                          setItems((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, name: e.target.value } : row,
                            ),
                          )
                        }
                        className="flex-1 rounded-lg border border-[#E5DBD0] bg-white px-2.5 py-1 text-[12px] outline-none focus:border-[#9D3D26]"
                      />
                      <input
                        value={it.price}
                        onChange={(e) =>
                          setItems((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, price: e.target.value } : row,
                            ),
                          )
                        }
                        className="w-24 rounded-lg border border-[#E5DBD0] bg-white px-2.5 py-1 text-[12px] font-mono-meta outline-none focus:border-[#9D3D26]"
                      />
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setItems((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="rounded-lg p-1 text-[#8A726C] hover:text-[#BA1A1A] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Tổng tiền
                    </label>
                    <input
                      value={total}
                      onChange={(e) => setTotal(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[12.5px] font-bold text-[#9D3D26] outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                  <div>
                    <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                      Ngày ghé
                    </label>
                    <input
                      value={receiptDate}
                      onChange={(e) => setReceiptDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[12.5px] outline-none focus:border-[#9D3D26]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono-meta text-[10px] uppercase text-[#8A726C]">
                    Lời nhắn dưới bill
                  </label>
                  <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E5DBD0] bg-white px-3 py-1.5 text-[12.5px] outline-none focus:border-[#9D3D26]"
                  />
                </div>
              </>
            )}
          </div>

          {/* Live Preview Column */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E5DBD0] bg-[#EFE7DB]/80 p-5 md:col-span-5">
            <span className="mb-3 font-mono-meta text-[9.5px] uppercase tracking-[0.2em] text-[#7A6A60]">
              Xem trước trên giấy
            </span>
            <div className="transition-transform duration-200 hover:rotate-0 -rotate-1">
              {renderMemoryArtifactCard(previewArtifact)}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-[#E8DFD5] bg-white px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#E5DBD0] px-4 py-2 text-[12.5px] font-medium text-[#56423D] hover:bg-[#FAF7F2] cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#9D3D26] px-5 py-2 text-[12.5px] font-semibold text-white shadow-sm hover:bg-[#BD553B] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Dán lên trang sổ</span>
          </button>
        </div>
      </div>
    </div>
  );
}
