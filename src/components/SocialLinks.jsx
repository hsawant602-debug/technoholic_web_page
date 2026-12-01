import { site } from '../data/content.js';
import SectionHeading from './SectionHeading.jsx';
import { InstagramIcon, LinkedInIcon, YouTubeIcon } from './Icons.jsx';

const ICONS = {
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
};

export default function SocialLinks() {
  return (
    <section className="social" aria-labelledby="social-title">
      <SectionHeading id="social-title">{site.social.title}</SectionHeading>

      <ul className="social__list">
        {site.social.links.map((link) => {
          const Icon = ICONS[link.id];
          return (
            <li className="social__item" key={link.id}>
              {link.href ? (
                <a className="social__link" href={link.href} rel="noreferrer noopener" target="_blank">
                  <Icon className="social__icon" width="66" height="66" />
                  <span className="social__label">{link.label}</span>
                </a>
              ) : (
                <span className="social__link social__link--pending">
                  <Icon className="social__icon" width="66" height="66" />
                  <span className="social__label">{link.label}</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>

      {site.social.links.some((link) => !link.href) ? (
        <p className="social__note">
          Official handles will be posted here as soon as the college shares them.
        </p>
      ) : null}
    </section>
  );
}
