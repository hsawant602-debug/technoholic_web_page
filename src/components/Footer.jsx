import { site } from '../data/content.js';
import { SDG_COLORS } from '../data/sdgColors.js';
import { LeafIcon } from './Icons.jsx';

export default function Footer() {
  const { college, tagline, banner, bannerAccent } = site.footer;

  return (
    <footer className="footer">
      <div className="footer__hills" aria-hidden="true">
        <svg
          className="footer__meadow"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <linearGradient id="meadow-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a6dd74" />
              <stop offset="1" stopColor="#6eb94a" />
            </linearGradient>
            <linearGradient id="meadow-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5daf41" />
              <stop offset="1" stopColor="#35852f" />
            </linearGradient>
            <linearGradient id="meadow-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2f8130" />
              <stop offset="1" stopColor="#0f4a19" />
            </linearGradient>
          </defs>
          <path
            d="M0 96c180-58 320-70 470-40 150 30 250 60 360 44 130-19 260-70 410-44 80 14 140 40 200 62V240H0Z"
            fill="url(#meadow-far)"
          />
          <path
            d="M0 148c150-34 260-22 400 6 160 32 280 14 420-22 140-36 300-16 420 22 80 25 140 44 200 62V240H0Z"
            fill="url(#meadow-mid)"
          />
          <path
            d="M0 196c160-30 300-16 460 10 170 28 320 4 480-24 150-26 320-2 500 34V240H0Z"
            fill="url(#meadow-near)"
          />
        </svg>
      </div>

      <div className="footer__bar">
        <ul className="footer__sdgs" aria-label="The seventeen Sustainable Development Goals">
          {SDG_COLORS.map((color, index) => (
            <li
              className="footer__sdg"
              key={color}
              style={{ '--sdg': color }}
              title={`Sustainable Development Goal ${index + 1}`}
            >
              <span className="visually-hidden">Goal {index + 1}</span>
            </li>
          ))}
        </ul>

        <p className="footer__credit">
          <span>{college}</span>
          <span aria-hidden="true" className="footer__divider">
            |
          </span>
          <span>{tagline}</span>
        </p>

        <p className="footer__banner">
          {banner} <strong>{bannerAccent}</strong>
          <LeafIcon className="footer__leaf" />
        </p>
      </div>
    </footer>
  );
}
