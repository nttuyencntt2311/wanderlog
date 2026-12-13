import { Compass, ArrowLeft, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="paper-dots flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-4 py-12 text-[#1B1C1A]">
      <div className="scrap-shadow relative w-full max-w-md rounded-[18px] border border-[#DDC0BA]/80 bg-white p-8 text-center">
        {/* Washi tape trang trí */}
        <div
          className="washi-tape pointer-events-none absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 rounded-[2px] bg-[#C2593F]/50"
          style={{ transform: "translateX(-50%) rotate(-2deg)" }}
        />

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#DDC0BA] bg-[#FAF8F5] text-[#9D3D26]">
          <Compass className="h-7 w-7" />
        </div>

        <p className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.22em] text-[#9D3D26]">
          Lạc trang · 404
        </p>
        <h1 className="font-headline mt-2 text-[28px] font-bold leading-snug text-[#1B1C1A]">
          Trang nhật ký này chưa được viết
        </h1>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[#56423D]">
          Đường dẫn bạn vừa mở không tồn tại, đã được đổi tên hoặc cuốn sổ này
          đang ở chế độ riêng tư.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#9D3D26] px-5 py-2.5 text-[13px] font-medium text-white shadow-sm transition hover:bg-[#BD553B]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Về tủ sổ hành trình</span>
          </a>
          <a
            href="/profile"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDC0BA] bg-[#FAF8F5] px-5 py-2.5 text-[13px] font-medium text-[#1B1C1A] transition hover:bg-[#F2EFEA]"
          >
            <BookOpen className="h-4 w-4 text-[#9D3D26]" />
            <span>Trang cá nhân</span>
          </a>
        </div>
      </div>
    </div>
  );
}
