import robot from '../assets/robot.webp';
import globe from '../assets/sdg-globe.webp';
import { site } from '../data/content.js';
import { LeafIcon, UnderlineSwoosh } from './Icons.jsx';

export default function Hero() {
  const { presents, title, tagline, poweredBy } = site.hero;

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero__sky" aria-hidden="true">
        <div className="hero__turret hero__turret--left" />
        <div className="hero__turret hero__turret--right" />
      </div>

      <div className="hero__inner">
        <div className="hero__figure hero__figure--left">
          <img
            src={robot}
            alt="Friendly white robot mascot waving, holding a wheel of Sustainable Development Goal colours."
            width="700"
            height="558"
            decoding="async"
          />
        </div>

        <div className="hero__content">
          <p className="hero__presents">
            <span className="hero__rule" aria-hidden="true" />
            {presents}
            <span className="hero__rule" aria-hidden="true" />
            <LeafIcon className="hero__leaf hero__leaf--a" />
          </p>

          <h2 className="hero__title" id="hero-title">
            {title}
          </h2>
          <UnderlineSwoosh className="hero__swoosh" />

          <p className="hero__tagline">{tagline}</p>
          <p className="hero__powered">{poweredBy}</p>
        </div>

        <div className="hero__figure hero__figure--right">
          <img
            src={globe}
            alt="Green and blue Earth encircled by a ring made of Sustainable Development Goal icon tiles."
            width="820"
            height="490"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
