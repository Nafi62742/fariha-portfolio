/** Route path segments used by the router and in-app navigation. */
export const AppRoutes = {
  HOME:                '',
  PROJECT:             'project',
  PROJECT_DETAILS:     'project/:id',
  PUBLICATION:         'publication',
  PUBLICATION_DETAILS: 'publication/:id'
} as const;

/** Section anchor ids on the home page, in DOM order. */
export const SECTION_IDS = [
  'hero',
  'about',
  'experience',
  'projects',
  'skills',
  'publications',
  'education',
  'contact'
] as const;

/** A single home-page section id. */
export type SectionId = typeof SECTION_IDS[number];
