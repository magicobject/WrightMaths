// Single source of truth for what each page in the main nav should look
// like. Used by both the nav-behaviour specs and the per-page content specs.
export interface SitePage {
  /** Path served by the static test server, e.g. "/about.html". */
  path: string;
  /** Visible text of this page's link in the main nav / footer. */
  navLabel: string;
  /** Substring expected in <title>. */
  titleContains: string;
  /** Text expected in the page's <h1>. */
  heading: RegExp;
  /** Set when the nav link leaves this site (the courses moved to mathscourses.uk on 4 Dec 2026). The old page
   * still builds here until it is removed, but production redirects it, so it is no longer a nav item here. */
  movedTo?: string;
}

export const PAGES: SitePage[] = [
  {
    path: '/index.html',
    navLabel: 'Home',
    titleContains: 'Maths Tuition in Leominster',
    heading: /builds real understanding/i,
  },
  {
    path: '/about.html',
    navLabel: 'About',
    titleContains: 'About Your Tutor',
    heading: /career in IT, teaching now/i,
  },
  {
    path: '/lessons.html',
    navLabel: 'Lessons',
    titleContains: 'Maths Lessons',
    heading: /Leominster tutor/i,
  },
  {
    path: '/safeguarding.html',
    navLabel: 'Safeguarding',
    titleContains: 'Safeguarding',
    heading: /safety comes first/i,
  },
  {
    path: '/courses/',
    navLabel: 'Courses',
    titleContains: 'Maths Courses',
    heading: /Maths courses, written by a tutor/i,
    movedTo: 'https://mathscourses.uk/courses/',
  },
  {
    path: '/resources.html',
    navLabel: 'Resources',
    titleContains: 'Free Maths Resources',
    heading: /best free maths resources/i,
  },
  {
    path: '/teachers.html',
    navLabel: 'Teachers',
    titleContains: 'For Teachers',
    heading: /Free maths courses to teach from/i,
    movedTo: 'https://mathscourses.uk/teachers.html',
  },
  {
    path: '/contact.html',
    navLabel: 'Contact',
    titleContains: 'Contact',
    heading: /no-obligation chat/i,
  },
];

// Every generated page, used by specs that should run against literally everything (footer, canonical URLs).
export const ALL_PAGES: SitePage[] = [...PAGES];
