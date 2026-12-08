import "./Image.scss";

export default function Image({ src, alt, className = "", ...props }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`ui-image ${className}`}
      {...props}
    />
  );
}
