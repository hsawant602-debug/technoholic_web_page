import crest from '../assets/crest.webp';
import { site } from '../data/content.js';
import { SdgWheel } from './Icons.jsx';

export default function CollegeHeader() {
  const { trust, name, streams, affiliation } = site.college;

  return (
    <header className="college">
      <div className="college__inner">
        <img
          className="college__crest"
          src={crest}
          alt="College crest: a golden lion above an open book, framed by an ornamental gold seal."
          width="320"
          height="321"
          decoding="async"
        />

        <div className="college__titles">
          <p className="college__trust">{trust}</p>
          <h1 className="college__name">{name}</h1>
          <p className="college__streams">{streams}</p>
          <p className="college__affiliation">{affiliation}</p>
        </div>

        <div className="college__sdg">
          <SdgWheel className="college__sdg-wheel" />
          <p className="college__sdg-text">
            <span className="college__sdg-line">Sustainable</span>
            <span className="college__sdg-line">Development</span>
            <strong className="college__sdg-goals">GOALS</strong>
          </p>
        </div>
      </div>
    </header>
  );
}
