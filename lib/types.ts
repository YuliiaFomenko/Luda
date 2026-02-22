/**
 * Тур — основна сутність для пошуку та відображення.
 * Структура готова для підключення реальних API.
 */
export interface Tour {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  durationDays: number;
  image: string;
  tags: string[];
  source: string;
  destination: string;
  startDate?: string;
}

/**
 * Ідея подорожі — стаття або підбірка для натхнення.
 */
export interface TravelIdea {
  id: string;
  slug: string;
  title: string;
  description: string;
  region: string;
  season: string;
  image: string;
  content?: string;
}

/**
 * Параметри фільтрації турів (для пошуку).
 */
export interface TourFilters {
  destination?: string;
  minPrice?: number;
  maxPrice?: number;
  minDuration?: number;
  maxDuration?: number;
  tags?: string[];
}
