import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ScrapbookWorkspace } from "@/components/ScrapbookWorkspace";
import type { CanvasItem } from "@/components/StickerStudio";

async function TripDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug: rawSlug } = await params;
  let decodedSlug = rawSlug;
  try {
    decodedSlug = decodeURIComponent(rawSlug);
  } catch {
    decodedSlug = rawSlug;
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [dbUser, pendingFriendsCount, trip] = await Promise.all([
    user ? prisma.user.findUnique({ where: { id: user.id } }) : null,
    user
      ? prisma.friendship.count({
          where: { addresseeId: user.id, status: "PENDING" },
        })
      : 0,
    prisma.trip.findFirst({
      where: {
        OR: [
          { slug: decodedSlug },
          { slug: rawSlug },
          { id: decodedSlug },
        ],
      },
      include: {
        user: true,
        photos: { orderBy: [{ sortOrder: "asc" }, { takenAt: "asc" }] },
      },
    }),
  ]);

  if (!trip) notFound();

  const isOwner = user?.id === trip.userId;
  let canView = trip.visibility === "PUBLIC" || isOwner;

  if (!canView && trip.visibility === "FRIENDS" && user) {
    const friendship = await prisma.friendship.findFirst({
      where: {
        status: "ACCEPTED",
        OR: [
          { requesterId: user.id, addresseeId: trip.userId },
          { requesterId: trip.userId, addresseeId: user.id },
        ],
      },
    });
    canView = Boolean(friendship);
  }

  if (!canView) {
    return (
      <div className="paper-dots flex min-h-screen flex-col items-center justify-center gap-4 bg-[#FAF8F5] px-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DDC0BA] bg-white text-[#56423D] shadow-xs">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="font-headline text-2xl font-bold text-[#1B1C1A]">
          Cuốn sổ này đang ở chế độ riêng tư
        </h1>
        <p className="max-w-sm text-sm text-[#56423D]">
          Bạn cần là chủ sở hữu hoặc bạn bè của tác giả để xem nhật ký du lịch
          này.
        </p>
        <Link
          href="/"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#9D3D26] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#BD553B]"
        >
          <ArrowLeft className="h-4 w-4" /> Về tủ sổ hành trình
        </Link>
      </div>
    );
  }

  const parsedCanvasItems: CanvasItem[] = Array.isArray(trip.canvasItems)
    ? (trip.canvasItems as unknown as CanvasItem[])
    : [];

  return (
    <ScrapbookWorkspace
      isOwner={isOwner}
      currentUser={
        dbUser
          ? {
              username: dbUser.username,
              displayName: dbUser.displayName,
              avatarUrl: dbUser.avatarUrl,
            }
          : null
      }
      initialPendingFriends={pendingFriendsCount}
      trip={{
        id: trip.id,
        title: trip.title,
        slug: trip.slug,
        description: trip.description,
        visibility: trip.visibility,
        totalDistanceKm: trip.totalDistanceKm,
        startDate: trip.startDate ? trip.startDate.toISOString() : null,
        endDate: trip.endDate ? trip.endDate.toISOString() : null,
        authorName: trip.user.displayName || `@${trip.user.username}`,
        paperColor: trip.paperColor || "#FAF8F5",
        paperTexture: trip.paperTexture || "dots",
        inkColor: trip.inkColor || "#9D3D26",
        canvasItems: parsedCanvasItems,
        rawCanvasItems: trip.canvasItems,
      }}
      initialPhotos={trip.photos.map((p) => ({
        id: p.id,
        imageUrl: p.imageUrl,
        blurhash: p.blurhash,
        lat: p.lat,
        lng: p.lng,
        takenAt: p.takenAt ? p.takenAt.toISOString() : null,
        provinceName: p.provinceName,
        caption: p.caption,
        frameStyle: p.frameStyle,
        sortOrder: p.sortOrder,
        posX: p.posX,
        posY: p.posY,
        rotation: p.rotation,
        zIndex: p.zIndex,
        washiColor: p.washiColor,
      }))}
    />
  );
}

export default function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="paper-dots flex min-h-screen items-center justify-center bg-[#FAF8F5] text-sm text-[#56423D]">
          Đang mở cuốn sổ hành trình...
        </div>
      }
    >
      <TripDetailContent params={params} />
    </Suspense>
  );
}