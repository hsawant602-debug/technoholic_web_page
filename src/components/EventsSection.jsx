import { useState } from 'react';
import { site } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';
import EventDetailsModal from './EventDetailsModal.jsx';
import { ArrowRightIcon, CodeIcon, CubeIcon, PosterIcon, ReelIcon, UsersIcon } from './Icons.jsx';

const ICONS = {
  code: CodeIcon,
  poster: PosterIcon,
  reel: ReelIcon,
  cube: CubeIcon,
};

export default function EventsSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="events" id="events" aria-labelledby="events-title" tabIndex={-1}>
      <SectionHeading id="events-title">EVENTS</SectionHeading>

      <ul className="events__grid">
        {site.events.map((event) => {
          const Icon = ICONS[event.icon];
          return (
            <li className="event-card" key={event.id} style={{ '--accent': event.accent }}>
              <Icon className="event-card__icon" width="64" height="64" aria-hidden="true" />
              <h3 className="event-card__title">{event.title}</h3>
              <p className="event-card__tagline">{event.tagline}</p>
              <p className="event-card__participants">
                <UsersIcon width="22" height="22" />
                <span>
                  No. of Participants:
                  <strong>{event.participants}</strong>
                </span>
              </p>
              <button
                type="button"
                className="event-card__details"
                onClick={() => setSelected(event)}
                aria-haspopup="dialog"
              >
                Details <ArrowRightIcon width="16" height="16" />
              </button>
            </li>
          );
        })}
      </ul>

      <EventDetailsModal
        event={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
