import { useEffect, useState } from "react";
import Button from "../Button/Button.jsx";
import Icon from "../Icon/Icon.jsx";
import Image from "../Image/Image.jsx";
import Link from "../Link/Link.jsx";
import "./Carousel.scss";

export default function Carousel({ slides, interval = 6000 }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[active];
  const move = (step) =>
    setActive((index) => (index + step + slides.length) % slides.length);

  useEffect(() => {
    if (paused || slides.length < 2) return undefined;
    const timer = window.setInterval(() => move(1), interval);
    return () => window.clearInterval(timer);
  }, [active, interval, paused, slides.length]);

  return (
    <section
      className="book-carousel"
      aria-label="Рекомендуемые книги"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPaused(false);
      }}
    >
      <div className="book-carousel__visual">
        <Image
          key={slide.cover}
          src={slide.cover}
          alt={`Обложка книги «${slide.title}»`}
          className="book-carousel__cover"
        />
      </div>
      <div className="book-carousel__content">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.24em] text-amber-300">
          {slide.phase} · {slide.order}
        </p>
        <h2 className="text-3xl font-semibold sm:text-4xl">{slide.title}</h2>
        <p className="mt-1 text-stone-500">
          {slide.original} · {slide.kind}
        </p>
        <p className="mt-5 max-w-xl leading-7 text-stone-300">
          {slide.description}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link to="/books">
            Все книги <Icon name="arrow" />
          </Link>
          <div className="ml-auto flex gap-2">
            <Button aria-label="Предыдущая книга" onClick={() => move(-1)}>
              ←
            </Button>
            <Button aria-label="Следующая книга" onClick={() => move(1)}>
              →
            </Button>
          </div>
        </div>
        <div
          className="mt-6 flex gap-2"
          role="group"
          aria-label="Выбрать книгу"
        >
          {slides.map((item, index) => (
            <button
              key={item.slug}
              className={`book-carousel__dot ${index === active ? "is-active" : ""}`}
              type="button"
              aria-label={`Показать: ${item.title}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-stone-500" aria-live="polite">
          {active + 1} / {slides.length}
        </p>
      </div>
    </section>
  );
}
