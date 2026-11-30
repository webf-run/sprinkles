// @ts-check
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { renderSite, tokens } from './generate.js';

/** The value a token renders to in a site's theme, as hex. @param {string} name @param {import('./generate.js').ThemeInputs} inputs */
function value(name, inputs) {
  const token = tokens(inputs).find((t) => t.name === name);
  assert.ok(token, `no token ${name}`);
  const v = token.value;
  if ('text' in v) return v.text;
  if ('both' in v) return v.both.hex;
  return `${v.light.hex} ${v.dark.hex}`;
}

const Shellino = {
  accent: '#5d00b1',
  highlight: '#ffa213',
  neutral: /** @type {const} */ ('pure'),
  inverse: /** @type {const} */ ('accent'),
  scrim: '#0b011a',
};

describe('theme generator', () => {
  it("reproduces the Shellino site's hand-picked colours", () => {
    // Every value src/styles/tokens.css picked by hand, as Spectrum names.
    const light = (/** @type {string} */ name) =>
      value(name, Shellino).split(' ')[0];
    assert.equal(light('accent'), '#5d00b1'); // purple-1200
    assert.equal(light('accent-hover'), '#4b0090'); // purple-1300
    assert.equal(light('accent-down'), '#3b006f'); // purple-1400
    assert.equal(light('accent-subtle'), '#f3f3f3'); // gray-75
    assert.equal(light('focus-ring'), '#8628d9'); // purple-1000
    assert.equal(value('surface-inverse', Shellino), '#2c0054'); // purple-1500
    assert.equal(value('focus-ring-inverse', Shellino), '#bf8aee'); // purple-600
    assert.equal(value('highlight', Shellino), '#ffa213'); // orange-500
    assert.equal(value('highlight-hover', Shellino), '#ffc15e'); // orange-400
    assert.equal(value('highlight-down', Shellino), '#fc7d00'); // orange-600
    assert.equal(value('highlight-foreground', Shellino), '#131313'); // gray-900
    assert.equal(light('surface-muted'), '#f8f8f8'); // gray-50
    assert.equal(light('surface-quiet'), '#f3f3f3'); // gray-75
    assert.equal(light('foreground-strongest'), '#131313'); // gray-900
    assert.equal(light('foreground'), '#292929'); // gray-800
    assert.equal(light('foreground-subtle'), '#505050'); // gray-700
    assert.equal(light('border-strong'), '#717171'); // gray-600
    assert.equal(light('border'), '#dadada'); // gray-300
    assert.equal(value('scrim', Shellino), '#0b011a');
  });

  it('writes nothing for the default inputs', () => {
    assert.doesNotMatch(renderSite({}), /--/);
  });

  it('keeps an accessible brand colour and moves one that is not', () => {
    assert.equal(
      value('accent', { accent: '#5d00b1' }).split(' ')[0],
      '#5d00b1'
    );
    const pale = value('accent', { accent: '#ffd0e0' }).split(' ')[0];
    assert.notEqual(pale, '#ffd0e0');
  });

  it('rejects inputs it does not know', () => {
    assert.throws(
      () => tokens(/** @type {any} */ ({ brand: '#fff' })),
      /unknown input "brand"/
    );
    assert.throws(() => tokens({ accent: 'violet' }), /hex colour/);
    assert.throws(
      () => tokens(/** @type {any} */ ({ radius: 'huge' })),
      /"radius" must be one of/
    );
    assert.throws(() => tokens({ scrim: '#cccccc' }), /scrim/);
  });

  it('meets every contrast pair for many brands', () => {
    const dir = mkdtempSync(join(tmpdir(), 'sprinkles-theme-'));
    try {
      const themes = [
        { accent: '#ff6b9d', highlight: '#00e5ff', neutral: 'warm' },
        {
          accent: '#0b7a4b',
          highlight: '#ffd400',
          neutral: 'cool',
          inverse: 'accent',
        },
        {
          accent: '#ffe600',
          highlight: '#ff5a00',
          inverse: 'accent',
          cards: 'raised',
        },
        {
          accent: '#101010',
          highlight: '#f59e0b',
          radius: 'none',
          density: 'roomy',
        },
        {
          accent: '#6e56cf',
          highlight: '#ffffff',
          neutral: 'cool',
          scrim: '#00060f',
        },
        Shellino,
      ];
      const args = ['scripts/check-tokens.mjs', 'lib/theme.css'];
      themes.forEach((inputs, i) => {
        const file = join(dir, `theme-${i}.css`);
        writeFileSync(file, renderSite(/** @type {any} */ (inputs)));
        args.push('--theme', file);
      });
      execFileSync(process.execPath, args, { stdio: 'pipe' });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
