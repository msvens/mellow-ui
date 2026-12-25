// @vitest-environment node
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { extractProps, type ComponentDoc } from './extract.ts';

const docs = extractProps(path.resolve(import.meta.dirname, '../..'));
const doc = (name: string) => docs.find((d) => d.name === name) as ComponentDoc;
const prop = (component: string, name: string) => doc(component).props.find((p) => p.name === name);

describe('the props reference', () => {
	it('has every exported component that has a props type', () => {
		expect(docs.map((d) => d.name)).toEqual(
			expect.arrayContaining(['Button', 'Popover', 'SearchPicker', 'Select', 'Table', 'Tabs'])
		);
		expect(docs.length).toBeGreaterThanOrEqual(24);
	});

	// The reference is only as good as the comments: a new prop needs one.
	it('has a description for every prop', () => {
		const missing = docs.flatMap((d) =>
			[d, ...d.related].flatMap((type) =>
				type.props.filter((p) => !p.description).map((p) => `${type.name}.${p.name} (${p.at})`)
			)
		);
		expect(missing).toEqual([]);
	});

	it('says what is required, bindable and the default', () => {
		expect(prop('Popover', 'label')).toMatchObject({ required: true, type: 'string' });
		expect(prop('Popover', 'open')).toMatchObject({ bindable: true, default: '`false`' });
		expect(prop('Button', 'variant')).toMatchObject({
			required: false,
			type: "'text' | 'outlined' | 'contained'",
			default: "`'contained'`"
		});
	});

	it('shows a type parameter as what it stands for', () => {
		expect(prop('Button', 'href')?.type).toBe('string');
	});

	it('joins the types of props that differ between variants', () => {
		expect(prop('Select', 'value')?.type).toBe('T[] | T | null');
		expect(prop('Select', 'multiple')?.type).toBe('boolean');
	});

	it('leaves out the HTML attributes a component passes on', () => {
		expect(prop('Button', 'onclick')).toBeUndefined();
		expect(doc('Button').description).toBe(
			'With `href` it is a link that looks like a button. Other attributes go to the element.'
		);
	});

	it("takes a prop's description from its type when it has none of its own", () => {
		expect(prop('Table', 'density')?.description).toMatch(/Row height/);
	});

	it('takes the default from an @default tag where the code would read badly', () => {
		expect(prop('Carousel', 'phoneCardSize')?.default).toMatch(/^120 for `flip`/);
	});

	it('documents the types a component takes', () => {
		const column = doc('Table').related.find((t) => t.name === 'TableColumn');
		expect(column?.props.find((p) => p.name === 'id')).toMatchObject({ required: true });
	});

	it('points at where each prop is declared', () => {
		expect(prop('Popover', 'label')?.at).toMatch(/^src\/lib\/components\/Popover\.svelte:\d+$/);
	});
});
