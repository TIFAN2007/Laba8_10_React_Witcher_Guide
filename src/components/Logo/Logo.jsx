import { Link } from "react-router";
import "./Logo.scss";

export default function Logo() {
  return (
    <Link className="site-logo" to="/" aria-label="На главную">
      <span className="site-logo__mark" aria-hidden="true">
        ✦
      </span>
      <span className="site-logo__text">
        ПУТЕВОДИТЕЛЬ
        <br />
        <span>МИР ВЕДЬМАКА</span>
      </span>
    </Link>
  );
}
