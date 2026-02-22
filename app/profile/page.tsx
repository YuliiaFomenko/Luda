import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getTourById } from "@/lib/mock/tours";
import TourCard from "@/components/TourCard";
import SavedSearchesList from "@/components/SavedSearchesList";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login?callbackUrl=/profile");
  }

  const [favorites, savedSearches] = await Promise.all([
    prisma.favorite.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      select: { tourId: true },
    }),
    prisma.savedSearch.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, params: true },
    }),
  ]);

  const tours = favorites
    .map((f) => getTourById(f.tourId))
    .filter((t): t is NonNullable<typeof t> => t != null);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">Профіль</h1>
      <p className="mt-4 text-gray-600">
        Ви увійшли як <strong>{session.user.email}</strong>
        {session.user.name && <> ({session.user.name})</>}
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">Моє обране</h2>
        {tours.length > 0 ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <p className="mt-2 text-gray-500">
            Поки немає збережених турів.{" "}
            <Link href="/tours" className="text-blue-600 hover:text-blue-700">
              Перейти до пошуку
            </Link>
          </p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">Збережені пошуки</h2>
        <SavedSearchesList initialItems={savedSearches} />
      </section>
    </div>
  );
}
