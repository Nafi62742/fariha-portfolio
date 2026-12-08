// ─── Presentation: delivery flows ────────────────────────────────────────────
// Re-orders a project's existing `contributions` into a process flow
// (stages + one continuous lane). Labels are i18n keys; the text shown for
// each stage is the project's own contribution at `item`.

import { Project } from '@shared/models/portfolio.models';

/** One step of a flow, pointing at a contribution by index. */
export interface FlowStep {
  labelKey: string;
  icon:     string;
  item:     number;
}

/** A delivery flow: sequential stages plus an activity that runs throughout. */
export interface ProjectFlow {
  stages: Array<FlowStep>;
  lane:   FlowStep;
}

const FLOWS: Record<string, ProjectFlow> = {
  'kafka-implementation-grameenphone': {
    stages: [
      { labelKey: 'projects.flow.requirements', icon: 'fa-clipboard-list',  item: 0 },
      { labelKey: 'projects.flow.workshops',    icon: 'fa-people-group',    item: 1 },
      { labelKey: 'projects.flow.readiness',    icon: 'fa-server',          item: 4 },
      { labelKey: 'projects.flow.uat',          icon: 'fa-clipboard-check', item: 3 }
    ],
    lane: { labelKey: 'projects.flow.tracking', icon: 'fa-chart-gantt', item: 2 }
  }
};

/**
 * @param project - Project to look up
 * @returns Its flow, or null when it has none (or the indices don't fit its contributions).
 */
export function flowForProject(project: Project): ProjectFlow | null {
  const flow: ProjectFlow | undefined = FLOWS[project.slug];
  if (!flow) {
    return null;
  }
  const max: number = Math.max(...flow.stages.map((s: FlowStep) => s.item), flow.lane.item);
  return max < project.contributions.length ? flow : null;
}
