import Reveal from "./Reveal";
import Icon from "./Icon";

export default function ServiceCard({ service, delay = 0 }) {
  return (
    <Reveal as="article" className="service" delay={delay}>
      <span className="service__index">{service.index}</span>
      <div className="icon-tile">
        <Icon name={service.icon} />
      </div>
      <h3 className="service__title">{service.title}</h3>
      <p className="service__text">{service.text}</p>
    </Reveal>
  );
}
