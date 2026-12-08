import "./Tooltip.scss";

const tooltipClasses = [
  "ui-tooltip__text",
  "pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-56 -translate-x-1/2",
  "rounded-md bg-stone-100 px-2 py-1 text-xs text-stone-900 opacity-0 shadow transition",
  "group-hover:opacity-100 group-focus-within:opacity-100",
].join(" ");

export default function Tooltip({ text, children }) {
  return (
    <span className="ui-tooltip group relative inline-flex">
      {children}
      <span role="tooltip" className={tooltipClasses}>
        {text}
      </span>
    </span>
  );
}
