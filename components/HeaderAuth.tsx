"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";

interface HeaderAuthProps {
  session: Session | null;
}

export default function HeaderAuth({ session }: HeaderAuthProps) {
  if (session) {
    return (
      <div className="flex items-center gap-4">
        <Link
          href="/profile"
          className="text-gray-600 hover:text-gray-900"
        >
          Профіль
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-gray-600 hover:text-gray-900"
        >
          Вийти
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <Link
        href="/login"
        className="text-gray-600 hover:text-gray-900"
      >
        Вхід
      </Link>
      <Link
        href="/register"
        className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
      >
        Реєстрація
      </Link>
    </div>
  );
}
