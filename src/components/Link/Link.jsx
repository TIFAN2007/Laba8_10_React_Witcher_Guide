import { Link as RouterLink } from "react-router";
import "./Link.scss";

export default function Link({ to, children, className = "", ...props }) {
  return (
    <RouterLink
      to={to}
      className={`app-link inline-flex items-center gap-2 font-medium text-amber-200 transition hover:text-amber-100 ${className}`}
      {...props}
    >
      {children}
    </RouterLink>
  );
}
