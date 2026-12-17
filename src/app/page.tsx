import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { Compass } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { LoginButton } from "@/components/LoginButton";
import { TripLibraryClient } from "@/components/TripLibraryClient";

async function HomeContent() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const dbUser = user
    ? await prisma.user.findUnique({ where: { id: user.id } })
    : null;

  async function signOut() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/");
  }

  if (!user || !dbUser) {
    return (
      <div className="paper-dots flex min-h-screen flex-col bg-[#FAF8F5] text-[#1B1C1A]">
        <header className="sticky top-0 z-40 border-b border-[#DDC0BA]/60 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between px-4 lg:px-6">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#9D3D26] text-white shadow-sm">
                <Compass className="h-4 w-4" />
              </span>
              <span className="font-headline text-[18px] font-bold tracking-tight">
                WanderLog
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DDC0BA] bg-white px-4 py-1.5 font-mono-meta text-[11px] uppercase tracking-wider text-[#9D3D26] shadow-xs">
            Sổ dán du lịch phi bố cục &amp; Bản đồ GPS
          </span>

          <h1 className="font-headline mt-6 text-[36px] font-bold leading-tight text-[#1B1C1A] sm:text-[54px]">
            Dán ảnh, viết nhật ký &amp;{" "}
            <span className="italic text-[#9D3D26]">giữ trọn</span> tọa độ mỗi
            chuyến đi.
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#56423D]">
            Tự do xoay nghiêng khung ảnh Polaroid/Bưu ảnh, dán băng keo Washi và
            sticker, vẽ doodle, đổi màu giấy theo tâm trạng, bật bản đồ GPS bất
            cứ lúc nào và kết bạn qua @username.
          </p>

          <div className="mt-8">
            <LoginButton />
          </div>
        </main>
      </div>
    );
  }

  const [trips, pendingFriendsCount] = await Promise.all([
    prisma.trip.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        photos: { select: { id: true, lat: true, lng: true, imageUrl: true } },
      },
    }),
    prisma.friendship.count({
      where: { addresseeId: user.id, status: "PENDING" },
    }),
  ]);

  const serializedTrips = trips.map((t) => {
    const rawCanvas =
      t.canvasItems && typeof t.canvasItems === "object" && !Array.isArray(t.canvasItems)
        ? (t.canvasItems as Record<string, unknown>)
        : null;
    const rawCover =
      rawCanvas?.wrapbookCover &&
      typeof rawCanvas.wrapbookCover === "object" &&
      !Array.isArray(rawCanvas.wrapbookCover)
        ? (rawCanvas.wrapbookCover as Record<string, unknown>)
        : null;

    const coverColor =
      typeof rawCover?.color === "string" && /^#[0-9a-fA-F]{6}$/.test(rawCover.color)
        ? rawCover.color
        : null;
    const coverSubtitle =
      typeof rawCover?.subtitle === "string" && rawCover.subtitle.trim()
        ? rawCover.subtitle.trim()
        : null;
    const coverPhotoId =
      typeof rawCover?.coverPhotoId === "string" ? rawCover.coverPhotoId : null;
    const matchedCoverPhoto = coverPhotoId
      ? t.photos.find((p) => p.id === coverPhotoId)?.imageUrl || null
      : null;

    const items = Array.isArray(t.canvasItems)
      ? t.canvasItems
      : Array.isArray(rawCanvas?.items)
        ? rawCanvas.items
        : [];
    const noteCount = items.filter(
      (i: unknown) =>
        i &&
        typeof i === "object" &&
        ((i as { type?: string }).type === "note" ||
          (i as { kind?: string }).kind === "note")
    ).length;

    const wrapbookPages = Array.isArray(rawCanvas?.wrapbookPages)
      ? rawCanvas.wrapbookPages
      : [];

    return {
      id: t.id,
      title: t.title,
      slug: t.slug,
      description: t.description,
      coverUrl: matchedCoverPhoto || t.coverUrl || t.photos[0]?.imageUrl || null,
      coverColor,
      coverSubtitle,
      wrapbookCover: rawCover
        ? {
            color: coverColor || "#EAE5DC",
            subtitle: coverSubtitle || "",
            coverPhotoId,
            layout: typeof rawCover.layout === "string" ? rawCover.layout : undefined,
            texture: typeof rawCover.texture === "string" ? rawCover.texture : undefined,
            fontStyle: typeof rawCover.fontStyle === "string" ? rawCover.fontStyle : undefined,
            foilColor: typeof rawCover.foilColor === "string" ? rawCover.foilColor : undefined,
            customTitle: typeof rawCover.customTitle === "string" ? rawCover.customTitle : undefined,
            badgeText: typeof rawCover.badgeText === "string" ? rawCover.badgeText : undefined,
            showRibbon: typeof rawCover.showRibbon === "boolean" ? rawCover.showRibbon : undefined,
            photoFocal: typeof rawCover.photoFocal === "string" ? rawCover.photoFocal : undefined,
          }
        : null,
      pageCount: wrapbookPages.length,
      visibility: t.visibility,
      totalDistanceKm: t.totalDistanceKm,
      startDate: t.startDate ? t.startDate.toISOString() : null,
      endDate: t.endDate ? t.endDate.toISOString() : null,
      createdAt: t.createdAt.toISOString(),
      photoCount: t.photos.length,
      gpsCount: t.photos.filter((p) => p.lat !== null && p.lng !== null).length,
      noteCount,
    };
  });

  return (
    <TripLibraryClient
      user={{
        username: dbUser.username,
        displayName: dbUser.displayName,
        avatarUrl: dbUser.avatarUrl,
      }}
      trips={serializedTrips}
      initialPendingFriends={pendingFriendsCount}
      signOutAction={signOut}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="paper-dots flex min-h-screen items-center justify-center bg-[#FAF8F5] text-sm text-[#56423D]">
          Đang mở tủ sổ hành trình...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}