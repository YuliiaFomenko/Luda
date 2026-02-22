"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface SavedSearchItem {
  id: string;
  name: string;
  params: string;
}

interface SavedSearchesListProps {
  initialItems: SavedSearchItem[];
}

export default function SavedSearchesList({ initialItems }: SavedSearchesListProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/saved-searches/${id}`, { method: "DELETE" });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== id));
        router.refresh();
      }
    } finally {
      setDeletingId(null);
    }
  };

  if (items.length === 0) {
    return (
      <p className="mt-2 text-gray-500">
        Поки немає збережених пошуків. Збережіть пошук на сторінці{" "}
        <Link href="/tours" className="text-blue-600 hover:text-blue-700">
          Тури
        </Link>
        .
      </p>
    );
  }

  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3"
        >
          <Link
            href={`/tours${item.params ? `?${item.params}` : ""}`}
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            {item.name}
          </Link>
          <button
            type="button"
            onClick={() => handleDelete(item.id)}
            disabled={deletingId === item.id}
            className="text-sm text-gray-500 hover:text-red-600 disabled:opacity-50"
          >
            {deletingId === item.id ? "Видалення..." : "Видалити"}
          </button>
        </li>
      ))}
    </ul>
  );
}
