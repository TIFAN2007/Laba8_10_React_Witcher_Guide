export default function Button({ children, variant = "outline", className = "", type = "button", ...props }) {
  const variants = {
    outline: "border border-stone-600 text-stone-200 hover:border-amber-300 hover:text-amber-200",
    quiet: "text-stone-300 hover:bg-stone-800 hover:text-amber-200",
    gold: "bg-amber-300 text-stone-950 hover:bg-amber-200",
  };
  return <button type={type} className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${variants[variant]} ${className}`} {...props}>{children}</button>;
}
