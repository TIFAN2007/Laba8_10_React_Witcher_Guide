import MenuItem from "../MenuItem/MenuItem.jsx";
import "./Menu.scss";

export default function Menu({ items, onNavigate }) {
  return (
    <nav className="site-menu" aria-label="Основное меню">
      <ul className="site-menu__list flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-6">
        {items.map((item) => (
          <MenuItem key={item.href} {...item} onNavigate={onNavigate} />
        ))}
      </ul>
    </nav>
  );
}
