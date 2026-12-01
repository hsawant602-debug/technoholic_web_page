import { useState } from 'react';
import { site } from '../data/content.js';
import VideoPreview from './VideoPreview.jsx';
import { ArrowRightIcon, LeafIcon } from './Icons.jsx';

export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);
  const { title, body, revealed, knowMore, video } = site.about;

  return (
    <section className="about" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="about__grid">
        <div className="about__copy">
          <h2 className="about__title" id="about-title">
            {title}
            <LeafIcon className="about__leaf" />
            <span className="about__rule" aria-hidden="true" />
          </h2>

          <p className="about__body">{body}</p>

          <div className="about__more" id="about-more" hidden={!expanded}>
            {revealed.map((paragraph) => (
              <p className="about__body" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <button
            type="button"
            className="btn btn--outline about__know-more"
            aria-expanded={expanded}
            aria-controls="about-more"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'Show Less' : knowMore} <ArrowRightIcon width="18" height="18" />
          </button>
        </div>

        <VideoPreview videoUrl={video.url} />
      </div>
    </section>
  );
}
