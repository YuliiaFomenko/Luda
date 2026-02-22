"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface FavoriteButtonProps {
  tourId: string;
  initialIsFavorite: boolean;
}

export default function FavoriteButton({ tourId, initialIsFavorite }: FavoriteButtonProps) {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    setLoading(true);
    try {
      const method = isFavorite ? "DELETE" : "POST";
      const body = isFavorite ? { tourId } : { tourId };
      const res = await fetch("/api/favorites", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        setIsFavorite(!isFavorite);
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading}
      className={
        isFavorite
          ? "rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          : "rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
      }
    >
      {loading ? "..." : isFavorite ? "Прибрати з обраного" : "В обране"}
    </button>
  );
}
