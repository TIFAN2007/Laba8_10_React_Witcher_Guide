import Link from "../Link/Link.jsx";
import "./Footer.scss";

const footerLinks = [
  ["Книги", "/books"],
  ["Порядок чтения", "/reading-order"],
  ["Об авторе", "/about"],
  ["Контакты", "/contacts"],
];

export default function Footer() {
  return (
    <footer className="site-footer mt-20 border-t border-stone-800">
      <div className="container mx-auto flex flex-col gap-5 px-4 py-8 text-sm text-stone-400 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>Фанатский путеводитель по книгам Анджея Сапковского</p>
        <nav
          aria-label="Ссылки в подвале"
          className="flex flex-wrap gap-x-5 gap-y-2"
        >
          {footerLinks.map(([label, href]) => (
            <Link
              className="transition hover:text-amber-200"
              key={href}
              to={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <p>Неофициальный проект · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
