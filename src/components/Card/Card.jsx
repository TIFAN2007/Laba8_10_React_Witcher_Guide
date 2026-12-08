import Image from "../Image/Image.jsx";
import Title from "../Title/Title.jsx";
import Text from "../Text/Text.jsx";
import "./Card.scss";

const cardClasses = [
  "guide-card overflow-hidden rounded-2xl border border-stone-800",
  "bg-stone-900/70 transition hover:-translate-y-1 hover:border-amber-300/40",
].join(" ");

export default function Card({ image, imageAlt, title, children, meta }) {
  return (
    <article className={cardClasses}>
      {image && (
        <Image
          src={image}
          alt={imageAlt || ""}
          className="guide-card__image aspect-[2/3] w-full object-contain"
        />
      )}
      <div className="p-5 sm:p-6">
        {meta && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[.18em] text-amber-300">
            {meta}
          </p>
        )}
        <Title className="text-xl">{title}</Title>
        <Text className="mt-3 text-sm">{children}</Text>
      </div>
    </article>
  );
}
