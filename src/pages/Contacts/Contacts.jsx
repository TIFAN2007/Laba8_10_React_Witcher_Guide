import { useEffect, useState } from "react";
import Section from "../../components/Section/Section.jsx";
import Button from "../../components/Button/Button.jsx";
import { getCurrentUser } from "../../auth/localAuth.js";
import "./Contacts.scss";

const MESSAGES_KEY = "witcher-guide:messages";

export default function Contacts() {
  const [sent, setSent] = useState(false);
  const [user, setUser] = useState(null);
  const [formError, setFormError] = useState("");

  useEffect(() => setUser(getCurrentUser()), []);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(false);
    setFormError("");

    const currentUser = getCurrentUser();
    setUser(currentUser);
    if (!currentUser) {
      setFormError(
        "Войдите в аккаунт, чтобы отправитель подставился автоматически.",
      );
      return;
    }

    const form = event.currentTarget;
    const message = String(new FormData(form).get("message") ?? "").trim();
    try {
      const savedMessages = JSON.parse(
        window.localStorage.getItem(MESSAGES_KEY) || "[]",
      );
      if (!Array.isArray(savedMessages)) throw new Error("invalid-data");
      savedMessages.push({
        name: [currentUser.firstName, currentUser.lastName]
          .filter(Boolean)
          .join(" "),
        email: currentUser.email,
        message,
        createdAt: new Date().toISOString(),
      });
      window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(savedMessages));
      setSent(true);
      form.reset();
    } catch {
      setFormError("Не удалось сохранить сообщение в этом браузере.");
    }
  }

  return (
    <div className="contacts-page container mx-auto px-4 py-10 lg:px-8 lg:py-14">
      <Section
        eyebrow="На связи"
        title="Контакты"
        titleAs="h1"
        className="max-w-3xl"
      >
        <p className="leading-7 text-stone-400">
          Есть дополнение к путеводителю или хотите поделиться впечатлением о
          книгах? Оставьте сообщение.
        </p>
      </Section>
      <section
        className="contacts-page__panel mt-8 grid gap-8 rounded-2xl border border-stone-800 bg-stone-900/60 p-5 sm:p-8 lg:grid-cols-[1fr_.7fr]"
        aria-label="Форма обратной связи"
      >
        <form className="grid gap-4" onSubmit={handleSubmit}>
          {user ? (
            <div className="contacts-page__sender rounded-lg border border-stone-800 bg-stone-950/60 p-4">
              <p className="text-xs uppercase tracking-wider text-stone-500">
                Отправитель
              </p>
              <p className="mt-1 font-medium text-stone-100">
                {[user.firstName, user.lastName].filter(Boolean).join(" ") ||
                  "Имя не указано"}
              </p>
              <p className="text-sm text-stone-400">{user.email}</p>
            </div>
          ) : (
            <p className="rounded-lg border border-stone-800 p-4 text-sm text-stone-400">
              Войдите в аккаунт — имя и почта будут подставлены автоматически.
            </p>
          )}
          <label
            className="grid gap-2 text-sm text-stone-300"
            htmlFor="contact-message"
          >
            Сообщение
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              required
              className="resize-y rounded-lg border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100 outline-none focus:border-amber-300"
            />
          </label>
          <Button type="submit" variant="gold" className="justify-self-start">
            Отправить
          </Button>
          <p className="text-sm text-emerald-300" aria-live="polite">
            {sent ? "Сообщение сохранено в этом браузере." : ""}
          </p>
          {formError && (
            <p className="text-sm text-rose-300" role="alert">
              {formError}
            </p>
          )}
        </form>
        <aside className="contacts-page__note rounded-xl border border-stone-800 p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-stone-100">
            О путеводителе
          </h2>
          <p className="mt-3 text-sm leading-6 text-stone-400">
            Путеводитель собрал краткие описания книг, порядок чтения и обложки
            русских изданий. Выберите раздел в меню, чтобы начать знакомство с
            циклом.
          </p>
        </aside>
      </section>
    </div>
  );
}
