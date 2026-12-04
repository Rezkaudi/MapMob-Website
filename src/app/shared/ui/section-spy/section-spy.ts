import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input,
  output,
} from '@angular/core';
import { findActiveSection } from './find-active-section';

/** A section counts as read while it crosses the upper part of the screen. */
const READING_BAND = '0px 0px -60% 0px';

/** Reports which of the matching child sections the reader is looking at. */
@Directive({ selector: '[appSectionSpy]' })
export class SectionSpy {
  /** A CSS selector for the sections to watch, for example `article[id]`. */
  readonly sectionSelector = input.required<string>({ alias: 'appSectionSpy' });
  readonly activeSectionChange = output<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.watchSections());
  }

  private watchSections(): void {
    const sections = [
      ...this.host.nativeElement.querySelectorAll<HTMLElement>(this.sectionSelector()),
    ];
    const orderedIds = sections.map((section) => section.id);
    const visibleIds = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          if (entry.isIntersecting) {
            visibleIds.add(id);
          } else {
            visibleIds.delete(id);
          }
        }
        const activeId = findActiveSection(orderedIds, visibleIds);
        if (activeId) {
          this.activeSectionChange.emit(activeId);
        }
      },
      { rootMargin: READING_BAND },
    );

    sections.forEach((section) => observer.observe(section));
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
