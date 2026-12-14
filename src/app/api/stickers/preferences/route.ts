import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ favoriteKeys: [], recentKeys: [] });
  }

  const prefs = await prisma.userStickerPreference.findMany({
    where: { userId: user.id },
    orderBy: { lastUsedAt: "desc" },
    take: 120,
  });

  const favoriteKeys = prefs.filter((p) => p.isFavorite).map((p) => p.stickerKey);
  const recentKeys = prefs.slice(0, 24).map((p) => p.stickerKey);

  return NextResponse.json({ favoriteKeys, recentKeys });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Vui lòng đăng nhập" }, { status: 401 });
  }

  const body = await request.json();
  const stickerKey = typeof body.stickerKey === "string" ? body.stickerKey.trim() : "";
  const action = body.action === "toggleFavorite" ? "toggleFavorite" : "use";

  if (!stickerKey || stickerKey.length > 80) {
    return NextResponse.json({ error: "Mã sticker không hợp lệ" }, { status: 400 });
  }

  const existing = await prisma.userStickerPreference.findUnique({
    where: { userId_stickerKey: { userId: user.id, stickerKey } },
  });

  if (action === "toggleFavorite") {
    const nextFav = existing ? !existing.isFavorite : true;
    await prisma.userStickerPreference.upsert({
      where: { userId_stickerKey: { userId: user.id, stickerKey } },
      update: { isFavorite: nextFav },
      create: {
        userId: user.id,
        stickerKey,
        isFavorite: nextFav,
      },
    });
    return NextResponse.json({ ok: true, stickerKey, isFavorite: nextFav });
  }

  await prisma.userStickerPreference.upsert({
    where: { userId_stickerKey: { userId: user.id, stickerKey } },
    update: { lastUsedAt: new Date() },
    create: {
      userId: user.id,
      stickerKey,
      isFavorite: false,
      lastUsedAt: new Date(),
    },
  });

  return NextResponse.json({ ok: true, stickerKey });
}
