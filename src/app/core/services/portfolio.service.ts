import { Injectable } from '@angular/core';

import {
  CERTIFICATIONS,
  COMPETENCIES,
  CONTACT_CHANNELS,
  EDUCATION,
  EXPERIENCES,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILL_GROUPS,
  SOCIAL_LINKS,
  STATS
} from '@data/profile.data';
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

/**
 * Read-only access layer over the profile content in `@data/profile.data`.
 * Components depend on this service, never on the data file directly, so the
 * source can later move to an API without touching the UI.
 */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  /** @returns Identity, contact details and bio. */
  public getProfile(): Profile { return PROFILE; }

  /** @returns Headline figures for the hero proof strip. */
  public getStats(): Array<Stat> { return STATS; }

  /** @returns Core competencies list. */
  public getCompetencies(): Array<string> { return COMPETENCIES; }

  /** @returns Social profile links. */
  public getSocialLinks(): Array<LinkItem> { return SOCIAL_LINKS; }

  /** @returns Contact channels (email, phone, location). */
  public getContactChannels(): Array<ContactChannel> { return CONTACT_CHANNELS; }

  /** @returns Work history, most recent first. */
  public getExperiences(): Array<Experience> { return EXPERIENCES; }

  /** @returns All projects, professional engagements first. */
  public getProjects(): Array<Project> { return PROJECTS; }

  /**
   * Looks up a project by its slug.
   *
   * @param slug - URL slug, e.g. 'kafka-implementation-grameenphone'
   * @returns The matching project, or undefined
   */
  public getProjectBySlug(slug: string): Project | undefined {
    return PROJECTS.find((p: Project) => p.slug === slug);
  }

  /** @returns Grouped technical and delivery skills. */
  public getSkillGroups(): Array<SkillGroup> { return SKILL_GROUPS; }

  /** @returns Completed certifications. */
  public getCertifications(): Array<Certification> { return CERTIFICATIONS; }

  /** @returns Papers and thesis. */
  public getPublications(): Array<Publication> { return PUBLICATIONS; }

  /**
   * Looks up a publication by its slug.
   *
   * @param slug - URL slug, e.g. 'precision-crop-recommendation-ml'
   * @returns The matching publication, or undefined
   */
  public getPublicationBySlug(slug: string): Publication | undefined {
    return PUBLICATIONS.find((p: Publication) => p.slug === slug);
  }

  /** @returns Academic qualifications, most recent first. */
  public getEducation(): Array<Education> { return EDUCATION; }

  /** @returns Leadership roles and involvement. */
  public getLeadership(): Array<Leadership> { return LEADERSHIP; }
}
