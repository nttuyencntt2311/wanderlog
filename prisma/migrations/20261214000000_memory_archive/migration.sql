-- WanderLog Personal Memory Archive — Safe Non-Destructive Migration
-- Preserves all existing User, Trip, Photo, Stamp, Friendship data.
-- Rollback note: drop newly created tables and added columns on Photo if needed.

-- 1. Extend Photo for standalone memories & safe Trip deletion (SetNull)
ALTER TABLE "Photo"
  ADD COLUMN IF NOT EXISTS "userId" TEXT,
  ADD COLUMN IF NOT EXISTS "visibility" "Visibility" NOT NULL DEFAULT 'PRIVATE',
  ADD COLUMN IF NOT EXISTS "isFavorite" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "peopleTags" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN IF NOT EXISTS "primaryCategoryId" TEXT;

-- Backfill Photo.userId from existing Trip ownership
UPDATE "Photo" p
SET "userId" = t."userId"
FROM "Trip" t
WHERE p."tripId" = t."id" AND p."userId" IS NULL;

-- Make Photo.tripId nullable & change FK to ON DELETE SET NULL
ALTER TABLE "Photo" ALTER COLUMN "tripId" DROP NOT NULL;
ALTER TABLE "Photo" DROP CONSTRAINT IF EXISTS "Photo_tripId_fkey";
ALTER TABLE "Photo"
  ADD CONSTRAINT "Photo_tripId_fkey"
  FOREIGN KEY ("tripId") REFERENCES "Trip"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "Photo" DROP CONSTRAINT IF EXISTS "Photo_userId_fkey";
ALTER TABLE "Photo"
  ADD CONSTRAINT "Photo_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

CREATE INDEX IF NOT EXISTS "Photo_userId_createdAt_idx" ON "Photo"("userId", "createdAt");
CREATE INDEX IF NOT EXISTS "Photo_userId_takenAt_idx" ON "Photo"("userId", "takenAt");

-- 2. Main Categories (Layer 1)
CREATE TABLE IF NOT EXISTS "MemoryCategory" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "icon" TEXT NOT NULL DEFAULT 'sparkles',
  "color" TEXT NOT NULL DEFAULT '#9D3D26',
  "coverUrl" TEXT,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "isFavorite" BOOLEAN NOT NULL DEFAULT false,
  "isSystem" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "MemoryCategory_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "MemoryCategory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "MemoryCategory_userId_slug_key" ON "MemoryCategory"("userId", "slug");
CREATE INDEX IF NOT EXISTS "MemoryCategory_userId_sortOrder_idx" ON "MemoryCategory"("userId", "sortOrder");

-- 3. Subcategories (Layer 2)
CREATE TABLE IF NOT EXISTS "MemorySubcategory" (
  "id" TEXT NOT NULL,
  "categoryId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "MemorySubcategory_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "MemorySubcategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "MemoryCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "MemorySubcategory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "MemorySubcategory_categoryId_slug_key" ON "MemorySubcategory"("categoryId", "slug");
CREATE INDEX IF NOT EXISTS "MemorySubcategory_userId_categoryId_idx" ON "MemorySubcategory"("userId", "categoryId");

-- 4. Tags (Layer 3)
CREATE TABLE IF NOT EXISTS "MemoryTag" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "color" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "MemoryTag_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "MemoryTag_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "MemoryTag_userId_name_key" ON "MemoryTag"("userId", "name");
CREATE INDEX IF NOT EXISTS "MemoryTag_userId_idx" ON "MemoryTag"("userId");

-- 5. Many-to-many join tables
CREATE TABLE IF NOT EXISTS "PhotoCategory" (
  "photoId" TEXT NOT NULL,
  "categoryId" TEXT NOT NULL,
  "isPrimary" BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT "PhotoCategory_pkey" PRIMARY KEY ("photoId", "categoryId"),
  CONSTRAINT "PhotoCategory_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "Photo"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "PhotoCategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "MemoryCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "PhotoCategory_categoryId_idx" ON "PhotoCategory"("categoryId");

CREATE TABLE IF NOT EXISTS "PhotoSubcategory" (
  "photoId" TEXT NOT NULL,
  "subcategoryId" TEXT NOT NULL,
  CONSTRAINT "PhotoSubcategory_pkey" PRIMARY KEY ("photoId", "subcategoryId"),
  CONSTRAINT "PhotoSubcategory_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "Photo"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "PhotoSubcategory_subcategoryId_fkey" FOREIGN KEY ("subcategoryId") REFERENCES "MemorySubcategory"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "PhotoSubcategory_subcategoryId_idx" ON "PhotoSubcategory"("subcategoryId");

CREATE TABLE IF NOT EXISTS "PhotoTag" (
  "photoId" TEXT NOT NULL,
  "tagId" TEXT NOT NULL,
  CONSTRAINT "PhotoTag_pkey" PRIMARY KEY ("photoId", "tagId"),
  CONSTRAINT "PhotoTag_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "Photo"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "PhotoTag_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "MemoryTag"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "PhotoTag_tagId_idx" ON "PhotoTag"("tagId");

-- 6. Custom Collections
CREATE TABLE IF NOT EXISTS "MemoryCollection" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "coverUrl" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "MemoryCollection_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "MemoryCollection_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "MemoryCollection_userId_updatedAt_idx" ON "MemoryCollection"("userId", "updatedAt");

CREATE TABLE IF NOT EXISTS "CollectionPhoto" (
  "collectionId" TEXT NOT NULL,
  "photoId" TEXT NOT NULL,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "CollectionPhoto_pkey" PRIMARY KEY ("collectionId", "photoId"),
  CONSTRAINT "CollectionPhoto_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "MemoryCollection"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "CollectionPhoto_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "Photo"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "CollectionPhoto_photoId_idx" ON "CollectionPhoto"("photoId");

-- 7. User Sticker Preferences (Favorites & Recent for Phase 3)
CREATE TABLE IF NOT EXISTS "UserStickerPreference" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "stickerKey" TEXT NOT NULL,
  "isFavorite" BOOLEAN NOT NULL DEFAULT false,
  "lastUsedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "UserStickerPreference_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "UserStickerPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "UserStickerPreference_userId_stickerKey_key" ON "UserStickerPreference"("userId", "stickerKey");
CREATE INDEX IF NOT EXISTS "UserStickerPreference_userId_isFavorite_idx" ON "UserStickerPreference"("userId", "isFavorite");
CREATE INDEX IF NOT EXISTS "UserStickerPreference_userId_lastUsedAt_idx" ON "UserStickerPreference"("userId", "lastUsedAt");
