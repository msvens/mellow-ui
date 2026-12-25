import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
const dir = path.join(import.meta.dirname);
const read = (file) => readFileSync(path.join(dir, file), 'utf8');
/** The `--ui-*` names a file sets. */
const declared = (css) => new Set([...css.matchAll(/^\s*(--ui-[\w-]+)\s*:/gm)].map((m) => m[1]));
const base = read('theme.css');
const known = declared(base);
/** From the first dark block on. */
const dark = (css) => css.slice(css.indexOf(':root.dark'));
const baseDark = declared(dark(base));
const themes = readdirSync(path.join(dir, 'themes')).filter((file) => file.endsWith('.css'));
describe('themes', () => {
    it('are all there', () => {
        expect(themes.sort()).toEqual(['brutal.css', 'crisp.css', 'soft.css']);
    });
    it.each(themes)('%s sets only variables that theme.css declares', (file) => {
        const unknown = [...declared(read(`themes/${file}`))].filter((name) => !known.has(name));
        expect(unknown).toEqual([]);
    });
    // Otherwise the theme's light value would win over the default's dark one in part of a page.
    it.each(themes)('%s sets in dark mode what it changes that has a dark default', (file) => {
        const css = read(`themes/${file}`);
        const own = declared(dark(css));
        const changed = [...declared(css.slice(0, css.indexOf(':root.dark')))];
        expect(changed.filter((name) => baseDark.has(name) && !own.has(name))).toEqual([]);
    });
    it.each(themes)('%s applies to the page and to part of it, light and dark', (file) => {
        const css = read(`themes/${file}`);
        const name = file.replace('.css', '');
        for (const selector of [
            `:root:where([data-ui-theme='${name}'])`,
            `:where([data-ui-theme='${name}'])`,
            `:root.dark:where([data-ui-theme='${name}'])`,
            `:where(.dark [data-ui-theme='${name}'])`
        ]) {
            expect(css).toContain(selector);
        }
    });
});
