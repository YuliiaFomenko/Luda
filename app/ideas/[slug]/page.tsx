import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTravelIdeaBySlug } from "@/lib/mock/travel-ideas";

interface IdeaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function IdeaDetailPage({ params }: IdeaDetailPageProps) {
  const { slug } = await params;
  const idea = getTravelIdeaBySlug(slug);

  if (!idea) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/ideas"
        className="mb-6 inline-block text-sm text-blue-600 hover:text-blue-700"
      >
        ← Назад до ідей
      </Link>

      <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="relative h-64 w-full md:h-80">
          <Image
            src={idea.image}
            alt={idea.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="p-6 md:p-8">
          <div className="flex gap-2 text-sm text-gray-500">
            <span>{idea.region}</span>
            <span>·</span>
            <span>{idea.season}</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
            {idea.title}
          </h1>
          <p className="mt-4 text-lg text-gray-600">{idea.description}</p>
          {idea.content && (
            <div
              className="prose prose-gray mt-8 max-w-none"
              dangerouslySetInnerHTML={{
                __html: idea.content
                  .replace(/<p>/g, '<p class="mt-4 text-gray-600">')
                  .replace(/<h3>/g, '<h3 class="mt-6 text-lg font-semibold text-gray-900">')
                  .replace(/<ul>/g, '<ul class="mt-2 list-disc pl-6 text-gray-600">')
                  .replace(/<li>/g, '<li class="mt-1">'),
              }}
            />
          )}
        </div>
      </article>
    </div>
  );
}
