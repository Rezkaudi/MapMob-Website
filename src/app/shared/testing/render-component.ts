import { Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

/** Renders a component with its inputs set, the way a parent template would. */
export async function renderComponent<T>(
  component: Type<T>,
  inputs: Record<string, unknown> = {},
): Promise<{ fixture: ComponentFixture<T>; element: HTMLElement }> {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement };
}

export function findButton(element: HTMLElement, accessibleName: string): HTMLButtonElement {
  const button = [...element.querySelectorAll('button')].find(
    (candidate) =>
      candidate.getAttribute('aria-label') === accessibleName ||
      candidate.textContent?.trim() === accessibleName,
  );
  if (!button) {
    throw new Error(`No button named "${accessibleName}"`);
  }
  return button;
}
