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

export async function POST(
  request: Request,
  { params }: { params: Promise<{ tripId: string }> }
) {
  const { tripId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip || trip.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const photos = Array.isArray(body?.photos)
    ? body.photos
    : body?.imageUrl
    ? [body]
    : [];
  if (photos.length === 0) {
    return NextResponse.json({ error: "No photos provided" }, { status: 400 });
  }

  const existingCount = await prisma.photo.count({ where: { tripId } });

  await prisma.photo.createMany({
    data: photos.map((p: any, idx: number) => ({
      userId: user.id,
      tripId,
      imageUrl: p.imageUrl,
      publicId: p.publicId,
      blurhash: p.blurhash || p.blurHash || null,
      lat: typeof p.lat === "number" ? p.lat : null,
      lng: typeof p.lng === "number" ? p.lng : null,
      takenAt: p.takenAt ? new Date(p.takenAt) : null,
      provinceName: p.provinceName || null,
      caption: p.caption || null,
      frameStyle: VALID_FRAMES.has(p.frameStyle) ? p.frameStyle : "POLAROID",
      sortOrder: existingCount + idx,
    })),
  });

  const allPhotos = await prisma.photo.findMany({
    where: { tripId },
    orderBy: [{ sortOrder: "asc" }, { takenAt: "asc" }, { createdAt: "asc" }],
  });

  const gpsPhotos = allPhotos.filter((p) => p.lat !== null && p.lng !== null);
  let totalDistanceKm = 0;
  for (let i = 1; i < gpsPhotos.length; i++) {
    totalDistanceKm += haversineKm(
      gpsPhotos[i - 1].lat!,
      gpsPhotos[i - 1].lng!,
      gpsPhotos[i].lat!,
      gpsPhotos[i].lng!
    );
  }

  const datedPhotos = allPhotos
    .filter((p) => p.takenAt !== null)
    .sort((a, b) => a.takenAt!.getTime() - b.takenAt!.getTime());

  const roundedDistance = Math.round(totalDistanceKm * 10) / 10;

  await prisma.trip.update({
    where: { id: tripId },
    data: {
      coverUrl: trip.coverUrl || allPhotos[0]?.imageUrl || null,
      totalDistanceKm: roundedDistance,
      startDate: datedPhotos[0]?.takenAt ?? null,
      endDate: datedPhotos[datedPhotos.length - 1]?.takenAt ?? null,
    },
  });

  const uploadedPublicIds = new Set(
    photos.map((p: any) => p.publicId).filter(Boolean)
  );
  const createdPhotos = allPhotos.filter((p) =>
    uploadedPublicIds.has(p.publicId)
  );

  return NextResponse.json({
    ok: true,
    slug: trip.slug,
    totalDistanceKm: roundedDistance,
    createdPhotos,
    photo: createdPhotos[0] || null,
  });
}