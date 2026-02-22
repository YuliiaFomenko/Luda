import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-6">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Тур-агрегатор. Усі права захищені.
        </p>
        <ul className="flex flex-wrap items-center gap-6">
          <li>
            <Link href="#" className="text-sm text-gray-500 hover:text-gray-700">
              Умови використання
            </Link>
          </li>
          <li>
            <Link href="#" className="text-sm text-gray-500 hover:text-gray-700">
              Контакти
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
