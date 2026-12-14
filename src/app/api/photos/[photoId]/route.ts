import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { syncPhotoClassifications } from "@/lib/memory-server";

const VALID_FRAMES = new Set([
  "POLAROID",
  "WRAPBOOK",
  "PAPER",
  "FILM",
  "AIRMAIL",
  "STAMP",
  "ARCH",
  "EDITORIAL",
  "TORN",
  "POSTCARD",
]);

const VALID_VISIBILITY = new Set(["PRIVATE", "FRIENDS", "PUBLIC"]);

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function recalcTripDistance(tripId: string) {
  const allPhotos = await prisma.photo.findMany({
    where: { tripId },
    orderBy: [{ sortOrder: "asc" }, { takenAt: "asc" }],
  });
  const gpsPhotos = allPhotos.filter((p) => p.lat !== null && p.lng !== null);
  let dist = 0;
  for (let i = 1; i < gpsPhotos.length; i++) {
    dist += haversineKm(
      gpsPhotos[i - 1].lat!,
      gpsPhotos[i - 1].lng!,
      gpsPhotos[i].lat!,
      gpsPhotos[i].lng!
    );
  }
  const rounded = Math.round(dist * 10) / 10;
  await prisma.trip.update({
    where: { id: tripId },
    data: { totalDistanceKm: rounded },
  });
  return rounded;
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ photoId: string }> }
) {
  const { photoId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const photo = await prisma.photo.findUnique({
    where: { id: photoId },
    include: { trip: true },
  });

  const isOwner =
    Boolean(photo) &&
    (photo?.userId === user.id || photo?.trip?.userId === user.id);

  if (!photo || !isOwner) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const updateData: Record<string, unknown> = {};

  // Ensure legacy photos receive userId backfill upon edit
  if (!photo.userId) {
    updateData.userId = user.id;
  }

  if (typeof body.caption === "string") {
    updateData.caption = body.caption.trim() || null;
  }
  if (typeof body.provinceName === "string") {
    updateData.provinceName = body.provinceName.trim() || null;
  }
  if (typeof body.takenAt === "string") {
    const parsed = Date.parse(body.takenAt);
    updateData.takenAt = Number.isNaN(parsed) ? null : new Date(parsed);
  } else if (body.takenAt === null) {
    updateData.takenAt = null;
  }
  if (typeof body.isFavorite === "boolean") {
    updateData.isFavorite = body.isFavorite;
  }
  if (typeof body.visibility === "string" && VALID_VISIBILITY.has(body.visibility)) {
    updateData.visibility = body.visibility;
  }
  if (Array.isArray(body.peopleTags)) {
    updateData.peopleTags = Array.from(
      new Set(
        body.peopleTags
          .filter((x: unknown): x is string => typeof x === "string")
          .map((s: string) => s.trim())
          .filter(Boolean)
      )
    ).slice(0, 20);
  }
  if (typeof body.frameStyle === "string" && VALID_FRAMES.has(body.frameStyle)) {
    updateData.frameStyle = body.frameStyle;
  }
  if (typeof body.posX === "number") updateData.posX = body.posX;
  if (typeof body.posY === "number") updateData.posY = body.posY;
  if (typeof body.rotation === "number") updateData.rotation = body.rotation;
  if (typeof body.zIndex === "number") updateData.zIndex = Math.round(body.zIndex);
  if (typeof body.washiColor === "string") updateData.washiColor = body.washiColor;

  const gpsChanged = typeof body.lat === "number" && typeof body.lng === "number";
  if (gpsChanged) {
    updateData.lat = body.lat;
    updateData.lng = body.lng;
  }

  if (Object.keys(updateData).length > 0) {
    await prisma.photo.update({
      where: { id: photoId },
      data: updateData,
    });
  }

  // Sync 3-layer classifications & collections if provided
  if (
    Array.isArray(body.categoryIds) ||
    body.primaryCategoryId !== undefined ||
    Array.isArray(body.subcategoryIds) ||
    Array.isArray(body.tags) ||
    Array.isArray(body.collectionIds)
  ) {
    await syncPhotoClassifications(photoId, user.id, {
      categoryIds: body.categoryIds,
      primaryCategoryId: body.primaryCategoryId,
      subcategoryIds: body.subcategoryIds,
      tags: body.tags,
      collectionIds: body.collectionIds,
    });
  }

  const updated = await prisma.photo.findUnique({
    where: { id: photoId },
    include: {
      categories: { include: { category: true } },
      subcategories: { include: { subcategory: true } },
      tags: { include: { tag: true } },
      collections: { include: { collection: true } },
    },
  });

  const totalDistanceKm =
    photo.tripId && gpsChanged
      ? await recalcTripDistance(photo.tripId)
      : photo.trip?.totalDistanceKm ?? 0;

  return NextResponse.json({ photo: updated, totalDistanceKm });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ photoId: string }> }
) {
  const { photoId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const photo = await prisma.photo.findUnique({
    where: { id: photoId },
    include: { trip: true },
  });

  const isOwner =
    Boolean(photo) &&
    (photo?.userId === user.id || photo?.trip?.userId === user.id);

  if (!photo || !isOwner) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.photo.delete({ where: { id: photoId } });
  const totalDistanceKm = photo.tripId
    ? await recalcTripDistance(photo.tripId)
    : 0;

  return NextResponse.json({ ok: true, totalDistanceKm });
}
