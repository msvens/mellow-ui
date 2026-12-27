import { resolve } from '$app/paths';

/** Every component's example page. The side menu and the overview are built from this list. */
export const pages = [
	{
		href: resolve('/components/badge'),
		name: 'Badge',
		use: 'A short label: a status, a count or a tag'
	},
	{
		href: resolve('/components/button'),
		name: 'Button',
		use: 'A button, or a link that looks like one'
	},
	{
		href: resolve('/components/card'),
		name: 'Card',
		use: "A box with the theme's corners and line"
	},
	{
		href: resolve('/components/carousel'),
		name: 'Carousel',
		use: 'A turning ring of cards, with anything on them'
	},
	{ href: resolve('/components/checkbox'), name: 'Checkbox', use: 'A box to tick' },
	{
		href: resolve('/components/collapsible'),
		name: 'Collapsible',
		use: 'A row that opens to show more'
	},
	{
		href: resolve('/components/confirm-dialog'),
		name: 'ConfirmDialog',
		use: 'A question before an action, or a form action'
	},
	{
		href: resolve('/components/date-picker'),
		name: 'DatePicker',
		use: 'A calendar for choosing a day or a month'
	},
	{ href: resolve('/components/dialog'), name: 'Dialog', use: 'A window on top of the page' },
	{
		href: resolve('/components/footer'),
		name: 'Footer',
		use: 'A row of links for the bottom of the page'
	},
	{
		href: resolve('/components/icon-button'),
		name: 'IconButton',
		use: 'A round icon button with a tooltip'
	},
	{ href: resolve('/components/link'), name: 'Link', use: "A text link in the theme's colours" },
	{
		href: resolve('/components/navbar'),
		name: 'Navbar',
		use: 'The site bar: brand, links, buttons and a phone menu'
	},
	{
		href: resolve('/components/notice'),
		name: 'Notice',
		use: 'A message in the page, or a loading or empty line'
	},
	{
		href: resolve('/components/photo-carousel'),
		name: 'PhotoCarousel',
		use: 'Photos on a turning ring'
	},
	{
		href: resolve('/components/photo-grid'),
		name: 'PhotoGrid',
		use: 'Thumbnails in a grid, loaded as you scroll'
	},
	{
		href: resolve('/components/popover'),
		name: 'Popover',
		use: 'A panel at a button or at any element'
	},
	{ href: resolve('/components/radio-group'), name: 'RadioGroup', use: 'One choice out of a few' },
	{
		href: resolve('/components/search-picker'),
		name: 'SearchPicker',
		use: 'Search on Enter, then pick from the results'
	},
	{
		href: resolve('/components/segmented-control'),
		name: 'SegmentedControl',
		use: 'One choice of a few, all in view'
	},
	{
		href: resolve('/components/select'),
		name: 'Select',
		use: 'A dropdown, with search or several choices'
	},
	{
		href: resolve('/components/slider'),
		name: 'Slider',
		use: 'A number in a range, by dragging'
	},
	{
		href: resolve('/components/table'),
		name: 'Table',
		use: 'Rows and columns, with sorting, paging and clickable rows'
	},
	{
		href: resolve('/components/tabs'),
		name: 'Tabs',
		use: 'A strip of tabs, as buttons or links'
	},
	{
		href: resolve('/components/text-field'),
		name: 'TextField',
		use: 'Text, numbers, search and longer texts'
	},
	{ href: resolve('/components/toaster'), name: 'Toaster', use: 'Short messages in the corner' },
	{ href: resolve('/components/toggle'), name: 'Toggle', use: 'An on/off switch' },
	{ href: resolve('/components/tooltip'), name: 'Tooltip', use: 'The bubble on its own' }
];
