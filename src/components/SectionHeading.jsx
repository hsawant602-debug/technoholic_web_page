import { LeafIcon } from './Icons.jsx';

export default function SectionHeading({ id, children }) {
  return (
    <div className="section-heading">
      <span className="section-heading__rule" aria-hidden="true" />
      <h2 className="section-heading__text" id={id}>
        <LeafIcon className="section-heading__leaf section-heading__leaf--left" />
        {children}
        <LeafIcon className="section-heading__leaf section-heading__leaf--right" />
      </h2>
      <span className="section-heading__rule" aria-hidden="true" />
    </div>
  );
}
