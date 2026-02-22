"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface SaveSearchFormProps {
  currentQueryString: string;
}

export default function SaveSearchForm({ currentQueryString }: SaveSearchFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/saved-searches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed, params: currentQueryString }),
      });
      const data = await res.json();
      if (res.ok) {
        setName("");
        setMessage({ type: "ok", text: "Пошук збережено" });
        router.refresh();
      } else {
        setMessage({ type: "error", text: data.error ?? "Помилка" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap items-end gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Назва пошуку, напр. Хорватія липень"
        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-md bg-gray-700 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
      >
        {loading ? "Збереження..." : "Зберегти пошук"}
      </button>
      {message && (
        <span
          className={
            message.type === "ok"
              ? "text-sm text-green-600"
              : "text-sm text-red-600"
          }
        >
          {message.text}
        </span>
      )}
    </form>
  );
}
