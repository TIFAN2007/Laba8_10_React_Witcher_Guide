import { useState } from "react";
import Section from "../../components/Section/Section.jsx";
import Button from "../../components/Button/Button.jsx";
import "./Contacts.scss";

export default function Contacts() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <div className="contacts-page container mx-auto px-4 py-10 lg:px-8 lg:py-14">
      <Section eyebrow="На связи" title="Контакты" titleAs="h1" className="max-w-3xl">
        <p className="leading-7 text-stone-400">Есть дополнение к путеводителю или хотите поделиться впечатлением о книгах? Оставьте сообщение.</p>
      </Section>
      <section className="contacts-page__panel mt-8 grid gap-8 rounded-2xl border border-stone-800 bg-stone-900/60 p-5 sm:p-8 lg:grid-cols-[1fr_.7fr]" aria-label="Форма обратной связи">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm text-stone-300" htmlFor="contact-name">Имя
            <input id="contact-name" name="name" autoComplete="name" required className="rounded-lg border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100 outline-none focus:border-amber-300" />
          </label>
          <label className="grid gap-2 text-sm text-stone-300" htmlFor="contact-email">Электронная почта
            <input id="contact-email" name="email" type="email" autoComplete="email" required className="rounded-lg border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100 outline-none focus:border-amber-300" />
          </label>
          <label className="grid gap-2 text-sm text-stone-300" htmlFor="contact-message">Сообщение
            <textarea id="contact-message" name="message" rows="5" required className="resize-y rounded-lg border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100 outline-none focus:border-amber-300" />
          </label>
          <Button type="submit" variant="gold" className="justify-self-start">Отправить</Button>
          <p className="text-sm text-emerald-300" aria-live="polite">{sent ? "Спасибо! Сообщение сохранено в этой странице." : ""}</p>
        </form>
        <aside className="contacts-page__note rounded-xl border border-stone-800 p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-stone-100">О путеводителе</h2>
          <p className="mt-3 text-sm leading-6 text-stone-400">Это фанатский проект для читателей книг о ведьмаке. Форма демонстрационная: сообщение показывается на странице и никуда не отправляется.</p>
        </aside>
      </section>
    </div>
  );
}
