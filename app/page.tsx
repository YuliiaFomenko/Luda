import Link from "next/link";
import { getTours } from "@/lib/mock/tours";
import { getTravelIdeas } from "@/lib/mock/travel-ideas";
import TourCard from "@/components/TourCard";
import TravelIdeaCard from "@/components/TravelIdeaCard";
import HeroSearch from "@/components/HeroSearch";

export default function HomePage() {
  const popularTours = getTours().slice(0, 3);
  const ideas = getTravelIdeas().slice(0, 3);

  return (
    <div>
      <section className="bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Знайдіть ідеальний тур
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Збираємо тури та ідеї подорожей з різних джерел в одному місці
          </p>
          <div className="mt-8">
            <HeroSearch />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Популярні тури</h2>
          <Link
            href="/tours"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Всі тури →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Ідеї подорожей</h2>
          <Link
            href="/ideas"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Всі ідеї →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ideas.map((idea) => (
            <TravelIdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      </section>
    </div>
  );
}
