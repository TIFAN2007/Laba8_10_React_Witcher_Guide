import Title from "./Title.jsx";

export default function Section({ title, eyebrow, children, className = "", id }) {
  return <section id={id} className={className} aria-label={title}>
    {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[.24em] text-amber-300">{eyebrow}</p>}
    {title && <Title className="mb-5 text-2xl sm:text-3xl">{title}</Title>}
    {children}
  </section>;
}
