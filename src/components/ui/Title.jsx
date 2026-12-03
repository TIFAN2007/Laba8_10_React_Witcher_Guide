export default function Title({ as: Tag = "h2", children, className = "" }) {
  return <Tag className={`font-semibold tracking-tight text-stone-100 ${className}`}>{children}</Tag>;
}
