import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ButtonVariant, SpButton } from './button';

@Component({
  imports: [SpButton],
  template:
    '<button spButton type="button" [variant]="variant()" [disabled]="disabled()">Save</button>',
})
class Host {
  readonly variant = signal<ButtonVariant>('primary');
  readonly disabled = signal(false);
}

describe('SpButton', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    return { fixture, button };
  }

  it('defaults to a primary, medium button and keeps its label', async () => {
    const { button } = await setup();
    expect(button.dataset['variant']).toBe('primary');
    expect(button.dataset['size']).toBe('medium');
    expect(button.textContent?.trim()).toBe('Save');
  });

  it('updates the variant', async () => {
    const { fixture, button } = await setup();
    fixture.componentInstance.variant.set('secondary');
    await fixture.whenStable();
    expect(button.dataset['variant']).toBe('secondary');
  });

  it('respects the native disabled state', async () => {
    const { fixture, button } = await setup();
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(button.disabled).toBeTrue();
  });
});
