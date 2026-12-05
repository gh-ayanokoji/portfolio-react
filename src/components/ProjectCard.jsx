import Reveal from "./Reveal";
import Icon from "./Icon";

export default function ProjectCard({ project }) {
  const { title, titleHref, tag, image, alt, width, height, text, cta } = project;

  return (
    <Reveal as="article" className="project">
      <div className="project__media">
        <span className="project__tag">{tag}</span>
        <img src={image} alt={alt} width={width} height={height} loading="lazy" />
      </div>
      <div className="project__body">
        <h3 className="project__title">
          {titleHref ? (
            <a href={titleHref} target="_blank" rel="noopener">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="project__text">{text}</p>
        {cta.external ? (
          <a
            className="project__link"
            href={cta.href}
            target="_blank"
            rel="noopener"
          >
            {cta.label}
            <Icon name={cta.icon} />
          </a>
        ) : (
          <a className="project__link" href={cta.href}>
            {cta.label}
            <Icon name={cta.icon} />
          </a>
        )}
      </div>
    </Reveal>
  );
}
