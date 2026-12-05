import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function PageHero({
  backTo,
  backLabel = "Back to portfolio",
  index,
  eyebrow,
  title,
  lede,
  actions,
  actionsClassName = "page-hero__actions",
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <Link className="page-hero__back" to={backTo}>
          <Icon name="arrow-left" />
          {backLabel}
        </Link>

        <p className="eyebrow">
          <span className="eyebrow__index">{index}</span> {eyebrow}
        </p>
        <h1 className="section__title">{title}</h1>
        {lede ? <p className="section__lede">{lede}</p> : null}

        {actions ? <div className={actionsClassName}>{actions}</div> : null}
      </div>
    </section>
  );
}
