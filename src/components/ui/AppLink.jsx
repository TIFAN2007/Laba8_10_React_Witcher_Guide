import { Link as RouterLink } from "react-router";

export default function AppLink({ to, children, className = "" }) {
  return <RouterLink to={to} className={`inline-flex items-center gap-2 font-medium text-amber-200 transition hover:text-amber-100 ${className}`}>{children}</RouterLink>;
}
