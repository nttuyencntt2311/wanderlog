import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { ensureDefaultCategories } from "@/lib/memory-server";
import { slugifyVi } from "@/lib/memory-categories";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureDefaultCategories(user.id);

  const categories = await prisma.memoryCategory.findMany({
    where: { userId: user.id },
    orderBy: [{ isFavorite: "desc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
    include: {
      subcategories: {
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        include: {
          _count: { select: { photos: true } },
        },
      },
      _count: { select: { photos: true } },
      photos: {
        take: 3,
        orderBy: { photo: { createdAt: "desc" } },
        include: {
          photo: {
            select: { id: true, imageUrl: true, caption: true },
          },
        },
      },
    },
  });

  const formatted = categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    icon: cat.icon,
    color: cat.color,
    coverUrl: cat.coverUrl || cat.photos[0]?.photo.imageUrl || null,
    sortOrder: cat.sortOrder,
    isFavorite: cat.isFavorite,
    isSystem: cat.isSystem,
    photoCount: cat._count.photos,
    recentPhotos: cat.photos.map((p) => p.photo),
    subcategories: cat.subcategories.map((sub) => ({
      id: sub.id,
      categoryId: sub.categoryId,
      name: sub.name,
      slug: sub.slug,
      sortOrder: sub.sortOrder,
      photoCount: sub._count.photos,
    })),
  }));

  return NextResponse.json({ categories: formatted });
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

  // Create Subcategory inside an existing Category
  if (typeof body.categoryId === "string" && typeof body.subcategoryName === "string") {
    const subName = body.subcategoryName.trim();
    if (!subName) {
      return NextResponse.json({ error: "Tên danh mục con không được trống" }, { status: 400 });
    }
    const parent = await prisma.memoryCategory.findFirst({
      where: { id: body.categoryId, userId: user.id },
    });
    if (!parent) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }
    const baseSlug = slugifyVi(subName);
    const existingCount = await prisma.memorySubcategory.count({
      where: { categoryId: parent.id },
    });
    const subcategory = await prisma.memorySubcategory.upsert({
      where: { categoryId_slug: { categoryId: parent.id, slug: baseSlug } },
      update: { name: subName },
      create: {
        categoryId: parent.id,
        userId: user.id,
        name: subName,
        slug: baseSlug,
        sortOrder: existingCount,
      },
    });
    return NextResponse.json({ subcategory }, { status: 201 });
  }

  // Create Main Category
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!name) {
    return NextResponse.json({ error: "Tên chủ đề không được trống" }, { status: 400 });
  }

  const icon = typeof body.icon === "string" && body.icon.trim() ? body.icon.trim() : "sparkles";
  const color =
    typeof body.color === "string" && /^#[0-9a-fA-F]{6}$/.test(body.color)
      ? body.color
      : "#9D3D26";

  const baseSlug = slugifyVi(name);
  let slug = baseSlug;
  let suffix = 2;
  while (
    await prisma.memoryCategory.findUnique({
      where: { userId_slug: { userId: user.id, slug } },
      select: { id: true },
    })
  ) {
    slug = `${baseSlug}-${suffix++}`;
  }

  const count = await prisma.memoryCategory.count({ where: { userId: user.id } });
  const category = await prisma.memoryCategory.create({
    data: {
      userId: user.id,
      name,
      slug,
      icon,
      color,
      sortOrder: count,
      isFavorite: Boolean(body.isFavorite),
      isSystem: false,
    },
  });

  return NextResponse.json({ category }, { status: 201 });
}
