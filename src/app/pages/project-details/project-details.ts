import { ChangeDetectionStrategy, Component, Signal, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { map } from 'rxjs/operators';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { Project } from '@shared/models/portfolio.models';
import { Pillar, pillarForProject } from '@shared/presentation/pillars';
import { FlowStep, ProjectFlow, flowForProject } from '@shared/presentation/project-flows';
import { PadPipe } from '@shared/pipes/pad.pipe';

/** A contribution paired with its flow-stage label (when the project has a flow). */
interface FlowItem {
  labelKey: string;
  icon:     string;
  text:     string;
  lane:     boolean;
}

/**
 * Detail page for a single project, resolved from the `:id` slug.
 * Unknown slugs redirect to the home page.
 */
@Component({
  selector: 'app-project-details',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, PadPipe],
  templateUrl: './project-details.html',
  styleUrl: './project-details.scss'
})
export class ProjectDetailsComponent {
  public readonly t = inject(TranslateService);
  private readonly portfolio = inject(PortfolioService);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  /** Project for the current route, or null while redirecting. */
  public readonly project = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params: ParamMap) => this.resolve(params.get('id')))),
    { initialValue: null }
  );

  /** Pillar of the current project, used for colour coding. */
  public readonly tone: Signal<Pillar | null> = computed<Pillar | null>(() => {
    const project: Project | null = this.project();
    return project ? pillarForProject(project) : null;
  });

  /** Contributions ordered by the project's delivery flow (lane last), or null without a flow. */
  public readonly flowItems: Signal<Array<FlowItem> | null> = computed<Array<FlowItem> | null>(() => {
    const project: Project | null = this.project();
    const flow: ProjectFlow | null = project ? flowForProject(project) : null;
    if (!project || !flow) {
      return null;
    }
    const toItem = (step: FlowStep, lane: boolean): FlowItem =>
      ({ labelKey: step.labelKey, icon: step.icon, text: project.contributions[step.item], lane });
    return [...flow.stages.map((s: FlowStep) => toItem(s, false)), toItem(flow.lane, true)];
  });

  /**
   * Finds the project for a slug, updating the page title or redirecting home.
   *
   * @param slug - Route slug
   * @returns The project, or null when not found
   */
  private resolve(slug: string | null): Project | null {
    const project: Project | undefined = slug ? this.portfolio.getProjectBySlug(slug) : undefined;
    if (!project) {
      this.router.navigate(['/']);
      return null;
    }
    this.title.setTitle(this.t.t('meta.page_title', {
      page: project.client ? `${project.name} · ${project.client}` : project.name,
      name: this.portfolio.getProfile().name
    }));
    return project;
  }
}
