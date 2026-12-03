import type { JobDetail } from '@/components/careers/types';

// Open roles shown on /about-us/careers. Edit this file to open or close a role.
// Applications go to hiring@getinfinitybox.com / sunita@getinfinitybox.com.

type Role = {
	slug: string;
	title: string;
	department: string;
	location: string;
	level: JobDetail['experience_level'];
	categories: string[];
	featured?: boolean;
	overview: string;
	paragraphs?: string[];
	responsibilities: string[];
	requirements: string[];
	preferred?: string[];
};

const PUBLISHED = '2026-12-03T00:00:00+05:30';

const NOT_CORPORATE =
	'This is not a 9-to-6 role with fixed processes and someone else deciding priorities. Our sites run every day, problems do not wait, and you are judged on what you close, not what you escalate. We want people who will stay and build with us for years.';

const roles: Role[] = [
	// ── Kitchenwright ─────────────────────────────────────────────
	{
		slug: 'technical-lead-kitchen-design',
		title: 'Technical Lead, Kitchen Design',
		department: 'Kitchenwright',
		location: 'Bengaluru, travel pan-India',
		level: 'senior',
		categories: ['Kitchenwright', 'Design'],
		featured: true,
		overview:
			'Kitchenwright by InfinityBox designs, builds, equips and maintains commercial kitchens: corporate cafeterias, central production units, cloud kitchens, hotels and institutions. You will own design: turning a menu, a meal count and a site into a kitchen that works on day one and that clients want to show off. We want original, efficient layouts, not copies of the last project.',
		paragraphs: [
			'What success looks like in year one: at least four kitchens designed and delivered end to end with no costly rework after handover; your concepts and 3D views are a reason clients sign; and a written Kitchenwright design standard (modules, checklists, BOQ template) that a junior designer can use.',
			'You would be building the design function, not joining one. ' + NOT_CORPORATE,
			'Hiring process: HR screen, portfolio review, a 72-hour design assignment on a real brief (layout, equipment list and short rationale), and a final round with the founder.',
		],
		responsibilities: [
			'Turn a brief into a concept: menu to capacity to zoning to flow (raw, cooked, served, wash) to layout, with the numbers behind every decision',
			'Produce buildable drawings: equipment layouts, sections and elevations, and fabrication drawings for stainless steel items',
			'Coordinate MEP: power, gas, water, drainage, exhaust and make-up air, grease traps',
			'Build 3D models and walkthroughs that let clients see the kitchen before it is built',
			'Write equipment specs and the BOQ with procurement, choosing the right make and model for the duty',
			'Design in FSSAI hygiene zoning, fire and gas safety norms and client facility standards from the first sketch',
			'Be the technical authority on site: check fabrication against drawings, clear MEP clashes, sign off before handover',
		],
		requirements: [
			'7+ years designing commercial or institutional kitchens at a kitchen consultancy, equipment manufacturer or dealer, hotel projects team or design-build firm',
			'At least three projects you led from brief to handover, with drawings you can walk us through',
			'Strong AutoCAD, plus SketchUp, Revit or similar for 3D',
			'Working knowledge of kitchen MEP: exhaust sizing, gas lines, drainage slopes, power loads',
			'Comfortable on site and with travel and long days during installs',
		],
		preferred: [
			'High-volume kitchens (1,000+ meals a shift) or central production units',
			'Dishwash and warewashing area design',
			'Knowledge of major equipment brands and their service networks in India',
		],
	},
	{
		slug: 'senior-project-manager-kitchenwright',
		title: 'Senior Project Manager',
		department: 'Kitchenwright',
		location: 'Pan-India (on-site / hybrid)',
		level: 'senior',
		categories: ['Kitchenwright', 'Projects'],
		overview:
			'Construction projects are won or lost on schedule, budget and site discipline. You will run Kitchenwright projects from kickoff to closeout, on time, within budget and compliant with every code and permit, keeping clients, architects, engineers and contractors working from the same plan.',
		paragraphs: [NOT_CORPORATE],
		responsibilities: [
			'Planning and scheduling: master and look-ahead schedules, resources and milestones, so delays are caught early',
			'Budget and cost control: project budgets, daily spend, forecasts, change orders, subcontractor and vendor billing',
			'Contracts and procurement: review contracts, run tenders and bids, procure materials and equipment, track inventory',
			'Site and team supervision: lead site engineers, supervisors and subcontractors, inspect regularly, clear bottlenecks',
			'Compliance, quality and safety: building codes, statutory permits, quality standards and safety protocols',
			'Reporting: run progress meetings and give clients and leadership clear updates on status, cost and risk',
		],
		requirements: [
			"Bachelor's degree in Civil Engineering, Construction Management, Architecture or related field",
			'3–7+ years managing commercial, residential or infrastructure construction projects',
			'Confident reading blueprints, structural and MEP drawings and specifications',
			'Primavera P6, MS Project, Procore or AutoCAD; strong Excel',
			'Leads from the front, negotiates firmly, solves problems on the spot rather than escalating',
		],
		preferred: ['PMP, LEED or safety certifications', 'BIM, lean construction or claims management'],
	},
	{
		slug: 'amc-operations-procurement-specialist',
		title: 'AMC Operations & Procurement Specialist',
		department: 'Kitchenwright',
		location: 'Pan-India',
		level: 'mid',
		categories: ['Kitchenwright', 'AMC'],
		overview:
			'Every day a critical machine is down costs money, and every poorly negotiated maintenance contract costs more. You will own Annual Maintenance Contracts across commercial kitchens, corporate facilities and manufacturing plants: the right vendors, the right terms, service commitments kept, and equipment running without the maintenance budget running away.',
		paragraphs: [
			'You sit between procurement and operations. One day you are negotiating a contract, the next you are on site checking whether a technician did the job properly. ' +
				NOT_CORPORATE,
		],
		responsibilities: [
			'Negotiate and draft comprehensive and non-comprehensive AMCs, weighing total cost of ownership against risk',
			'Source, evaluate and onboard local vendors, third-party agencies and OEMs',
			'Track every contract with alerts so there are no coverage gaps; run renewals and re-bids on time',
			'Enforce SLAs and KPIs such as response time and MTTR; audit on-site work for safety and hygiene',
			'Check vendor invoices against verified service sheets before payment',
			'Own the maintenance budget, the asset register and breakdown history for repair-vs-replace decisions',
		],
		requirements: [
			'Degree or diploma in Mechanical, Electrical or Production Engineering, Supply Chain or Facilities Management',
			'4–7 years managing AMCs, vendors or technical operations in facilities, industrial machinery or commercial kitchens',
			'Solid grasp of preventive maintenance, spares inventory and calibration',
			'CMMS, CAFM or ERP (SAP/Oracle) experience and strong Excel',
			'A sharp negotiator who stays calm when critical equipment breaks down',
		],
	},

	// ── Procurement ───────────────────────────────────────────────
	...(['Bengaluru', 'Hyderabad', 'Gurugram'] as const).map(
		(city): Role => ({
			slug: `procurement-manager-${city.toLowerCase()}`,
			title: 'Procurement Manager',
			department: 'Procurement',
			location: city,
			level: 'mid',
			categories: ['Procurement', 'Kitchenwright'],
			overview: `You will run procurement for InfinityBox and Kitchenwright in ${city}: kitchen equipment, smallwares, serveware, consumables and project materials for our clients and our own facilities. You own the buy from RFQ to delivery, at the right price, on time, with the paperwork clean.`,
			paragraphs: [NOT_CORPORATE],
			responsibilities: [
				'Turn client and project requirements into RFQs, compare quotes and recommend the buy',
				'Build and manage a vendor base in the city: manufacturers, dealers and fabricators',
				'Negotiate price, payment terms, delivery and warranty; push vendors when timelines slip',
				'Raise POs, track deliveries to site, check GRNs and match invoices before payment',
				'Keep every deal and order up to date in our CRM and trackers',
				'Work with sales and project teams so quotes go out fast and margins hold',
			],
			requirements: [
				'4–8 years in procurement or purchase, ideally in foodservice, hospitality, kitchen equipment or facilities',
				'Strong negotiator with an existing vendor network in ' + city,
				'Comfortable with numbers: landed cost, margins, payment terms',
				'Strong Excel or Google Sheets; ERP or Zoho experience is a plus',
				'Willing to be on the road and at vendor and client sites',
			],
		}),
	),

	// ── Sales ─────────────────────────────────────────────────────
	{
		slug: 'enterprise-sales-head-hyderabad',
		title: 'Enterprise Sales Head',
		department: 'Sales',
		location: 'Hyderabad, with travel to NCR',
		level: 'senior',
		categories: ['Sales', 'Dishwashing as a service'],
		featured: true,
		overview:
			'We have a facility in Hyderabad and nobody selling there full time. You will own new business for our dishwashing service, offsite (washing at our facility) and onsite (our team running the client’s dishwashing area), in Hyderabad first and NCR second. You sell to corporate clients directly and to the facility-management and food-service companies that run their sites.',
		paragraphs: [
			'Hiring process: HR screen, interview with the Sales Head, a short assignment (your Hyderabad target list, a deal you closed through an FM or food-service company, and a 10-minute pitch), and a final round with the founder.',
			NOT_CORPORATE,
		],
		responsibilities: [
			'Own deals from first meeting to signed contract',
			'Build site-level relationships with FM and food-service teams so we are brought in when a site opens, renovates or changes caterer',
			'Find sites with a reason to act now: a new cafeteria, a renovation, a dishwasher due for replacement, a hygiene problem',
			'Qualify before proposing: decision-maker, budget owner and timing known before any survey',
			'Run site surveys with operations and build the cost comparison with the client’s own numbers',
			'Keep every deal, lead source and loss reason up to date in our CRM',
		],
		requirements: [
			'Has sold a service to facility-management or food-service companies, or to the facilities and procurement heads they work with, in India',
			'5–8 years in such sales, with a network among FM, food-service, admin and procurement heads in Hyderabad',
			'Has closed deals of ₹2 lakh a month or more where the client had an in-house set-up',
			'Can build and defend a cost comparison in front of a client’s finance team',
			'English and Hindi; on client sites most days',
		],
		preferred: ['Telugu'],
	},
	{
		slug: 'procurement-sales-lead-hyderabad',
		title: 'Procurement Sales Lead',
		department: 'Sales',
		location: 'Hyderabad, covering NCR',
		level: 'mid',
		categories: ['Sales', 'Kitchenwright'],
		overview:
			'You will sell Kitchenwright: commercial kitchen design, equipment, smallwares and annual maintenance, to corporates, caterers, facility-management companies, hotels and cloud kitchens across Hyderabad and NCR. You find the projects early, win them, and hand them over cleanly to procurement and projects.',
		paragraphs: [NOT_CORPORATE],
		responsibilities: [
			'Build a pipeline of new kitchens, renovations, equipment replacements and AMC renewals',
			'Meet admin, facilities, procurement and F&B heads; understand the requirement before quoting',
			'Work with procurement to turn requirements into fast, accurate, profitable quotes',
			'Negotiate and close; follow through on POs, delivery and collection',
			'Keep every lead and deal current in our CRM',
		],
		requirements: [
			'5–7 years selling kitchen equipment, foodservice supplies, FM services or similar B2B products',
			'Network among caterers, FM companies, hotels or corporate admin teams in Hyderabad or NCR',
			'Comfortable reading a BOQ and talking margins',
			'Willing to travel between Hyderabad and NCR',
		],
	},
	{
		slug: 'inside-sales-lead-bengaluru',
		title: 'Inside Sales Lead',
		department: 'Sales',
		location: 'Bengaluru',
		level: 'mid',
		categories: ['Sales'],
		overview:
			'You will run the front of our sales funnel: finding the right companies and people, starting conversations by phone, email, WhatsApp and LinkedIn, and booking qualified meetings for our field sales team across cities.',
		paragraphs: [NOT_CORPORATE],
		responsibilities: [
			'Build target lists of corporates, caterers and FM companies by city',
			'Run multi-channel outreach and follow up until there is a yes or a clear no',
			'Qualify every lead: need, decision-maker, budget and timing',
			'Book meetings for field sales and hand over with full context',
			'Track every touch in our CRM; report weekly on what is working',
			'Use AI tools to research and write faster',
		],
		requirements: [
			'4–6 years in inside sales, lead generation or B2B business development',
			'Proven record of booking meetings with senior admin, facilities or procurement buyers',
			'Excellent written and spoken English; Hindi or Kannada a plus',
			'Comfortable with CRMs and with AI tools for research and writing',
		],
	},

	// ── Operations ───────────────────────────────────────────────
	{
		slug: 'facility-head-gurugram',
		title: 'Facility Head',
		department: 'Operations',
		location: 'Gurugram',
		level: 'senior',
		categories: ['Operations', 'Dishwashing'],
		featured: true,
		overview:
			'You will run our central dishwashing facility in Gurugram end to end: people, machines, logistics, quality and the facility P&L. Clients judge us on clean serveware delivered on time, every meal, every day.',
		paragraphs: [NOT_CORPORATE],
		responsibilities: [
			'Run daily operations across shifts: pickups, washing, quality checks and deliveries on time',
			'Own the facility P&L: manpower, utilities, chemicals, logistics and breakage',
			'Lead supervisors, shift in-charges and the floor team; hire, train and hold them to standard',
			'Keep machines running: preventive maintenance and fast breakdown response',
			'Be the face to client site teams; handle escalations with RCA and a fix the same day',
			'Report daily numbers accurately and on time',
		],
		requirements: [
			'8+ years in operations: central kitchens, laundry, warehousing, food production or facility management',
			'Has run a multi-shift site with 50+ people and owned its costs',
			'Hands-on with machines and processes, not only reports',
			'Strong Hindi and working English; based in or willing to relocate to Gurugram',
		],
	},
	{
		slug: 'key-account-manager-gurugram',
		title: 'Key Account Manager',
		department: 'Operations',
		location: 'Gurugram',
		level: 'mid',
		categories: ['Operations', 'Client service'],
		overview:
			'You will own our relationship with corporate cafeteria clients in Gurugram: their service quality, their escalations, their invoices and their growth. Clients should hear from you before they have to chase us.',
		paragraphs: [NOT_CORPORATE],
		responsibilities: [
			'Visit client sites regularly; track service quality and fix issues with operations',
			'Handle escalations with root cause, client reply and a timeline, and follow through until closed',
			'Run monthly reviews with client admin and caterer teams',
			'Make sure invoices are accepted and paid on time',
			'Spot opportunities to add services or new sites',
		],
		requirements: [
			'3–6 years in key account or client service roles in FM, foodservice, hospitality or B2B services',
			'Comfortable on client sites daily and with on-ground operations teams',
			'Clear communicator in English and Hindi',
			'Organised: tracks every open issue until it is closed',
		],
	},
	{
		slug: 'production-head-sangareddy',
		title: 'Production Head',
		department: 'Operations',
		location: 'Sangareddy, Hyderabad',
		level: 'senior',
		categories: ['Operations', 'Bottle washing'],
		overview:
			'You will run our glass-bottle reuse operation at a brewery site near Hyderabad: sorting, washing, palletisation and dispatch at high volume, to the quality and safety standards of a large manufacturing client.',
		paragraphs: [NOT_CORPORATE],
		responsibilities: [
			'Own daily production against plan across shifts',
			'Lead supervisors and a large shop-floor team; hire, train and hold them to standard',
			'Run quality checks so every dispatched pallet meets client specifications',
			'Keep equipment running and enforce plant safety',
			'Report daily production, quality and manpower numbers accurately',
			'Track costs and find improvements in throughput and breakage',
		],
		requirements: [
			'8+ years in production in a brewery, bottling, beverage, FMCG or manufacturing plant',
			'Has led multi-shift teams of 50+',
			'Strong on quality systems, safety and daily production reporting',
			'Telugu and Hindi; based in or willing to relocate to Sangareddy / Hyderabad',
		],
	},
	{
		slug: 'operations-supervisor-sangareddy',
		title: 'Operations Supervisor',
		department: 'Operations',
		location: 'Sangareddy, Hyderabad',
		level: 'entry',
		categories: ['Operations', 'Bottle washing'],
		overview:
			'You will run a shift at our bottle-washing and palletisation operation at a brewery site near Hyderabad: the team, the output and the quality, every shift.',
		paragraphs: [NOT_CORPORATE],
		responsibilities: [
			'Run the shift plan: manpower deployment, output and quality checks',
			'Brief the team, track attendance and handle issues on the floor',
			'Enforce safety and hygiene rules',
			'Record shift production and quality data accurately',
			'Escalate machine or material issues early',
		],
		requirements: [
			'2–5 years as a supervisor in a manufacturing, bottling, warehouse or production environment',
			'Comfortable with rotating shifts',
			'Telugu and Hindi',
			'Based in or able to commute to Sangareddy',
		],
	},

	// ── Finance ───────────────────────────────────────────────────
	{
		slug: 'senior-finance-manager-bengaluru',
		title: 'Senior Finance Manager',
		department: 'Finance',
		location: 'Bengaluru (on-site)',
		level: 'senior',
		categories: ['Finance'],
		featured: true,
		overview:
			'You will own InfinityBox’s finance engine end to end and be the founder’s right hand on cash, managing a small team of finance executives. Our team uses Claude and other AI tools every day for MIS, cash flow, reconciliations and reporting, so the person in this seat spends time on judgement, not data entry.',
		paragraphs: [
			'Month-end, cash crunches and audits mean long days. The work is intense and the ownership is real. We want someone to grow with us for years.',
			'Hiring process: CV screen, a short online screener, an HR call, and a live working session with the founder where you solve a real finance problem using AI tools of your choice.',
		],
		responsibilities: [
			'Cash flow: a rolling 13-week view that is right every Monday, with facility-level visibility',
			'Invoice to cash: invoices raised on time, portals and PO/GRN tracked, collections chased until paid',
			'MIS by the 5th: monthly company and facility-level P&L',
			'Books and compliance: clean Zoho Books, GST, TDS, PF/ESI, payroll inputs and statutory dues on time',
			'Banks and audit: working-capital lines, bank submissions and audit-ready files',
			'Automation: work with our tech team to automate the routine, and use AI tools daily for the rest',
			'Lead and review 2–3 finance executives',
		],
		requirements: [
			'5–9 years in finance and accounts, at least 2 in a startup or fast-growing SME',
			'Hands-on with GST, TDS and statutory compliance; has closed books personally',
			'Uses ChatGPT, Claude or similar in real work today and can show how',
			'Strong in Excel or Google Sheets; comfortable in Zoho Books or Tally',
			'Says the uncomfortable number out loud and follows up until things close',
		],
		preferred: ['CA, CA Inter or MBA Finance', 'Multi-location or services business', 'Bank working-capital lines'],
	},
];

export const careerJobs: JobDetail[] = roles.map((r, i) => ({
	id: i + 1,
	title: r.title,
	slug: r.slug,
	department: r.department,
	job_type: 'full-time',
	location: r.location,
	is_remote: false,
	is_active: true,
	is_featured: !!r.featured,
	published_at: PUBLISHED,
	expires_at: null,
	salary_min: null,
	salary_max: null,
	salary_currency: 'INR',
	experience_level: r.level,
	view_count: 0,
	application_count: 0,
	categories: r.categories,
	created_at: PUBLISHED,
	updated_at: PUBLISHED,
	description: {
		overview: r.overview,
		paragraphs: r.paragraphs,
		responsibilities: r.responsibilities,
		requirements: r.requirements,
		qualifications: r.preferred ? { preferred: r.preferred } : undefined,
	},
	application_email: 'hiring@getinfinitybox.com',
	application_url: null,
	application_deadline: null,
	meta_title: `${r.title}, ${r.location} | InfinityBox Careers`,
	meta_description: r.overview.slice(0, 155),
	meta_keywords: null,
	category_ids: [],
	category_names: r.categories,
}));
