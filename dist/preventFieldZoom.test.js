import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { preventFieldZoom } from './preventFieldZoom.js';
const viewport = () => document.querySelector('meta[name="viewport"]');
function stubDevice(userAgent, platform = '', maxTouchPoints = 0) {
    vi.stubGlobal('navigator', { userAgent, platform, maxTouchPoints });
}
beforeEach(() => {
    document.head.innerHTML = '<meta name="viewport" content="width=device-width" />';
});
afterEach(() => vi.unstubAllGlobals());
it.each([
    ['an iPhone', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)', 'iPhone', 5],
    ['an iPad that says it is a Mac', 'Mozilla/5.0 (Macintosh)', 'MacIntel', 5]
])('limits the scale on %s, once', (_, userAgent, platform, touch) => {
    stubDevice(userAgent, platform, touch);
    preventFieldZoom();
    preventFieldZoom();
    expect(viewport().content).toBe('width=device-width, maximum-scale=1');
});
it.each([
    ['Android', 'Mozilla/5.0 (Linux; Android 16)', 'Linux armv8l', 5],
    ['a Mac', 'Mozilla/5.0 (Macintosh)', 'MacIntel', 0]
])('changes nothing on %s', (_, userAgent, platform, touch) => {
    stubDevice(userAgent, platform, touch);
    preventFieldZoom();
    expect(viewport().content).toBe('width=device-width');
});
