import type { TourFilters } from "@/lib/types";
import { getServerSession } from "next-auth";
import { getTours } from "@/lib/mock/tours";
import { authOptions } from "@/lib/auth";
import TourCard from "@/components/TourCard";
import SearchForm from "@/components/SearchForm";
import SaveSearchForm from "@/components/SaveSearchForm";

interface ToursPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function getParam(
  searchParams: { [key: string]: string | string[] | undefined },
  key: string
): string | undefined {
  const v = searchParams[key];
  return Array.isArray(v) ? v[0] : v;
}

function parseFilters(searchParams: { [key: string]: string | string[] | undefined }): TourFilters {
  const filters: TourFilters = {};
  const dest = getParam(searchParams, "destination");
  if (dest) filters.destination = dest;
  const minP = getParam(searchParams, "minPrice");
  if (minP) filters.minPrice = parseInt(minP, 10);
  const maxP = getParam(searchParams, "maxPrice");
  if (maxP) filters.maxPrice = parseInt(maxP, 10);
  const minD = getParam(searchParams, "minDuration");
  if (minD) filters.minDuration = parseInt(minD, 10);
  const maxD = getParam(searchParams, "maxDuration");
  if (maxD) filters.maxDuration = parseInt(maxD, 10);
  return filters;
}

function buildQueryString(params: { [key: string]: string | string[] | undefined }): string {
  const p = new URLSearchParams();
  const keys = ["destination", "minPrice", "maxPrice", "minDuration", "maxDuration"];
  keys.forEach((key) => {
    const v = params[key];
    const val = Array.isArray(v) ? v[0] : v;
    if (val != null && val !== "") p.set(key, String(val));
  });
  return p.toString();
}

export default async function ToursPage({ searchParams }: ToursPageProps) {
  const params = await searchParams;
  const filters = parseFilters(params);
  const tours = getTours(filters);
  const session = await getServerSession(authOptions);
  const queryString = buildQueryString(params);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Пошук турів</h1>
      <p className="mt-2 text-gray-600">
        Оберіть фільтри та знайдіть тур за вашими критеріями
      </p>

      <div className="mt-6">
        <SearchForm
          initialDestination={getParam(params, "destination") ?? ""}
          initialMinPrice={getParam(params, "minPrice") ?? ""}
          initialMaxPrice={getParam(params, "maxPrice") ?? ""}
          initialMinDuration={getParam(params, "minDuration") ?? ""}
          initialMaxDuration={getParam(params, "maxDuration") ?? ""}
        />
      </div>

      {session && (
        <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
          <p className="text-sm font-medium text-gray-700">Зберегти цей пошук</p>
          <SaveSearchForm currentQueryString={queryString} />
        </div>
      )}

      <div className="mt-8">
        <p className="text-sm text-gray-500">
          Знайдено: {tours.length} {tours.length === 1 ? "тур" : "турів"}
        </p>
        {tours.length > 0 ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-center text-gray-500">
            За вашими критеріями турів не знайдено. Спробуйте змінити фільтри.
          </p>
        )}
      </div>
    </div>
  );
}
