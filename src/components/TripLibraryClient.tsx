"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Compass,
  Search,
  UserPlus,
  Plus,
  Users,
  Globe,
  Lock,
  ArrowRight,
  BookPlus,
  MapPin,
  LogOut,
  LayoutGrid,
  BookMarked,
} from "lucide-react";
import { FriendsDrawer } from "./FriendsDrawer";
import { TripUploader } from "./TripUploader";

interface TripCardData {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  coverUrl: string | null;
  visibility: string;
  totalDistanceKm: number;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
  photoCount: number;
  gpsCount: number;
  noteCount: number;
}

interface TripLibraryClientProps {
  user: {
    username: string;
    displayName: string | null;
    avatarUrl: string | null;
  };
  trips: TripCardData[];
  initialPendingFriends: number;
  signOutAction: () => Promise<void>;
}

const WASHI_COLORS = [
  "bg-[#C2593F]/55",
  "bg-[#32589C]/45",
  "bg-[#5B7553]/50",
  "bg-[#7D4E6D]/45",
];

const VIS_META: Record<
  string,
  { label: string; icon: typeof Globe; color: string }
> = {
  PUBLIC: { label: "Công khai", icon: Globe, color: "text-[#355B9F]" },
  FRIENDS: { label: "Bạn bè", icon: Users, color: "text-[#4C6544]" },
  PRIVATE: { label: "Riêng tư", icon: Lock, color: "text-[#56423D]" },
};

function formatTripDate(start: string | null, end: string | null, fallback: string) {
  const s = new Date(start || fallback);
  const fmt = (d: Date) =>
    d.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  if (!end) return fmt(s);
  const e = new Date(end);
  if (fmt(s) === fmt(e)) return fmt(s);
  return `${s.getDate().toString().padStart(2, "0")}–${fmt(e)}`;
}

export function TripLibraryClient({
  user,
  trips,
  initialPendingFriends,
  signOutAction,
}: TripLibraryClientProps) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [libraryView, setLibraryView] = useState<"cards" | "shelf">("cards");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [friendsOpen, setFriendsOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(initialPendingFriends);

  const years = useMemo(() => {
    const set = new Set<string>();
    trips.forEach((t) => {
      const y = new Date(t.startDate || t.createdAt).getFullYear();
      set.add(String(y));
    });
    return Array.from(set).sort((a, b) => Number(b) - Number(a));
  }, [trips]);

  const totalGpsPhotos = useMemo(
    () => trips.reduce((sum, t) => sum + t.gpsCount, 0),
    [trips]
  );

  const filteredTrips = useMemo(() => {
    const q = search.trim().toLowerCase();
    return trips.filter((t) => {
      const year = String(new Date(t.startDate || t.createdAt).getFullYear());
      const visLabel = VIS_META[t.visibility]?.label || "Riêng tư";
      const matchFilter =
        activeFilter === "all" ||
        activeFilter === year ||
        activeFilter === visLabel;
      const matchSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        (t.description || "").toLowerCase().includes(q) ||
        year.includes(q);
      return matchFilter && matchSearch;
    });
  }, [trips, activeFilter, search]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1B1C1A]">
      {/* Sticky Top Bar (Stitch Trips Library Parity) */}
      <header className="sticky top-0 z-40 w-full border-b border-[#DDC0BA]/60 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-4 px-4 lg:px-6">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#9D3D26] text-white shadow-sm">
              <Compass className="h-4 w-4" />
            </span>
            <span className="font-headline text-[18px] font-bold tracking-tight text-[#1B1C1A]">
              WanderLog
            </span>
          </Link>

          <div className="relative hidden w-full max-w-sm md:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#56423D]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm chuyến đi, địa danh hoặc năm..."
              className="w-full rounded-full border border-[#DDC0BA]/80 bg-[#F5F3F0] py-1.5 pl-9 pr-4 text-[13px] text-[#1B1C1A] placeholder:text-[#56423D] outline-none focus:border-[#9D3D26]"
            />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setFriendsOpen(true)}
              aria-label="Mở danh sách bạn bè"
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#DDC0BA]/80 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#1B1C1A] transition hover:bg-[#F5F3F0] cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Bạn bè</span>
              {pendingCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#9D3D26] ring-2 ring-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#9D3D26] px-3.5 py-1.5 text-[13px] font-medium text-white shadow-sm transition hover:bg-[#BD553B] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Chuyến đi mới</span>
            </button>

            <div className="inline-flex items-center gap-1 rounded-full border border-[#DDC0BA]/70 bg-[#F5F3F0] py-1 pl-1 pr-1.5">
              <Link
                href="/profile"
                title="Mở trang cá nhân"
                className="inline-flex items-center gap-1.5 rounded-full pr-1 transition hover:text-[#9D3D26]"
              >
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={`@${user.username}`}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1B1C1A] text-[11px] font-bold text-white">
                    {(user.displayName || user.username).slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span className="hidden font-mono-meta text-[11px] font-medium xl:inline">
                  @{user.username}
                </span>
              </Link>
              <form action={signOutAction}>
                <button
                  type="submit"
                  title="Đăng xuất"
                  className="rounded-full p-1 text-[#56423D] transition hover:text-[#9D3D26] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Paper Workspace — Trips Library */}
      <main className="paper-dots flex-1 bg-[#FAF8F5] pb-24">
        <div className="mx-auto max-w-[1320px] px-4 pt-8 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="mb-1.5 inline-flex items-center gap-2">
                <span className="font-mono-meta text-[11px] font-medium uppercase tracking-widest text-[#9D3D26]">
                  Tủ sổ hành trình cá nhân
                </span>
                <span className="h-px w-8 bg-[#DDC0BA]" />
                <span className="font-mono-meta text-[11px] text-[#56423D]">
                  {trips.length} cuốn sổ · {totalGpsPhotos} ảnh GPS
                </span>
              </div>
              <h1 className="font-headline text-[30px] font-bold leading-tight text-[#1B1C1A] lg:text-[40px]">
                Những chuyến đi đã qua
              </h1>
              <p className="mt-1.5 text-[13px] text-[#56423D]">
                Mỗi chuyến đi là một cuốn sổ giấy riêng, lưu giữ ảnh phim, ghi
                chú viết tay, sticker và tọa độ từng chặng dừng chân.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {["all", ...years, "Bạn bè", "Công khai", "Riêng tư"].map((f) => {
                const active = activeFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setActiveFilter(f)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                      active
                        ? "bg-[#30312F] text-[#F2F0ED]"
                        : "border border-[#DDC0BA] bg-white text-[#1B1C1A] hover:bg-[#F5F3F0]"
                    }`}
                  >
                    {f === "all" ? `Tất cả (${trips.length})` : f}
                  </button>
                );
              })}

              <div className="ml-auto inline-flex items-center rounded-full border border-[#DDC0BA] bg-white p-0.5 text-[12px] font-medium">
                <button
                  type="button"
                  onClick={() => setLibraryView("cards")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition cursor-pointer ${
                    libraryView === "cards"
                      ? "bg-[#9D3D26] text-white"
                      : "text-[#56423D] hover:text-[#1B1C1A]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Thẻ</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLibraryView("shelf")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition cursor-pointer ${
                    libraryView === "shelf"
                      ? "bg-[#9D3D26] text-white"
                      : "text-[#56423D] hover:text-[#1B1C1A]"
                  }`}
                >
                  <BookMarked className="h-3.5 w-3.5" />
                  <span>Kệ sách</span>
                </button>
              </div>
            </div>
          </div>

          {/* WRAPBOOK BOOKSHELF VIEW */}
          {libraryView === "shelf" ? (
            <section className="space-y-10">
              <div className="rounded-3xl border border-[#E5D7C8] bg-gradient-to-b from-[#F5EFE6] to-[#EDE2D3] px-6 pt-10 pb-6 shadow-inner">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {filteredTrips.map((trip, idx) => {
                    const palette = [
                      { bg: "#8C3B28", text: "#FAF3E8", accent: "#E7C496" },
                      { bg: "#354B3B", text: "#F4F6F0", accent: "#D5DFC8" },
                      { bg: "#23354F", text: "#F1F5FA", accent: "#BDD0EE" },
                      { bg: "#252321", text: "#F6F2EC", accent: "#E6C79C" },
                      { bg: "#E9DFD1", text: "#2A231F", accent: "#9D3D26" },
                    ][idx % 5];
                    return (
                      <Link
                        key={trip.id}
                        href={`/trips/${trip.slug}`}
                        className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-r-[18px] rounded-l-[5px] p-5 transition-all duration-300 hover:-translate-y-2.5"
                        style={{
                          backgroundColor: palette.bg,
                          color: palette.text,
                          boxShadow:
                            "inset 14px 0 20px rgba(0,0,0,0.26), 0 18px 34px -12px rgba(32,24,18,0.42)",
                        }}
                      >
                        <div
                          className="pointer-events-none absolute inset-y-0 left-3.5 w-[1.5px]"
                          style={{ backgroundColor: "rgba(0,0,0,0.24)" }}
                        />
                        <div
                          className="pointer-events-none absolute bottom-0 right-6 h-9 w-3.5"
                          style={{
                            backgroundColor: palette.accent,
                            clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
                          }}
                        />
                        <div className="pl-2.5 flex items-center justify-between font-mono-meta text-[9px] uppercase tracking-[0.2em] opacity-80">
                          <span>WANDERLOG</span>
                          <span>{trip.photoCount} ẢNH</span>
                        </div>

                        <div className="pl-2.5 my-auto space-y-3 text-center">
                          {trip.coverUrl && (
                            <div className="mx-auto w-28 aspect-[4/3] overflow-hidden rounded-md border-2 border-white/85 shadow">
                              <img
                                src={trip.coverUrl}
                                alt={trip.title}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                          )}
                          <h2 className="font-headline text-[19px] font-bold leading-snug line-clamp-2">
                            {trip.title}
                          </h2>
                          <div className="font-mono-meta text-[10px] opacity-75">
                            {formatTripDate(trip.startDate, trip.endDate, trip.createdAt)}
                          </div>
                        </div>

                        <div className="pl-2.5 flex items-center justify-between font-mono-meta text-[9.5px] opacity-80">
                          <span>{trip.totalDistanceKm} km</span>
                          <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                            Mở sổ <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setUploadOpen(true)}
                    className="flex aspect-[3/4] flex-col items-center justify-center gap-3 rounded-r-[18px] rounded-l-[5px] border-2 border-dashed border-[#C7B3A2] bg-white/60 p-5 text-center transition hover:border-[#9D3D26] hover:bg-white cursor-pointer"
                  >
                    <BookPlus className="h-7 w-7 text-[#9D3D26]" />
                    <span className="font-headline text-[16px] font-semibold text-[#1B1C1A]">
                      Thêm cuốn sổ mới
                    </span>
                  </button>
                </div>
                {/* Tactile Oak Bookshelf Ledge */}
                <div className="mt-6 h-3.5 w-full rounded-full bg-gradient-to-b from-[#C7A17A] to-[#9E7854] shadow-[0_8px_18px_rgba(45,30,18,0.28)]" />
              </div>
            </section>
          ) : (
          /* Scrapbook Journals Grid */
          <section className="grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTrips.map((trip, idx) => {
              const vis = VIS_META[trip.visibility] || VIS_META.PRIVATE;
              const VisIcon = vis.icon;
              const tilt =
                idx % 3 === 0
                  ? "-rotate-1"
                  : idx % 3 === 1
                    ? "rotate-1"
                    : "-rotate-[0.6deg]";
              const washi = WASHI_COLORS[idx % WASHI_COLORS.length];

              return (
                <Link
                  key={trip.id}
                  href={`/trips/${trip.slug}`}
                  className={`scrap-shadow group relative flex flex-col justify-between rounded-[6px] border border-[#DDC0BA]/60 bg-white p-4 transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 ${tilt}`}
                >
                  <div
                    className={`washi-tape pointer-events-none absolute -top-2.5 left-8 h-5 w-20 rounded-[2px] ${washi}`}
                    style={{
                      transform: idx % 2 === 0 ? "rotate(-3deg)" : "rotate(3deg)",
                    }}
                  />
                  <div>
                    <div className="relative mb-3.5 aspect-[4/3] overflow-hidden rounded-[2px] bg-[#EFEEEB]">
                      {trip.coverUrl ? (
                        <img
                          src={trip.coverUrl}
                          alt={trip.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[#56423D]/40">
                          <MapPin className="h-8 w-8" />
                        </div>
                      )}
                      <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-[#1B1C1A] shadow-sm">
                        <VisIcon className={`h-3 w-3 ${vis.color}`} />
                        {vis.label}
                      </span>
                    </div>

                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="font-mono-meta text-[11px] font-medium text-[#9D3D26]">
                        {formatTripDate(
                          trip.startDate,
                          trip.endDate,
                          trip.createdAt
                        )}
                      </span>
                      <span className="font-mono-meta text-[11px] text-[#56423D]">
                        {trip.gpsCount} điểm GPS · {trip.totalDistanceKm} km
                      </span>
                    </div>

                    <h2 className="font-headline text-[22px] font-semibold italic text-[#1B1C1A] transition-colors group-hover:text-[#9D3D26]">
                      {trip.title}
                    </h2>
                    {trip.description && (
                      <p className="mt-1 line-clamp-2 text-[13px] text-[#56423D]">
                        {trip.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#DDC0BA]/40 pt-3">
                    <span className="font-mono-meta text-[11px] text-[#56423D]">
                      {trip.photoCount} ảnh · {trip.noteCount} ghi chú
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9D3D26]">
                      Mở sổ tay
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Create New Trip Dashed Card */}
            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-[6px] border-2 border-dashed border-[#DDC0BA] bg-[#F5F3F0]/60 p-6 text-center transition-colors hover:border-[#9D3D26] hover:bg-white cursor-pointer"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DDC0BA] bg-white text-[#9D3D26] shadow-sm">
                <BookPlus className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-headline text-[22px] font-semibold text-[#1B1C1A]">
                  Bắt đầu cuốn sổ mới
                </h2>
                <p className="mt-1 max-w-xs text-[13px] text-[#56423D]">
                  Tải ảnh từ chuyến đi mới để WanderLog tự động đọc tọa độ GPS
                  và mở bảng giấy trang trí tự do.
                </p>
              </div>
              <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#9D3D26] px-4 py-1.5 text-[11px] font-medium text-white">
                <Plus className="h-3.5 w-3.5" />
                Tạo chuyến đi
              </span>
            </button>
          </section>
          )}
        </div>
      </main>

      <TripUploader
        mode="modal"
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
      />
      <FriendsDrawer
        open={friendsOpen}
        onClose={() => setFriendsOpen(false)}
        currentUsername={user.username}
        onPendingChange={setPendingCount}
      />
    </div>
  );
}
