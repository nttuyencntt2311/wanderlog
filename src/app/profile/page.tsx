import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { ProfileClient, type FootprintPoint } from "@/components/ProfileClient";

async function ProfileContent() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    redirect("/");
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: authUser.id },
  });

  if (!dbUser) {
    redirect("/");
  }

  const [trips, friendCount, pendingCount, totalMemories, favoriteMemories, collectionCount, topCategoriesRaw, allGpsPhotos] = await Promise.all([
    prisma.trip.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: "desc" },
      include: {
        photos: {
          orderBy: { sortOrder: "asc" },
          select: {
            id: true,
            imageUrl: true,
            lat: true,
            lng: true,
            caption: true,
            provinceName: true,
          },
        },
      },
    }),
    prisma.friendship.count({
      where: {
        status: "ACCEPTED",
        OR: [{ requesterId: dbUser.id }, { addresseeId: dbUser.id }],
      },
    }),
    prisma.friendship.count({
      where: {
        addresseeId: dbUser.id,
        status: "PENDING",
      },
    }),
    prisma.photo.count({
      where: { OR: [{ userId: dbUser.id }, { trip: { userId: dbUser.id } }] },
    }),
    prisma.photo.count({
      where: {
        isFavorite: true,
        OR: [{ userId: dbUser.id }, { trip: { userId: dbUser.id } }],
      },
    }),
    prisma.memoryCollection.count({
      where: { userId: dbUser.id },
    }),
    prisma.memoryCategory.findMany({
      where: { userId: dbUser.id },
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { photos: true } } },
    }),
    prisma.photo.findMany({
      where: {
        lat: { not: null },
        lng: { not: null },
        OR: [{ userId: dbUser.id }, { trip: { userId: dbUser.id } }],
      },
      orderBy: { createdAt: "desc" },
      take: 200,
      select: {
        id: true,
        lat: true,
        lng: true,
        imageUrl: true,
        caption: true,
        provinceName: true,
        trip: { select: { title: true, slug: true } },
      },
    }),
  ]);

  const topCategories = topCategoriesRaw
    .filter((c) => c._count.photos > 0)
    .sort((a, b) => b._count.photos - a._count.photos)
    .slice(0, 6)
    .map((c) => ({
      id: c.id,
      name: c.name,
      color: c.color,
      photoCount: c._count.photos,
    }));

  const footprintPoints: FootprintPoint[] = [];
  const tripCards = trips.map((t) => {
    const gpsPhotos = t.photos.filter((p) => p.lat !== null && p.lng !== null);
    gpsPhotos.forEach((p) => {
      footprintPoints.push({
        id: p.id,
        lat: p.lat!,
        lng: p.lng!,
        imageUrl: p.imageUrl,
        caption: p.caption,
        provinceName: p.provinceName,
        tripTitle: t.title,
        tripSlug: t.slug,
      });
    });

    return {
      id: t.id,
      title: t.title,
      slug: t.slug,
      description: t.description,
      coverUrl: t.coverUrl || t.photos[0]?.imageUrl || null,
      visibility: t.visibility,
      totalDistanceKm: t.totalDistanceKm,
      startDate: t.startDate?.toISOString() ?? null,
      endDate: t.endDate?.toISOString() ?? null,
      createdAt: t.createdAt.toISOString(),
      photoCount: t.photos.length,
      gpsCount: gpsPhotos.length,
    };
  });

  async function signOutAction() {
    "use server";
    const supa = await createClient();
    await supa.auth.signOut();
    redirect("/");
  }

  const seenFootprint = new Set(footprintPoints.map((f) => f.id));
  for (const p of allGpsPhotos) {
    if (seenFootprint.has(p.id) || p.lat === null || p.lng === null) continue;
    seenFootprint.add(p.id);
    footprintPoints.push({
      id: p.id,
      lat: p.lat,
      lng: p.lng,
      imageUrl: p.imageUrl,
      caption: p.caption,
      provinceName: p.provinceName,
      tripTitle: p.trip?.title || "Kho ký ức",
      tripSlug: p.trip?.slug || "",
    });
  }

  return (
    <ProfileClient
      archiveStats={{
        totalMemories,
        favoriteMemories,
        collectionCount,
        topCategories,
      }}
      user={{
        id: dbUser.id,
        username: dbUser.username,
        displayName: dbUser.displayName,
        avatarUrl: dbUser.avatarUrl,
        bio: dbUser.bio,
        location: dbUser.location,
        defaultVisibility: dbUser.defaultVisibility,
        createdAt: dbUser.createdAt.toISOString(),
      }}
      trips={tripCards}
      footprintPoints={footprintPoints}
      friendCount={friendCount}
      initialPendingFriends={pendingCount}
      signOutAction={signOutAction}
    />
  );
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="paper-dots flex min-h-screen items-center justify-center bg-[#FAF8F5] text-sm text-[#56423D]">
          Đang mở trang cá nhân...
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
