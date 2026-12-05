import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found — Ayan Mahboob");

  return (
    <PageHero
      backTo="/"
      index="404"
      eyebrow="Not found"
      title={
        <>
          This page <span className="grad">isn't here</span>
        </>
      }
      lede="The link may be old or mistyped. Head back to the portfolio to keep browsing."
      actions={
        <Link className="btn btn--primary" to="/">
          Back home
        </Link>
      }
    />
  );
}
