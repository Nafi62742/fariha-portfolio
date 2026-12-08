// ─── Presentation: Build · Store · Analyze ───────────────────────────────────
// Visual grouping only. Nothing here is profile content: pillars reference
// existing skills/project tech by name and are filtered against the real data,
// so a renamed or removed skill simply drops out of the pillar.

import { Project } from '@shared/models/portfolio.models';

/** The three lenses used to colour-code the site. */
export type Pillar = 'build' | 'store' | 'analyze';

/** A pillar card in the band under the hero. */
export interface PillarDef {
  key:   Pillar;
  icon:  string;
  /** Existing skill / tech names to feature (must match the data exactly). */
  items: Array<string>;
}

export const PILLARS: Array<PillarDef> = [
  { key: 'build',   icon: 'fa-code',         items: ['Angular', 'Flutter', 'Kotlin', 'PHP', 'JavaScript', 'n8n'] },
  { key: 'store',   icon: 'fa-database',     items: ['Oracle Database 11g / 12c / 19c', 'Oracle Data Guard', 'RMAN', 'SQL'] },
  { key: 'analyze', icon: 'fa-chart-column', items: ['Requirement Analysis', 'UAT Coordination', 'Stakeholder Coordination', 'Power BI'] }
];

const SKILL_GROUP_PILLAR: Record<string, Pillar> = {
  'Business & Delivery':  'analyze',
  'Tools':                'analyze',
  'Methods & Concepts':   'analyze',
  'Data & Integration':   'store',
  'Software & Platforms': 'store',
  'AI & Automation':      'build'
};

const EXPERIENCE_GROUP_PILLAR: Record<string, Pillar> = {
  'Implementation coordination':      'analyze',
  'Documentation & issue resolution': 'analyze',
  'Database operations':              'store'
};

/**
 * @param title - Skill group title
 * @returns The pillar the group belongs to (defaults to 'store').
 */
export function pillarForSkillGroup(title: string): Pillar {
  return SKILL_GROUP_PILLAR[title] ?? 'store';
}

/**
 * @param title - Experience bullet-group title
 * @returns The pillar the group belongs to (defaults to 'analyze').
 */
export function pillarForExperienceGroup(title: string): Pillar {
  return EXPERIENCE_GROUP_PILLAR[title] ?? 'analyze';
}

/**
 * Personal projects are "build"; implementation engagements are "analyze";
 * database engagements are "store".
 *
 * @param project - Project to classify
 * @returns The project's pillar.
 */
export function pillarForProject(project: Project): Pillar {
  if (project.category === 'personal') {
    return 'build';
  }
  return project.type === 'Enterprise Implementation' ? 'analyze' : 'store';
}
