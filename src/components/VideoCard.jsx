import Reveal from "./Reveal";
import Icon from "./Icon";

export default function VideoCard({ video, vertical = false }) {
  return (
    <Reveal as="article" className="video" id={video.id}>
      <div className={`video__frame${vertical ? " video__frame--vertical" : ""}`}>
        <iframe
          src={`https://drive.google.com/file/d/${video.fileId}/preview`}
          title={video.title}
          loading="lazy"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>
      <div className="video__body">
        <h3 className="video__title">{video.title}</h3>
        <a
          className="video__link"
          href={`https://drive.google.com/file/d/${video.fileId}/view`}
          target="_blank"
          rel="noopener"
        >
          Open in Drive
          <Icon name="external" />
        </a>
      </div>
    </Reveal>
  );
}
