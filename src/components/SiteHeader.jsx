import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navItems, profile, sectionIds } from "../data/site";
import Icon from "./Icon";

function linkClass(isActive) {
  return `nav__link${isActive ? " is-active" : ""}`;
}

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  /* Sticky header shadow */
  useEffect(() => {
    const syncHeader = () => setScrolled(window.scrollY > 24);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, []);

  /* Scroll spy — only the home page has section anchors */
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return undefined;
    }

    setActiveSection("home");
    if (!("IntersectionObserver" in window)) return undefined;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  /* Close the mobile menu on Escape, resize and navigation */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (item) =>
    item.section ? pathname === "/" && activeSection === item.section : pathname === item.page;

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container site-header__inner">
        <Link className="brand" to="/" aria-label="Ayan — home">
          <img
            className="brand__avatar"
            src={profile.avatar}
            alt=""
            width="36"
            height="36"
          />
          <span className="brand__name">
            Ayan<span className="brand__dot">.</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          <ul className="nav__list">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  className={linkClass(isActive(item))}
                  to={item.to}
                  aria-current={isActive(item) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a className="header-phone" href={profile.phoneHref}>
            <Icon name="phone" />
            {profile.phone}
          </a>
          <Link className="btn btn--primary btn--small" to="/#contact">
            Let's talk
          </Link>
        </div>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`mobile-nav${open ? " is-open" : ""}`} id="mobile-nav">
        {navItems.map((item) => (
          <Link key={item.label} to={item.to}>
            {item.label}
          </Link>
        ))}
        <a href={profile.phoneHref}>Call · {profile.phone}</a>
        <Link className="btn btn--primary" to="/#contact" onClick={() => setOpen(false)}>
          Let's talk
        </Link>
      </div>
    </header>
  );
}
