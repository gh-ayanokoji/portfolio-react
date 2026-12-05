import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon";

export default function SiteFooter() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          Copyright © 2022–<span>{year}</span>{" "}
          <Link to="/">Ayan's Portfolio</Link>. All rights reserved.
        </p>
        <a className="to-top" href={pathname === "/" ? "#home" : "#main"}>
          Back to top
          <Icon name="arrow-up" />
        </a>
      </div>
    </footer>
  );
}
