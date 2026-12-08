import Section from "../../components/Section/Section.jsx";
import { books } from "../../data/books.js";

export default function ReadingOrder() {
  const stages = [
    {
      title: "Две книги рассказов",
      text: "Начните с «Последнего желания», затем прочитайте «Меч Предназначения». Эти сборники вводят главных героев и подводят к событиям саги.",
      books: books.slice(0, 2),
    },
    {
      title: "Основная сага",
      text: "Пять романов читаются подряд: от «Крови эльфов» до «Владычицы Озера». Так сохраняется последовательность событий и смена точек зрения.",
      books: books.slice(2, 7),
    },
    {
      title: "Отдельный роман",
      text: "«Сезон гроз» рассказывает самостоятельное приключение. Для первого знакомства с циклом его удобно оставить после основной саги.",
      books: books.slice(7),
    },
  ];
  return (
    <div className="container mx-auto px-4 py-10 lg:px-8 lg:py-14">
      <Section
        eyebrow="Маршрут чтения"
        title="В каком порядке читать книги"
        titleAs="h1"
        className="max-w-3xl"
      >
        <p className="leading-7 text-stone-400">
          Порядок помогает сначала познакомиться с героями в рассказах, затем
          пройти основную историю и в конце вернуться к отдельному приключению.
        </p>
      </Section>
      <ol className="mt-10 grid gap-5">
        {stages.map((stage, index) => (
          <li
            key={stage.title}
            className="grid gap-5 rounded-2xl border border-stone-800 bg-stone-900/50 p-5 sm:grid-cols-[4rem_1fr] sm:p-7"
          >
            <span className="grid size-12 place-items-center rounded-full border border-amber-300/50 text-lg text-amber-200">
              0{index + 1}
            </span>
            <div>
              <h2 className="text-xl font-semibold text-stone-100">
                {stage.title}
              </h2>
              <p className="mt-2 max-w-3xl leading-7 text-stone-400">
                {stage.text}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stage.books.map((book) => (
                  <li
                    key={book.slug}
                    className="rounded-full border border-stone-700 px-3 py-1.5 text-sm text-stone-300"
                  >
                    {book.title}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <aside className="mt-8 rounded-xl border border-amber-300/20 bg-amber-300/5 p-5 text-sm leading-6 text-stone-400">
        В разных изданиях названия могут немного отличаться. На этой странице
        использованы привычные русские названия книг.
      </aside>
    </div>
  );
}
