import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  }

  const list = await prisma.savedSearch.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, params: true },
  });

  return NextResponse.json({ items: list });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: 401 });
  }

  const body = await request.json();
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const params = typeof body.params === "string" ? body.params : "";

  if (!name) {
    return NextResponse.json({ error: "Назва обовʼязкова" }, { status: 400 });
  }

  await prisma.savedSearch.create({
    data: {
      userId: session.user.id,
      name,
      params,
    },
  });

  return NextResponse.json({ success: true });
}
