import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

const VALID_TEXTURES = new Set(["dots", "smooth", "lined", "kraft"]);
const VALID_VISIBILITY = new Set(["PRIVATE", "FRIENDS", "PUBLIC"]);

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ tripId: string }> }
) {
  const { tripId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const isOwner = trip.userId === user.id;
  let isCoopFriend = false;

  // Allow accepted friends to co-edit canvasItems when owner enabled Co-op Mode
  if (!isOwner) {
    const existingRaw =
      trip.canvasItems &&
      typeof trip.canvasItems === "object" &&
      !Array.isArray(trip.canvasItems)
        ? (trip.canvasItems as Record<string, unknown>)
        : null;
    if (existingRaw?.coopEnabled === true) {
      const friendship = await prisma.friendship.findFirst({
        where: {
          status: "ACCEPTED",
          OR: [
            { requesterId: user.id, addresseeId: trip.userId },
            { requesterId: trip.userId, addresseeId: user.id },
          ],
        },
      });
      isCoopFriend = Boolean(friendship);
    }
  }

  if (!isOwner && !isCoopFriend) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();

  // Optional optimistic concurrency guard (backward compatible when omitted)
  if (typeof body.expectedUpdatedAt === "string" && body.expectedUpdatedAt.trim()) {
    const expectedMs = Date.parse(body.expectedUpdatedAt);
    const serverMs = trip.updatedAt instanceof Date ? trip.updatedAt.getTime() : Date.parse(String(trip.updatedAt));
    if (!Number.isNaN(expectedMs) && !Number.isNaN(serverMs) && serverMs > expectedMs + 1000) {
      return NextResponse.json(
        {
          error: "Chuyến đi đã được cập nhật từ thiết bị hoặc cộng tác viên khác.",
          serverUpdatedAt: trip.updatedAt,
          serverCanvasItems: trip.canvasItems,
        },
        { status: 409 }
      );
    }
  }

  const data: Record<string, unknown> = {};

  if (isOwner) {
    if (typeof body.title === "string" && body.title.trim()) {
      data.title = body.title.trim();
    }
    if (typeof body.description === "string") {
      data.description = body.description.trim() || null;
    }
    if (typeof body.visibility === "string" && VALID_VISIBILITY.has(body.visibility)) {
      data.visibility = body.visibility;
    }
    if (typeof body.paperColor === "string" && /^#[0-9a-fA-F]{6}$/.test(body.paperColor)) {
      data.paperColor = body.paperColor;
    }
    if (typeof body.paperTexture === "string" && VALID_TEXTURES.has(body.paperTexture)) {
      data.paperTexture = body.paperTexture;
    }
    if (typeof body.inkColor === "string" && /^#[0-9a-fA-F]{6}$/.test(body.inkColor)) {
      data.inkColor = body.inkColor;
    }
  }

  if (
    Array.isArray(body.canvasItems) ||
    (body.canvasItems !== null && typeof body.canvasItems === "object")
  ) {
    // Preserve existing guestbook entries and coopEnabled flag when merging snapshot
    if (
      !Array.isArray(body.canvasItems) &&
      trip.canvasItems &&
      typeof trip.canvasItems === "object" &&
      !Array.isArray(trip.canvasItems)
    ) {
      const prev = trip.canvasItems as Record<string, unknown>;
      const next = body.canvasItems as Record<string, unknown>;
      data.canvasItems = {
        ...prev,
        ...next,
        guestbook: next.guestbook ?? prev.guestbook ?? [],
        coopEnabled: isOwner
          ? (next.coopEnabled ?? prev.coopEnabled ?? false)
          : (prev.coopEnabled ?? false),
      };
    } else {
      data.canvasItems = body.canvasItems;
    }
  }

  const updated = await prisma.trip.update({
    where: { id: tripId },
    data,
  });

  return NextResponse.json({ trip: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ tripId: string }> }
) {
  const { tripId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (trip.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.trip.delete({ where: { id: tripId } });

  return NextResponse.json({ ok: true, deletedId: tripId });
}
