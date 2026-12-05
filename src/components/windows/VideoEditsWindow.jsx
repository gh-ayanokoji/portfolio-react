import { useEffect, useMemo, useState } from "react";
import { reels } from "../../data/home";
import { longFormVideos, shortFormVideos } from "../../data/videos";
import { profile } from "../../data/site";
import { useWindowManager } from "../../os/WindowManagerContext";
import Icon from "../Icon";

export default function VideoEditsWindow() {
  const { windows } = useWindowManager();
  const payloadVideoId = windows.edits?.payload?.videoId;

  const [tab, setTab] = useState("all-short");
  const [activeVideo, setActiveVideo] = useState(null);
  const [failedThumbs, setFailedThumbs] = useState({});

  const allVideos = useMemo(() => [...shortFormVideos, ...longFormVideos], []);

  useEffect(() => {
    if (payloadVideoId) {
      const found = allVideos.find((v) => v.id === payloadVideoId);
      if (found) setActiveVideo(found);
    }
  }, [payloadVideoId, allVideos]);

  const list = tab === "long" ? longFormVideos : shortFormVideos;
  const isLong = activeVideo ? longFormVideos.some((v) => v.id === activeVideo.id) : false;

  const currentIdx = activeVideo ? allVideos.findIndex((v) => v.id === activeVideo.id) : -1;

  function stepVideo(delta) {
    if (currentIdx < 0) return;
    const nextIdx = (currentIdx + delta + allVideos.length) % allVideos.length;
    setActiveVideo(allVideos[nextIdx]);
  }

  return (
    <div className="win-edits">
      <div className="win-toolbar">
        <div className="win-segmented">
          <button
            type="button"
            className={tab === "all-short" ? "is-active" : ""}
            onClick={() => {
              setTab("all-short");
              setActiveVideo(null);
            }}
          >
            Short Form ({shortFormVideos.length})
          </button>
          <button
            type="button"
            className={tab === "long" ? "is-active" : ""}
            onClick={() => {
              setTab("long");
              setActiveVideo(null);
            }}
          >
            Long Form ({longFormVideos.length})
          </button>
          <button
            type="button"
            className={tab === "featured" ? "is-active" : ""}
            onClick={() => {
              setTab("featured");
              setActiveVideo(null);
            }}
          >
            Featured ({reels.length})
          </button>
        </div>

        <a
          className="mac-btn mac-btn--ghost"
          href={profile.driveFolder}
          target="_blank"
          rel="noopener"
        >
          Drive Folder
          <Icon name="external" />
        </a>
      </div>

      <div className="win-scroll">
        {activeVideo ? (
          <div className="edits-player">
            <div className="edits-player__bar">
              <button
                type="button"
                className="mac-btn mac-btn--ghost"
                onClick={() => setActiveVideo(null)}
              >
                <Icon name="arrow-left" />
                Back to Library
              </button>
              <h3>{activeVideo.title}</h3>
              <div className="edits-player__nav">
                <button
                  type="button"
                  className="mac-btn mac-btn--ghost"
                  onClick={() => stepVideo(-1)}
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="mac-btn mac-btn--ghost"
                  onClick={() => stepVideo(1)}
                >
                  Next
                </button>
                <a
                  className="mac-btn mac-btn--primary"
                  href={`https://drive.google.com/file/d/${activeVideo.fileId}/view`}
                  target="_blank"
                  rel="noopener"
                >
                  Open in Drive
                  <Icon name="external" />
                </a>
              </div>
            </div>

            <div className={`edits-player__frame${isLong ? " is-wide" : " is-vertical"}`}>
              <iframe
                key={activeVideo.fileId}
                src={`https://drive.google.com/file/d/${activeVideo.fileId}/preview`}
                title={activeVideo.title}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        ) : tab === "featured" ? (
          <div className="edits-featured-grid">
            {reels.map((reel) => {
              const matched = allVideos.find((v) => v.id === reel.id);
              return (
                <button
                  key={reel.id}
                  type="button"
                  className="reel-mac-card"
                  onClick={() => matched && setActiveVideo(matched)}
                >
                  <div className="reel-mac-card__thumb">
                    <img src={reel.image} alt={reel.alt} loading="lazy" />
                    <span className="reel-mac-card__play">
                      <Icon name="play" />
                    </span>
                  </div>
                  <div className="reel-mac-card__meta">
                    <strong>{reel.title}</strong>
                    <span>{reel.meta}</span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className={`edits-list-grid${tab === "long" ? " is-wide" : ""}`}>
            {list.map((video, idx) => {
              const localThumb = reels.find((r) => r.id === video.id)?.image;
              const driveThumb = `https://drive.google.com/thumbnail?id=${video.fileId}&sz=w640`;
              const thumbSrc = localThumb || (!failedThumbs[video.id] ? driveThumb : null);

              return (
                <button
                  key={video.id}
                  type="button"
                  className="edit-tile"
                  onClick={() => setActiveVideo(video)}
                >
                  <div className="edit-tile__preview">
                    {thumbSrc ? (
                      <img
                        src={thumbSrc}
                        alt={video.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbs((prev) => ({ ...prev, [video.id]: true }))
                        }
                      />
                    ) : (
                      <div className="edit-tile__placeholder">
                        <span>{tab === "long" ? "16:9" : "9:16"}</span>
                        <small>Clip #{idx + 1}</small>
                      </div>
                    )}
                    <span className="edit-tile__play">
                      <Icon name="play" />
                    </span>
                  </div>
                  <div className="edit-tile__info">
                    <strong>{video.title}</strong>
                    <span>Click to play</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
