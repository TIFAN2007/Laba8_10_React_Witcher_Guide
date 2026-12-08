import "./Text.scss";

export default function Text({ children, muted = false, className = "" }) {
  return (
    <p
      className={`ui-text ${muted ? "text-stone-400" : "text-stone-300"} leading-7 ${className}`}
    >
      {children}
    </p>
  );
}
