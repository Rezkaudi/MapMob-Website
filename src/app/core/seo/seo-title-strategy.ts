import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

const DESCRIPTION_TAGS = ['name="description"', 'property="og:description"'] as const;

/** Sets the title and description of every page from its route, so prerendered HTML has them. */
@Injectable()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot);
    if (title) {
      this.title.setTitle(title);
      this.meta.updateTag({ property: 'og:title', content: title });
    }
    this.updateDescription(findDescription(snapshot.root));
  }

  private updateDescription(description: string | null): void {
    if (!description) {
      DESCRIPTION_TAGS.forEach((selector) => this.meta.removeTag(selector));
      return;
    }
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
  }
}

function findDescription(route: ActivatedRouteSnapshot): string | null {
  const childDescription = route.firstChild ? findDescription(route.firstChild) : null;
  return childDescription ?? (route.data['description'] as string | undefined) ?? null;
}
