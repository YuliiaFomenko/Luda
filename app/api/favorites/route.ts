import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.user.id },
    select: { tourId: true },
  });

  return NextResponse.json({
    tourIds: favorites.map((f) => f.tourId),
  });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  }

  const body = await request.json();
  const tourId = typeof body.tourId === "string" ? body.tourId : null;
  if (!tourId) {
    return NextResponse.json({ error: "tourId обовʼязковий" }, { status: 400 });
  }

  await prisma.favorite.upsert({
    where: {
      userId_tourId: { userId: session.user.id, tourId },
    },
    create: { userId: session.user.id, tourId },
    update: {},
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  }

  const body = await request.json();
  const tourId = typeof body.tourId === "string" ? body.tourId : null;
  if (!tourId) {
    return NextResponse.json({ error: "tourId обовʼязковий" }, { status: 400 });
  }

  await prisma.favorite.deleteMany({
    where: { userId: session.user.id, tourId },
  });

  return NextResponse.json({ success: true });
}
