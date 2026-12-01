import { useState } from 'react';
import stage from '../assets/stage-preview.webp';
import { site } from '../data/content.js';
import { PlayIcon } from './Icons.jsx';

/**
 * `videoUrl` must be an official link supplied by the college. When it is
 * missing the control is still keyboard operable but shows an honest
 * placeholder instead of playing anything.
 */
export default function VideoPreview({ videoUrl = null }) {
  const { label, placeholderTitle, placeholderBody } = site.about.video;
  const [message, setMessage] = useState('');
  const hasVideo = Boolean(videoUrl);

  const handlePlay = () => {
    if (!hasVideo) {
      setMessage(`${placeholderTitle}. ${placeholderBody}`);
      return;
    }
    setMessage('');
  };

  return (
    <figure className="video">
      <div className="video__frame">
        {hasVideo ? (
          <video className="video__media" src={videoUrl} controls preload="metadata">
            <track kind="captions" />
            Your browser cannot play this video.
          </video>
        ) : (
          <>
            <img
              className="video__media"
              src={stage}
              alt="Previous edition of Technoholic on stage: a packed auditorium facing a large screen lit in blue."
              width="1280"
              height="543"
              loading="lazy"
              decoding="async"
            />
            <span className="video__scrim" aria-hidden="true" />
            <button
              type="button"
              className="video__play"
              onClick={handlePlay}
              aria-label={`${label}. Plays the previous edition video, or explains why it is unavailable.`}
            >
              <span className="video__play-badge" aria-hidden="true">
                <PlayIcon width="26" height="26" />
              </span>
              <span className="video__play-label" aria-hidden="true">
                {label}
              </span>
            </button>
          </>
        )}
      </div>

      <figcaption className="video__caption">
        <PlayIcon width="16" height="16" />
        {label}
      </figcaption>

      <div className="video__notice" role="status" aria-live="polite">
        {message ? (
          <>
            <strong>{placeholderTitle}.</strong> {placeholderBody}
          </>
        ) : null}
      </div>
    </figure>
  );
}
