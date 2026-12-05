import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import Icon from "./Icon";

export default function ReelCard({ reel, delay = 0 }) {
  return (
    <Reveal as={Link} to={reel.href} className="reel" delay={delay}>
      <span className="reel__thumb">
        <img src={reel.image} alt={reel.alt} width="600" height="1067" loading="lazy" />
        <span className="reel__play">
          <Icon name="play" />
        </span>
      </span>
      <span className="reel__info">
        <span className="reel__title">{reel.title}</span>
        <span className="reel__meta">{reel.meta}</span>
      </span>
    </Reveal>
  );
}
