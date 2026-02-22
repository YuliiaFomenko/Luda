import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { getTourById } from "@/lib/mock/tours";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import FavoriteButton from "@/components/FavoriteButton";

interface TourDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function TourDetailPage({ params }: TourDetailPageProps) {
  const { id } = await params;
  const tour = getTourById(id);

  if (!tour) {
    notFound();
  }

  const session = await getServerSession(authOptions);
  let isFavorite = false;
  if (session?.user?.id) {
    const fav = await prisma.favorite.findUnique({
      where: {
        userId_tourId: { userId: session.user.id, tourId: id },
      },
    });
    isFavorite = !!fav;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/tours"
        className="mb-6 inline-block text-sm text-blue-600 hover:text-blue-700"
      >
        ← Назад до пошуку
      </Link>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="relative h-64 w-full md:h-80">
          <Image
            src={tour.image}
            alt={tour.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
            <span>{tour.destination}</span>
            <span>·</span>
            <span>{tour.durationDays} днів</span>
            <span>·</span>
            <span>{tour.source}</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
            {tour.title}
          </h1>
          <p className="mt-4 text-lg font-semibold text-gray-900">
            від {tour.price} {tour.currency}
          </p>
          {tour.startDate && (
            <p className="mt-1 text-sm text-gray-500">
              Дата виїзду: {tour.startDate}
            </p>
          )}
          <p className="mt-6 text-gray-600">{tour.description}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {tour.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            {session ? (
              <FavoriteButton tourId={id} initialIsFavorite={isFavorite} />
            ) : (
              <Link
                href={`/login?callbackUrl=/tours/${id}`}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                В обране (потрібен вхід)
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
