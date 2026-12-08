import { books } from "../../data/books.js";
import Carousel from "../../components/Carousel/Carousel.jsx";
import Section from "../../components/Section/Section.jsx";
import Card from "../../components/Card/Card.jsx";
import Avatar from "../../components/Avatar/Avatar.jsx";
import Tooltip from "../../components/Tooltip/Tooltip.jsx";
import Link from "../../components/Link/Link.jsx";

const highlights = [
  {
    title: "Сначала — рассказы",
    meta: "Два сборника",
    image: books[0].cover,
    text: "«Последнее желание» и «Меч Предназначения» знакомят с Геральтом, Цири и правилами этого мира.",
  },
  {
    title: "Затем — сага",
    meta: "Пять романов",
    image: books[2].cover,
    text: "Основной сюжет продолжается от «Крови эльфов» до «Владычицы Озера».",
  },
  {
    title: "В стороне от основной линии",
    meta: "Дополнительная история",
    image: books[7].cover,
    text: "«Сезон гроз» можно читать после саги как самостоятельное приключение.",
  },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-10 lg:px-8 lg:py-16">
      <section className="mb-12 grid gap-8 md:grid-cols-[1.2fr_.8fr] md:items-end lg:mb-16">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.28em] text-amber-300">
            Анджей Сапковский · книжный цикл
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Дорога Геральта:{" "}
            <span className="text-amber-200">путеводитель по книгам</span>
          </h1>
        </div>
        <p className="max-w-xl leading-7 text-stone-400 md:justify-self-end">
          Истории о ведьмаке лучше раскрываются в своём порядке. Здесь собраны
          книги, короткие описания и простой маршрут чтения — от первых
          рассказов до завершения саги.
        </p>
      </section>
      <Carousel slides={books.slice(0, 4)} />
      <Section
        className="mt-16"
        eyebrow="С чего начать"
        title="Три шага по книжному пути"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => (
            <Card
              key={item.title}
              image={item.image}
              imageAlt={`Обложка «${item.title}»`}
              title={item.title}
              meta={item.meta}
            >
              {item.text}
            </Card>
          ))}
        </div>
      </Section>
      <aside className="mt-14 flex flex-col gap-5 rounded-2xl border border-stone-800 bg-stone-900/60 p-5 sm:flex-row sm:items-center sm:p-7">
        <Tooltip text="Автор книжного цикла о Геральте из Ривии">
          <Avatar initials="АС" label="Анджей Сапковский" />
        </Tooltip>
        <div className="flex-1">
          <p className="font-medium text-stone-100">
            Мир, который стоит читать по порядку
          </p>
          <p className="mt-1 text-sm leading-6 text-stone-400">
            Краткий обзор цикла и его автора — на отдельной странице.
          </p>
        </div>
        <Link
          className="font-medium text-amber-200 hover:text-amber-100"
          to="/about"
        >
          Об авторе →
        </Link>
      </aside>
    </div>
  );
}
