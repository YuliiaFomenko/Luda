import { getTravelIdeas } from "@/lib/mock/travel-ideas";
import TravelIdeaCard from "@/components/TravelIdeaCard";

export default function IdeasPage() {
  const ideas = getTravelIdeas();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Ідеї подорожей</h1>
      <p className="mt-2 text-gray-600">
        Натхніться нашими підбірками та порадами для планування подорожі
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ideas.map((idea) => (
          <TravelIdeaCard key={idea.id} idea={idea} />
        ))}
      </div>
    </div>
  );
}
