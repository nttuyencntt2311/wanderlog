import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { ensureDefaultCategories } from "@/lib/memory-server";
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

  const ownerWhere = {
    OR: [{ userId: user.id }, { trip: { userId: user.id } }],
  };

  const whereAnd: Record<string, unknown>[] = [ownerWhere];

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

  // Run all 5 read queries in a single parallel batch instead of sequential waterfalls
  const [photos, allTags, collections, totalCount, favoriteCount] = await Promise.all([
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
    prisma.photo.count({ where: ownerWhere }),
    prisma.photo.count({
      where: {
        isFavorite: true,
        ...ownerWhere,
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
  const incomingRaw = Array.isArray(body?.photos)
    ? body.photos
    : body?.imageUrl
      ? [body]
      : [];

  const incoming = incomingRaw.filter(
    (item: Record<string, unknown>) =>
      typeof item?.imageUrl === "string" && typeof item?.publicId === "string"
  );

  if (incoming.length === 0) {
    return NextResponse.json({ error: "Chưa có ảnh nào để lưu" }, { status: 400 });
  }

  // Collect all unique referenced IDs & tag names ONCE for the entire batch
  const allCategoryIds = new Set<string>();
  const allSubcategoryIds = new Set<string>();
  const allCollectionIds = new Set<string>();
  const allTagNames = new Set<string>();

  for (const item of incoming) {
    if (Array.isArray(item.categoryIds)) {
      for (const id of item.categoryIds) {
        if (typeof id === "string" && id) allCategoryIds.add(id);
      }
    }
    if (Array.isArray(item.subcategoryIds)) {
      for (const id of item.subcategoryIds) {
        if (typeof id === "string" && id) allSubcategoryIds.add(id);
      }
    }
    if (Array.isArray(item.collectionIds)) {
      for (const id of item.collectionIds) {
        if (typeof id === "string" && id) allCollectionIds.add(id);
      }
    }
    if (Array.isArray(item.tags)) {
      for (const t of item.tags) {
        if (typeof t === "string") {
          const clean = normalizeTagName(t);
          if (clean) allTagNames.add(clean);
        }
      }
    }
  }

  const tripIdStr =
    typeof body.tripId === "string" && body.tripId.trim() ? body.tripId.trim() : null;

  // Validate trip, categories, subcategories, collections, and create missing tags in ONE parallel wave
  const [validTrip, ownedCats, ownedSubs, ownedCols] = await Promise.all([
    tripIdStr
      ? prisma.trip.findFirst({
          where: { id: tripIdStr, userId: user.id },
          select: { id: true },
        })
      : Promise.resolve(null),
    allCategoryIds.size > 0
      ? prisma.memoryCategory.findMany({
          where: { userId: user.id, id: { in: Array.from(allCategoryIds) } },
          select: { id: true },
        })
      : Promise.resolve([]),
    allSubcategoryIds.size > 0
      ? prisma.memorySubcategory.findMany({
          where: { userId: user.id, id: { in: Array.from(allSubcategoryIds) } },
          select: { id: true },
        })
      : Promise.resolve([]),
    allCollectionIds.size > 0
      ? prisma.memoryCollection.findMany({
          where: { userId: user.id, id: { in: Array.from(allCollectionIds) } },
          select: { id: true },
        })
      : Promise.resolve([]),
  ]);

  const validTripId = validTrip?.id ?? null;
  const validCatSet = new Set(ownedCats.map((c) => c.id));
  const validSubSet = new Set(ownedSubs.map((s) => s.id));
  const validColSet = new Set(ownedCols.map((c) => c.id));

  // Batch upsert tags in at most 2 queries (createMany skipDuplicates + findMany)
  const tagNameToId = new Map<string, string>();
  if (allTagNames.size > 0) {
    const tagArr = Array.from(allTagNames);
    await prisma.memoryTag.createMany({
      data: tagArr.map((name) => ({ userId: user.id, name })),
      skipDuplicates: true,
    });
    const tagRows = await prisma.memoryTag.findMany({
      where: { userId: user.id, name: { in: tagArr } },
      select: { id: true, name: true },
    });
    for (const t of tagRows) {
      tagNameToId.set(t.name, t.id);
    }
  }

  // Prepare bulk insert rows with pre-generated UUIDs
  const photoRows: {
    id: string;
    userId: string;
    tripId: string | null;
    imageUrl: string;
    publicId: string;
    blurhash: string | null;
    lat: number | null;
    lng: number | null;
    takenAt: Date | null;
    provinceName: string | null;
    caption: string | null;
    visibility: "PRIVATE" | "FRIENDS" | "PUBLIC";
    isFavorite: boolean;
    peopleTags: string[];
    primaryCategoryId: string | null;
  }[] = [];

  const photoCategoryRows: { photoId: string; categoryId: string; isPrimary: boolean }[] = [];
  const photoSubcategoryRows: { photoId: string; subcategoryId: string }[] = [];
  const photoTagRows: { photoId: string; tagId: string }[] = [];
  const collectionPhotoRows: { collectionId: string; photoId: string }[] = [];
  const createdIds: string[] = [];

  for (const item of incoming) {
    const photoId = crypto.randomUUID();
    createdIds.push(photoId);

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

    const itemCatIds: string[] = Array.isArray(item.categoryIds)
      ? Array.from(
          new Set<string>(
            item.categoryIds.filter(
              (id: unknown): id is string => typeof id === "string" && validCatSet.has(id)
            )
          )
        )
      : [];

    const primaryCategoryId =
      typeof item.primaryCategoryId === "string" && itemCatIds.includes(item.primaryCategoryId)
        ? item.primaryCategoryId
        : itemCatIds[0] || null;

    photoRows.push({
      id: photoId,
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
      primaryCategoryId,
    });

    for (const categoryId of itemCatIds) {
      photoCategoryRows.push({
        photoId,
        categoryId,
        isPrimary: categoryId === primaryCategoryId,
      });
    }

    if (Array.isArray(item.subcategoryIds)) {
      const seenSubs = new Set<string>();
      for (const sid of item.subcategoryIds) {
        if (typeof sid === "string" && validSubSet.has(sid) && !seenSubs.has(sid)) {
          seenSubs.add(sid);
          photoSubcategoryRows.push({ photoId, subcategoryId: sid });
        }
      }
    }

    if (Array.isArray(item.tags)) {
      const seenTags = new Set<string>();
      for (const rawTag of item.tags) {
        if (typeof rawTag === "string") {
          const clean = normalizeTagName(rawTag);
          const tagId = clean ? tagNameToId.get(clean) : undefined;
          if (tagId && !seenTags.has(tagId)) {
            seenTags.add(tagId);
            photoTagRows.push({ photoId, tagId });
          }
        }
      }
    }

    if (Array.isArray(item.collectionIds)) {
      const seenCols = new Set<string>();
      for (const cid of item.collectionIds) {
        if (typeof cid === "string" && validColSet.has(cid) && !seenCols.has(cid)) {
          seenCols.add(cid);
          collectionPhotoRows.push({ collectionId: cid, photoId });
        }
      }
    }
  }

  // Insert all photos in 1 single query, then all join rows in parallel
  await prisma.photo.createMany({
    data: photoRows,
  });

  await Promise.all([
    photoCategoryRows.length > 0
      ? prisma.photoCategory.createMany({ data: photoCategoryRows, skipDuplicates: true })
      : Promise.resolve(),
    photoSubcategoryRows.length > 0
      ? prisma.photoSubcategory.createMany({ data: photoSubcategoryRows, skipDuplicates: true })
      : Promise.resolve(),
    photoTagRows.length > 0
      ? prisma.photoTag.createMany({ data: photoTagRows, skipDuplicates: true })
      : Promise.resolve(),
    collectionPhotoRows.length > 0
      ? prisma.collectionPhoto.createMany({ data: collectionPhotoRows, skipDuplicates: true })
      : Promise.resolve(),
  ]);

  return NextResponse.json({ ok: true, createdIds }, { status: 201 });
}
