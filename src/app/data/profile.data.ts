// ─── Profile content: single source of truth ─────────────────────────────────
// Everything shown about Fariha on the site comes from this file and mirrors
// the current résumé (docs/profile). Update content here, not in templates.

import {
  Certification,
  ContactChannel,
  Education,
  Experience,
  LinkItem,
  Leadership,
  Profile,
  Project,
  Publication,
  SkillGroup,
  Stat
} from '@shared/models/portfolio.models';

export const PROFILE: Profile = {
  name:       'Fariha Hassan',
  headline:   'Technical & Project Coordination',
  role:       'Associate Engineer',
  company:    'ERA-InfoTech Limited',
  location:   'Dhaka, Bangladesh',
  email:      'farihahassan41@gmail.com',
  phone:      '+8801715891422',
  website:    'https://fariha-hasan.vercel.app',
  photo:      'assets/images/fariha.jpg',
  cvUrl:      'assets/docs/Fariha_Hassan_CV.pdf',
  cvFileName: 'Fariha_Hassan_CV.pdf',
  summary:
    'I keep enterprise software implementations moving: aligning requirements, tracking scope and ' +
    'dependencies, coordinating UAT, and translating technical issues between business and engineering teams.',
  bio: [
    'I’m a technical and project coordination professional, now an Associate Engineer at ERA-InfoTech Limited, ' +
    'with 2+ years of experience supporting enterprise software implementations at Express Systems Limited. My work sits between client leads, engineering teams ' +
    'and implementation partners — clarifying what is needed, tracking scope, dependencies and deliverables, ' +
    'and following up on blockers until they close.',
    'Most recently I was the communication bridge between Grameenphone and an international implementation ' +
    'partner on a Confluent Kafka rollout, maintaining meeting minutes, action trackers and status reports, ' +
    'verifying environment readiness, and tracking UAT validation items.',
    'A hands-on technical foundation keeps that coordination grounded: I install, configure, back up and monitor ' +
    'Oracle 11g, 12c and 19c databases for banking and public-sector clients, and I hold a B.Sc. in Computer ' +
    'Science and Engineering from AUST. Lately I’ve been building AI workflows and chatbots with n8n and Zapier.'
  ]
};

export const STATS: Array<Stat> = [
  { value: '2+', label: 'Years in enterprise delivery' },
  { value: '5',  label: 'Enterprise client engagements' },
  { value: '3',  label: 'Oracle releases supported' },
  { value: '3',  label: 'Professional certifications' }
];

export const COMPETENCIES: Array<string> = [
  'Requirement Analysis & Clarification',
  'Stakeholder Communication',
  'Scope & Dependency Tracking',
  'Process Documentation',
  'UAT Coordination',
  'Issue Analysis & Resolution',
  'SDLC',
  'Agile / Scrum Fundamentals',
  'SQL & Data Validation',
  'API & System Integration Fundamentals'
];

export const SOCIAL_LINKS: Array<LinkItem> = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/fariha-hassan-b0382626a/', icon: 'fa-brands fa-linkedin-in' },
  { label: 'GitHub',   url: 'https://github.com/Farihahasann',                      icon: 'fa-brands fa-github' },
  { label: 'Email',    url: `mailto:${PROFILE.email}`,                              icon: 'fa-solid fa-envelope' }
];

export const CONTACT_CHANNELS: Array<ContactChannel> = [
  { icon: 'fa-envelope',     label: 'Email',    value: PROFILE.email,    href: `mailto:${PROFILE.email}` },
  { icon: 'fa-phone',        label: 'Phone',    value: PROFILE.phone,    href: `tel:${PROFILE.phone}` },
  { icon: 'fa-location-dot', label: 'Location', value: PROFILE.location, href: null }
];

export const EXPERIENCES: Array<Experience> = [
  {
    company:   'ERA-InfoTech Limited',
    location:  'Dhaka, Bangladesh',
    role:      'Associate Engineer',
    type:      'fulltime',
    startDate: 'Dec 2026',
    endDate:   null,
    // Responsibilities and stack to be added once confirmed.
    groups:    [],
    tech:      []
  },
  {
    company:   'Express Systems Limited',
    location:  'Dhaka, Bangladesh',
    role:      'Junior Engineer, Post-Sales',
    type:      'fulltime',
    startDate: 'Aug 2024',
    endDate:   'Nov 2026',
    groups: [
      {
        title: 'Implementation coordination',
        icon:  'fa-diagram-project',
        items: [
          'Coordinate client implementations by aligning requirements, clarifying outstanding questions, tracking dependencies, and following up on blockers across clients, engineers, and implementation partners.',
          'Serve as a communication bridge between enterprise client leads and an international implementation partner, supporting requirement alignment, environment readiness, reporting, and deployment coordination.',
          'Support implementation readiness by checking technical prerequisites and coordinating access, connectivity, server requirements, and required file transfers.'
        ]
      },
      {
        title: 'Documentation & issue resolution',
        icon:  'fa-file-lines',
        items: [
          'Maintain implementation documentation — meeting minutes, action trackers, status updates, and project records — to keep deliverables, decisions, and open issues visible.',
          'Investigate technical and operational issues, coordinate with engineering teams on resolution, and communicate impact, status, and next steps to stakeholders.'
        ]
      },
      {
        title: 'Database operations',
        icon:  'fa-database',
        items: [
          'Perform Oracle database installation, configuration, backup/restore, health monitoring, and troubleshooting across Oracle 11g, 12c, and 19c environments.'
        ]
      }
    ],
    tech: ['Oracle 11g / 12c / 19c', 'Oracle Data Guard', 'RMAN', 'EXPDP / IMPDP', 'Oracle Enterprise Manager', 'Confluent Kafka', 'SQL'],
    projects: [
      'kafka-implementation-grameenphone',
      'oracle-data-guard-jamuna-bank',
      'oracle-enterprise-manager-ific-bank',
      'database-switchover-rupali-bank',
      'database-health-check-supreme-court'
    ]
  }
];

export const PROJECTS: Array<Project> = [
  // ── Professional engagements ────────────────────────────────────────────
  {
    slug:     'kafka-implementation-grameenphone',
    name:     'Kafka Implementation',
    client:   'Grameenphone',
    category: 'professional',
    type:     'Enterprise Implementation',
    icon:     'fa-diagram-project',
    featured: true,
    summary:
      'Coordinated a Confluent Kafka rollout between Grameenphone stakeholders and an international implementation partner — from requirement alignment to UAT.',
    overview:
      'Grameenphone, one of Bangladesh’s largest telecom operators, engaged an international implementation partner to roll out Confluent Kafka. ' +
      'I worked as the communication bridge between the client’s stakeholders and the partner team: aligning requirements, scope, timelines and ' +
      'execution priorities, keeping every action item and blocker visible, and making sure environments were ready before implementation work began.',
    contributions: [
      'Coordinated with client stakeholders and an international implementation partner to align requirements, scope, timelines, and execution priorities.',
      'Organized stakeholder workshops and solution discussions to align project scope, use cases, and business objectives.',
      'Tracked project tasks, dependencies, action items, and implementation progress; followed up on blockers and maintained stakeholder visibility through meeting minutes and status reports.',
      'Supported UAT and implementation activities by coordinating stakeholder communication and tracking pending validation items.',
      'Verified environment readiness, access, server prerequisites, connectivity, and required file transfers before implementation.'
    ],
    tech: ['Confluent Kafka', 'Stakeholder Coordination', 'UAT', 'Action Tracking', 'Status Reporting']
  },
  {
    slug:     'oracle-data-guard-jamuna-bank',
    name:     'Oracle Data Guard',
    client:   'Jamuna Bank Limited',
    category: 'professional',
    type:     'High Availability & DR',
    icon:     'fa-shield-halved',
    summary:
      'Supported Data Guard configuration for high availability, disaster recovery, standby synchronization, and failover readiness.',
    overview:
      'A high-availability and disaster-recovery engagement for Jamuna Bank Limited built on Oracle Data Guard. ' +
      'I supported the configuration activities that keep a standby database synchronized and ready to take over.',
    contributions: [
      'Supported Oracle Data Guard configuration activities for high availability and disaster recovery.',
      'Helped verify standby synchronization and failover readiness.'
    ],
    tech: ['Oracle Data Guard', 'Oracle Database', 'High Availability', 'Disaster Recovery']
  },
  {
    slug:     'oracle-enterprise-manager-ific-bank',
    name:     'Oracle Enterprise Manager Setup',
    client:   'IFIC Bank PLC',
    category: 'professional',
    type:     'Monitoring & Operations',
    icon:     'fa-gauge-high',
    summary:
      'Supported centralized database monitoring: performance management, alert handling, target administration, and troubleshooting.',
    overview:
      'IFIC Bank PLC set up Oracle Enterprise Manager to monitor its databases from one place. ' +
      'I supported the setup across performance management, alerting, target administration and troubleshooting.',
    contributions: [
      'Supported the setup of centralized database monitoring with Oracle Enterprise Manager.',
      'Worked on performance management, alert handling, and target administration.',
      'Assisted with troubleshooting during the setup.'
    ],
    tech: ['Oracle Enterprise Manager', 'Oracle Database', 'Monitoring', 'Alerting']
  },
  {
    slug:     'database-switchover-rupali-bank',
    name:     'Database Switchover',
    client:   'Rupali Bank',
    category: 'professional',
    type:     'Data Guard Operations',
    icon:     'fa-right-left',
    summary:
      'Executed database switchover activities in an Oracle Data Guard environment.',
    overview:
      'A planned role transition for Rupali Bank: switching the primary and standby databases of an Oracle Data Guard configuration.',
    contributions: [
      'Executed database switchover activities in an Oracle Data Guard environment.'
    ],
    tech: ['Oracle Data Guard', 'Oracle Database', 'Switchover']
  },
  {
    slug:     'database-health-check-supreme-court',
    name:     'Database Health Check',
    client:   'Supreme Court',
    category: 'professional',
    type:     'Assessment',
    icon:     'fa-heart-pulse',
    summary:
      'Performed database health checks and documented operational findings.',
    overview:
      'A database health assessment for the Supreme Court of Bangladesh, with the findings documented for the client’s operations team.',
    contributions: [
      'Performed database health checks on the client environment.',
      'Documented operational findings.'
    ],
    tech: ['Oracle Database', 'Health Monitoring', 'Documentation']
  },

  // ── Personal projects ───────────────────────────────────────────────────
  {
    slug:     'ai-workflows-and-chatbots',
    name:     'Automated AI Workflows & Chatbots',
    category: 'personal',
    type:     'AI Automation',
    icon:     'fa-robot',
    summary:
      'AI workflow and chatbot solutions built with n8n and Zapier, exploring LLM-powered automation and task orchestration.',
    overview:
      'A hands-on exploration of LLM-powered automation: building AI workflows and chatbots in n8n and Zapier and orchestrating multi-step tasks.',
    contributions: [
      'Developed AI workflow and chatbot solutions using n8n and Zapier.',
      'Explored LLM-powered workflow automation and task orchestration.'
    ],
    tech: ['n8n', 'Zapier', 'LLMs', 'Prompt Engineering']
  },
  {
    slug:     'pet-auction-app',
    name:     'Pet Auction App',
    category: 'personal',
    type:     'Web & Mobile App',
    icon:     'fa-paw',
    summary:
      'Real-time pet auction platform with live bidding, an Angular web app, and a Flutter mobile app on AWS.',
    overview:
      'An auction platform for pets with live bidding sessions. I designed the database architecture for real-time bidding, ' +
      'synchronized live auction data using AWS and a NoSQL datastore, and developed both the Angular web interface and the Flutter mobile interface.',
    contributions: [
      'Designed the database architecture for real-time bidding.',
      'Synchronized live auction data using AWS and NoSQL.',
      'Developed the Angular web interface and the Flutter mobile interface.'
    ],
    tech: ['Angular', 'Flutter', 'AWS', 'DynamoDB (NoSQL)'],
    links: [
      { label: 'Website',     url: 'https://www.dogcatbirth-records.com/',                icon: 'fa-solid fa-globe' },
      { label: 'Web App',     url: 'https://www.dogcatbirth-records.com/app/index.html', icon: 'fa-solid fa-mobile-screen' },
      { label: 'Admin Panel', url: 'https://www.dogcatbirth-records.com/admin/login',    icon: 'fa-solid fa-lock' }
    ]
  },
  {
    slug:     'nomnom',
    name:     'NomNom',
    category: 'personal',
    type:     'Web App',
    icon:     'fa-utensils',
    summary:
      'A food-delivery website built with JavaScript, CSS, Bootstrap, and PHP.',
    overview:
      'A food-delivery website with a PHP back end and a Bootstrap front end.',
    contributions: [
      'Built a food-delivery website using JavaScript, CSS, Bootstrap, and PHP.'
    ],
    tech: ['JavaScript', 'PHP', 'Bootstrap', 'CSS']
  },
  {
    slug:     'tripeasy',
    name:     'TripEasy',
    category: 'personal',
    type:     'Android App',
    icon:     'fa-route',
    summary:
      'An Android application developed with Kotlin and Android Studio.',
    overview:
      'A native Android application written in Kotlin.',
    contributions: [
      'Developed an Android application using Kotlin and Android Studio.'
    ],
    tech: ['Kotlin', 'Android Studio']
  }
];

export const SKILL_GROUPS: Array<SkillGroup> = [
  {
    title:  'Business & Delivery',
    icon:   'fa-list-check',
    skills: ['Requirement Analysis', 'Stakeholder Coordination', 'Project Coordination', 'Scope & Dependency Tracking',
      'Process Documentation', 'UAT Coordination', 'Issue Tracking', 'Root-Cause Analysis', 'Risk Tracking']
  },
  {
    title:  'Tools',
    icon:   'fa-toolbox',
    skills: ['Jira', 'Excel', 'Google Sheets', 'Power BI', 'Google Workspace', 'Microsoft Office', 'ClickUp', 'HubSpot CRM']
  },
  {
    title:  'Data & Integration',
    icon:   'fa-database',
    skills: ['SQL', 'MySQL', 'Oracle Database 11g / 12c / 19c', 'Confluent Kafka', 'API & System Integration', 'Data Validation']
  },
  {
    title:  'Software & Platforms',
    icon:   'fa-server',
    skills: ['Oracle Data Guard', 'Oracle RAC', 'EXPDP / IMPDP', 'RMAN', 'Oracle WebLogic', 'Oracle Enterprise Manager', 'Oracle Linux']
  },
  {
    title:  'AI & Automation',
    icon:   'fa-wand-magic-sparkles',
    skills: ['LLM Fundamentals', 'Prompt Engineering', 'RAG Concepts', 'n8n', 'Zapier', 'LangChain']
  },
  {
    title:  'Methods & Concepts',
    icon:   'fa-sitemap',
    skills: ['SDLC', 'STLC', 'Agile / Scrum', 'User Stories & Acceptance Criteria', 'Cloud Architecture Basics', 'IaaS / PaaS / SaaS']
  }
];

export const CERTIFICATIONS: Array<Certification> = [
  { title: 'Oracle 19c: Database Administration',        focus: 'Database administration',   icon: 'fa-database' },
  { title: 'Agile and Scrum Fundamentals with JIRA',     focus: 'Agile delivery',            icon: 'fa-arrows-spin' },
  { title: 'AI Agent Mastery: Build, Automate, and Scale', focus: 'AI agents & automation',  icon: 'fa-robot' }
];

export const PUBLICATIONS: Array<Publication> = [
  {
    slug:     'construction-site-safety-deep-learning',
    title:    'Enhancing Construction Site Safety: A Deep Learning Approach for Detection and Monitoring of Safety Equipment',
    kind:     'Conference Paper',
    venue:    'International Conference on Computer and Information Technology (ICCIT)',
    year:     '2025',
    authors:  'Fariha Hassan et al.',
    icon:     'fa-helmet-safety',
    abstract:
      'Applies deep learning models to automatically detect and monitor the use of personal protective equipment (PPE) on construction sites, enhancing safety compliance and reducing workplace hazards.',
    overview:
      'Construction sites are among the most hazardous work environments, where non-compliance with personal protective equipment (PPE) regulations significantly increases the risk of accidents and fatalities. ' +
      'This research proposes a deep learning-based system for real-time detection and monitoring of safety equipment — including helmets, vests, and gloves — from video and image feeds captured on construction sites. ' +
      'The model leverages state-of-the-art object detection architectures trained on a domain-specific dataset of PPE usage scenarios. ' +
      'The system is capable of flagging non-compliant individuals, logging incidents, and generating safety compliance reports. ' +
      'Results demonstrate strong detection accuracy across diverse lighting and occlusion conditions, validating the approach as a scalable solution for automated safety monitoring in the construction industry.',
    keywords: ['Deep Learning', 'Object Detection', 'PPE Detection', 'Construction Safety', 'Computer Vision', 'Safety Compliance']
  },
  {
    slug:     'precision-crop-recommendation-ml',
    title:    'Integration of Machine Learning Algorithms for Precision Crop Recommendations',
    kind:     'B.Sc. Thesis',
    venue:    'Ahsanullah University of Science and Technology (AUST)',
    year:     '2024',
    authors:  'Fariha Hassan',
    icon:     'fa-seedling',
    abstract:
      'Leverages machine learning algorithms to deliver data-driven precision crop recommendations, optimizing agricultural decision-making based on environmental, soil, and climate parameters.',
    overview:
      'Agriculture in Bangladesh faces significant challenges from climate variability, soil degradation, and suboptimal crop selection — factors that directly impact food security and farmer livelihoods. ' +
      'This thesis investigates the application of machine learning algorithms to build a precision crop recommendation system that suggests optimal crops for specific conditions based on soil nutrients (N, P, K), temperature, humidity, pH, and rainfall data. ' +
      'Multiple classifiers — including Decision Trees, Random Forest, Naïve Bayes, and Support Vector Machines — were trained and evaluated on a curated agricultural dataset. ' +
      'The system outputs crop recommendations with confidence scores, enabling farmers and agricultural advisors to make data-driven planting decisions. ' +
      'The final ensemble model achieves high accuracy while remaining interpretable, making it practical for deployment in low-resource agricultural environments.',
    keywords: ['Machine Learning', 'Precision Agriculture', 'Crop Recommendation', 'Random Forest', 'Decision Tree', 'Soil Analysis', 'Agricultural AI']
  }
];

export const EDUCATION: Array<Education> = [
  {
    institution: 'Ahsanullah University of Science and Technology',
    location:    'Dhaka, Bangladesh',
    degree:      'B.Sc. in Computer Science and Engineering',
    period:      '2019 – 2024',
    result:      'CGPA 3.26 / 4.00',
    icon:        'fa-building-columns',
    coursework:  ['Database Systems', 'Software Engineering', 'API Development', 'Data Structures & Algorithms',
      'Object-Oriented Programming', 'Operating Systems', 'Computer Networks', 'Design Patterns', 'Advanced HTML/CSS']
  },
  {
    institution: 'Birshreshtha Noor Mohammad Public College',
    location:    'Dhaka, Bangladesh',
    degree:      'Higher Secondary Certificate (Science)',
    period:      '2019',
    result:      'GPA 5.00 / 5.00',
    icon:        'fa-school',
    coursework:  []
  },
  {
    institution: 'Mohammadpur Preparatory School',
    location:    'Dhaka, Bangladesh',
    degree:      'Secondary School Certificate',
    period:      '2017',
    result:      'GPA 5.00 / 5.00',
    icon:        'fa-school-flag',
    coursework:  []
  }
];

export const LEADERSHIP: Array<Leadership> = [
  {
    role:         'Fellow',
    organization: 'Digital Equity Fellowship — Save the Children International Bangladesh',
    period:       '2024',
    description:  'Participated in a digital equity workshop organized by Save the Children International Bangladesh.'
  },
  {
    role:         'Program Organizer',
    organization: 'AUST CSE Society',
    period:       'Jan 2022 – Jul 2022',
    description:  'Organized departmental programs, workshops, and technical events.'
  },
  {
    role:         'General Member',
    organization: 'AUST Innovation and Design Club',
    period:       'Jan 2020 – May 2023',
    description:  'Contributed to innovation challenges and design projects.'
  }
];
