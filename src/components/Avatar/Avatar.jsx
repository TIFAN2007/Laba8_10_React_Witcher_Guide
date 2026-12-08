import "./Avatar.scss";

const avatarClasses = [
  "ui-avatar grid size-11 shrink-0 place-items-center rounded-full",
  "border border-amber-300/40 bg-stone-800 font-semibold text-amber-200",
].join(" ");

export default function Avatar({ initials, label, className = "" }) {
  return (
    <span
      className={`${avatarClasses} ${className}`}
      role="img"
      aria-label={label}
    >
      {initials}
    </span>
  );
}
