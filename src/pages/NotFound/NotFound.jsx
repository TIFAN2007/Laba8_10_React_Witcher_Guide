import Link from "../../components/Link/Link.jsx";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[.25em] text-amber-300">
        404 · Сбились с дороги
      </p>
      <h1 className="mt-4 text-4xl font-semibold">Такой страницы нет</h1>
      <p className="mx-auto mt-3 max-w-lg text-stone-400">
        Вернитесь на главную или откройте каталог книг.
      </p>
      <Link
        className="mt-7 rounded-lg bg-amber-300 px-5 py-3 font-semibold text-stone-950 hover:bg-amber-200"
        to="/"
      >
        На главную
      </Link>
    </div>
  );
}
