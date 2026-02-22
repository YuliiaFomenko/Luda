"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

interface SearchFormProps {
  initialDestination?: string;
  initialMinPrice?: string;
  initialMaxPrice?: string;
  initialMinDuration?: string;
  initialMaxDuration?: string;
}

export default function SearchForm({
  initialDestination = "",
  initialMinPrice = "",
  initialMaxPrice = "",
  initialMinDuration = "",
  initialMaxDuration = "",
}: SearchFormProps) {
  const router = useRouter();
  const [destination, setDestination] = useState(initialDestination);
  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [minDuration, setMinDuration] = useState(initialMinDuration);
  const [maxDuration, setMaxDuration] = useState(initialMaxDuration);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const params = new URLSearchParams();
      if (destination) params.set("destination", destination);
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      if (minDuration) params.set("minDuration", minDuration);
      if (maxDuration) params.set("maxDuration", maxDuration);
      router.push(`/tours?${params.toString()}`);
    },
    [destination, minPrice, maxPrice, minDuration, maxDuration, router]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-end gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <div className="min-w-[140px] flex-1">
        <label htmlFor="destination" className="mb-1 block text-sm font-medium text-gray-700">
          Напрямок
        </label>
        <input
          id="destination"
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="напр. Хорватія"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
      <div className="w-24">
        <label htmlFor="minPrice" className="mb-1 block text-sm font-medium text-gray-700">
          Ціна від
        </label>
        <input
          id="minPrice"
          type="number"
          min={0}
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="0"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
      <div className="w-24">
        <label htmlFor="maxPrice" className="mb-1 block text-sm font-medium text-gray-700">
          до
        </label>
        <input
          id="maxPrice"
          type="number"
          min={0}
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="∞"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
      <div className="w-24">
        <label htmlFor="minDuration" className="mb-1 block text-sm font-medium text-gray-700">
          Днів від
        </label>
        <input
          id="minDuration"
          type="number"
          min={1}
          value={minDuration}
          onChange={(e) => setMinDuration(e.target.value)}
          placeholder="1"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
      <div className="w-24">
        <label htmlFor="maxDuration" className="mb-1 block text-sm font-medium text-gray-700">
          до
        </label>
        <input
          id="maxDuration"
          type="number"
          min={1}
          value={maxDuration}
          onChange={(e) => setMaxDuration(e.target.value)}
          placeholder="∞"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
      <button
        type="submit"
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Шукати
      </button>
    </form>
  );
}
