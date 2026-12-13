import { Compass } from "lucide-react";

export default function Loading() {
  return (
    <div className="paper-dots flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-4 text-[#1B1C1A]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#DDC0BA] bg-white shadow-sm">
          <Compass className="h-7 w-7 animate-spin text-[#9D3D26]" style={{ animationDuration: "3s" }} />
        </div>
        <div className="text-center">
          <p className="font-headline text-[18px] font-semibold italic text-[#1B1C1A]">
            Đang mở trang sổ hành trình...
          </p>
          <p className="font-mono-meta mt-1 text-[11px] uppercase tracking-[0.2em] text-[#56423D]/70">
            WanderLog
          </p>
        </div>
      </div>
    </div>
  );
}
