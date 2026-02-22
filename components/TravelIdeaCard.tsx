import Image from "next/image";
import Link from "next/link";
import type { TravelIdea } from "@/lib/types";

interface TravelIdeaCardProps {
  idea: TravelIdea;
}

export default function TravelIdeaCard({ idea }: TravelIdeaCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/ideas/${idea.slug}`} className="block">
        <div className="relative h-44 w-full">
          <Image
            src={idea.image}
            alt={idea.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4">
          <div className="flex gap-2 text-xs text-gray-500">
            <span>{idea.region}</span>
            <span>·</span>
            <span>{idea.season}</span>
          </div>
          <h3 className="mt-1 font-semibold text-gray-900 line-clamp-2">
            {idea.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-gray-600">
            {idea.description}
          </p>
          <span className="mt-3 inline-block text-sm font-medium text-blue-600 hover:text-blue-700">
            Читати далі →
          </span>
        </div>
      </Link>
    </article>
  );
}
