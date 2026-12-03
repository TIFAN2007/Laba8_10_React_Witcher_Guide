import MenuItem from "./MenuItem.jsx";

export default function Menu({ items, onNavigate }) {
  return <nav aria-label="Основное меню"><ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6">{items.map((item) => <MenuItem key={item.href} {...item} onNavigate={onNavigate} />)}</ul></nav>;
}
