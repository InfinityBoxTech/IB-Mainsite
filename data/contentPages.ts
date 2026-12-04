import type { ContentPageData } from '@/components/seo/ContentPage';

// Copy approved by Shashwat on 3 Dec 2026 (written by Hardik).
// Only approved facts: no prices, SLAs, process details, client names or facility addresses.

const PUBLISHED = '2026-12-04';

const ONSITE_CITIES = 'Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune';
const OFFSITE_CITIES = 'Bengaluru, Hyderabad, Mumbai and Delhi NCR';
const TUV = 'Our hygiene tests are certified by TÜV, including anti-microbial, migration and water testing, among others.';
const QC = 'Every item goes through a dedicated quality check before it goes back to the kitchen.';

export const audiencePages: ContentPageData[] = [
	{
		kind: 'audience',
		path: '/who-we-serve/new-cafeterias',
		breadcrumbName: 'New cafeterias',
		titleTag: 'Commercial dishwashing for new cafeterias | InfinityBox',
		description:
			'Opening a new office cafeteria? InfinityBox runs commercial dishwashing as a service, onsite in your kitchen or offsite at our own facilities.',
		h1: 'Dishwashing for your new cafeteria, handled from day one',
		answer:
			'InfinityBox provides commercial dishwashing as a service for new corporate cafeterias. Our team runs dishwashing in your kitchen, or we collect used plates, cutlery and glassware, wash them at our own facilities and bring them back clean.',
		image: 'clean-plates-stack',
		published: PUBLISHED,
		blocks: [
			{
				heading: 'Plan dishwashing before the first lunch',
				paragraphs: [
					'A new cafeteria needs a menu, a food vendor and seating, so dishwashing is often planned last. Yet it decides how much kitchen space goes to washing, how many people you hire and train, and how much water and power you use. With InfinityBox, it is one decision, made once.',
					'You can start with one site and add more as you open them.',
				],
			},
			{
				heading: 'Two ways to run it',
				bullets: [
					`Onsite: our team runs dishwashing in your kitchen. Available in ${ONSITE_CITIES}.`,
					`Offsite: we collect used items, wash them at our own facilities and bring them back clean. Available in ${OFFSITE_CITIES}.`,
				],
			},
			{
				heading: 'Hygiene from the first service',
				bullets: [QC, 'Water and swab samples are tested regularly by independent labs.', TUV],
			},
			{
				heading: 'What it has done for others',
				paragraphs: [
					'One enterprise campus in Bengaluru got 30% lower dishwashing cost, and saved 9 lakh litres of water and 41,000 kg of waste in a year.',
				],
			},
		],
		faqs: [
			{ q: 'Which items do you wash?', a: 'Plates and cutlery, glassware, and crates and Cambros.' },
			{
				q: 'Does this cover our FSSAI compliance?',
				a: 'We support your hygiene requirements. You stay responsible for your own FSSAI compliance.',
			},
			{ q: 'How big is InfinityBox?', a: 'We started in 2019, and we wash 4 lakh+ items a day.' },
		],
		cta: 'Opening a new cafeteria? Talk to us before your first lunch service.',
		links: [
			{ name: 'Dishwashing as a service', href: '/what-we-do/hygiene-solutions' },
			{ name: 'Hygiene', href: '/hygiene' },
			{ name: 'Plate and cutlery washing', href: '/plate-and-cutlery-washing' },
			{ name: 'Contact', href: '/contact' },
		],
	},
	{
		kind: 'audience',
		path: '/who-we-serve/growing-offices',
		breadcrumbName: 'Fast-growing offices',
		titleTag: 'Commercial dishwashing for growing offices | InfinityBox',
		description:
			'More people at lunch means more plates to wash. InfinityBox runs commercial dishwashing as a service that grows with your office, onsite or offsite.',
		h1: 'Dishwashing that keeps up as your office grows',
		answer:
			'InfinityBox provides commercial dishwashing as a service for growing offices. As more people eat in your cafeteria, we wash more plates, cutlery and glassware, in your kitchen or at our own facilities.',
		image: 'plate-racks-clean',
		published: PUBLISHED,
		blocks: [
			{
				heading: 'When headcount grows faster than the kitchen',
				paragraphs: [
					'Every new team adds plates, cups and cutlery to the lunch rush. An in-house dish area then needs more people, more machines, more water and more space. Often it needs all of them at once.',
				],
			},
			{
				heading: 'How we help',
				bullets: [
					'No dish team to hire and manage: our team runs dishwashing for you, onsite or offsite.',
					'Room to grow: with offsite, used items leave your site and come back clean, so washing takes less of your kitchen.',
					'Start with one site: you can begin with a single site and expand to your other offices later.',
					`One partner in many cities: onsite in six cities, and offsite in ${OFFSITE_CITIES}.`,
					'Hygiene you can check: every item goes through a dedicated quality check, and water and swab samples are tested regularly by independent labs.',
				],
			},
			{
				heading: 'What it has done for others',
				paragraphs: [
					'A multi-site enterprise with 13 locations and 25,000+ employees got 15% lower dishwashing cost. It saves 15 lakh litres of water a year, and we wash 14,000 plates and 50,000 glasses for it every day.',
				],
			},
		],
		faqs: [
			{
				q: 'Is this the same as kitchen stewarding?',
				a: 'No. Kitchen stewarding usually means hiring people to wash in your kitchen. With dishwashing as a service, InfinityBox runs the whole job, onsite or offsite, with a quality check on every item.',
			},
			{
				q: 'Can you serve more than one of our offices?',
				a: 'Yes. We run dishwashing onsite in six cities, and offsite in four of them.',
			},
			{
				q: 'Can we see what we save?',
				a: 'Yes. You get a sustainability report with the water and energy saved, and you can use it for ESG reporting.',
			},
		],
		cta: 'Growing fast? Talk to us about your next floor, campus or city.',
		links: [
			{ name: 'Dishwashing as a service', href: '/what-we-do/hygiene-solutions' },
			{ name: 'Onsite dishwashing', href: '/onsite-dishwashing' },
			{ name: 'Offsite dishwashing', href: '/offsite-dishwashing' },
			{ name: 'Case studies', href: '/insights/case-studies' },
			{ name: 'Contact', href: '/contact' },
		],
	},
	{
		kind: 'audience',
		path: '/who-we-serve/moving-off-disposables',
		breadcrumbName: 'Cafeterias moving off disposables',
		titleTag: 'Moving off disposables? Commercial dishwashing | InfinityBox',
		description:
			'Moving your cafeteria off disposables? InfinityBox provides commercial dishwashing as a service, with savings you can use in ESG reporting.',
		h1: 'Move off disposables, without the dishwashing headache',
		answer:
			'InfinityBox helps cafeterias move from disposable plates, cups and cutlery to reusable ones by taking over the dishwashing, onsite in your kitchen or offsite at our own facilities.',
		image: 'tray-finish',
		published: PUBLISHED,
		blocks: [
			{
				heading: 'The question that stalls the switch',
				paragraphs: [
					'Many companies want to stop using disposables in their cafeterias. The plan often stalls on one question: who will wash every reusable plate, cup and fork, every day, to a standard everyone trusts?',
				],
			},
			{
				heading: 'How we make the switch work',
				bullets: ['We wash plates and cutlery, glassware, and crates and Cambros, every day.', QC, TUV],
			},
			{
				heading: 'Numbers you can report',
				bullets: [
					'Up to 30% water and energy saving.',
					'One enterprise campus in Bengaluru saved 9 lakh litres of water and 41,000 kg of waste in a year.',
					'Our sustainability report gives you numbers for ESG reporting. They come from our own calculations, and the methods are certified by EMC.',
				],
			},
		],
		faqs: [
			{
				q: 'What does the sustainability report show?',
				a: 'The water and energy saved by moving your dishwashing to InfinityBox. You can use it in your ESG reporting.',
			},
			{
				q: 'Which cities do you serve?',
				a: `Onsite in ${ONSITE_CITIES}. Offsite in ${OFFSITE_CITIES}.`,
			},
		],
		cta: 'Planning the switch? Talk to us.',
		links: [
			{ name: 'Sustainability', href: '/sustainability' },
			{ name: 'Hygiene', href: '/hygiene' },
			{ name: 'Plate and cutlery washing', href: '/plate-and-cutlery-washing' },
			{ name: 'Glassware washing', href: '/glassware-washing' },
			{ name: 'Contact', href: '/contact' },
		],
	},
];

export const blogPages: ContentPageData[] = [
	{
		kind: 'blog',
		path: '/insights/tax-free-meal-limit-200-cost-per-plate',
		breadcrumbName: 'The tax-free meal limit is now ₹200',
		titleTag: "₹200 tax-free meal limit and your canteen's cost per plate",
		description:
			'The tax-free limit on employer meals rose from ₹50 to ₹200 on 1 April 2026. Here is how a canteen can show what each plate really costs.',
		h1: 'The tax-free meal limit is now ₹200. Can your canteen show its cost per plate?',
		answer:
			'Since 1 April 2026, a meal an employer provides is tax-free up to ₹200, up from ₹50. Canteen meals and meal cards get the same limit, so tax alone no longer decides between them. The canteen that can show its full cost per plate will win the budget argument.',
		image: 'clean-plates-stack-2',
		published: PUBLISHED,
		blocks: [
			{
				heading: 'What changed',
				paragraphs: [
					'Rule 15(5)(a) of the Income-tax Rules, 2026 replaced the old rule on 1 April 2026. It raised the tax-free value of a meal from ₹50 to ₹200, the first change to this limit in 25 years. The limit covers food served at the workplace during working hours, and non-transferable meal vouchers and prepaid meal cards. It now applies under both the old and the new tax regime.',
				],
			},
			{
				heading: 'The question finance will ask',
				paragraphs: [
					'Most coverage of the change is about meal cards. For a facility or admin head, the real test comes at the next budget meeting. Finance may ask: if a card is now tax-free up to ₹200 a meal, why run a canteen at all?',
					'A canteen can answer only if its owner knows what one plate really costs. That means the cost after the wash, the water and the gas, not just the food bill.',
				],
			},
			{
				heading: 'What goes into the cost of one plate',
				paragraphs: ['Add up one month of these costs, then divide by the number of plates served that month:'],
				steps: [
					"Food: the caterer's bill, or your own raw material and cooking cost.",
					'Dishwashing: the people, machines and space it takes.',
					'Water for the kitchen and the dish area.',
					'Gas and power for cooking and washing.',
					'Disposables, if you still use them.',
				],
				after: [
					'Most sites know the first number well. The other four often sit inside facilities, utilities and maintenance bills, where nobody sees them per plate.',
				],
			},
			{
				heading: 'Bring down the cost around the plate',
				paragraphs: [
					'Food prices are hard to negotiate. The costs around the plate are not, and this is where InfinityBox works with each client, as a partner.',
				],
				bullets: [
					'Dishwashing as a service: our team runs dishwashing in your kitchen, or we wash at our own facilities and bring items back clean.',
					'Results: one enterprise campus in Bengaluru got 30% lower dishwashing cost, and saved 9 lakh litres of water and 41,000 kg of waste in a year.',
					'Utilities: up to 30% water and energy saving.',
				],
			},
		],
		cta: 'Preparing for that budget meeting? Talk to us about the dishwashing and utility part of your cost per plate.',
		links: [
			{ name: 'In-house vs outsourced dishwashing costs', href: '/in-house-vs-outsourced-dishwashing' },
			{ name: 'Dishwashing as a service', href: '/what-we-do/hygiene-solutions' },
			{ name: 'Case studies', href: '/insights/case-studies' },
		],
		sources: [
			{
				name: 'Taxmann: meal benefit under the Income-tax Rules 2026',
				href: 'https://www.taxmann.com/post/blog/opinion-meal-voucher-tax-benefit-under-new-tax-regime',
			},
			{
				name: 'Business Today: meal vouchers and prepaid cards, ₹200 a meal',
				href: 'https://www.businesstoday.in/personal-finance/tax/story/food-card-reporting-in-itr-what-salaried-employees-need-to-know-for-fy27-528062-2026-04-29',
			},
		],
	},
	{
		kind: 'blog',
		path: '/insights/pune-water-cut-canteen-dishwashing',
		breadcrumbName: "Pune's Thursday water cut and your canteen",
		titleTag: 'Pune water cut: how much water does canteen dishwashing use?',
		description:
			'Pune shuts tap water every Thursday to save its dam stock. Here is how office and hospital kitchens can measure and cut dishwashing water.',
		h1: "Pune's Thursday water cut: does your kitchen know how much water dishwashing uses?",
		answer:
			'Since 15 October 2026, the Pune Municipal Corporation (PMC) has shut tap water across the city every Thursday. No canteen gets to skip lunch, so every kitchen now needs two numbers: how much water it has left on a no-water day, and how much its dishwashing takes.',
		image: 'plates-lift',
		published: PUBLISHED,
		blocks: [
			{
				heading: 'What Pune decided',
				bullets: [
					'PMC stops supply every Thursday to cut use by at least 10%, so the dam stock lasts until 31 August 2027.',
					'The Khadakwasla dam chain held 26.22 TMC on 12 October, less than in earlier years.',
					'PMC asked commercial establishments to save water and avoid waste.',
					'The cut paused for two Thursdays over Diwali and started again on 19 November.',
					'On 19 November, storage stood at 23.34 TMC against 28.34 TMC a year earlier. The mayor said a 20% cut may become necessary, but no decision had been taken.',
				],
			},
			{
				heading: 'The number most kitchens do not have',
				paragraphs: [
					'Dishwashing runs all day in a canteen kitchen. Yet at most sites, nobody knows how much water it uses, because the dish area has no meter of its own.',
					'The bill does not help either. In many commercial buildings, water sits inside the maintenance charges, so there is no price per litre to look at. A resource that is running short is priced as if it were not.',
				],
			},
			{
				heading: 'Three steps for a no-water day',
				steps: [
					'Measure: put a water meter on the dishwashing area, and read it every day for two weeks.',
					"Plan: check that your stored water covers Thursday's cooking and washing.",
					'Cut: reduce the water each wash uses on every day, not only on Thursdays.',
				],
			},
			{
				heading: 'How InfinityBox helps',
				paragraphs: ['InfinityBox provides dishwashing as a service. In Pune, our team runs dishwashing in your kitchen.'],
				bullets: [
					'Up to 30% water and energy saving.',
					'One enterprise campus in Bengaluru saved 9 lakh litres of water in a year. A multi-site enterprise saves 15 lakh litres a year.',
				],
			},
		],
		cta: 'Running a kitchen in Pune, or anywhere water is short? Ask us for a water-saving plan.',
		links: [
			{ name: 'Dishwashing in Pune', href: '/dishwashing/pune' },
			{ name: 'Plate and cutlery washing', href: '/plate-and-cutlery-washing' },
			{ name: 'Sustainability', href: '/sustainability' },
		],
		sources: [
			{
				name: 'Free Press Journal, 13 Oct 2026: Thursday shutdown',
				href: 'https://www.freepressjournal.in/pune/pune-pmc-announces-thursday-water-shutdown-to-stretch-stocks-till-august-2027',
			},
			{
				name: 'Free Press Journal, 17 Nov 2026: cuts resume on 19 November',
				href: 'https://www.freepressjournal.in/pune/pune-pmc-to-resume-weekly-thursday-water-cuts-across-city-from-november-19',
			},
			{
				name: "Free Press Journal, 19 Nov 2026: storage and the mayor's warning",
				href: 'https://www.freepressjournal.in/pune/pune-may-face-water-cuts-2-3-days-a-week-says-mayor-manjusha-nagpure',
			},
		],
	},
	{
		kind: 'blog',
		path: '/insights/food-prices-canteen-costs-around-the-plate',
		breadcrumbName: 'Food prices are up',
		titleTag: "Food prices are up: cut your canteen's costs around the plate",
		description:
			'Food inflation reached 8.94% in October 2026. A canteen cannot negotiate the food bill, but it can cut the cost of the wash, water, power and gas.',
		h1: 'Food prices are up. Control the costs around the plate.',
		answer:
			'In October 2026, food in India cost 8.94% more than a year earlier, and prices at restaurants and hotels rose 10.06%. A canteen cannot negotiate its food bill down. It can control the costs around the plate: the wash, the water, the power and the gas.',
		image: 'lids-wide-clean',
		published: PUBLISHED,
		blocks: [
			{
				heading: 'What the numbers say',
				paragraphs: ['Official data from the Ministry of Statistics shows prices rising faster each month:'],
				bullets: [
					'Food (Consumer Food Price Index): 7.74% in September, 8.94% in October.',
					'Restaurants and accommodation services: 9.36% in September, 10.06% in October.',
					'All items: 5.54% in September, 6.09% in October.',
				],
				after: ['The November figures come out on 14 December 2026.'],
			},
			{
				heading: 'The Monday morning canteen sheet',
				paragraphs: [
					"Picture the admin head on a Monday morning with the monthly canteen sheet open. Food cost is up, and the year's budget was set before the rise. The caterer has asked for a rate review, and the food line is the one nobody on your side can negotiate down.",
				],
			},
			{
				heading: 'The costs you can control',
				paragraphs: ['The food bill follows the market. The costs around the plate follow how your kitchen runs:'],
				bullets: [
					'The wash: the people, machines and space dishwashing takes.',
					'Water for the kitchen and the dish area.',
					'Power and gas for cooking and washing.',
				],
				after: ['Cutting these leaves the menu alone, and it gives the budget more room when food prices move.'],
			},
			{
				heading: 'How a large company can cut cafeteria cost and water use',
				steps: [
					'Measure the costs around the plate every month, not just the food bill.',
					'Move dishwashing to a specialist service, onsite in your kitchen or offsite.',
					'Track water and energy use in the dish area, and report the savings.',
				],
			},
			{
				heading: 'Results from InfinityBox clients',
				bullets: [
					'One enterprise campus in Bengaluru: 30% lower dishwashing cost.',
					'A multi-site enterprise with 13 locations and 25,000+ employees: 15% lower dishwashing cost, and 15 lakh litres of water saved a year.',
					'Up to 30% water and energy saving.',
				],
				after: [
					'InfinityBox brings down the cost of the wash, and keeps working with each client on the utility cost at the site. We work as a partner, so there is more room in the budget when food prices move.',
				],
			},
		],
		cta: 'When food prices move, start with the costs you control.',
		links: [
			{ name: 'In-house vs outsourced dishwashing costs', href: '/in-house-vs-outsourced-dishwashing' },
			{ name: 'Case studies', href: '/insights/case-studies' },
			{ name: 'Sustainability', href: '/sustainability' },
		],
		sources: [
			{
				name: 'MoSPI: CPI press release for October 2026',
				href: 'https://www.mospi.gov.in/uploads/latestreleasesfiles/1794480048335-Press%20Release%20of%20CPI%20for%20October%202026%20.pdf',
			},
			{
				name: 'Deccan Herald: September 2026 inflation',
				href: 'https://www.deccanherald.com/business/food-fuel-push-retail-inflation-to-23-month-high-of-554-4180302',
			},
		],
	},
];

export const contentPages = [...audiencePages, ...blogPages];

export function getContentPage(path: string) {
	const page = contentPages.find((p) => p.path === path);
	if (!page) throw new Error(`No content page for ${path}`);
	return page;
}
