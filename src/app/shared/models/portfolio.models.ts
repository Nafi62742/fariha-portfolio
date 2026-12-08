// ─── Portfolio domain models ─────────────────────────────────────────────────
// Every piece of profile content in src/app/data/profile.data.ts is typed here.

/** External link with a FontAwesome icon (e.g. 'fa-brands fa-github'). */
export interface LinkItem {
  label: string;
  url:   string;
  icon:  string;
}

/** Top-level identity and summary information. */
export interface Profile {
  name:       string;
  headline:   string;
  role:       string;
  company:    string;
  location:   string;
  email:      string;
  phone:      string;
  website:    string;
  photo:      string;
  cvUrl:      string;
  cvFileName: string;
  summary:    string;
  bio:        Array<string>;
}

/** Key figure shown in the hero proof strip. */
export interface Stat {
  value: string;
  label: string;
}

/** A themed group of bullet points inside an experience entry. */
export interface BulletGroup {
  title: string;
  icon:  string;
  items: Array<string>;
}

/** A role held at a company. */
export interface Experience {
  company:   string;
  location:  string;
  role:      string;
  type:      'fulltime' | 'internship' | 'contract';
  startDate: string;
  endDate:   string | null;  // null = Present
  groups:    Array<BulletGroup>;   // may be empty (e.g. a role that just started)
  tech:      Array<string>;        // may be empty
  projects?: Array<string>;        // slugs of client engagements delivered in this role
}

/** A professional engagement or personal project. */
export interface Project {
  slug:          string;
  name:          string;
  client?:       string;
  category:      'professional' | 'personal';
  type:          string;
  icon:          string;
  summary:       string;
  overview:      string;
  contributions: Array<string>;
  tech:          Array<string>;
  featured?:     boolean;
  links?:        Array<LinkItem>;
}

/** A group of related skills. */
export interface SkillGroup {
  title:  string;
  icon:   string;
  skills: Array<string>;
}

/** A completed certification. */
export interface Certification {
  title: string;
  focus: string;
  icon:  string;
}

/** A thesis or published paper. */
export interface Publication {
  slug:      string;
  title:     string;
  kind:      string;
  venue:     string;
  year:      string;
  authors:   string;
  icon:      string;
  abstract:  string;
  overview?: string;
  keywords:  Array<string>;
  link?:     string;
}

/** An academic qualification. */
export interface Education {
  institution: string;
  location:    string;
  degree:      string;
  period:      string;
  result:      string;
  icon:        string;
  coursework:  Array<string>;
}

/** A leadership role, membership or fellowship. */
export interface Leadership {
  role:         string;
  organization: string;
  period:       string;
  description:  string;
}

/** A contact channel row (email, phone, location). */
export interface ContactChannel {
  icon:  string;
  label: string;
  value: string;
  href:  string | null;
}
