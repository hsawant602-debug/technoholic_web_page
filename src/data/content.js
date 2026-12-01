/**
 * Every piece of visible copy on the site lives here so the wording stays
 * identical to the Technoholic 6.0 poster and is easy to review in one place.
 */

export const site = {
  edition: 'TECHNOHOLIC 6.0',
  shortName: 'Technoholic',
  college: {
    trust: 'ADARSH VIKAS MANDAL',
    name: 'KARMAVEER BHAURAO PATIL COLLEGE',
    streams: 'Arts & Commerce, Thane',
    affiliation: 'Affiliated to University of Mumbai',
  },
  hero: {
    presents: 'PRESENTS',
    title: 'Technoholic',
    tagline: 'Where Knowledge Meets Innovation...',
    poweredBy: 'Powered by SDGs \u2013 Innovating for a Better Tomorrow',
  },
  /**
   * The poster shows fixed values. They are intentionally NOT a live countdown.
   */
  counters: [
    { id: 'days', value: '60', label: 'Days' },
    { id: 'hours', value: '88', label: 'Hours' },
    { id: 'minutes', value: '88', label: 'Minutes' },
    { id: 'seconds', value: '88', label: 'Seconds' },
  ],
  collegesParticipated: {
    label: 'Number of Colleges Participated',
    value: 'XX',
  },
  events: [
    {
      id: 'vibe-coding',
      icon: 'code',
      title: 'VIBE CODING',
      tagline: 'Code. Create. Vibe.',
      participants: '250+',
      accent: '#8bd11a',
    },
    {
      id: 'poster',
      icon: 'poster',
      title: 'POSTER',
      tagline: 'Design. Express. Inspire.',
      participants: '200+',
      accent: '#2fd0a6',
    },
    {
      id: 'reel-making',
      icon: 'reel',
      title: 'REEL MAKING',
      tagline: 'Shoot. Edit. Impress.',
      participants: '180+',
      accent: '#e9c522',
    },
    {
      id: 'project-expo',
      icon: 'cube',
      title: 'PROJECT EXPO',
      tagline: 'Build. Showcase. Innovate.',
      participants: '220+',
      accent: '#63ade0',
    },
  ],
  about: {
    title: 'ABOUT',
    body: 'Technoholic is more than just an event \u2013 it\u2019s a celebration of creativity, technology and talent. Join us for an exciting lineup of competitions, workshops and exhibitions where ideas turn into innovation, all in the spirit of the SDGs.',
    knowMore: 'Know More',
    /**
     * Extra About copy is only revealed by the "Know More" control; it never
     * replaces the poster paragraph. No new event details are introduced.
     */
    revealed: [
      'Technoholic is the annual technology festival of Karmaveer Bhaurao Patil College, Thane, and the sixth edition carries that legacy forward.',
      'Every edition brings students from colleges across the region onto one campus to compete, collaborate and exhibit their work.',
      'This edition is presented under the banner of the Sustainable Development Goals, because innovation is at its best when it works for a better tomorrow.',
    ],
    video: {
      /**
       * Official previous-edition video link. Left null until the college
       * provides one; the control then shows a placeholder message instead of
       * playing anything.
       */
      url: null,
      label: 'Watch Previous Edition',
      placeholderTitle: 'Previous edition video is not published yet',
      placeholderBody:
        'No official video link has been shared for this edition. The poster artwork stands in as a preview. An official video will play here as soon as a link is provided.',
    },
  },
  sponsors: {
    title: 'SPONSORS',
    placeholder: 'YOUR LOGO',
    placeholderLine2: 'HERE',
  },
  social: {
    title: 'SOCIAL MEDIA HANDLES',
    /**
     * `href` values are left null on purpose: no official handles were supplied,
     * and inventing URLs would mislead visitors.
     */
    links: [
      { id: 'instagram', label: 'Instagram', href: null },
      { id: 'linkedin', label: 'LinkedIn', href: null },
      { id: 'youtube', label: 'YouTube', href: null },
    ],
  },
  footer: {
    college: 'Karmaveer Bhaurao Patil College',
    tagline: 'Technoholic \u2013 Where Knowledge Meets Innovation...',
    banner: 'Together for a',
    bannerAccent: 'Better Tomorrow',
  },
  registration: {
    title: 'Register Now',
    description:
      'Reserve your place at Technoholic 6.0. All fields below are required.',
    notice:
      'Preview form only. Nothing is sent or stored \u2013 details stay in this browser tab until you close it.',
  },
};
