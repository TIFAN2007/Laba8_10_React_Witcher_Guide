import { Link } from "react-router";

export default function Logo() {
  return <Link className="inline-flex items-center gap-3 font-semibold tracking-wide text-stone-100" to="/" aria-label="На главную">
    <span className="grid size-10 place-items-center rounded-full border border-amber-300/60 text-lg text-amber-200" aria-hidden="true">✦</span>
    <span className="leading-tight">ПУТЕВОДИТЕЛЬ<br /><span className="text-xs font-normal tracking-[.22em] text-stone-400">МИР ВЕДЬМАКА</span></span>
  </Link>;
}
