import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, test, expect, vi } from 'vitest';
import { cleanup, render } from '../public_api';

@Component({
  selector: 'atl-fixture',
  template: `Hello!`,
})
class FixtureComponent {}

describe('cleanup', () => {
  test('is exported and destroys the rendered components', async () => {
    const { fixture } = await render(FixtureComponent);

    cleanup();

    expect(fixture.componentRef.hostView.destroyed).toBe(true);
  });

  test('forgets a fixture that Angular destroyed on its own', async () => {
    const { fixture } = await render(FixtureComponent);
    TestBed.resetTestingModule();
    const destroySpy = vi.spyOn(fixture, 'destroy');

    cleanup();

    expect(destroySpy).not.toHaveBeenCalled();
  });
});
