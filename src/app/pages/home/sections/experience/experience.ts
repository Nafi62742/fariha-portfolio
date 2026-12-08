import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AppRoutes } from '@core/constants/app-routes';
import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { SectionHeaderComponent } from '@shared/components/section-header/section-header';
import { Experience, Project } from '@shared/models/portfolio.models';
import { Pillar, pillarForExperienceGroup, pillarForProject } from '@shared/presentation/pillars';

/** A role with the client engagements delivered in it. */
interface RoleView {
  exp:         Experience;
  engagements: Array<Project>;
}

/**
 * Experience: roles (most recent first) with grouped responsibilities, stack
 * and the client engagements delivered in each.
 */
@Component({
  selector: 'app-experience',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, SectionHeaderComponent],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class ExperienceComponent {
  public readonly t = inject(TranslateService);
  private readonly portfolio = inject(PortfolioService);

  /** Route prefix for project detail links. */
  public readonly projectRoute: string = `/${AppRoutes.PROJECT}`;

  /** Roles, most recent first, each with its engagements resolved from `projects` slugs. */
  public readonly roles: Array<RoleView> = this.portfolio.getExperiences().map((exp: Experience) => ({
    exp,
    engagements: (exp.projects ?? [])
      .map((slug: string) => this.portfolio.getProjectBySlug(slug))
      .filter((p: Project | undefined): p is Project => !!p)
  }));

  /** Pillar lookup for bullet groups (colour coding). */
  public readonly groupPillar: (title: string) => Pillar = pillarForExperienceGroup;

  /** Pillar lookup for projects (colour coding). */
  public readonly projectPillar: (project: Project) => Pillar = pillarForProject;
}
