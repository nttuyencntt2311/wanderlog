import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

type BulkAction = "set_category" | "add_to_collection" | "create_wrapbook" | "delete";

interface BulkRequestBody {
  action?: BulkAction;
  photoIds?: unknown;
  categoryId?: string;
  collectionId?: string;
  newCollectionName?: string;
  title?: string;
  description?: string;
  visibility?: "PRIVATE" | "FRIENDS" | "PUBLIC";
}

function buildSlug(title: string): string {
  const slugBase = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${slugBase || "wrapbook"}-${Date.now().toString(36)}`;
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: BulkRequestBody;
  try {
    body = (await request.json()) as BulkRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const rawIds = Array.isArray(body.photoIds) ? body.photoIds : [];
  const photoIds = Array.from(
    new Set(
      rawIds.filter((id): id is string => typeof id === "string" && id.trim().length > 0)
    )
  );

  if (photoIds.length === 0) {
    return NextResponse.json({ error: "Vui lòng chọn ít nhất 1 ảnh" }, { status: 400 });
  }

  // Verify ownership across both standalone archive photos and trip-linked photos
  const ownedPhotos = await prisma.photo.findMany({
    where: {
      id: { in: photoIds },
      OR: [{ userId: user.id }, { trip: { userId: user.id } }],
    },
    select: {
      id: true,
      imageUrl: true,
      takenAt: true,
      createdAt: true,
    },
  });

  if (ownedPhotos.length === 0) {
    return NextResponse.json({ error: "Không tìm thấy ảnh hợp lệ" }, { status: 404 });
  }

  const ownedIdSet = new Set(ownedPhotos.map((p) => p.id));
  const orderedOwnedIds = photoIds.filter((id) => ownedIdSet.has(id));
  const photoById = new Map(ownedPhotos.map((p) => [p.id, p]));

  switch (body.action) {
    case "set_category": {
      const categoryId = typeof body.categoryId === "string" ? body.categoryId.trim() : "";
      if (!categoryId) {
        return NextResponse.json({ error: "Thiếu categoryId" }, { status: 400 });
      }

      const category = await prisma.memoryCategory.findFirst({
        where: { id: categoryId, userId: user.id },
        select: { id: true, name: true },
      });
      if (!category) {
        return NextResponse.json({ error: "Chủ đề không tồn tại" }, { status: 404 });
      }

      await prisma.$transaction([
        prisma.photoCategory.createMany({
          data: orderedOwnedIds.map((photoId) => ({
            photoId,
            categoryId: category.id,
            isPrimary: true,
          })),
          skipDuplicates: true,
        }),
        prisma.photo.updateMany({
          where: { id: { in: orderedOwnedIds } },
          data: { primaryCategoryId: category.id },
        }),
      ]);

      return NextResponse.json({
        ok: true,
        updatedCount: orderedOwnedIds.length,
        category,
      });
    }

    case "add_to_collection": {
      const newName =
        typeof body.newCollectionName === "string" ? body.newCollectionName.trim() : "";
      let targetCollection: { id: string; name: string; coverUrl: string | null } | null = null;

      if (newName) {
        const firstPhoto = photoById.get(orderedOwnedIds[0]);
        targetCollection = await prisma.memoryCollection.create({
          data: {
            userId: user.id,
            name: newName,
            coverUrl: firstPhoto?.imageUrl || null,
          },
          select: { id: true, name: true, coverUrl: true },
        });
      } else {
        const collectionId =
          typeof body.collectionId === "string" ? body.collectionId.trim() : "";
        if (!collectionId) {
          return NextResponse.json(
            { error: "Chọn một bộ sưu tập hoặc nhập tên bộ sưu tập mới" },
            { status: 400 }
          );
        }
        targetCollection = await prisma.memoryCollection.findFirst({
          where: { id: collectionId, userId: user.id },
          select: { id: true, name: true, coverUrl: true },
        });
        if (!targetCollection) {
          return NextResponse.json({ error: "Bộ sưu tập không tồn tại" }, { status: 404 });
        }
      }

      await prisma.collectionPhoto.createMany({
        data: orderedOwnedIds.map((photoId, idx) => ({
          collectionId: targetCollection!.id,
          photoId,
          sortOrder: idx,
        })),
        skipDuplicates: true,
      });

      if (!targetCollection.coverUrl) {
        const firstPhoto = photoById.get(orderedOwnedIds[0]);
        if (firstPhoto?.imageUrl) {
          await prisma.memoryCollection.update({
            where: { id: targetCollection.id },
            data: { coverUrl: firstPhoto.imageUrl },
          });
        }
      }

      return NextResponse.json({
        ok: true,
        addedCount: orderedOwnedIds.length,
        collection: targetCollection,
      });
    }

    case "create_wrapbook": {
      const title = typeof body.title === "string" ? body.title.trim() : "";
      if (!title) {
        return NextResponse.json(
          { error: "Tên cuốn Wrapbook không được để trống" },
          { status: 400 }
        );
      }

      const description =
        typeof body.description === "string" && body.description.trim()
          ? body.description.trim()
          : null;
      const visibility =
        body.visibility === "FRIENDS" || body.visibility === "PUBLIC"
          ? body.visibility
          : "PRIVATE";

      const dated = ownedPhotos
        .map((p) => p.takenAt || p.createdAt)
        .filter((d): d is Date => d instanceof Date)
        .sort((a, b) => a.getTime() - b.getTime());

      const startDate = dated[0] ?? null;
      const endDate = dated[dated.length - 1] ?? null;
      const coverUrl = photoById.get(orderedOwnedIds[0])?.imageUrl ?? null;

      const trip = await prisma.$transaction(async (tx) => {
        const created = await tx.trip.create({
          data: {
            userId: user.id,
            title,
            slug: buildSlug(title),
            description,
            coverUrl,
            visibility,
            startDate,
            endDate,
            paperColor: "#FAF8F5",
            paperTexture: "dots",
            inkColor: "#A9472F",
          },
        });

        for (let i = 0; i < orderedOwnedIds.length; i++) {
          await tx.photo.update({
            where: { id: orderedOwnedIds[i] },
            data: {
              tripId: created.id,
              sortOrder: i,
            },
          });
        }

        return created;
      });

      return NextResponse.json(
        {
          ok: true,
          trip: {
            id: trip.id,
            title: trip.title,
            slug: trip.slug,
            coverUrl: trip.coverUrl,
            photoCount: orderedOwnedIds.length,
          },
        },
        { status: 201 }
      );
    }

    case "delete": {
      const result = await prisma.photo.deleteMany({
        where: { id: { in: orderedOwnedIds } },
      });
      return NextResponse.json({
        ok: true,
        deletedCount: result.count,
      });
    }

    default:
      return NextResponse.json({ error: "Unsupported bulk action" }, { status: 400 });
  }
}
