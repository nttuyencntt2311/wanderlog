import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

interface CreateTripBody {
  title?: string;
  description?: string;
  visibility?: "PRIVATE" | "FRIENDS" | "PUBLIC";
  paperColor?: string;
  paperTexture?: string;
  inkColor?: string;
  coverUrl?: string | null;
  existingPhotoIds?: unknown;
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as CreateTripBody;
  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) {
    return NextResponse.json({ error: "Tên cuốn Wrapbook không được để trống" }, { status: 400 });
  }

  const slugBase = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const slug = `${slugBase || "wrapbook"}-${Date.now().toString(36)}`;

  const visibility =
    body.visibility === "PUBLIC" || body.visibility === "FRIENDS" ? body.visibility : "PRIVATE";
  const description =
    typeof body.description === "string" && body.description.trim()
      ? body.description.trim()
      : null;
  const paperColor =
    typeof body.paperColor === "string" && body.paperColor.startsWith("#")
      ? body.paperColor
      : "#FAF8F5";
  const paperTexture =
    body.paperTexture === "grid" || body.paperTexture === "plain" ? body.paperTexture : "dots";
  const inkColor =
    typeof body.inkColor === "string" && body.inkColor.startsWith("#")
      ? body.inkColor
      : "#A9472F";

  const rawPhotoIds = Array.isArray(body.existingPhotoIds) ? body.existingPhotoIds : [];
  const requestedPhotoIds = Array.from(
    new Set(
      rawPhotoIds.filter((id): id is string => typeof id === "string" && id.trim().length > 0)
    )
  );

  let ownedPhotos: { id: string; imageUrl: string; takenAt: Date | null; createdAt: Date }[] = [];
  if (requestedPhotoIds.length > 0) {
    ownedPhotos = await prisma.photo.findMany({
      where: {
        id: { in: requestedPhotoIds },
        OR: [{ userId: user.id }, { trip: { userId: user.id } }],
      },
      select: { id: true, imageUrl: true, takenAt: true, createdAt: true },
    });
  }

  const ownedIdSet = new Set(ownedPhotos.map((p) => p.id));
  const orderedIds = requestedPhotoIds.filter((id) => ownedIdSet.has(id));
  const photoMap = new Map(ownedPhotos.map((p) => [p.id, p]));

  const dated = ownedPhotos
    .map((p) => p.takenAt || p.createdAt)
    .sort((a, b) => a.getTime() - b.getTime());

  const resolvedCover =
    (typeof body.coverUrl === "string" && body.coverUrl.trim() ? body.coverUrl.trim() : null) ||
    photoMap.get(orderedIds[0])?.imageUrl ||
    null;

  const trip = await prisma.$transaction(async (tx) => {
    const created = await tx.trip.create({
      data: {
        userId: user.id,
        title,
        slug,
        description,
        visibility,
        paperColor,
        paperTexture,
        inkColor,
        coverUrl: resolvedCover,
        startDate: dated[0] ?? null,
        endDate: dated[dated.length - 1] ?? null,
      },
    });

    for (let i = 0; i < orderedIds.length; i++) {
      await tx.photo.update({
        where: { id: orderedIds[i] },
        data: { tripId: created.id, sortOrder: i },
      });
    }

    return created;
  });

  return NextResponse.json(trip);
}