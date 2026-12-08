/**
 * UI labels (navigation, headings, buttons, form text, page titles).
 * Profile content itself lives in `@data/profile.data`.
 *
 * Placeholders such as `{name}` are filled by `TranslateService.t(key, params)`.
 * To add a language, create a sibling file exporting a `TranslationSchema`
 * object and register it in `TRANSLATIONS` (core/services/translate.service.ts).
 */
export interface TranslationSchema {
  meta: {
    home_title: string;
    page_title: string;
  };
  nav: {
    primary:      string;
    about:        string;
    experience:   string;
    projects:     string;
    skills:       string;
    publications: string;
    education:    string;
    contact:      string;
    resume:       string;
    toggle_theme: string;
    toggle_menu:  string;
    home:         string;
  };
  hero: {
    availability: string;
    cta_projects: string;
    cta_resume:   string;
    current:      string;
    photo_alt:    string;
  };
  pillars: {
    label:         string;
    build_title:   string;
    build_desc:    string;
    store_title:   string;
    store_desc:    string;
    analyze_title: string;
    analyze_desc:  string;
  };
  about: {
    label:        string;
    title:        string;
    competencies: string;
  };
  experience: {
    label:      string;
    title:      string;
    subtitle:   string;
    present:    string;
    fulltime:   string;
    internship: string;
    contract:   string;
    stack:      string;
    clients:    string;
  };
  projects: {
    label:         string;
    title:         string;
    subtitle:      string;
    tab_professional: string;
    tab_personal:  string;
    featured:      string;
    view_details:  string;
    client:        string;
    back:          string;
    overview:      string;
    contributions: string;
    focus:         string;
    details:       string;
    category:      string;
    type:          string;
    links:         string;
    professional:  string;
    personal:      string;
    flow: {
      title:        string;
      requirements: string;
      workshops:    string;
      readiness:    string;
      uat:          string;
      tracking:     string;
      throughout:   string;
      hint:         string;
    };
  };
  skills: {
    label:    string;
    title:    string;
    subtitle: string;
    rows:     string;
    column:   string;
  };
  publications: {
    label:    string;
    title:    string;
    subtitle: string;
    read_more: string;
    back:     string;
    abstract: string;
    overview: string;
    details:  string;
    venue:    string;
    year:     string;
    authors:  string;
    keywords: string;
    open:     string;
  };
  education: {
    label:          string;
    title:          string;
    subtitle:       string;
    degrees:        string;
    coursework:     string;
    certifications: string;
    leadership:     string;
  };
  contact: {
    label:               string;
    title:               string;
    subtitle:            string;
    name_label:          string;
    name_placeholder:    string;
    email_label:         string;
    email_placeholder:   string;
    message_label:       string;
    message_placeholder: string;
    send:                string;
    sending:             string;
    success:             string;
    error:               string;
    copy:                string;
    copied:              string;
    elsewhere:           string;
    mail_subject:        string;
  };
  footer: {
    tagline:  string;
    rights:   string;
    back_top: string;
  };
}

/** English labels. */
export const EN: TranslationSchema = {
  meta: {
    home_title: '{name} | Technical & Project Coordination',
    page_title: '{page} | {name}'
  },
  nav: {
    primary:      'Primary',
    about:        'About',
    experience:   'Experience',
    projects:     'Projects',
    skills:       'Skills',
    publications: 'Research',
    education:    'Education',
    contact:      'Contact',
    resume:       'Résumé',
    toggle_theme: 'Toggle colour theme',
    toggle_menu:  'Toggle navigation menu',
    home:         'Back to top'
  },
  hero: {
    availability: 'Available for new opportunities',
    cta_projects: 'See my work',
    cta_resume:   'Download CV',
    current:      'Currently',
    photo_alt:    'Portrait of {name}'
  },
  pillars: {
    label:         'Build · Store · Analyze',
    build_title:   'Build',
    build_desc:    'Web, mobile and Android apps, plus AI workflow automation.',
    store_title:   'Store',
    store_desc:    'Oracle databases: high availability, backup and monitoring.',
    analyze_title: 'Analyze',
    analyze_desc:  'Requirements, UAT and stakeholder alignment on implementations.'
  },
  about: {
    label:        'About',
    title:        'The link between business needs and engineering delivery.',
    competencies: 'Core competencies'
  },
  experience: {
    label:      'Experience',
    title:      'Where I work',
    subtitle:   'Coordinating enterprise implementations and keeping Oracle environments healthy.',
    present:    'Present',
    fulltime:   'Full-time',
    internship: 'Internship',
    contract:   'Contract',
    stack:      'Platforms',
    clients:    'Client engagements'
  },
  projects: {
    label:            'Projects',
    title:            'Selected work',
    subtitle:         'Enterprise client engagements and the things I build on the side.',
    tab_professional: 'Client engagements',
    tab_personal:     'Personal projects',
    featured:         'Featured engagement',
    view_details:     'View details',
    client:           'Client',
    back:             'All projects',
    overview:         'Overview',
    contributions:    'What I did',
    focus:            'Tools & focus areas',
    details:          'At a glance',
    category:         'Category',
    type:             'Type',
    links:            'Links',
    professional:     'Client engagement',
    personal:         'Personal project',
    flow: {
      title:        'Delivery flow',
      requirements: 'Requirements',
      workshops:    'Workshops',
      readiness:    'Readiness',
      uat:          'UAT',
      tracking:     'Tracking & reporting',
      throughout:   'Throughout',
      hint:         'Select a stage to see what I did there.'
    }
  },
  skills: {
    label:    'Skills',
    title:    'Toolkit',
    subtitle: 'Delivery practice backed by hands-on data, platform and automation skills.',
    rows:     'rows',
    column:   'skill'
  },
  publications: {
    label:     'Research',
    title:     'Thesis & publications',
    subtitle:  'Applied machine learning and deep learning research from my time at AUST.',
    read_more: 'Read summary',
    back:      'All research',
    abstract:  'Abstract',
    overview:  'Overview',
    details:   'Details',
    venue:     'Venue',
    year:      'Year',
    authors:   'Authors',
    keywords:  'Keywords',
    open:      'Open paper'
  },
  education: {
    label:          'Education',
    title:          'Learning & credentials',
    subtitle:       'Formal education, certifications, and the communities I’ve been part of.',
    degrees:        'Education',
    coursework:     'Relevant coursework',
    certifications: 'Certifications',
    leadership:     'Leadership & involvement'
  },
  contact: {
    label:               'Contact',
    title:               'Let’s keep your next implementation on track.',
    subtitle:            'Have a role, a project, or a question? Send a message and I’ll get back to you.',
    name_label:          'Name',
    name_placeholder:    'Your name',
    email_label:         'Email',
    email_placeholder:   'you@company.com',
    message_label:       'Message',
    message_placeholder: 'Tell me a little about the role or project…',
    send:                'Send message',
    sending:             'Sending…',
    success:             'Thanks! Your message is on its way — I’ll reply soon.',
    error:               'Something went wrong. Please email me directly instead.',
    copy:                'Copy email address',
    copied:              'Copied',
    elsewhere:           'Elsewhere',
    mail_subject:        'New message from portfolio contact form'
  },
  footer: {
    tagline:  'Technical & project coordination · Dhaka, Bangladesh',
    rights:   'All rights reserved.',
    back_top: 'Back to top'
  }
};
