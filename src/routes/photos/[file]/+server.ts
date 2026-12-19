import { error } from '@sveltejs/kit';
import { PHOTO_COUNT } from '../photos.js';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	Array.from({ length: PHOTO_COUNT }, (_, i) => ({ file: `${i + 1}.svg` }));

/** A numbered landscape, some wide and some tall, so that cropping shows. */
export const GET: RequestHandler = ({ params }) => {
	const n = Number(params.file.replace(/\.svg$/, ''));
	if (!Number.isInteger(n) || n < 1 || n > PHOTO_COUNT) error(404);

	const [width, height] = n % 3 === 0 ? [400, 600] : [600, 400];
	const hue = (n * 47) % 360;
	const hill = (y: number, lightness: number) => {
		const top = height * y;
		const wave = 40 + ((n * 13) % 50);
		return `<path fill="hsl(${hue + 30} 45% ${lightness}%)" d="M0 ${top} Q${width / 4} ${top - wave} ${width / 2} ${top} T${width} ${top} V${height} H0Z"/>`;
	};
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="hsl(${hue} 60% 45%)"/><stop offset="1" stop-color="hsl(${hue + 50} 80% 78%)"/></linearGradient>
<rect width="100%" height="100%" fill="url(#sky)"/>
<circle cx="${width * (0.3 + (n % 5) * 0.1)}" cy="${height * 0.35}" r="38" fill="#fff" opacity=".75"/>
${hill(0.62, 40)}${hill(0.74, 30)}${hill(0.86, 20)}
<text x="50%" y="55%" text-anchor="middle" font-family="sans-serif" font-size="72" fill="#fff" opacity=".9">${n}</text>
</svg>`;
	return new Response(svg, { headers: { 'content-type': 'image/svg+xml' } });
};
