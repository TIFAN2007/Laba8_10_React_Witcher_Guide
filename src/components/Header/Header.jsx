import { useState } from "react";
import Logo from "../ui/Logo.jsx";
import Menu from "../ui/Menu.jsx";
import Button from "../ui/Button.jsx";
import Icon from "../ui/Icon.jsx";
import "./Header.scss";

const links = [
  { label: "Главная", href: "/" },
  { label: "Книги", href: "/books" },
  { label: "Порядок чтения", href: "/reading-order" },
  { label: "Об авторе", href: "/about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialog, setDialog] = useState("");

  return (
    <header className="site-header border-b border-stone-800">
      <div className="site-header__inner container mx-auto flex items-center justify-between px-4 py-4 lg:px-8">
        <Logo />
        <button
          className="site-header__burger rounded-lg border border-stone-700 p-2 text-stone-200 md:hidden"
          type="button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={menuOpen ? "is-open" : ""} />
          <span className={menuOpen ? "is-open" : ""} />
          <span className={menuOpen ? "is-open" : ""} />
        </button>
        <div className={`site-header__menu ${menuOpen ? "is-open" : ""}`}>
          <Menu items={links} onNavigate={() => setMenuOpen(false)} />
          <div className="site-header__account flex items-center gap-2">
            <Button variant="quiet" onClick={() => setDialog("Регистрация")}><Icon name="user-plus" /> Регистрация</Button>
            <Button variant="outline" onClick={() => setDialog("Авторизация")}><Icon name="user" /> Авторизация</Button>
          </div>
        </div>
      </div>
      {dialog && (
        <div className="site-header__dialog-backdrop" role="presentation" onClick={() => setDialog("")}>
          <section className="site-header__dialog" role="dialog" aria-modal="true" aria-labelledby="account-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="site-header__dialog-close" aria-label="Закрыть" onClick={() => setDialog("")}>×</button>
            <h2 id="account-title" className="text-2xl font-semibold">{dialog}</h2>
            <p className="mt-2 text-stone-400">Сохранение списка чтения появится в следующих версиях путеводителя.</p>
            <form className="mt-5 grid gap-3" onSubmit={(event) => { event.preventDefault(); setDialog(""); }}>
              <label className="grid gap-1 text-sm text-stone-300">Электронная почта<input className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-base text-stone-100" type="email" placeholder="reader@example.com" required /></label>
              <Button type="submit" variant="gold">Продолжить</Button>
            </form>
          </section>
        </div>
      )}
    </header>
  );
}
