import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { ensureDefaultCategories, syncPhotoClassifications } from "@/lib/memory-server";
import { normalizeTagName } from "@/lib/memory-categories";

const VALID_VISIBILITY = new Set(["PRIVATE", "FRIENDS", "PUBLIC"]);

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureDefaultCategories(user.id);

  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get("categoryId") || "";
  const subcategoryId = searchParams.get("subcategoryId") || "";
  const tagsParam = searchParams.get("tags") || "";
  const person = searchParams.get("person") || "";
  const place = searchParams.get("place") || "";
  const collectionId = searchParams.get("collectionId") || "";
  const favoriteOnly = searchParams.get("favorite") === "true";
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const sort = searchParams.get("sort") || "recent";

  const requestedTags = tagsParam
    .split(",")
    .map(normalizeTagName)
    .filter(Boolean);

  const whereAnd: Record<string, unknown>[] = [
    {
      OR: [{ userId: user.id }, { trip: { userId: user.id } }],
    },
  ];

  if (categoryId) {
    whereAnd.push({
      categories: { some: { categoryId } },
    });
  }
  if (subcategoryId) {
    whereAnd.push({
      subcategories: { some: { subcategoryId } },
    });
  }
  for (const tagName of requestedTags) {
    whereAnd.push({
      tags: { some: { tag: { name: tagName, userId: user.id } } },
    });
  }
  if (person) {
    whereAnd.push({
      peopleTags: { has: person },
    });
  }
  if (place) {
    whereAnd.push({
      provinceName: { equals: place, mode: "insensitive" },
    });
  }
  if (collectionId) {
    whereAnd.push({
      collections: { some: { collectionId } },
    });
  }
  if (favoriteOnly) {
    whereAnd.push({ isFavorite: true });
  }

  const [photos, allTags, collections] = await Promise.all([
    prisma.photo.findMany({
      where: { AND: whereAnd },
      orderBy:
        sort === "taken"
          ? [{ takenAt: "desc" }, { createdAt: "desc" }]
          : [{ createdAt: "desc" }],
      take: 250,
      include: {
        trip: { select: { id: true, title: true, slug: true } },
        categories: {
          include: {
            category: {
              select: { id: true, name: true, slug: true, icon: true, color: true },
            },
          },
        },
        subcategories: {
          include: {
            subcategory: {
              select: { id: true, categoryId: true, name: true, slug: true },
            },
          },
        },
        tags: {
          include: {
            tag: { select: { id: true, name: true, color: true } },
          },
        },
        collections: {
          include: {
            collection: { select: { id: true, name: true } },
          },
        },
      },
    }),
    prisma.memoryTag.findMany({
      where: { userId: user.id },
      orderBy: { name: "asc" },
      include: { _count: { select: { photos: true } } },
    }),
    prisma.memoryCollection.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      include: {
        _count: { select: { photos: true } },
        photos: {
          take: 1,
          orderBy: { addedAt: "desc" },
          include: { photo: { select: { imageUrl: true } } },
        },
      },
    }),
  ]);

  let filtered = photos;
  if (q) {
    filtered = photos.filter((p) => {
      const hay = [
        p.caption || "",
        p.provinceName || "",
        p.trip?.title || "",
        ...p.peopleTags,
        ...p.categories.map((c) => c.category.name),
        ...p.subcategories.map((s) => s.subcategory.name),
        ...p.tags.map((t) => `#${t.tag.name}`),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  const peopleCountMap = new Map<string, number>();
  const placeCountMap = new Map<string, number>();
  for (const p of photos) {
    for (const personName of p.peopleTags) {
      peopleCountMap.set(personName, (peopleCountMap.get(personName) || 0) + 1);
    }
    if (p.provinceName) {
      placeCountMap.set(p.provinceName, (placeCountMap.get(p.provinceName) || 0) + 1);
    }
  }

  const serializedMemories = filtered.map((p) => ({
    id: p.id,
    imageUrl: p.imageUrl,
    publicId: p.publicId,
    blurhash: p.blurhash,
    lat: p.lat,
    lng: p.lng,
    takenAt: p.takenAt ? p.takenAt.toISOString() : null,
    createdAt: p.createdAt.toISOString(),
    provinceName: p.provinceName,
    caption: p.caption,
    visibility: p.visibility,
    isFavorite: p.isFavorite,
    peopleTags: p.peopleTags,
    primaryCategoryId: p.primaryCategoryId,
    trip: p.trip,
    categories: p.categories.map((c) => ({
      ...c.category,
      isPrimary: c.isPrimary,
    })),
    subcategories: p.subcategories.map((s) => s.subcategory),
    tags: p.tags.map((t) => t.tag),
    collections: p.collections.map((c) => c.collection),
  }));

  const [totalCount, favoriteCount] = await Promise.all([
    prisma.photo.count({
      where: { OR: [{ userId: user.id }, { trip: { userId: user.id } }] },
    }),
    prisma.photo.count({
      where: {
        isFavorite: true,
        OR: [{ userId: user.id }, { trip: { userId: user.id } }],
      },
    }),
  ]);

  return NextResponse.json({
    totalCount,
    favoriteCount,
    memories: serializedMemories,
    allTags: allTags.map((t) => ({
      id: t.id,
      name: t.name,
      color: t.color,
      photoCount: t._count.photos,
    })),
    allPeople: Array.from(peopleCountMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    allPlaces: Array.from(placeCountMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    collections: collections.map((col) => ({
      id: col.id,
      name: col.name,
      description: col.description,
      coverUrl: col.coverUrl || col.photos[0]?.photo.imageUrl || null,
      photoCount: col._count.photos,
    })),
  });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const incoming = Array.isArray(body?.photos)
    ? body.photos
    : body?.imageUrl
      ? [body]
      : [];

  if (incoming.length === 0) {
    return NextResponse.json({ error: "Chưa có ảnh nào để lưu" }, { status: 400 });
  }

  // Optional Trip link (verified ownership)
  let validTripId: string | null = null;
  if (typeof body.tripId === "string" && body.tripId.trim()) {
    const trip = await prisma.trip.findFirst({
      where: { id: body.tripId.trim(), userId: user.id },
      select: { id: true },
    });
    if (trip) validTripId = trip.id;
  }

  const createdIds: string[] = [];

  for (const item of incoming) {
    if (typeof item?.imageUrl !== "string" || typeof item?.publicId !== "string") {
      continue;
    }

    const vis =
      typeof item.visibility === "string" && VALID_VISIBILITY.has(item.visibility)
        ? (item.visibility as "PRIVATE" | "FRIENDS" | "PUBLIC")
        : "PRIVATE";

    const takenAt =
      typeof item.takenAt === "string" && !Number.isNaN(Date.parse(item.takenAt))
        ? new Date(item.takenAt)
        : null;

    const peopleTags: string[] = Array.isArray(item.peopleTags)
      ? Array.from(
          new Set<string>(
            item.peopleTags
              .filter((x: unknown): x is string => typeof x === "string")
              .map((s: string) => s.trim())
              .filter(Boolean)
          )
        ).slice(0, 20)
      : [];

    const photo = await prisma.photo.create({
      data: {
        userId: user.id,
        tripId: validTripId,
        imageUrl: item.imageUrl,
        publicId: item.publicId,
        blurhash: typeof item.blurhash === "string" ? item.blurhash : null,
        lat: typeof item.lat === "number" ? item.lat : null,
        lng: typeof item.lng === "number" ? item.lng : null,
        takenAt,
        provinceName:
          typeof item.provinceName === "string" && item.provinceName.trim()
            ? item.provinceName.trim()
            : null,
        caption:
          typeof item.caption === "string" && item.caption.trim()
            ? item.caption.trim()
            : null,
        visibility: vis,
        isFavorite: Boolean(item.isFavorite),
        peopleTags,
      },
    });

    await syncPhotoClassifications(photo.id, user.id, {
      categoryIds: Array.isArray(item.categoryIds) ? item.categoryIds : [],
      primaryCategoryId:
        typeof item.primaryCategoryId === "string" ? item.primaryCategoryId : null,
      subcategoryIds: Array.isArray(item.subcategoryIds) ? item.subcategoryIds : [],
      tags: Array.isArray(item.tags) ? item.tags : [],
      collectionIds: Array.isArray(item.collectionIds) ? item.collectionIds : [],
    });

    createdIds.push(photo.id);
  }

  return NextResponse.json({ ok: true, createdIds }, { status: 201 });
}
