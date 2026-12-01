/**
 * Inline SVG icons. Every icon is decorative by default (aria-hidden plus
 * focusable="false"); the surrounding control always carries the accessible
 * name, so nothing here needs a title element.
 */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

const svg = (props, children) => (
  <svg {...base} {...props}>
    {children}
  </svg>
);

export const CodeIcon = (props) =>
  svg(props, (
    <>
      <path d="M8.4 6.6 2.8 12l5.6 5.4" />
      <path d="M15.6 6.6 21.2 12l-5.6 5.4" />
      <path d="M13.6 4.4 10.4 19.6" />
    </>
  ));

export const PosterIcon = (props) =>
  svg(props, (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.4" />
      <circle cx="8.6" cy="9.4" r="1.5" />
      <path d="m4.4 17.6 4.5-4.4 3.1 3 2.7-2.6 5 4.6" />
    </>
  ));

export const ReelIcon = (props) =>
  svg(props, (
    <>
      <rect x="2.6" y="6.4" width="18.8" height="13" rx="2" />
      <path d="m6.4 6.4 2.8-3.4M12 6.4l2.8-3.4M17.6 6.4l2.8-3.4" />
      <path d="m10.6 10.4 4.2 2.6-4.2 2.6z" fill="currentColor" stroke="none" />
    </>
  ));

export const CubeIcon = (props) =>
  svg(props, (
    <>
      <path d="M12 2.8 20.4 7.4v9.2L12 21.2 3.6 16.6V7.4z" />
      <path d="m3.8 7.5 8.2 4.6 8.2-4.6M12 21v-8.9" />
    </>
  ));

export const UsersIcon = (props) =>
  svg(props, (
    <>
      <circle cx="9" cy="8.2" r="3" />
      <path d="M3.4 19.2c0-3 2.5-5.2 5.6-5.2s5.6 2.2 5.6 5.2" />
      <path d="M16 5.6a3 3 0 0 1 0 5.9M17.5 14.3c2 .5 3.5 2.3 3.5 4.9" />
    </>
  ));

export const LandingIcon = (props) =>
  svg(props, (
    <>
      <path d="M3 9.6 12 3.4l9 6.2" />
      <path d="M5 10.2V20h14V10.2" />
      <path d="M9.6 20v-5.2h4.8V20" />
    </>
  ));

export const PlayIcon = (props) =>
  svg({ ...props, fill: 'currentColor', stroke: 'none' }, <path d="M8.4 5.2 19 12 8.4 18.8z" />);

export const ArrowRightIcon = (props) =>
  svg(props, (<><path d="M4 12h15.4" /><path d="m13.6 6.2 5.8 5.8-5.8 5.8" /></>));

export const CloseIcon = (props) =>
  svg(props, (<><path d="M5.6 5.6 18.4 18.4" /><path d="M18.4 5.6 5.6 18.4" /></>));

export const InfoIcon = (props) =>
  svg(props, (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 10.6v6" />
      <circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none" />
    </>
  ));

export const MenuIcon = (props) =>
  svg(props, (<><path d="M3.6 7h16.8" /><path d="M3.6 12h16.8" /><path d="M3.6 17h16.8" /></>));

/** Sponsor placeholder mark: a hexagon with a ring inside. */
export const SponsorIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" {...props}>
    <path
      d="M12 1.9 21 7.1v9.8L12 22.1 3 16.9V7.1z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

/** Technoholic leaf-shield logo mark. */
export const LogoMark = (props) => (
  <svg viewBox="0 0 48 48" role="img" aria-label="Technoholic logo" {...props}>
    <defs>
      <linearGradient id="logo-fill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d8f37a" />
        <stop offset="1" stopColor="#5cab1c" />
      </linearGradient>
    </defs>
    <path
      d="M24 2.4 44.6 11v16.4C44.6 37 35.5 43.4 24 46.2 12.5 43.4 3.4 37 3.4 27.4V11z"
      fill="url(#logo-fill)"
      opacity="0.95"
    />
    <path
      d="M24 2.4 44.6 11v16.4C44.6 37 35.5 43.4 24 46.2 12.5 43.4 3.4 37 3.4 27.4V11z"
      fill="none"
      stroke="#0d3a12"
      strokeWidth="1.4"
    />
    <path
      d="M24 34.6c0-8.4 2.9-14.4 9.6-17.8-1.1 8.2-3.6 13.9-9.6 17.8Zm0 0c0-6.4-2.3-11.4-8.2-14.2 1 6.7 3.1 11.2 8.2 14.2Z"
      fill="#0c3c14"
    />
  </svg>
);

/** A single decorative leaf with a stem and centre vein. */
export const LeafIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" {...props}>
    <path
      d="M20.8 3.6c-8.5.6-15 4.4-15 11 0 1.5.4 2.8 1.1 3.9"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <path
      d="M20.8 3.6c.9 8.4-3.2 14.2-9.8 14.2-2.6 0-4.6-1-5.8-2.5C7 9.2 12.4 4.2 20.8 3.6Z"
      fill="currentColor"
      opacity="0.95"
    />
    <path
      d="M18.4 6.4c-3.6 2.4-6.6 5.9-8.4 10"
      stroke="#0b3d14"
      strokeOpacity="0.55"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

/** Curved stroke used behind the wordmark, echoing the poster's underline. */
export const UnderlineSwoosh = (props) => (
  <svg viewBox="0 0 320 18" fill="none" aria-hidden="true" focusable="false" {...props}>
    <path
      d="M4 12.8C62 5.6 148 2.6 316 6.2"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
  </svg>
);

export const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
    <defs>
      <radialGradient id="ig-grad" cx="0.28" cy="1.05" r="1.25">
        <stop offset="0" stopColor="#fdf497" />
        <stop offset="0.28" stopColor="#fd5949" />
        <stop offset="0.62" stopColor="#d6249f" />
        <stop offset="1" stopColor="#285aeb" />
      </radialGradient>
    </defs>
    <rect x="1.4" y="1.4" width="21.2" height="21.2" rx="6" fill="url(#ig-grad)" />
    <rect
      x="6.1"
      y="6.1"
      width="11.8"
      height="11.8"
      rx="3.7"
      fill="none"
      stroke="#fff"
      strokeWidth="1.8"
    />
    <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.8" />
    <circle cx="16.5" cy="7.6" r="1.15" fill="#fff" />
  </svg>
);

export const LinkedInIcon = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
    <circle cx="12" cy="12" r="11.1" fill="#0a66c2" />
    <path
      d="M7.1 9.7h2.4v8.1H7.1zM8.3 5.8a1.41 1.41 0 1 1 0 2.82 1.41 1.41 0 0 1 0-2.82zM11.4 9.7H13.7v1.1h.03a2.55 2.55 0 0 1 2.3-1.26c2.45 0 2.9 1.6 2.9 3.7v4.46h-2.4v-3.96c0-.95-.02-2.17-1.33-2.17-1.33 0-1.53 1.03-1.53 2.1v4.03h-2.4z"
      fill="#fff"
    />
  </svg>
);

export const YouTubeIcon = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
    <rect x="1.4" y="4.6" width="21.2" height="14.8" rx="4.6" fill="#ff0033" />
    <path d="m10 8.9 5.6 3.1L10 15.1z" fill="#fff" />
  </svg>
);

/** The SDG colour wheel used beside the official wordmark. */
export const SdgWheel = (props) => {
  const colors = [
    '#e5243b', '#ddA63a', '#4c9f38', '#c4192f', '#ff3a21', '#26bde2', '#fcc30b', '#a21942',
    '#fd6925', '#dd1367', '#fd9d24', '#bf8b2e', '#3f7e44', '#0a97d9', '#56c02b', '#00689d', '#19486a',
  ];
  const step = 360 / colors.length;
  return (
    <svg viewBox="-110 -110 220 220" aria-hidden="true" focusable="false" {...props}>
      {colors.map((color, index) => {
        const start = (index * step - 90) * (Math.PI / 180);
        const end = ((index + 1) * step - 90) * (Math.PI / 180);
        const r = 100;
        return (
          <path
            key={color + index}
            d={`M0 0 L${r * Math.cos(start)} ${r * Math.sin(start)} A${r} ${r} 0 0 1 ${r * Math.cos(end)} ${r * Math.sin(end)} Z`}
            fill={color}
          />
        );
      })}
      <circle r="100" fill="none" stroke="#ffffff" strokeWidth="2" />
    </svg>
  );
};
