import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AppRoutes } from '@core/constants/app-routes';
import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { Project } from '@shared/models/portfolio.models';
import { Pillar, pillarForProject } from '@shared/presentation/pillars';
import { ProjectFlow, flowForProject } from '@shared/presentation/project-flows';

/** Project tab keys. */
type ProjectTab = Project['category'];

/**
 * Projects: client engagements (with a featured case) and personal projects,
 * switchable with tabs. Each card links to its detail page.
 */
@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, SectionHeaderComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent {
  public readonly t = inject(TranslateService);
  private readonly all: Array<Project> = inject(PortfolioService).getProjects();

  /** Route prefix for project detail links. */
  public readonly projectRoute: string = `/${AppRoutes.PROJECT}`;

  /** Tabs in display order. */
  public readonly tabs: Array<{ key: ProjectTab; label: string }> = [
    { key: 'professional', label: 'projects.tab_professional' },
    { key: 'personal',     label: 'projects.tab_personal' }
  ];

  /** Selected tab. */
  public readonly tab = signal<ProjectTab>('professional');

  /** Featured project of the selected tab, if any. */
  public readonly featured = computed<Project | null>(() =>
    this.all.find((p: Project) => p.category === this.tab() && p.featured) ?? null);

  /** Delivery flow of the featured project, if it has one. */
  public readonly flow = computed<ProjectFlow | null>(() => {
    const f: Project | null = this.featured();
    return f ? flowForProject(f) : null;
  });

  /** Index of the selected flow stage (`-1` = the continuous lane). */
  public readonly stage = signal<number>(0);

  /** Non-featured projects of the selected tab. */
  public readonly rest = computed<Array<Project>>(() =>
    this.all.filter((p: Project) => p.category === this.tab() && !p.featured));

  /**
   * @param project - Project to classify
   * @returns Its pillar, used for colour coding.
   */
  public pillar(project: Project): Pillar {
    return pillarForProject(project);
  }

  /**
   * @param key - Tab key
   * @returns Number of projects in that tab.
   */
  public count(key: ProjectTab): number {
    return this.all.filter((p: Project) => p.category === key).length;
  }
}
