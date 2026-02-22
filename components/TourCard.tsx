import Image from "next/image";
import Link from "next/link";
import type { Tour } from "@/lib/types";

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/tours/${tour.id}`} className="block">
        <div className="relative h-48 w-full">
          <Image
            src={tour.image}
            alt={tour.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 line-clamp-2">{tour.title}</h3>
          <p className="mt-1 text-sm text-gray-500">
            {tour.durationDays} днів · {tour.destination}
          </p>
          <p className="mt-2 text-lg font-semibold text-gray-900">
            від {tour.price} {tour.currency}
          </p>
          <span className="mt-3 inline-block text-sm font-medium text-blue-600 hover:text-blue-700">
            Детальніше →
          </span>
        </div>
      </Link>
    </article>
  );
}
