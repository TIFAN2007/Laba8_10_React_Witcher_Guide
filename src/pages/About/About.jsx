import Section from "../../components/Section/Section.jsx";
import Avatar from "../../components/Avatar/Avatar.jsx";
import Text from "../../components/Text/Text.jsx";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-10 lg:px-8 lg:py-14">
      <Section
        eyebrow="Создатель цикла"
        title="Анджей Сапковский"
        titleAs="h1"
        className="max-w-3xl"
      >
        <p className="leading-7 text-stone-400">
          Польский писатель, автор фэнтезийного цикла о ведьмаке Геральте из
          Ривии. Книги соединяют славянские мотивы, сказочные сюжеты, юмор и
          размышления о выборе.
        </p>
      </Section>
      <article className="mt-10 grid gap-8 rounded-2xl border border-stone-800 bg-stone-900/60 p-6 sm:grid-cols-[auto_1fr] sm:p-9">
        <Avatar
          initials="АС"
          label="Анджей Сапковский"
          className="size-16 text-xl"
        />
        <div>
          <h2 className="text-2xl font-semibold">О книжном цикле</h2>
          <Text className="mt-4">
            Истории о Геральте начались как рассказы, а затем выросли в большую
            сагу о Цири, войне и переменах на Континенте. Порядок чтения в
            путеводителе построен так, чтобы сохранить знакомство с героями и
            основную последовательность событий.
          </Text>
          <Text className="mt-4">
            Этот сайт — фанатский путеводитель для читателей. Он не связан с
            автором, издательствами или правообладателями.
          </Text>
        </div>
      </article>
      <aside className="mt-8 rounded-2xl border border-stone-800 p-6">
        <h2 className="text-lg font-semibold">Как устроен путеводитель</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-400">
          На главной странице — подборка и карусель. В каталоге можно найти
          книгу по названию или отфильтровать список. В разделе порядка чтения
          собрана краткая последовательность цикла.
        </p>
      </aside>
    </div>
  );
}
