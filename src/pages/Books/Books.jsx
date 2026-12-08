import { useMemo, useState } from "react";
import Section from "../../components/Section/Section.jsx";
import Card from "../../components/Card/Card.jsx";
import { books } from "../../data/books.js";

export default function Books() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Все книги");
  const visibleBooks = useMemo(
    () =>
      books.filter((book) => {
        const matchesText = `${book.title} ${book.original} ${book.kind}`
          .toLowerCase()
          .includes(query.trim().toLowerCase());
        return matchesText && (filter === "Все книги" || book.kind === filter);
      }),
    [filter, query],
  );

  return (
    <div className="container mx-auto px-4 py-10 lg:px-8 lg:py-14">
      <Section
        eyebrow="Каталог цикла"
        title="Книги о ведьмаке"
        titleAs="h1"
        className="max-w-3xl"
      >
        <p className="max-w-2xl leading-7 text-stone-400">
          Два сборника рассказов, пять романов основной саги и отдельная история
          о Геральте. Выберите книгу, чтобы увидеть короткое описание.
        </p>
      </Section>
      <form
        className="mt-8 grid gap-3 rounded-2xl border border-stone-800 bg-stone-900/60 p-4 sm:grid-cols-[1fr_auto]"
        onSubmit={(event) => event.preventDefault()}
        role="search"
      >
        <label className="sr-only" htmlFor="book-search">
          Найти книгу
        </label>
        <input
          id="book-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Название книги или тип"
          className="rounded-lg border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100 outline-none placeholder:text-stone-500 focus:border-amber-300"
        />
        <label className="sr-only" htmlFor="book-filter">
          Фильтр книг
        </label>
        <select
          id="book-filter"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-stone-700 bg-stone-950 px-4 py-3 text-stone-200 outline-none focus:border-amber-300"
        >
          {[
            "Все книги",
            "Сборник рассказов",
            "Роман саги",
            "Отдельный роман",
          ].map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </form>
      <p className="mt-4 text-sm text-stone-500" aria-live="polite">
        Найдено книг: {visibleBooks.length}
      </p>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleBooks.map((book) => (
          <Card
            key={book.slug}
            image={book.cover}
            imageAlt={`Обложка «${book.title}»`}
            title={book.title}
            meta={`${book.order} · ${book.kind}`}
          >
            {book.description}
            <span className="mt-2 block text-xs text-stone-500">
              {book.original}
            </span>
          </Card>
        ))}
      </div>
      {visibleBooks.length === 0 && (
        <p className="mt-10 rounded-xl border border-stone-800 p-6 text-center text-stone-400">
          По этому запросу книг не найдено.
        </p>
      )}
    </div>
  );
}
