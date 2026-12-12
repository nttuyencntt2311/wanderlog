import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const friendships = await prisma.friendship.findMany({
    where: {
      OR: [{ requesterId: user.id }, { addresseeId: user.id }],
    },
    include: {
      requester: {
        select: { id: true, username: true, displayName: true, avatarUrl: true },
      },
      addressee: {
        select: { id: true, username: true, displayName: true, avatarUrl: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const accepted = friendships
    .filter((f) => f.status === "ACCEPTED")
    .map((f) => ({
      friendshipId: f.id,
      user: f.requesterId === user.id ? f.addressee : f.requester,
    }));

  const incoming = friendships
    .filter((f) => f.status === "PENDING" && f.addresseeId === user.id)
    .map((f) => ({
      friendshipId: f.id,
      user: f.requester,
    }));

  const outgoing = friendships
    .filter((f) => f.status === "PENDING" && f.requesterId === user.id)
    .map((f) => ({
      friendshipId: f.id,
      user: f.addressee,
    }));

  const friendIds = accepted.map((a) => a.user.id);
  const friendTrips =
    friendIds.length > 0
      ? await prisma.trip.findMany({
          where: {
            userId: { in: friendIds },
            visibility: { in: ["PUBLIC", "FRIENDS"] },
          },
          orderBy: { updatedAt: "desc" },
          take: 10,
          include: {
            user: {
              select: {
                id: true,
                username: true,
                displayName: true,
                avatarUrl: true,
              },
            },
            photos: {
              take: 3,
              orderBy: { sortOrder: "asc" },
              select: { id: true, imageUrl: true },
            },
            _count: { select: { photos: true } },
          },
        })
      : [];

  return NextResponse.json({ accepted, incoming, outgoing, friendTrips });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { username } = await request.json();
  const cleaned = String(username || "")
    .trim()
    .replace(/^@/, "")
    .toLowerCase();

  if (!cleaned) {
    return NextResponse.json(
      { error: "Vui lòng nhập @username hợp lệ." },
      { status: 400 }
    );
  }

  const target = await prisma.user.findFirst({
    where: { username: { equals: cleaned, mode: "insensitive" } },
  });

  if (!target) {
    return NextResponse.json(
      { error: `Không tìm thấy người dùng @${cleaned}.` },
      { status: 404 }
    );
  }

  if (target.id === user.id) {
    return NextResponse.json(
      { error: "Bạn không thể tự kết bạn với chính mình." },
      { status: 400 }
    );
  }

  const existing = await prisma.friendship.findFirst({
    where: {
      OR: [
        { requesterId: user.id, addresseeId: target.id },
        { requesterId: target.id, addresseeId: user.id },
      ],
    },
  });

  if (existing) {
    return NextResponse.json(
      {
        error:
          existing.status === "ACCEPTED"
            ? "Hai bạn đã là bạn bè rồi."
            : "Đã có lời mời kết bạn đang chờ xác nhận.",
      },
      { status: 409 }
    );
  }

  const created = await prisma.friendship.create({
    data: {
      requesterId: user.id,
      addresseeId: target.id,
      status: "PENDING",
    },
  });

  return NextResponse.json({ ok: true, id: created.id });
}

export async function PATCH(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { friendshipId, action } = await request.json();
  const friendship = await prisma.friendship.findUnique({
    where: { id: friendshipId },
  });

  if (!friendship) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (action === "ACCEPT" && friendship.addresseeId === user.id) {
    await prisma.friendship.update({
      where: { id: friendshipId },
      data: { status: "ACCEPTED" },
    });
    return NextResponse.json({ ok: true });
  }

  if (
    action === "DELETE" &&
    (friendship.addresseeId === user.id || friendship.requesterId === user.id)
  ) {
    await prisma.friendship.delete({ where: { id: friendshipId } });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}
