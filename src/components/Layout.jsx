import { Outlet } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ScrollToHash from "./ScrollToHash";

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader />
      <ScrollToHash />

      <main id="main">
        <Outlet />
      </main>

      <SiteFooter />
    </>
  );
}
