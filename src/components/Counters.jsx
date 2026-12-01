import { site } from '../data/content.js';
import { LandingIcon } from './Icons.jsx';

/**
 * Static values, exactly as printed on the poster. This is deliberately not a
 * countdown, so no timers are created.
 */
export default function Counters() {
  const { counters, collegesParticipated } = site;

  return (
    <section className="counters" aria-labelledby="counters-title">
      <h2 className="visually-hidden" id="counters-title">
        Event schedule highlights
      </h2>

      <ul className="counters__panel">
        {counters.map((item) => (
          <li className="counters__item" key={item.id}>
            <span className="counters__value">{item.value}</span>
            <span className="counters__label">{item.label}</span>
          </li>
        ))}
      </ul>

      <p className="counters__colleges">
        <LandingIcon className="counters__college-icon" width="30" height="30" />
        <span>
          {collegesParticipated.label} :{' '}
          <strong className="counters__college-value">{collegesParticipated.value}</strong>
        </span>
      </p>
    </section>
  );
}
