import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Docs app', () => {
  it('shows the button page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Button');
  });
});
