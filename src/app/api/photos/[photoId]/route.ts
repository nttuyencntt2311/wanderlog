import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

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

  if (!photo || photo.trip.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const updateData: Record<string, unknown> = {};

  if (typeof body.caption === "string") {
    updateData.caption = body.caption.trim() || null;
  }
  if (typeof body.provinceName === "string") {
    updateData.provinceName = body.provinceName.trim() || null;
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

  const updated = await prisma.photo.update({
    where: { id: photoId },
    data: updateData,
  });

  const totalDistanceKm = gpsChanged
    ? await recalcTripDistance(photo.tripId)
    : photo.trip.totalDistanceKm;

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

  if (!photo || photo.trip.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.photo.delete({ where: { id: photoId } });
  const totalDistanceKm = await recalcTripDistance(photo.tripId);

  return NextResponse.json({ ok: true, totalDistanceKm });
}
