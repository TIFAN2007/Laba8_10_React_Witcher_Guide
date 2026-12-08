import { NavLink } from "react-router";
import "./MenuItem.scss";

export default function MenuItem({ label, href, onNavigate }) {
  return (
    <li className="menu-item">
      <NavLink
        onClick={onNavigate}
        to={href}
        end={href === "/"}
        className={({ isActive }) =>
          `menu-item__link rounded-md px-2 py-2 text-sm transition hover:text-amber-200 ${isActive ? "text-cyan-400 font-bold" : "text-stone-300"}`
        }
      >
        {label}
      </NavLink>
    </li>
  );
}
