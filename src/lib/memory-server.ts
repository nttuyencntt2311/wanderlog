import { prisma } from "@/lib/prisma";
import {
  DEFAULT_MEMORY_CATEGORIES,
  normalizeTagName,
  slugifyVi,
} from "@/lib/memory-categories";

// Cache userIds whose default categories have already been verified/seeded
const seededCategoryUsers = new Set<string>();

/**
 * Lazily seeds the 12 default Memory Categories & their Subcategories
 * the first time a user opens Personal Memory Archive. Idempotent & cached.
 */
export async function ensureDefaultCategories(userId: string) {
  if (seededCategoryUsers.has(userId)) return;

  const existingCount = await prisma.memoryCategory.count({ where: { userId } });
  if (existingCount > 0) {
    seededCategoryUsers.add(userId);
    return;
  }

  for (let i = 0; i < DEFAULT_MEMORY_CATEGORIES.length; i++) {
    const seed = DEFAULT_MEMORY_CATEGORIES[i];
    const cat = await prisma.memoryCategory.upsert({
      where: { userId_slug: { userId, slug: seed.slug } },
      update: {},
      create: {
        userId,
        name: seed.name,
        slug: seed.slug,
        icon: seed.icon,
        color: seed.color,
        sortOrder: i,
        isSystem: true,
      },
    });

    if (seed.subcategories.length > 0) {
      await prisma.memorySubcategory.createMany({
        data: seed.subcategories.map((subName, subIdx) => ({
          categoryId: cat.id,
          userId,
          name: subName,
          slug: slugifyVi(subName),
          sortOrder: subIdx,
        })),
        skipDuplicates: true,
      });
    }
  }

  seededCategoryUsers.add(userId);
}

export interface PhotoClassificationInput {
  categoryIds?: string[];
  primaryCategoryId?: string | null;
  subcategoryIds?: string[];
  tags?: string[];
  collectionIds?: string[];
}

/**
 * Synchronizes many-to-many Categories, Subcategories, Tags, and Collections
 * for a single photo owned by `userId`. Optimized to skip empty lookups & run in parallel.
 */
export async function syncPhotoClassifications(
  photoId: string,
  userId: string,
  input: PhotoClassificationInput
) {
  const tasks: Promise<unknown>[] = [];

  if (Array.isArray(input.categoryIds)) {
    tasks.push(
      (async () => {
        const validIds =
          input.categoryIds!.length > 0
            ? (
                await prisma.memoryCategory.findMany({
                  where: { userId, id: { in: input.categoryIds } },
                  select: { id: true },
                })
              ).map((c) => c.id)
            : [];

        const primaryId =
          input.primaryCategoryId && validIds.includes(input.primaryCategoryId)
            ? input.primaryCategoryId
            : validIds[0] || null;

        await prisma.photoCategory.deleteMany({ where: { photoId } });
        await Promise.all([
          validIds.length > 0
            ? prisma.photoCategory.createMany({
                data: validIds.map((categoryId) => ({
                  photoId,
                  categoryId,
                  isPrimary: categoryId === primaryId,
                })),
                skipDuplicates: true,
              })
            : Promise.resolve(),
          prisma.photo.update({
            where: { id: photoId },
            data: { primaryCategoryId: primaryId },
          }),
        ]);
      })()
    );
  } else if (input.primaryCategoryId !== undefined) {
    tasks.push(
      prisma.photo.update({
        where: { id: photoId },
        data: { primaryCategoryId: input.primaryCategoryId || null },
      })
    );
  }

  if (Array.isArray(input.subcategoryIds)) {
    tasks.push(
      (async () => {
        const ownedSubs =
          input.subcategoryIds!.length > 0
            ? await prisma.memorySubcategory.findMany({
                where: { userId, id: { in: input.subcategoryIds } },
                select: { id: true },
              })
            : [];
        await prisma.photoSubcategory.deleteMany({ where: { photoId } });
        if (ownedSubs.length > 0) {
          await prisma.photoSubcategory.createMany({
            data: ownedSubs.map((s) => ({
              photoId,
              subcategoryId: s.id,
            })),
            skipDuplicates: true,
          });
        }
      })()
    );
  }

  if (Array.isArray(input.tags)) {
    tasks.push(
      (async () => {
        const cleanNames = Array.from(
          new Set(input.tags!.map(normalizeTagName).filter(Boolean))
        ).slice(0, 30);

        await prisma.photoTag.deleteMany({ where: { photoId } });
        if (cleanNames.length > 0) {
          const tagRecords = await Promise.all(
            cleanNames.map((name) =>
              prisma.memoryTag.upsert({
                where: { userId_name: { userId, name } },
                update: {},
                create: { userId, name },
              })
            )
          );
          await prisma.photoTag.createMany({
            data: tagRecords.map((t) => ({ photoId, tagId: t.id })),
            skipDuplicates: true,
          });
        }
      })()
    );
  }

  if (Array.isArray(input.collectionIds)) {
    tasks.push(
      (async () => {
        const ownedCols =
          input.collectionIds!.length > 0
            ? await prisma.memoryCollection.findMany({
                where: { userId, id: { in: input.collectionIds } },
                select: { id: true },
              })
            : [];
        await prisma.collectionPhoto.deleteMany({ where: { photoId } });
        if (ownedCols.length > 0) {
          await prisma.collectionPhoto.createMany({
            data: ownedCols.map((c) => ({ collectionId: c.id, photoId })),
            skipDuplicates: true,
          });
        }
      })()
    );
  }

  await Promise.all(tasks);
}
