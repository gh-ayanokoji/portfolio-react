import Reveal from "./Reveal";

export default function SectionHead({ index, eyebrow, title, lede, className = "", ...rest }) {
  return (
    <Reveal className={["section__head", className].filter(Boolean).join(" ")} {...rest}>
      <p className="eyebrow">
        <span className="eyebrow__index">{index}</span> {eyebrow}
      </p>
      <h2 className="section__title">{title}</h2>
      {lede ? <p className="section__lede">{lede}</p> : null}
    </Reveal>
  );
}
