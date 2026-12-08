import { useEffect, useRef, useState } from "react";
import Logo from "../Logo/Logo.jsx";
import Menu from "../Menu/Menu.jsx";
import Button from "../Button/Button.jsx";
import Icon from "../Icon/Icon.jsx";
import {
  deleteAccount,
  getCurrentUser,
  login,
  logout,
  register,
  updateAccountName,
} from "../../auth/localAuth.js";
import "./Header.scss";

const links = [
  { label: "Главная", href: "/" },
  { label: "Книги", href: "/books" },
  { label: "Порядок чтения", href: "/reading-order" },
  { label: "Об авторе", href: "/about" },
  { label: "Контакты", href: "/contacts" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialog, setDialog] = useState("");
  const [user, setUser] = useState(null);
  const [formError, setFormError] = useState("");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const savedUser = getCurrentUser();
    setUser(savedUser);
    if (savedUser && (!savedUser.firstName || !savedUser.lastName))
      setDialog("profile");
  }, []);

  useEffect(() => {
    if (!accountMenuOpen) return undefined;

    function closeOnOutsideClick(event) {
      if (!profileRef.current?.contains(event.target))
        setAccountMenuOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setAccountMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [accountMenuOpen]);

  function openDialog(mode) {
    setFormError("");
    setDialog(mode);
  }

  async function handleAccountSubmit(event) {
    event.preventDefault();
    setFormError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") ?? "");
    const lastName = String(data.get("lastName") ?? "");

    if (dialog === "profile") {
      try {
        setUser(updateAccountName(user.email, firstName, lastName));
        setDialog("");
        form.reset();
      } catch (error) {
        setFormError(
          error instanceof Error ? error.message : "Не удалось сохранить имя.",
        );
      }
      return;
    }

    const email = String(data.get("email") ?? "");
    const password = String(data.get("password") ?? "");

    if (dialog === "register" && password !== data.get("passwordConfirm")) {
      setFormError("Пароли не совпадают.");
      return;
    }

    try {
      const account =
        dialog === "register"
          ? await register(firstName, lastName, email, password)
          : await login(email, password);
      setUser(account);
      setDialog(account.firstName && account.lastName ? "" : "profile");
      form.reset();
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Не удалось выполнить операцию. Попробуйте ещё раз.",
      );
    }
  }

  function handleLogout() {
    logout();
    setUser(null);
    setAccountMenuOpen(false);
  }

  function handleDeleteAccount() {
    setFormError("");
    setAccountMenuOpen(false);
    try {
      deleteAccount(user.email);
      setUser(null);
      setDialog("");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Не удалось удалить аккаунт.",
      );
    }
  }

  return (
    <header className="site-header border-b border-stone-800">
      <div className="site-header__inner container mx-auto px-4 py-4 lg:px-8">
        <Logo />
        <button
          className="site-header__burger rounded-lg border border-stone-700 p-2 text-stone-200 xl:hidden"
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
          <div className="site-header__account">
            {user ? (
              <>
                {user.firstName && user.lastName ? (
                  <div className="site-header__profile" ref={profileRef}>
                    <button
                      className="site-header__profile-trigger"
                      type="button"
                      aria-haspopup="menu"
                      aria-expanded={accountMenuOpen}
                      onClick={() => setAccountMenuOpen((open) => !open)}
                    >
                      {user.firstName} {user.lastName}
                      <span
                        className={`site-header__profile-chevron ${accountMenuOpen ? "is-open" : ""}`}
                        aria-hidden="true"
                      >
                        ⌄
                      </span>
                    </button>
                    {accountMenuOpen && (
                      <div className="site-header__profile-menu" role="menu">
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleLogout}
                        >
                          Выйти из аккаунта
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            openDialog("delete");
                          }}
                        >
                          Удалить аккаунт
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Button variant="quiet" onClick={() => openDialog("profile")}>
                    Указать имя и фамилию
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button variant="quiet" onClick={() => openDialog("register")}>
                  <Icon name="user-plus" /> Регистрация
                </Button>
                <Button variant="outline" onClick={() => openDialog("login")}>
                  <Icon name="user" /> Авторизация
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
      {dialog && (
        <div
          className="site-header__dialog-backdrop"
          role="presentation"
          onClick={() => setDialog("")}
        >
          <section
            className="site-header__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="account-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="site-header__dialog-close"
              aria-label="Закрыть"
              onClick={() => setDialog("")}
            >
              ×
            </button>
            <h2 id="account-title" className="text-2xl font-semibold">
              {dialog === "register"
                ? "Регистрация"
                : dialog === "profile"
                  ? "Ваше имя"
                  : dialog === "delete"
                    ? "Удалить аккаунт?"
                    : "Авторизация"}
            </h2>
            <p className="site-header__dialog-copy">
              {dialog === "register"
                ? "Укажите имя и фамилию — они будут отображаться в шапке после входа."
                : dialog === "profile"
                  ? "Добавьте имя и фамилию, чтобы они отображались в шапке сайта."
                  : dialog === "delete"
                    ? "Аккаунт и сохранённые в нём данные будут удалены из этого браузера. Это действие нельзя отменить."
                    : "Введите данные аккаунта, сохранённого в этом браузере."}
            </p>
            {dialog === "delete" ? (
              <div className="mt-5 flex flex-wrap justify-end gap-2">
                {formError && (
                  <p className="site-header__form-error w-full" role="alert">
                    {formError}
                  </p>
                )}
                <Button variant="quiet" onClick={() => setDialog("")}>
                  Отмена
                </Button>
                <Button variant="danger" onClick={handleDeleteAccount}>
                  Удалить аккаунт
                </Button>
              </div>
            ) : (
              <form className="mt-5 grid gap-3" onSubmit={handleAccountSubmit}>
                {(dialog === "register" || dialog === "profile") && (
                  <>
                    <label
                      className="grid gap-1 text-sm text-stone-300"
                      htmlFor="account-first-name"
                    >
                      Имя
                      <input
                        id="account-first-name"
                        name="firstName"
                        className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-base text-stone-100"
                        type="text"
                        autoComplete="given-name"
                        minLength={2}
                        maxLength={50}
                        required
                      />
                    </label>
                    <label
                      className="grid gap-1 text-sm text-stone-300"
                      htmlFor="account-last-name"
                    >
                      Фамилия
                      <input
                        id="account-last-name"
                        name="lastName"
                        className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-base text-stone-100"
                        type="text"
                        autoComplete="family-name"
                        minLength={2}
                        maxLength={50}
                        required
                      />
                    </label>
                  </>
                )}
                {(dialog === "register" || dialog === "login") && (
                  <>
                    <label
                      className="grid gap-1 text-sm text-stone-300"
                      htmlFor="account-email"
                    >
                      Электронная почта
                      <input
                        id="account-email"
                        name="email"
                        className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-base text-stone-100"
                        type="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        placeholder="reader@example.com"
                        required
                      />
                    </label>
                    <label
                      className="grid gap-1 text-sm text-stone-300"
                      htmlFor="account-password"
                    >
                      Пароль
                      <input
                        id="account-password"
                        name="password"
                        className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-base text-stone-100"
                        type="password"
                        autoComplete={
                          dialog === "register"
                            ? "new-password"
                            : "current-password"
                        }
                        minLength={8}
                        required
                      />
                    </label>
                  </>
                )}
                {dialog === "register" && (
                  <label
                    className="grid gap-1 text-sm text-stone-300"
                    htmlFor="account-password-confirm"
                  >
                    Повторите пароль
                    <input
                      id="account-password-confirm"
                      name="passwordConfirm"
                      className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-base text-stone-100"
                      type="password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />
                  </label>
                )}
                {formError && (
                  <p className="site-header__form-error" role="alert">
                    {formError}
                  </p>
                )}
                <Button type="submit" variant="gold">
                  {dialog === "register"
                    ? "Создать аккаунт"
                    : dialog === "profile"
                      ? "Сохранить имя"
                      : "Войти"}
                </Button>
              </form>
            )}
            {dialog !== "profile" && dialog !== "delete" && (
              <p className="site-header__switch-mode">
                {dialog === "register" ? "Уже есть аккаунт?" : "Впервые здесь?"}{" "}
                <button
                  type="button"
                  onClick={() =>
                    openDialog(dialog === "register" ? "login" : "register")
                  }
                >
                  {dialog === "register" ? "Войти" : "Зарегистрироваться"}
                </button>
              </p>
            )}
          </section>
        </div>
      )}
    </header>
  );
}
