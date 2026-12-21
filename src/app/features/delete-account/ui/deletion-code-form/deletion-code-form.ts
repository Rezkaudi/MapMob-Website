import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  input,
  output,
  viewChild,
} from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

const CODE_PATTERN = /^\s*[0-9]{6}\s*$/;

@Component({
  selector: 'app-deletion-code-form',
  imports: [ReactiveFormsModule],
  templateUrl: './deletion-code-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class DeletionCodeForm {
  readonly email = input.required<string>();
  readonly isSubmitting = input.required<boolean>();
  readonly errorMessage = input.required<string | null>();
  readonly confirmed = output<string>();
  readonly resendRequested = output<void>();
  readonly editRequested = output<void>();

  protected readonly code = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(CODE_PATTERN)],
  });
  private readonly codeInput = viewChild.required<ElementRef<HTMLInputElement>>('codeInput');

  constructor() {
    afterNextRender(() => this.showCodeInput());
  }

  protected submit(event: Event): void {
    event.preventDefault();
    if (this.isSubmitting()) {
      return;
    }
    if (this.code.invalid) {
      this.code.markAsTouched();
      return;
    }
    this.confirmed.emit(this.code.value.trim());
  }

  /** The taller details form just closed, so on a phone the page would stay scrolled past the field. */
  private showCodeInput(): void {
    const codeInput = this.codeInput().nativeElement;
    codeInput.focus({ preventScroll: true });
    codeInput.scrollIntoView?.({ block: 'center', behavior: 'instant' });
  }

  protected hasCodeError(): boolean {
    return this.code.touched && this.code.invalid;
  }
}
