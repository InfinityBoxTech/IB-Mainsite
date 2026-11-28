// Content for the dishwashing-as-a-service pages (service, city, FAQ, cost).
// Source: "InfinityBox website copy" (Hardik, 13 Nov 2026), with Shashwat's rules:
// no process details, SLAs, prices, client names or facility addresses; head office only.

export const SITE_URL = 'https://getinfinitybox.com';
export const CONTACT_EMAIL = 'admin@getinfinitybox.com';

export const HEAD_OFFICE = {
	streetAddress:
		'2010, 1st Building, 3rd Floor, Hustlehub Tech Park, PWD Quarters, 1st Sector, HSR Layout',
	addressLocality: 'Bengaluru',
	addressRegion: 'Karnataka',
	postalCode: '560102',
	addressCountry: 'IN',
};

export const CITY_NAMES = ['Bengaluru', 'Hyderabad', 'Mumbai', 'Delhi NCR', 'Chennai', 'Pune'];

export type Service = {
	slug: string;
	name: string;
	shortName: string;
	title: string;
	description: string;
	h1: string;
	intro: string[];
	listHeading: string;
	points: string[];
	proof?: string;
};

export const services: Service[] = [
	{
		slug: 'plate-and-cutlery-washing',
		name: 'Plate and cutlery washing',
		shortName: 'Plates and cutlery',
		title: 'Plate and Cutlery Washing Service',
		description:
			'Outsourced plate and cutlery washing for corporate cafeterias, tech parks and hospitals. Onsite in six cities; offsite in Bengaluru, Hyderabad, Mumbai and Delhi NCR.',
		h1: 'Plate and cutlery washing',
		intro: [
			'InfinityBox washes plates and cutlery for corporate cafeterias, tech parks, hospitals and campuses, as part of our dishwashing as a service.',
			'Our team washes at your site (onsite), or we collect used items, wash them at our own facilities and bring them back clean (offsite).',
		],
		listHeading: 'Why companies choose us',
		points: [
			'One accountable partner runs your dishwashing, so you don’t manage a washing team',
			'One partner for dishwashing across all your locations',
			'Up to 30% water and energy saving',
			'4 lakh+ items a day across six cities',
		],
		proof:
			'For one large tech client with 13 locations and 25,000+ employees, we wash 14,000 plates and 50,000 glasses a day.',
	},
	{
		slug: 'glassware-washing',
		name: 'Glassware washing',
		shortName: 'Glassware',
		title: 'Glassware Washing Service',
		description:
			'Outsourced glassware washing for corporate cafeterias, campuses and large events. Onsite in six cities; offsite in Bengaluru, Hyderabad, Mumbai and Delhi NCR.',
		h1: 'Glassware washing',
		intro: [
			'InfinityBox washes glasses and glassware for corporate cafeterias, campuses and large events, as part of our dishwashing as a service.',
			'We wash onsite at your site, or offsite at our own facilities, and bring everything back clean.',
		],
		listHeading: 'Why companies choose us',
		points: [
			'One accountable partner runs your glass washing, so you don’t manage a washing team',
			'One partner for daily cafeterias and high-volume events',
			'Up to 30% water and energy saving',
		],
		proof: 'For one large tech client, we wash 50,000 glasses a day.',
	},
	{
		slug: 'crate-washing',
		name: 'Crate and Cambro washing',
		shortName: 'Crates and Cambros',
		title: 'Crate and Cambro Washing Service',
		description:
			'Crate and Cambro washing for corporate catering companies. Over 4,000 Cambros cleaned a day across our facilities.',
		h1: 'Crate and Cambro washing',
		intro: [
			'Corporate caterers move food in crates and Cambros every day, and each one has to come back clean.',
			'InfinityBox washes Cambros and crates for major corporate catering partners.',
		],
		listHeading: 'At a glance',
		points: [
			'What we wash: Cambros and food crates',
			'Who it is for: corporate catering companies',
			'Capacity: over 4,000 Cambros cleaned a day across our facilities',
			'Quality: Cambros are washed, sanitised and quality-checked before they go back',
		],
	},
	{
		slug: 'bottle-washing-and-palletization',
		name: 'Bottle washing and palletization',
		shortName: 'Bottles',
		title: 'Bottle Washing and Palletization Service',
		description:
			'Bottle washing and palletization for breweries and beverage companies. Up to 7 lakh bottles a day, with breakage and hygiene checks.',
		h1: 'Bottle washing and palletization',
		intro: [
			'InfinityBox washes and palletizes bottles of all sizes, mainly beer bottles, for breweries and beverage companies.',
		],
		listHeading: 'At a glance',
		points: [
			'Capacity: up to 7 lakh bottles a day',
			'Quality: breakage and hygiene checks, through segregation and machine washing',
			'Result: brewery production lines run full shifts with no manual feeding',
		],
	},
];

export type City = {
	slug: string;
	name: string;
	searchName: string;
	offsite: boolean;
	proof?: string;
};

export const cities: City[] = [
	{
		slug: 'bangalore',
		name: 'Bengaluru',
		searchName: 'Bangalore (Bengaluru)',
		offsite: true,
		proof:
			'An enterprise cafeteria client in Bengaluru recorded a 30% reduction in dishwashing costs, 900,000 litres of water saved a year and 41,000 kg less waste after moving to InfinityBox.',
	},
	{ slug: 'hyderabad', name: 'Hyderabad', searchName: 'Hyderabad', offsite: true },
	{ slug: 'mumbai', name: 'Mumbai', searchName: 'Mumbai', offsite: true },
	{ slug: 'ncr', name: 'Delhi NCR', searchName: 'Delhi NCR', offsite: true },
	{ slug: 'chennai', name: 'Chennai', searchName: 'Chennai', offsite: false },
	{ slug: 'pune', name: 'Pune', searchName: 'Pune', offsite: false },
];

export const OFFSITE_CITIES = cities.filter((c) => c.offsite).map((c) => c.name);

export const listJoin = (items: string[]) =>
	items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

export const faqs: { q: string; a: string }[] = [
	{
		q: 'What is dishwashing as a service?',
		a: 'InfinityBox runs your dishwashing for you. Our team washes at your site (onsite), or we collect used plates, cutlery and glasses, wash them at our own facilities and bring them back clean (offsite). It is also called outsourced dishwashing or commercial warewashing, and offsite washing is also known as centralised dishwashing.',
	},
	{
		q: 'How is your service different from washing in-house with a dishwashing machine?',
		a: 'With in-house washing, you buy and maintain the machines, hire and manage a washing team, and pay for the water and power of every wash cycle. With dishwashing as a service, InfinityBox runs the whole operation, onsite at your site or offsite at our own facilities. You deal with one partner, with up to 30% water and energy saving.',
	},
	{
		q: 'Do you provide the inventory, or do you use our existing inventory?',
		a: 'Both work. We can wash your existing plates, cutlery and glassware and top up the inventory to meet daily consumption. We can also provide brand new inventory in the make, model and colour you prefer.',
	},
	{
		q: 'Which items do you wash? Do you handle all types of materials?',
		a: 'We wash plates, cutlery, glassware, crates and Cambros, and bottles of all sizes. We handle all common materials, including steel, food-grade PP and PC, melamine, ceramic and glass.',
	},
	{
		q: 'How do you collect soiled items from our site?',
		a: 'For offsite washing, our team collects used items from your site, washes them at our own facility and brings them back clean. For onsite washing, our team works in your kitchen, so nothing leaves your site.',
	},
	{
		q: 'Where is onsite and offsite dishwashing available?',
		a: 'Onsite dishwashing is available in all six cities we serve: Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune. Offsite dishwashing, at our own washing facilities, is available in Bengaluru, Hyderabad, Mumbai and Delhi NCR.',
	},
	{
		q: 'How do you avoid smells and hygiene issues while soiled items wait at our site?',
		a: 'Soiled items are held in closed crates at your site until pickup, so they stay contained and secure. Storage arrangements are agreed with each site during onboarding.',
	},
	{
		q: 'How do you make sure our items are not mixed up with other clients?',
		a: 'Each client’s items, crates and schedules are kept separate, and inventory handling is agreed with you during onboarding.',
	},
	{
		q: 'Do you work with catering companies or directly with companies?',
		a: 'Both. We work directly with companies and campuses, and with the catering partners who run their cafeterias.',
	},
	{
		q: 'Can we use your sustainability report for our ESG reporting?',
		a: 'Yes. Clients can use our sustainability report for their ESG reporting. The numbers come from our internal calculations, using methods certified by EMC.',
	},
];
