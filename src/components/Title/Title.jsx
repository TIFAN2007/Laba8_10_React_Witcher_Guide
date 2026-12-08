import "./Title.scss";

export default function Title({ as: Tag = "h2", children, className = "" }) {
  return (
    <Tag
      className={`ui-title font-semibold tracking-tight text-stone-100 ${className}`}
    >
      {children}
    </Tag>
  );
}
