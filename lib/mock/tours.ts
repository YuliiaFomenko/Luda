import type { Tour, TourFilters } from "@/lib/types";

const MOCK_TOURS: Tour[] = [
  {
    id: "1",
    title: "Хорватія: Адріатичне узбережжя",
    description:
      "Подорож узбережжям Хорватії з відвідуванням Дубровника, Спліта та островів. Включено проживання в готелі 4*, екскурсії та трансфер.",
    price: 899,
    currency: "EUR",
    durationDays: 7,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
    tags: ["море", "екскурсії", "релакс"],
    source: "TravelAgency",
    destination: "Хорватія",
    startDate: "2025-06-15",
  },
  {
    id: "2",
    title: "Італія: Рим та Тоскана",
    description:
      "Класичний маршрут: Рим, Флоренція, Сієна. Історія, архітектура та вино. Групові екскурсії з гідом.",
    price: 1299,
    currency: "EUR",
    durationDays: 10,
    image: "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800",
    tags: ["культура", "екскурсії", "історія"],
    source: "EuroTours",
    destination: "Італія",
    startDate: "2025-07-01",
  },
  {
    id: "3",
    title: "Польща: Краків та Вроцлав",
    description:
      "Дві перлини Польщі за один тур. Старе місто, замки, музеї. Бюджетний варіант для тих, хто любить європейську архітектуру.",
    price: 449,
    currency: "EUR",
    durationDays: 5,
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800",
    tags: ["культура", "бюджет", "екскурсії"],
    source: "PolandTravel",
    destination: "Польща",
    startDate: "2025-05-20",
  },
  {
    id: "4",
    title: "Греція: Крит та Санторіні",
    description:
      "Острови Егейського моря. Пляжі, сонце, грецька кухня. Опція круїзу між островами.",
    price: 1099,
    currency: "EUR",
    durationDays: 8,
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
    tags: ["море", "релакс", "острови"],
    source: "GreekIslands",
    destination: "Греція",
    startDate: "2025-08-10",
  },
  {
    id: "5",
    title: "Чехія: Прага та околиці",
    description:
      "Прага, Карлові Вари, Чеський Крумлов. Пивні тури, замки, середньовічні містечка.",
    price: 599,
    currency: "EUR",
    durationDays: 6,
    image: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=800",
    tags: ["культура", "бюджет", "екскурсії"],
    source: "CzechExplore",
    destination: "Чехія",
    startDate: "2025-09-05",
  },
  {
    id: "6",
    title: "Іспанія: Барселона та Коста-Брава",
    description:
      "Архітектура Гауді, пляжі Коста-Брави, вино та тапас. Ідеально для комбінації культури та відпочинку.",
    price: 749,
    currency: "EUR",
    durationDays: 7,
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800",
    tags: ["море", "культура", "релакс"],
    source: "SpainTours",
    destination: "Іспанія",
    startDate: "2025-07-20",
  },
];

export function getTours(filters?: TourFilters): Tour[] {
  let result = [...MOCK_TOURS];

  if (filters?.destination) {
    const dest = filters.destination.toLowerCase();
    result = result.filter((t) =>
      t.destination.toLowerCase().includes(dest)
    );
  }
  if (filters?.minPrice != null) {
    result = result.filter((t) => t.price >= filters.minPrice!);
  }
  if (filters?.maxPrice != null) {
    result = result.filter((t) => t.price <= filters.maxPrice!);
  }
  if (filters?.minDuration != null) {
    result = result.filter((t) => t.durationDays >= filters.minDuration!);
  }
  if (filters?.maxDuration != null) {
    result = result.filter((t) => t.durationDays <= filters.maxDuration!);
  }
  if (filters?.tags?.length) {
    const tagSet = new Set(filters.tags.map((tag) => tag.toLowerCase()));
    result = result.filter((t) =>
      t.tags.some((tag) => tagSet.has(tag.toLowerCase()))
    );
  }

  return result;
}

export function getTourById(id: string): Tour | undefined {
  return MOCK_TOURS.find((t) => t.id === id);
}
