import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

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
    return NextResponse.json({ error: "Vui lòng đăng nhập để ký lưu bút." }, { status: 401 });
  }

  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip) {
    return NextResponse.json({ error: "Không tìm thấy cuốn sổ." }, { status: 404 });
  }

  const isOwner = trip.userId === user.id;
  let canInteract = isOwner || trip.visibility === "PUBLIC";

  if (!canInteract && trip.visibility === "FRIENDS") {
    const friendship = await prisma.friendship.findFirst({
      where: {
        status: "ACCEPTED",
        OR: [
          { requesterId: user.id, addresseeId: trip.userId },
          { requesterId: trip.userId, addresseeId: user.id },
        ],
      },
    });
    canInteract = Boolean(friendship);
  }

  if (!canInteract) {
    return NextResponse.json({ error: "Bạn không có quyền ký lưu bút vào sổ này." }, { status: 403 });
  }

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  const authorHandle = dbUser ? `@${dbUser.username}` : "Người bạn";
  const authorName = dbUser?.displayName || authorHandle;

  const body = await request.json();
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 140) : "";
  const emoji = typeof body.emoji === "string" ? body.emoji.slice(0, 8) : "❤️";
  const color = typeof body.color === "string" ? body.color : "#FFF6D6";

  if (!message && !emoji) {
    return NextResponse.json({ error: "Nội dung lưu bút trống." }, { status: 400 });
  }

  const entry = {
    id: `gb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    authorName,
    authorHandle,
    message: message || "Đẹp xỉu luôn á!",
    emoji,
    color,
    createdAt: new Date().toISOString(),
  };

  // Persist inside Trip.canvasItems.guestbook (zero Prisma migration needed!)
  const raw =
    trip.canvasItems && typeof trip.canvasItems === "object" && !Array.isArray(trip.canvasItems)
      ? ({ ...(trip.canvasItems as Record<string, unknown>) } as Record<string, unknown>)
      : { __openCanvas: true, version: 1 };

  const existing = Array.isArray(raw.guestbook) ? raw.guestbook : [];
  raw.guestbook = [...existing, entry];

  await prisma.trip.update({
    where: { id: tripId },
    data: { canvasItems: raw as never },
  });

  return NextResponse.json({ ok: true, entry });
}
