/**
 * Stops iPhones and iPads from zooming in when a field with text under 16px gets focus. Call it once
 * in the browser, e.g. in the root layout's `onMount`.
 *
 * It sets `maximum-scale=1` on the viewport. iOS ignores that for pinch-zoom, so people can still
 * zoom. Android doesn't, so nothing is changed there.
 */
export function preventFieldZoom() {
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        // iPadOS says it is a Mac, but no Mac has a touch screen.
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const viewport = document.querySelector('meta[name="viewport"]');
    if (!ios || !viewport || viewport.content.includes('maximum-scale'))
        return;
    viewport.content += ', maximum-scale=1';
}
