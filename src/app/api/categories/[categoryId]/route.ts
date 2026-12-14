import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ categoryId: string }> }
) {
  const { categoryId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const existing = await prisma.memoryCategory.findFirst({
    where: { id: categoryId, userId: user.id },
  });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await request.json();
  const data: Record<string, unknown> = {};

  if (typeof body.name === "string" && body.name.trim()) {
    data.name = body.name.trim();
  }
  if (typeof body.icon === "string" && body.icon.trim()) {
    data.icon = body.icon.trim();
  }
  if (typeof body.color === "string" && /^#[0-9a-fA-F]{6}$/.test(body.color)) {
    data.color = body.color;
  }
  if (typeof body.sortOrder === "number") {
    data.sortOrder = Math.round(body.sortOrder);
  }
  if (typeof body.isFavorite === "boolean") {
    data.isFavorite = body.isFavorite;
  }
  if (typeof body.coverUrl === "string") {
    data.coverUrl = body.coverUrl.trim() || null;
  }

  const updated = await prisma.memoryCategory.update({
    where: { id: categoryId },
    data,
  });

  return NextResponse.json({ category: updated });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ categoryId: string }> }
) {
  const { categoryId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const subcategoryId = url.searchParams.get("subcategoryId");

  if (subcategoryId) {
    const sub = await prisma.memorySubcategory.findFirst({
      where: { id: subcategoryId, categoryId, userId: user.id },
    });
    if (!sub) {
      return NextResponse.json({ error: "Subcategory not found" }, { status: 404 });
    }
    await prisma.memorySubcategory.delete({ where: { id: sub.id } });
    return NextResponse.json({ ok: true, deletedSubcategoryId: sub.id });
  }

  const existing = await prisma.memoryCategory.findFirst({
    where: { id: categoryId, userId: user.id },
  });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.memoryCategory.delete({ where: { id: existing.id } });
  return NextResponse.json({ ok: true, deletedCategoryId: existing.id });
}
