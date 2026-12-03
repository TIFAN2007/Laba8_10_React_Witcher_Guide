import Title from "../Title/Title.jsx";
import "./Section.scss";

export default function Section({ title, eyebrow, children, className = "", id }) {
  return <section id={id} className={`content-section ${className}`} aria-label={title}>
    {eyebrow && <p className="content-section__eyebrow mb-2 text-xs font-semibold uppercase tracking-[.24em] text-amber-300">{eyebrow}</p>}
    {title && <Title className="mb-5 text-2xl sm:text-3xl">{title}</Title>}
    {children}
  </section>;
}
