import { Component, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'medium' | 'large';

/** Styles a native button, so keyboard, focus and form behaviour come for free. */
@Component({
  selector: 'button[spButton]',
  template: '<ng-content />',
  styleUrl: './button.scss',
  host: {
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
  },
})
export class SpButton {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('medium');
}
