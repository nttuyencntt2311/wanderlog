import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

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
  if (!trip || trip.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { orderedPhotoIds } = await request.json();
  if (!Array.isArray(orderedPhotoIds)) {
    return NextResponse.json(
      { error: "orderedPhotoIds must be an array" },
      { status: 400 }
    );
  }

  await prisma.$transaction(
    orderedPhotoIds.map((photoId: string, index: number) =>
      prisma.photo.updateMany({
        where: { id: photoId, tripId },
        data: { sortOrder: index },
      })
    )
  );

  return NextResponse.json({ ok: true });
}
