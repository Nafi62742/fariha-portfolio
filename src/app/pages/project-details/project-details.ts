import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { map } from 'rxjs/operators';

import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { Project } from '@shared/models/portfolio.models';

/**
 * Detail page for a single project, resolved from the `:id` slug.
 * Unknown slugs redirect to the home page.
 */
@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [RouterLink],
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
    this.title.setTitle(`${project.name}${project.client ? ' · ' + project.client : ''} | Fariha Hassan`);
    return project;
  }
}
