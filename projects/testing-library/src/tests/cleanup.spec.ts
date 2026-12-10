import { Component } from '@angular/core';
import { describe, test, expect } from 'vitest';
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
});
