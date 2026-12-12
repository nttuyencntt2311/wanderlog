import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

const VALID_VISIBILITY = new Set(["PRIVATE", "FRIENDS", "PUBLIC"]);

export async function PATCH(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const data: Record<string, unknown> = {};

  if (typeof body.displayName === "string") {
    data.displayName = body.displayName.trim() || null;
  }
  if (typeof body.bio === "string") {
    data.bio = body.bio.trim() || null;
  }
  if (typeof body.location === "string") {
    data.location = body.location.trim() || null;
  }
  if (
    typeof body.defaultVisibility === "string" &&
    VALID_VISIBILITY.has(body.defaultVisibility)
  ) {
    data.defaultVisibility = body.defaultVisibility;
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data,
    select: {
      id: true,
      username: true,
      displayName: true,
      avatarUrl: true,
      bio: true,
      location: true,
      defaultVisibility: true,
    },
  });

  return NextResponse.json({ user: updated });
}
