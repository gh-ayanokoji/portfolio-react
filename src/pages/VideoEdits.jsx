import PageHero from "../components/PageHero";
import VideoCard from "../components/VideoCard";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import usePageMeta from "../hooks/usePageMeta";
import { longFormVideos, shortFormVideos } from "../data/videos";
import { profile } from "../data/site";

function VideoGroup({ title, count, videos, wide = false }) {
  return (
    <div className="video-group">
      <Reveal className="video-group__head">
        <h2 className="video-group__title">{title}</h2>
        <span className="video-group__count">{count}</span>
      </Reveal>

      <div className={`videos ${wide ? "videos--wide" : "videos--reels"}`}>
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} vertical={!wide} />
        ))}
      </div>
    </div>
  );
}

export default function VideoEdits() {
  usePageMeta(
    "Video Edits — Ayan Mahboob",
    "Short-form reels and long-form video edits by Ayan Mahboob — gaming shorts, meme reels and gameplay edits."
  );

  return (
    <>
      <PageHero
        backTo="/#edits"
        index="01"
        eyebrow="Showreel"
        title={
          <>
            Video <span className="grad">edits</span>
          </>
        }
        lede="Every clip edited end to end — pacing, captions, colour, sound and titles. Seventeen short-form reels and two long-form cuts, straight from the Drive folder."
        actions={
          <a
            className="btn btn--ghost btn--small"
            href={profile.driveFolder}
            target="_blank"
            rel="noopener"
          >
            Open the Drive folder
            <Icon name="external" />
          </a>
        }
      />

      <section className="section section--flush">
        <div className="container">
          <VideoGroup
            title="Short form"
            count="17 edits · 9:16"
            videos={shortFormVideos}
          />
          <VideoGroup
            title="Long form"
            count="2 edits · 16:9"
            videos={longFormVideos}
            wide
          />
        </div>
      </section>
    </>
  );
}
