"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  Route,
} from "lucide-react";
import { FriendsDrawer } from "./FriendsDrawer";
import { TripUploader } from "./TripUploader";
import { MemoryLibraryView } from "./MemoryLibraryView";

interface TripCardData {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  coverUrl: string | null;
  coverColor?: string | null;
  coverSubtitle?: string | null;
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

function isDarkHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return true;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 155;
}

function formatMonthYear(start: string | null, fallback: string): string {
  const d = new Date(start || fallback);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `THÁNG ${mm} · ${d.getFullYear()}`;
}

const DEFAULT_BOOK_PALETTES = [
  { bg: "#8C3B28", text: "#FAF3E8", accent: "#E7C496" },
  { bg: "#354B3B", text: "#F4F6F0", accent: "#D5DFC8" },
  { bg: "#23354F", text: "#F1F5FA", accent: "#BDD0EE" },
  { bg: "#252321", text: "#F6F2EC", accent: "#E6C79C" },
  { bg: "#E9DFD1", text: "#2A231F", accent: "#A9472F" },
];

function getBookPalette(trip: TripCardData, idx: number) {
  if (trip.coverColor && /^#[0-9a-fA-F]{6}$/.test(trip.coverColor)) {
    const dark = isDarkHex(trip.coverColor);
    return {
      bg: trip.coverColor,
      text: dark ? "#FAF6EE" : "#1F1B18",
      accent: dark ? "#E7C496" : "#A9472F",
    };
  }
  return DEFAULT_BOOK_PALETTES[idx % DEFAULT_BOOK_PALETTES.length];
}

export function TripLibraryClient({
  user,
  trips,
  initialPendingFriends,
  signOutAction,
}: TripLibraryClientProps) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [archiveSection, setArchiveSection] = useState<"memories" | "trips">("memories");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "wrapbooks") {
      switchSection("trips");
    }
  }, []);

  const switchSection = (next: "memories" | "trips") => {
    setArchiveSection(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next === "trips") {
        url.searchParams.set("view", "wrapbooks");
      } else {
        url.searchParams.delete("view");
      }
      window.history.replaceState(null, "", url.toString());
    }
  };
  const [quickMemoryUpload, setQuickMemoryUpload] = useState(false);
  const [libraryView, setLibraryView] = useState<"shelf" | "cards" | "timeline">("shelf");
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [scrollProgress, setScrollProgress] = useState(0);
  const timelineSectionRef = useRef<HTMLElement | null>(null);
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
  useEffect(() => {
    if (archiveSection !== "trips" || libraryView !== "timeline") return;
    const nodes = document.querySelectorAll<HTMLElement>("[data-book-reveal]");
    if (!nodes.length) return;
    const firstId = nodes[0]?.getAttribute("data-book-reveal");
    if (firstId) {
      setRevealedIds((prev) => (prev[firstId] ? prev : { ...prev, [firstId]: true }));
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-book-reveal");
            if (id) {
              setRevealedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );
    nodes.forEach((el) => io.observe(el));

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const sec = timelineSectionRef.current;
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const total = Math.max(1, rect.height - vh * 0.45);
        const passed = Math.min(Math.max(0, vh * 0.55 - rect.top), total);
        setScrollProgress(Math.round((passed / total) * 100));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [archiveSection, libraryView, filteredTrips]);


  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1B1C1A]">
      {/* Sticky Top Bar (Stitch Trips Library Parity) */}
      <header className="sticky top-0 z-40 w-full border-b border-[#EAE2D9]/60 bg-white/90 backdrop-blur-md">
        <div className="flex h-14 w-full items-center justify-between gap-4 px-4 lg:px-6">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#A9472F] text-white shadow-sm">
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
              placeholder={archiveSection === "memories" ? "Tìm kiếm ký ức, chủ đề, địa điểm, #tag..." : "Tìm ký ức, cuốn sổ, địa điểm, #tag..."}
              className="w-full rounded-full border border-[#EAE2D9]/80 bg-[#F5F3F0] py-1.5 pl-9 pr-4 text-[13px] text-[#1B1C1A] placeholder:text-[#56423D] outline-none focus:border-[#A9472F]"
            />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setFriendsOpen(true)}
              aria-label="Mở danh sách bạn bè"
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#EAE2D9]/80 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#1B1C1A] transition hover:bg-[#F5F3F0] cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Bạn bè</span>
              {pendingCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#A9472F] ring-2 ring-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                switchSection("memories");
                setQuickMemoryUpload(true);
              }}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#A9472F] px-3.5 py-1.5 text-[12.5px] font-medium text-white shadow-sm transition hover:bg-[#BD553B] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Lưu khoảnh khắc</span>
            </button>

            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#EAE2D9] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1B1C1A] transition hover:border-[#A9472F] cursor-pointer"
            >
              <BookPlus className="h-3.5 w-3.5 text-[#A9472F]" />
              <span>Tạo Wrapbook</span>
            </button>

            <div className="inline-flex items-center gap-1 rounded-full border border-[#EAE2D9]/70 bg-[#F5F3F0] py-1 pl-1 pr-1.5">
              <Link
                href="/profile"
                title="Mở trang cá nhân"
                className="inline-flex items-center gap-1.5 rounded-full pr-1 transition hover:text-[#A9472F]"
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
                  className="rounded-full p-1 text-[#56423D] transition hover:text-[#A9472F] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace — Unified Persistent Sidebar for both Kho ký ức & Tủ sổ Wrapbook */}
      <main className="flex flex-1 flex-col bg-[#FAF8F5]">
        <MemoryLibraryView
          trips={trips.map((t) => ({ id: t.id, title: t.title }))}
          externalUploadOpen={quickMemoryUpload}
          onExternalUploadHandled={() => setQuickMemoryUpload(false)}
          externalSearch={search}
          onClearExternalSearch={() => setSearch("")}
          currentUser={{
            username: user.username,
            displayName: user.displayName,
            avatarUrl: user.avatarUrl,
          }}
          isTripsView={archiveSection === "trips"}
          onOpenMemoriesSection={() => switchSection("memories")}
          onOpenTripsSection={() => switchSection("trips")}
          tripsContent={
          <div className="w-full">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="mb-1.5 inline-flex items-center gap-2">
                <span className="font-mono-meta text-[11px] font-medium uppercase tracking-widest text-[#A9472F]">
                  Tủ sổ Wrapbook cá nhân
                </span>
                <span className="h-px w-8 bg-[#EAE2D9]" />
                <span className="font-mono-meta text-[11px] text-[#56423D]">
                  {trips.length} cuốn sổ · {totalGpsPhotos} ảnh GPS
                </span>
              </div>
              <h1 className="font-headline text-[30px] font-bold leading-tight text-[#1B1C1A] lg:text-[40px]">
                Tủ sổ Wrapbook của bạn.
              </h1>
              <p className="mt-1.5 text-[13px] text-[#56423D]">
                Mỗi cuốn sổ là một chương ký ức riêng — lưu giữ ảnh phim, ghi chú viết tay, sticker và tọa độ từng chặng dừng chân.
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
                        : "border border-[#EAE2D9] bg-white text-[#1B1C1A] hover:bg-[#F5F3F0]"
                    }`}
                  >
                    {f === "all" ? `Tất cả (${trips.length})` : f}
                  </button>
                );
              })}

              <div className="ml-auto inline-flex items-center rounded-full border border-[#EAE2D9] bg-white p-0.5 text-[12px] font-medium">
                <button
                  type="button"
                  onClick={() => setLibraryView("shelf")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition cursor-pointer ${
                    libraryView === "shelf"
                      ? "bg-[#A9472F] text-white"
                      : "text-[#56423D] hover:text-[#1B1C1A]"
                  }`}
                >
                  <BookMarked className="h-3.5 w-3.5" />
                  <span>Kệ sách</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLibraryView("cards")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition cursor-pointer ${
                    libraryView === "cards"
                      ? "bg-[#A9472F] text-white"
                      : "text-[#56423D] hover:text-[#1B1C1A]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Thẻ</span>
                </button>

              </div>
            </div>
          </div>

          {/* ANIMATED SCROLL JOURNEY TIMELINE VIEW (BOOKS REVEAL ON SCROLL) */}
          {libraryView === "timeline" ? (
            <section ref={timelineSectionRef} className="relative pl-6 sm:pl-12 pb-8">
              <div className="pointer-events-none absolute bottom-6 left-2.5 top-3 w-[2px] rounded-full bg-[#EAE2D9]/45 sm:left-5" />
              <div
                className="pointer-events-none absolute left-2.5 top-3 w-[2px] rounded-full bg-gradient-to-b from-[#A9472F] via-[#C2593F] to-[#4C6544] transition-[height] duration-150 ease-out sm:left-5"
                style={{ height: `${Math.max(8, Math.min(100, scrollProgress))}%` }}
              />

              <div className="space-y-12 sm:space-y-16">
                {filteredTrips.map((trip, idx) => {
                  const palette = getBookPalette(trip, idx);
                  const vis = VIS_META[trip.visibility] || VIS_META.PRIVATE;
                  const VisIcon = vis.icon;
                  const isRevealed = idx < 2 || Boolean(revealedIds[trip.id]);

                  return (
                    <div
                      key={trip.id}
                      data-book-reveal={trip.id}
                      className={`relative transition-all duration-500 ease-out will-change-transform ${
                        isRevealed
                          ? "translate-y-0 scale-100 opacity-100"
                          : "translate-y-3 scale-[0.99] opacity-100"
                      }`}
                    >
                      <span
                        className={`absolute -left-[21px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAF8F5] shadow-sm transition-all duration-500 sm:-left-[35px] ${
                          isRevealed ? "scale-100 bg-[#A9472F]" : "scale-75 bg-[#EAE2D9]"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </span>

                      <div className="mb-2.5 flex flex-wrap items-center gap-2 font-mono-meta text-[10.5px] uppercase tracking-[0.2em] text-[#8A726C]">
                        <span className="font-semibold text-[#A9472F]">
                          {formatMonthYear(trip.startDate, trip.createdAt)}
                        </span>
                        <span>·</span>
                        <span>CUỐN SỔ {String(filteredTrips.length - idx).padStart(2, "0")}</span>
                        {trip.totalDistanceKm > 0 && (
                          <>
                            <span>·</span>
                            <span>{trip.totalDistanceKm} KM</span>
                          </>
                        )}
                      </div>

                      <Link
                        href={`/trips/${trip.slug}`}
                        className="group grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#EAE2D9]/55 bg-white/90 p-5 shadow-[0_14px_38px_-18px_rgba(32,24,18,0.18)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#A9472F]/40 hover:shadow-[0_24px_48px_-20px_rgba(32,24,18,0.28)] sm:grid-cols-12 sm:p-6"
                      >
                        <div className="sm:col-span-5 md:col-span-4">
                          <div
                            className="relative mx-auto flex aspect-[3/4] max-w-[230px] flex-col justify-between overflow-hidden rounded-r-[16px] rounded-l-[4px] p-4 transition-transform duration-500 ease-out group-hover:-rotate-1 group-hover:scale-[1.03]"
                            style={{
                              backgroundColor: palette.bg,
                              color: palette.text,
                              boxShadow:
                                "inset 14px 0 20px rgba(0,0,0,0.28), 0 18px 34px -12px rgba(32,24,18,0.45)",
                            }}
                          >
                            <div
                              className="pointer-events-none absolute inset-y-0 left-3 w-[1.5px]"
                              style={{ backgroundColor: "rgba(0,0,0,0.25)" }}
                            />
                            <div
                              className="pointer-events-none absolute bottom-0 right-5 h-8 w-3"
                              style={{
                                backgroundColor: palette.accent,
                                clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
                              }}
                            />
                            <div className="pl-2 flex items-center justify-between font-mono-meta text-[8.5px] uppercase tracking-[0.2em] opacity-80">
                              <span>WANDERLOG</span>
                              <span>{trip.photoCount} ẢNH</span>
                            </div>
                            <div className="pl-2 my-auto space-y-2.5 text-center">
                              {trip.coverUrl && (
                                <div className="mx-auto w-28 aspect-[4/3] overflow-hidden rounded-[5px] border-2 border-white/85 shadow-sm">
                                  <img
                                    src={trip.coverUrl}
                                    alt={trip.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                </div>
                              )}
                              <h2 className="font-headline text-[18px] font-bold leading-snug line-clamp-2">
                                {trip.title}
                              </h2>
                              {trip.coverSubtitle && (
                                <p className="font-editorial text-[11px] italic opacity-80 line-clamp-1">
                                  {trip.coverSubtitle}
                                </p>
                              )}
                            </div>
                            <div className="pl-2 flex items-center justify-between font-mono-meta text-[9px] opacity-75">
                              <span>{formatTripDate(trip.startDate, trip.endDate, trip.createdAt)}</span>
                              <span>{trip.totalDistanceKm} km</span>
                            </div>
                          </div>
                        </div>

                        <div className="sm:col-span-7 md:col-span-8 flex flex-col justify-between gap-4">
                          <div>
                            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#EAE2D9]/60 bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-medium text-[#56423D]">
                              <VisIcon className={`h-3 w-3 ${vis.color}`} />
                              <span>{vis.label}</span>
                            </div>
                            <h3 className="font-headline text-[26px] font-semibold italic leading-tight text-[#1B1C1A] transition-colors group-hover:text-[#A9472F] sm:text-[30px]">
                              {trip.title}
                            </h3>
                            <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-[#56423D]">
                              {trip.coverSubtitle ||
                                trip.description ||
                                "Mở cuốn sổ để xem lại từng trang nhật ký ảnh, bản đồ GPS và những dấu ấn của chuyến đi này."}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE2D9]/45 pt-4">
                            <div className="flex flex-wrap items-center gap-3 font-mono-meta text-[11px] text-[#56423D]">
                              <span>{trip.photoCount} ảnh</span>
                              <span>·</span>
                              <span>{trip.gpsCount} tọa độ GPS</span>
                              <span>·</span>
                              <span>{trip.noteCount} ghi chú</span>
                            </div>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B1C1A] px-4 py-1.5 text-[11.5px] font-medium text-white transition group-hover:bg-[#A9472F]">
                              <span>Mở cuốn sổ</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  );
                })}

                <div className="relative pt-2">
                  <span className="absolute -left-[21px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAF8F5] bg-[#EAE2D9] sm:-left-[35px]" />
                  <button
                    type="button"
                    onClick={() => setUploadOpen(true)}
                    className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#EAE2D9] bg-white/70 px-6 py-6 text-center transition hover:border-[#A9472F] hover:bg-white cursor-pointer"
                  >
                    <BookPlus className="h-5 w-5 text-[#A9472F]" />
                    <span className="font-headline text-[18px] font-semibold text-[#1B1C1A]">
                      Tạo cuốn Wrapbook mới
                    </span>
                  </button>
                </div>
              </div>
            </section>
          ) : libraryView === "shelf" ? (
            <section className="space-y-10">
              <div className="rounded-3xl border border-[#E5D7C8] bg-gradient-to-b from-[#F5EFE6] to-[#EDE2D3] px-6 pt-10 pb-6 shadow-inner">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {filteredTrips.map((trip, idx) => {
                    const palette = getBookPalette(trip, idx);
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
                    className="flex aspect-[3/4] flex-col items-center justify-center gap-3 rounded-r-[18px] rounded-l-[5px] border-2 border-dashed border-[#C7B3A2] bg-white/60 p-5 text-center transition hover:border-[#A9472F] hover:bg-white cursor-pointer"
                  >
                    <BookPlus className="h-7 w-7 text-[#A9472F]" />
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
                  className={`scrap-shadow group relative flex flex-col justify-between rounded-[6px] border border-[#EAE2D9]/60 bg-white p-4 transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 ${tilt}`}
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
                      <span className="font-mono-meta text-[11px] font-medium text-[#A9472F]">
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

                    <h2 className="font-headline text-[22px] font-semibold italic text-[#1B1C1A] transition-colors group-hover:text-[#A9472F]">
                      {trip.title}
                    </h2>
                    {trip.description && (
                      <p className="mt-1 line-clamp-2 text-[13px] text-[#56423D]">
                        {trip.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#EAE2D9]/40 pt-3">
                    <span className="font-mono-meta text-[11px] text-[#56423D]">
                      {trip.photoCount} ảnh · {trip.noteCount} ghi chú
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A9472F]">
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
              className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-[6px] border-2 border-dashed border-[#EAE2D9] bg-[#F5F3F0]/60 p-6 text-center transition-colors hover:border-[#A9472F] hover:bg-white cursor-pointer"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#EAE2D9] bg-white text-[#A9472F] shadow-sm">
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
              <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#A9472F] px-4 py-1.5 text-[11px] font-medium text-white">
                <Plus className="h-3.5 w-3.5" />
                Tạo Wrapbook
              </span>
            </button>
          </section>
          )}
          </div>
          }
        />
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
