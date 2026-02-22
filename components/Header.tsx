import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import HeaderAuth from "./HeaderAuth";

export default async function Header() {
  const session = await getServerSession(authOptions);

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/"
          className="text-xl font-semibold text-gray-900 hover:text-gray-700"
        >
          Тур-агрегатор
        </Link>
        <div className="flex flex-wrap items-center gap-6">
          <ul className="flex flex-wrap items-center gap-6">
            <li>
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-900"
              >
                Головна
              </Link>
            </li>
            <li>
              <Link
                href="/tours"
                className="text-gray-600 hover:text-gray-900"
              >
                Тури
              </Link>
            </li>
            <li>
              <Link
                href="/ideas"
                className="text-gray-600 hover:text-gray-900"
              >
                Ідеї подорожей
              </Link>
            </li>
          </ul>
          <HeaderAuth session={session} />
        </div>
      </div>
    </nav>
  );
}
