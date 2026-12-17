"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  Compass,
  ArrowLeft,
  UserPlus,
  Plus,
  MapPin,
  Calendar,
  Pencil,
  Share2,
  BookOpen,
  Map as MapIcon,
  Settings,
  Globe,
  Users,
  Lock,
  ArrowRight,
  LogOut,
  X,
  Check,
  Loader2,
  Sparkles,
  Route,
  Award,
  LayoutGrid,
  BookMarked,
  BookPlus,
} from "lucide-react";
import { FriendsDrawer } from "./FriendsDrawer";
import { TripUploader } from "./TripUploader";
import { VIETNAM_PASSPORT_STAMPS, detectUnlockedStamps } from "@/lib/vietnam-stamps";

export interface ProfileTripItem {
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
}

export interface FootprintPoint {
  id: string;
  lat: number;
  lng: number;
  imageUrl: string;
  caption: string | null;
  provinceName: string | null;
  tripTitle: string;
  tripSlug: string;
}

interface ProfileClientProps {
  user: {
    id: string;
    username: string;
    displayName: string | null;
    avatarUrl: string | null;
    bio: string | null;
    location: string | null;
    defaultVisibility: string;
    createdAt: string;
  };
  trips: ProfileTripItem[];
  footprintPoints: FootprintPoint[];
  friendCount: number;
  initialPendingFriends: number;
  signOutAction: () => Promise<void>;
  archiveStats?: {
    totalMemories: number;
    favoriteMemories: number;
    collectionCount: number;
    topCategories: { id: string; name: string; color: string; photoCount: number }[];
  };
}

const WASHI_COLORS = [
  "bg-[#C2593F]/55",
  "bg-[#32589C]/45",
  "bg-[#5B7553]/50",
  "bg-[#7D4E6D]/45",
];

const STAMP_COLORS = ["#A9472F", "#4C6544", "#355B9F", "#7D4E6D"];

const VIS_META: Record<
  string,
  { label: string; icon: typeof Globe; color: string }
> = {
  PUBLIC: { label: "Công khai", icon: Globe, color: "text-[#355B9F]" },
  FRIENDS: { label: "Bạn bè", icon: Users, color: "text-[#4C6544]" },
  PRIVATE: { label: "Riêng tư", icon: Lock, color: "text-[#56423D]" },
};

function formatJoinDate(iso: string) {
  const d = new Date(iso);
  return `Tham gia từ Tháng ${d.getMonth() + 1}/${d.getFullYear()}`;
}

function formatShortDate(start: string | null, fallback: string) {
  const d = new Date(start || fallback);
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function ProfileClient({
  user: initialUser,
  trips,
  footprintPoints,
  friendCount,
  initialPendingFriends,
  signOutAction,
  archiveStats,
}: ProfileClientProps) {
  const [profile, setProfile] = useState(initialUser);
  const [activeTab, setActiveTab] = useState<
    "journals" | "footprint" | "passport" | "settings"
  >("journals");
  const [journalView, setJournalView] = useState<"cards" | "shelf">("cards");

  const unlockedStampIds = useMemo(() => {
    const inputs = [
      ...footprintPoints.map((p) => ({
        lat: p.lat,
        lng: p.lng,
        provinceName: p.provinceName,
        tripTitle: p.tripTitle,
      })),
      ...trips.map((t) => ({
        tripTitle: t.title,
      })),
    ];
    return detectUnlockedStamps(inputs);
  }, [footprintPoints, trips]);
  const [friendsOpen, setFriendsOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(initialPendingFriends);

  // Edit Profile modal state
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState(initialUser.displayName || "");
  const [editBio, setEditBio] = useState(initialUser.bio || "");
  const [editLocation, setEditLocation] = useState(initialUser.location || "");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  // Footprint map state
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [selectedPoint, setSelectedPoint] = useState<FootprintPoint | null>(
    footprintPoints[0] || null
  );

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const totalGpsPhotos = useMemo(
    () => trips.reduce((sum, t) => sum + t.gpsCount, 0),
    [trips]
  );
  const totalDistanceKm = useMemo(
    () =>
      Math.round(
        trips.reduce((sum, t) => sum + (t.totalDistanceKm || 0), 0) * 10
      ) / 10,
    [trips]
  );

  // Initialize Footprint Map when tab === "footprint"
  useEffect(() => {
    if (activeTab !== "footprint" || !mapContainerRef.current) return;

    const center: [number, number] =
      footprintPoints.length > 0
        ? [footprintPoints[0].lng, footprintPoints[0].lat]
        : [106.7, 14.0];

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center,
      zoom: footprintPoints.length > 0 ? 5.5 : 4.8,
    });

    map.on("load", () => {
      footprintPoints.forEach((pt, idx) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className =
          "flex h-8 w-8 items-center justify-center rounded-full border-3 border-white bg-[#A9472F] font-mono text-[11px] font-bold text-white shadow-md transition-transform hover:scale-115 cursor-pointer";
        el.textContent = String(idx + 1);
        el.onclick = () => {
          setSelectedPoint(pt);
          map.flyTo({ center: [pt.lng, pt.lat], zoom: 12, speed: 1.2 });
        };

        new maplibregl.Marker({ element: el })
          .setLngLat([pt.lng, pt.lat])
          .addTo(map);
      });
    });

    mapRef.current = map;
    const t = setTimeout(() => map.resize(), 200);

    return () => {
      clearTimeout(t);
      map.remove();
      mapRef.current = null;
    };
  }, [activeTab, footprintPoints]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: editName,
          bio: editBio,
          location: editLocation,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setProfile((prev) => ({
          ...prev,
          displayName: data.user.displayName,
          bio: data.user.bio,
          location: data.user.location,
        }));
        setEditOpen(false);
        showToast("Đã cập nhật hồ sơ cá nhân!");
      }
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveDefaultVisibility = async (nextVis: string) => {
    setSavingSettings(true);
    setProfile((prev) => ({ ...prev, defaultVisibility: nextVis }));
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ defaultVisibility: nextVis }),
      });
      if (res.ok) {
        showToast("Đã lưu cài đặt quyền riêng tư mặc định!");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const handleShareProfile = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(`Đã sao chép trang cá nhân @${profile.username}!`);
    } catch {
      showToast("Sao chép đường dẫn trên thanh địa chỉ để chia sẻ!");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1B1C1A]">
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-[#EAE2D9]/60 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-4 px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link href="/" className="inline-flex shrink-0 items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#A9472F] text-white shadow-sm">
                <Compass className="h-4 w-4" />
              </span>
              <span className="font-headline text-[18px] font-bold tracking-tight text-[#1B1C1A]">
                WanderLog
              </span>
            </Link>
            <span className="hidden text-[#EAE2D9] sm:inline">/</span>
            <Link
              href="/"
              className="hidden items-center gap-1 rounded-lg px-2 py-1 text-[12.5px] font-medium text-[#65463B] transition hover:bg-[#FAF8F5] hover:text-[#A9472F] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kho ký ức</span>
            </Link>
            <Link
              href="/?view=wrapbooks"
              className="hidden items-center gap-1 rounded-lg px-2 py-1 text-[12.5px] font-medium text-[#65463B] transition hover:bg-[#FAF8F5] hover:text-[#A9472F] sm:inline-flex"
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>Tủ sổ Wrapbook</span>
            </Link>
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
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#A9472F] px-3.5 py-1.5 text-[13px] font-medium text-white shadow-sm transition hover:bg-[#BD553B] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Tạo Wrapbook</span>
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A9472F] bg-[#FADCD5]/70 py-1 pl-1 pr-2">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={`@${profile.username}`}
                  className="h-6 w-6 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#A9472F] text-[11px] font-bold text-white">
                  {(profile.displayName || profile.username)
                    .slice(0, 1)
                    .toUpperCase()}
                </span>
              )}
              <span className="hidden font-mono-meta text-[11px] font-medium text-[#A9472F] xl:inline">
                @{profile.username}
              </span>
              <form action={signOutAction}>
                <button
                  type="submit"
                  title="Đăng xuất"
                  className="rounded-full p-1 text-[#A9472F] transition hover:bg-white/70 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Profile Canvas */}
      <main className="flex-1 bg-[#FAF8F5] pb-24">
        <div className="mx-auto max-w-[1160px] px-4 pt-8 lg:px-8">
          {/* Top Profile Card */}
          <section className="scrap-shadow relative mb-8 rounded-[16px] border border-[#EAE2D9]/70 bg-white p-6 lg:p-8">
            <div
              className="washi-tape pointer-events-none absolute -top-3 left-10 h-5 w-24 rounded-[2px] bg-[#C2593F]/55"
              style={{ transform: "rotate(-2deg)" }}
            />

            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center lg:gap-8">
              {/* Tilted Polaroid Avatar */}
              <div
                className="scrap-shadow shrink-0 rounded-[2px] border border-[#EAE8E5] bg-white p-2 pb-5"
                style={{ transform: "rotate(-3deg)" }}
              >
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.displayName || profile.username}
                    className="h-28 w-28 rounded-[2px] object-cover lg:h-32 lg:w-32"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-[2px] bg-[#FADCD5] font-headline text-4xl font-bold text-[#A9472F] lg:h-32 lg:w-32">
                    {(profile.displayName || profile.username)
                      .slice(0, 1)
                      .toUpperCase()}
                  </div>
                )}
                <p className="mt-2 text-center font-mono-meta text-[10px] text-[#56423D]">
                  35mm · VN
                </p>
              </div>

              {/* Info & Actions */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-headline text-[30px] font-bold leading-tight text-[#1B1C1A] lg:text-[36px]">
                    {profile.displayName || profile.username}
                  </h1>
                  <span className="rounded-full border border-[#EAE2D9] bg-[#F5F3F0] px-3 py-1 font-mono-meta text-[12px] font-medium text-[#A9472F]">
                    @{profile.username}
                  </span>
                </div>

                <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#56423D]">
                  {profile.bio ||
                    "Ghi lại những chuyến đi bằng ảnh phim, băng keo washi và tọa độ GPS từng chặng dừng chân."}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-[#56423D]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#A9472F]" />
                    {profile.location || "Việt Nam"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#4C6544]" />
                    {formatJoinDate(profile.createdAt)}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditName(profile.displayName || "");
                      setEditBio(profile.bio || "");
                      setEditLocation(profile.location || "");
                      setEditOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#30312F] px-4 py-2 text-[12px] font-medium text-[#F2F0ED] transition hover:bg-[#1B1C1A] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Chỉnh sửa hồ sơ
                  </button>
                  <button
                    type="button"
                    onClick={handleShareProfile}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE2D9] bg-white px-4 py-2 text-[12px] font-medium text-[#1B1C1A] transition hover:bg-[#F5F3F0] cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#A9472F]" />
                    Chia sẻ trang
                  </button>
                </div>
              </div>
            </div>

            {/* 4-Column Unified Memory Archive & Wrapbook Stats Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#EAE2D9]/70 pt-5 sm:grid-cols-4">
              <div className="rounded-[12px] border border-[#EAE2D9]/70 bg-[#FAF8F5] p-3.5">
                <p className="font-mono-meta text-[11px] uppercase tracking-wider text-[#65463B]">
                  Khoảnh khắc
                </p>
                <p className="mt-1 font-headline text-[26px] font-bold text-[#A9472F]">
                  {archiveStats?.totalMemories ?? totalGpsPhotos}
                </p>
              </div>
              <div className="rounded-[12px] border border-[#EAE2D9]/70 bg-[#FAF8F5] p-3.5">
                <p className="font-mono-meta text-[11px] uppercase tracking-wider text-[#65463B]">
                  Cuốn Wrapbook
                </p>
                <p className="mt-1 font-headline text-[26px] font-bold text-[#4C6544]">
                  {trips.length}
                </p>
              </div>
              <div className="rounded-[12px] border border-[#EAE2D9]/70 bg-[#FAF8F5] p-3.5">
                <p className="font-mono-meta text-[11px] uppercase tracking-wider text-[#65463B]">
                  Bộ sưu tập
                </p>
                <p className="mt-1 font-headline text-[26px] font-bold text-[#355B9F]">
                  {archiveStats?.collectionCount ?? 0}
                </p>
              </div>
              <div className="rounded-[12px] border border-[#EAE2D9]/40 bg-[#FAF8F5] p-3.5">
                <p className="font-mono-meta text-[11px] uppercase tracking-wider text-[#56423D]">
                  Bạn đồng hành
                </p>
                <p className="mt-1 font-headline text-[26px] font-bold text-[#7D4E6D]">
                  {friendCount}
                </p>
              </div>
            </div>
          </section>

          {/* Passport Stamps Collection */}
          <section className="scrap-shadow mb-8 rounded-[16px] border border-[#EAE2D9]/70 bg-[#EADBC8]/70 p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono-meta text-[11px] font-medium uppercase tracking-widest text-[#A9472F]">
                  Hộ chiếu hành trình
                </span>
                <h2 className="font-headline text-[22px] font-bold text-[#1B1C1A]">
                  Bộ sưu tập dấu mộc ({trips.length})
                </h2>
              </div>
              <span className="font-mono-meta text-[11px] text-[#56423D]">
                Tự động đóng dấu khi tạo chuyến đi mới
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {trips.slice(0, 6).map((trip, idx) => {
                const color = STAMP_COLORS[idx % STAMP_COLORS.length];
                const rot = idx % 2 === 0 ? -6 : 5;
                const year = new Date(trip.startDate || trip.createdAt).getFullYear();
                const shortTitle = trip.title.slice(0, 11).toUpperCase();

                return (
                  <Link
                    key={trip.id}
                    href={`/trips/${trip.slug}`}
                    title={trip.title}
                    style={{ transform: `rotate(${rot}deg)` }}
                    className="group transition-transform hover:scale-105"
                  >
                    <svg
                      width="94"
                      height="94"
                      viewBox="0 0 94 94"
                      style={{ color }}
                      className="opacity-85 transition-opacity group-hover:opacity-100"
                    >
                      {idx % 2 === 0 ? (
                        <>
                          <circle
                            cx="47"
                            cy="47"
                            r="42"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeDasharray="4 2"
                          />
                          <circle
                            cx="47"
                            cy="47"
                            r="35"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.2"
                          />
                        </>
                      ) : (
                        <rect
                          x="6"
                          y="14"
                          width="82"
                          height="66"
                          rx="8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeDasharray="5 2"
                        />
                      )}
                      <text
                        x="47"
                        y="32"
                        textAnchor="middle"
                        fontSize="7"
                        fontWeight="600"
                        fill="currentColor"
                        letterSpacing="1.2"
                      >
                        WANDERLOG
                      </text>
                      <text
                        x="47"
                        y="51"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fill="currentColor"
                      >
                        {shortTitle}
                      </text>
                      <text
                        x="47"
                        y="66"
                        textAnchor="middle"
                        fontSize="8"
                        fill="currentColor"
                      >
                        {year} · {trip.gpsCount} GPS
                      </text>
                    </svg>
                  </Link>
                );
              })}

              {/* Next Destination Slot */}
              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full border-2 border-dashed border-[#8A726C]/60 bg-white/40 text-center text-[#56423D] transition hover:border-[#A9472F] hover:bg-white/80 hover:text-[#A9472F] cursor-pointer"
              >
                <Plus className="h-5 w-5" />
                <span className="mt-1 text-[10px] font-medium">Điểm tiếp theo</span>
              </button>
            </div>
          </section>

          {/* Profile Navigation Tabs */}
          <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[#EAE2D9]/60 pb-3">
            {(
              [
                { id: "journals", label: `Sổ tay hành trình (${trips.length})`, icon: BookOpen },
                { id: "footprint", label: `Bản đồ dấu chân (${footprintPoints.length})`, icon: MapIcon },
                { id: "passport", label: `Hộ chiếu đóng mộc (${unlockedStampIds.size}/${VIETNAM_PASSPORT_STAMPS.length})`, icon: Award },
                { id: "settings", label: "Cài đặt mặc định", icon: Settings },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium transition cursor-pointer ${
                    active
                      ? "bg-[#30312F] text-[#F2F0ED] shadow-sm"
                      : "border border-[#EAE2D9] bg-white text-[#1B1C1A] hover:bg-[#F5F3F0]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Journals Grid / Wrapbook Bookshelf */}
          {activeTab === "journals" && (
            <div className="space-y-5">
              {trips.length > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono-meta text-[11px] uppercase tracking-wider text-[#56423D]">
                    {trips.length} cuốn sổ hành trình
                  </p>
                  <div className="inline-flex items-center rounded-full border border-[#EAE2D9] bg-white p-0.5 text-[12px] font-medium">
                    <button
                      type="button"
                      onClick={() => setJournalView("cards")}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition cursor-pointer ${
                        journalView === "cards"
                          ? "bg-[#A9472F] text-white"
                          : "text-[#56423D] hover:text-[#1B1C1A]"
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                      <span>Thẻ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setJournalView("shelf")}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition cursor-pointer ${
                        journalView === "shelf"
                          ? "bg-[#A9472F] text-white"
                          : "text-[#56423D] hover:text-[#1B1C1A]"
                      }`}
                    >
                      <BookMarked className="h-3.5 w-3.5" />
                      <span>Kệ sách</span>
                    </button>
                  </div>
                </div>
              )}

              {journalView === "shelf" && trips.length > 0 ? (
                <section className="rounded-3xl border border-[#E5D7C8] bg-gradient-to-b from-[#F5EFE6] to-[#EDE2D3] px-6 pt-9 pb-6 shadow-inner">
                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {trips.map((trip, idx) => {
                      const palette = [
                        { bg: "#8C3B28", text: "#FAF3E8", accent: "#E7C496" },
                        { bg: "#354B3B", text: "#F4F6F0", accent: "#D5DFC8" },
                        { bg: "#23354F", text: "#F1F5FA", accent: "#BDD0EE" },
                        { bg: "#252321", text: "#F6F2EC", accent: "#E6C79C" },
                        { bg: "#E9DFD1", text: "#2A231F", accent: "#A9472F" },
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
                              clipPath:
                                "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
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
                            <h3 className="font-headline text-[19px] font-bold leading-snug line-clamp-2">
                              {trip.title}
                            </h3>
                            <div className="font-mono-meta text-[10px] opacity-75">
                              {formatShortDate(trip.startDate, trip.createdAt)}
                            </div>
                          </div>

                          <div className="pl-2.5 flex items-center justify-between font-mono-meta text-[9.5px] opacity-80">
                            <span>{trip.totalDistanceKm} km</span>
                            <span className="inline-flex items-center gap-1 transition group-hover:translate-x-0.5">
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
                  <div className="mt-6 h-3.5 w-full rounded-full bg-gradient-to-b from-[#C7A17A] to-[#9E7854] shadow-[0_8px_18px_rgba(45,30,18,0.28)]" />
                </section>
              ) : (
                <section className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {trips.map((trip, idx) => {
                const vis = VIS_META[trip.visibility] || VIS_META.PRIVATE;
                const VisIcon = vis.icon;
                const washi = WASHI_COLORS[idx % WASHI_COLORS.length];
                return (
                  <Link
                    key={trip.id}
                    href={`/trips/${trip.slug}`}
                    className="scrap-shadow group relative flex flex-col justify-between rounded-[6px] border border-[#EAE2D9]/60 bg-white p-4 transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div
                      className={`washi-tape pointer-events-none absolute -top-2.5 left-8 h-5 w-20 rounded-[2px] ${washi}`}
                      style={{
                        transform: idx % 2 === 0 ? "rotate(-3deg)" : "rotate(3deg)",
                      }}
                    />
                    <div>
                      <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-[2px] bg-[#EFEEEB]">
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

                      <div className="mb-1 flex items-center justify-between text-[11px]">
                        <span className="font-mono-meta font-medium text-[#A9472F]">
                          {formatShortDate(trip.startDate, trip.createdAt)}
                        </span>
                        <span className="font-mono-meta text-[#56423D]">
                          {trip.gpsCount} GPS · {trip.totalDistanceKm} km
                        </span>
                      </div>

                      <h3 className="font-headline text-[21px] font-semibold italic text-[#1B1C1A] group-hover:text-[#A9472F]">
                        {trip.title}
                      </h3>
                      {trip.description && (
                        <p className="mt-1 line-clamp-2 text-[13px] text-[#56423D]">
                          {trip.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#EAE2D9]/40 pt-3">
                      <span className="font-mono-meta text-[11px] text-[#56423D]">
                        {trip.photoCount} ảnh
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A9472F]">
                        Mở sổ tay
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}

              {trips.length === 0 && (
                <div className="col-span-full rounded-[16px] border-2 border-dashed border-[#EAE2D9] bg-white/70 p-10 text-center">
                  <p className="font-headline text-xl font-semibold text-[#1B1C1A]">
                    Chưa có cuốn sổ hành trình nào
                  </p>
                  <p className="mt-1 text-sm text-[#56423D]">
                    Bắt đầu tải ảnh từ chuyến đi đầu tiên để đóng dấu mộc vào hộ
                    chiếu của bạn.
                  </p>
                  <button
                    type="button"
                    onClick={() => setUploadOpen(true)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#A9472F] px-5 py-2 text-xs font-medium text-white hover:bg-[#BD553B] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Tạo chuyến đi đầu tiên
                  </button>
                </div>
              )}
                </section>
              )}
            </div>
          )}

          {/* TAB 2: Footprint Map */}
          {activeTab === "footprint" && (
            <section className="scrap-shadow relative overflow-hidden rounded-[18px] border border-[#EAE2D9] bg-white">
              <div className="relative h-[520px] w-full bg-[#F2F5F0]">
                <div ref={mapContainerRef} className="h-full w-full" />

                <div className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#EAE2D9] bg-white/95 px-3.5 py-2 shadow-sm">
                  <Route className="h-4 w-4 text-[#A9472F]" />
                  <span className="text-[12px] font-medium text-[#1B1C1A]">
                    Bản đồ dấu chân: {footprintPoints.length} điểm ảnh GPS ·{" "}
                    {totalDistanceKm} km
                  </span>
                </div>

                {selectedPoint && (
                  <div className="scrap-shadow-lg absolute bottom-4 left-4 right-4 z-10 flex items-center gap-3.5 rounded-[16px] border border-[#EAE2D9] bg-white/95 p-3.5 backdrop-blur-md sm:left-auto sm:w-[360px]">
                    <img
                      src={selectedPoint.imageUrl}
                      alt={selectedPoint.caption || selectedPoint.tripTitle}
                      className="h-14 w-14 shrink-0 rounded-[8px] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-headline text-[15px] font-semibold italic text-[#1B1C1A]">
                        {selectedPoint.caption ||
                          selectedPoint.provinceName ||
                          selectedPoint.tripTitle}
                      </p>
                      <p className="font-mono-meta text-[11px] text-[#A9472F]">
                        {selectedPoint.lat.toFixed(4)}°N ·{" "}
                        {selectedPoint.lng.toFixed(4)}°E
                      </p>
                      <Link
                        href={
                          selectedPoint.tripSlug
                            ? `/trips/${selectedPoint.tripSlug}`
                            : "/"
                        }
                        prefetch={false}
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#355B9F] hover:underline"
                      >
                        {selectedPoint.tripSlug
                          ? `Mở sổ: ${selectedPoint.tripTitle}`
                          : "Mở trong Kho ký ức"}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                )}

                {footprintPoints.length === 0 && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#FAF8F5]/75">
                    <div className="rounded-2xl border border-[#EAE2D9] bg-white px-6 py-4 text-center shadow-sm">
                      <p className="font-headline text-lg font-semibold text-[#1B1C1A]">
                        Chưa có điểm GPS nào được ghim
                      </p>
                      <p className="mt-1 text-xs text-[#56423D]">
                        Mở một chuyến đi bất kỳ và chuyển sang chế độ Bản đồ để
                        bấm ghim vị trí cho ảnh.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* TAB 2.5: Vietnam Travel Passport Stamps */}
          {activeTab === "passport" && (
            <section className="scrap-shadow rounded-[18px] border border-[#EAE2D9]/80 bg-[#FBF9F5] p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE2D9]/60 pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A9472F]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#A9472F]">
                    <Award className="h-3.5 w-3.5" />
                    Hộ chiếu du lịch Việt Nam
                  </div>
                  <h2 className="mt-2 font-headline text-[24px] font-bold italic text-[#1B1C1A]">
                    Bộ sưu tập Mộc tỉnh thành
                  </h2>
                  <p className="mt-1 text-[13px] text-[#56423D]">
                    Mỗi khi bạn ghim tọa độ GPS hoặc đặt tên chuyến đi đi qua một địa danh, dấu mộc riêng sẽ tự động được đóng vào hộ chiếu.
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <div className="font-mono-meta text-[13px] font-bold text-[#A9472F]">
                    Đã mở khóa {unlockedStampIds.size} / {VIETNAM_PASSPORT_STAMPS.length} địa danh
                  </div>
                  <div className="h-2.5 w-48 overflow-hidden rounded-full bg-[#EADFD9]">
                    <div
                      className="h-full rounded-full bg-[#A9472F] transition-all duration-500"
                      style={{
                        width: `${Math.round(
                          (unlockedStampIds.size / VIETNAM_PASSPORT_STAMPS.length) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {VIETNAM_PASSPORT_STAMPS.map((stamp, idx) => {
                  const unlocked = unlockedStampIds.has(stamp.id);
                  const tilt = idx % 2 === 0 ? "-2deg" : "2deg";
                  return (
                    <div
                      key={stamp.id}
                      className={`relative flex flex-col items-center justify-between rounded-[14px] p-4 text-center transition ${
                        unlocked
                          ? "bg-white shadow-sm"
                          : "border-2 border-dashed border-[#EAE2D9]/80 bg-[#F5F2EC]/60 opacity-60 grayscale"
                      }`}
                      style={
                        unlocked
                          ? {
                              border: `2px solid ${stamp.color}`,
                              transform: `rotate(${tilt})`,
                            }
                          : undefined
                      }
                    >
                      <div
                        className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-dashed"
                        style={{
                          borderColor: unlocked ? stamp.color : "#B8A59E",
                          backgroundColor: unlocked ? `${stamp.color}12` : "transparent",
                        }}
                      >
                        <span className="text-[26px] leading-none">{stamp.emblem}</span>
                        <span
                          className="mt-0.5 font-mono-meta text-[9px] font-bold tracking-widest"
                          style={{ color: unlocked ? stamp.color : "#8A726C" }}
                        >
                          {stamp.code}
                        </span>
                      </div>

                      <div className="mt-3">
                        <p
                          className="font-headline text-[16px] font-bold"
                          style={{ color: unlocked ? stamp.color : "#56423D" }}
                        >
                          {stamp.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#56423D]">
                          {stamp.tagline}
                        </p>
                      </div>

                      <div className="mt-3">
                        {unlocked ? (
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-meta text-[9px] font-bold uppercase tracking-wider text-white"
                            style={{ backgroundColor: stamp.color }}
                          >
                            <Check className="h-2.5 w-2.5" />
                            Đã đóng mộc
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#EAE2D9] px-2.5 py-0.5 text-[10px] text-[#8A726C]">
                            <Lock className="h-2.5 w-2.5" />
                            Chưa ghé thăm
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* TAB 3: Default Settings */}
          {activeTab === "settings" && (
            <section className="scrap-shadow max-w-2xl rounded-[16px] border border-[#EAE2D9]/70 bg-white p-6">
              <h2 className="font-headline text-[22px] font-bold text-[#1B1C1A]">
                Cài đặt mặc định cho sổ tay mới
              </h2>
              <p className="mt-1 text-[13px] text-[#56423D]">
                Chọn quyền hiển thị mặc định mỗi khi bạn bắt đầu một cuốn sổ du
                lịch mới.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(
                  [
                    {
                      id: "FRIENDS",
                      label: "Bạn bè",
                      desc: "Chỉ bạn bè đã kết nối mới xem được",
                      icon: Users,
                    },
                    {
                      id: "PUBLIC",
                      label: "Công khai",
                      desc: "Ai có liên kết đều xem được",
                      icon: Globe,
                    },
                    {
                      id: "PRIVATE",
                      label: "Riêng tư",
                      desc: "Chỉ mình bạn nhìn thấy cuốn sổ",
                      icon: Lock,
                    },
                  ] as const
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = profile.defaultVisibility === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={savingSettings}
                      onClick={() => handleSaveDefaultVisibility(opt.id)}
                      className={`flex flex-col items-start rounded-[14px] border p-4 text-left transition cursor-pointer ${
                        active
                          ? "border-[#A9472F] bg-[#FADCD5]/30 ring-1 ring-[#A9472F]"
                          : "border-[#EAE2D9] bg-[#FAF8F5] hover:bg-white"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <Icon
                          className={`h-4 w-4 ${
                            active ? "text-[#A9472F]" : "text-[#56423D]"
                          }`}
                        />
                        {active && <Check className="h-4 w-4 text-[#A9472F]" />}
                      </div>
                      <p className="mt-2.5 text-[14px] font-semibold text-[#1B1C1A]">
                        {opt.label}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#56423D]">
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Edit Profile Modal */}
      {editOpen && (
        <div
          onClick={() => setEditOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[2px]"
        >
          <form
            onSubmit={handleSaveProfile}
            onClick={(e) => e.stopPropagation()}
            className="scrap-shadow-lg w-full max-w-md rounded-[20px] border border-[#EAE2D9] bg-white p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-headline text-[22px] font-bold text-[#1B1C1A]">
                Chỉnh sửa hồ sơ
              </h2>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="rounded-full p-1.5 text-[#56423D] hover:bg-[#F5F3F0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#56423D]">
                  Tên hiển thị
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="VD: Minh Anh"
                  className="w-full rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1B1C1A] outline-none focus:border-[#A9472F] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#56423D]">
                  Nơi sinh sống
                </label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  placeholder="VD: Cần Thơ, Việt Nam"
                  className="w-full rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1B1C1A] outline-none focus:border-[#A9472F] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#56423D]">
                  Giới thiệu ngắn
                </label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  placeholder="Đôi dòng về sở thích du lịch, chụp ảnh phim của bạn..."
                  className="w-full rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1B1C1A] outline-none focus:border-[#A9472F] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="rounded-full border border-[#EAE2D9] px-4 py-2 text-xs font-medium text-[#1B1C1A] hover:bg-[#F5F3F0] cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#A9472F] px-5 py-2 text-xs font-medium text-white hover:bg-[#BD553B] disabled:opacity-60 cursor-pointer"
              >
                {savingProfile && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Lưu thay đổi
              </button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-16 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#30312F] px-4 py-2 text-[12px] font-medium text-[#F2F0ED] shadow-lg"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FFB4A2]" />
          <span>{toast}</span>
        </div>
      )}

      <TripUploader
        mode="modal"
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
      />
      <FriendsDrawer
        open={friendsOpen}
        onClose={() => setFriendsOpen(false)}
        currentUsername={profile.username}
        onPendingChange={setPendingCount}
      />
    </div>
  );
}
