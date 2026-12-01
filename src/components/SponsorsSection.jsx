import { site } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';
import { SponsorIcon } from './Icons.jsx';

export default function SponsorsSection() {
  const { title, placeholder, placeholderLine2 } = site.sponsors;
  const slots = [1, 2, 3, 4];

  return (
    <section className="sponsors" aria-labelledby="sponsors-title">
      <SectionHeading id="sponsors-title">{title}</SectionHeading>

      <ul className="sponsors__grid">
        {slots.map((slot) => (
          <li className="sponsor-slot" key={slot}>
            <SponsorIcon className="sponsor-slot__icon" width="46" height="46" />
            <span className="sponsor-slot__text">
              {placeholder}
              <br />
              {placeholderLine2}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
