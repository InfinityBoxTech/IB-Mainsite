import type { Metadata } from 'next';
import Link from 'next/link';
import { CITY_NAMES, OFFSITE_CITIES, SITE_URL, cities, listJoin } from '@/data/dishwashing';
import { CheckList, ContactCTA, JsonLd, PageHero, PhotoBreak, RelatedLinks, Section, breadcrumbs, provider } from './InfoPage';

type Model = {
	slug: string;
	title: string;
	description: string;
	h1: string;
	intro: string[];
	suits: string[];
	weHandle: string[];
	youProvide: string[];
	areaServed: string[];
};

export const models: Record<'offsite' | 'onsite', Model> = {
	offsite: {
		slug: 'offsite-dishwashing',
		title: 'Offsite Commercial Dishwashing Services',
		description: `Offsite, centralised commercial dishwashing for corporate cafeterias, tech parks, hospitals, colleges and caterers. Available in ${listJoin(OFFSITE_CITIES)}.`,
		h1: 'Offsite commercial dishwashing',
		intro: [
			'InfinityBox provides offsite commercial dishwashing for corporate cafeterias, tech parks, hospitals, colleges and catering companies. We collect used plates, cutlery and glassware from your site, wash them at our own facilities and return them clean.',
			`Offsite dishwashing means you need no dedicated wash area or washing team at your site. It is available in ${listJoin(OFFSITE_CITIES)}.`,
		],
		suits: [
			'Cafeterias that want to free up kitchen space used for dishwashing',
			'Sites that would rather not run a washing team',
			'Multi-site companies that want one dishwashing partner',
			'New cafeterias that have not yet built a dish area',
		],
		weHandle: [
			'Collection of used items from your site',
			'Washing at our own facilities',
			'Return of clean plates, cutlery and glassware',
			'Inventory top-up, if agreed',
		],
		youProvide: ['A pickup and drop point at your site', 'Your meal schedule and daily volumes'],
		areaServed: OFFSITE_CITIES,
	},
	onsite: {
		slug: 'onsite-dishwashing',
		title: 'Onsite Commercial Dishwashing Services',
		description: `Onsite commercial dishwashing: InfinityBox runs dishwashing inside your kitchen for corporate cafeterias, hospitals, colleges and caterers in ${listJoin(CITY_NAMES)}.`,
		h1: 'Onsite commercial dishwashing',
		intro: [
			'With onsite dishwashing, InfinityBox runs dishwashing inside your kitchen or cafeteria. Nothing leaves your site, and you deal with one accountable partner instead of managing a washing team.',
			`Onsite dishwashing is available in all six cities we serve: ${listJoin(CITY_NAMES)}.`,
		],
		suits: [
			'Sites that want dishwashing done in their own kitchen',
			'Kitchens with an existing dish area or dishwashing machines',
			'Campuses, hospitals and caterers with high daily volumes',
		],
		weHandle: ['The dishwashing team and its supervision', 'Day-to-day running of the dish area', 'One point of contact for dishwashing'],
		youProvide: ['The dish area in your kitchen', 'Your meal schedule and daily volumes'],
		areaServed: CITY_NAMES,
	},
};

export function modelMetadata(key: 'offsite' | 'onsite'): Metadata {
	const m = models[key];
	return {
		title: m.title,
		description: m.description,
		alternates: { canonical: `${SITE_URL}/${m.slug}` },
		openGraph: { title: `${m.title} | InfinityBox`, description: m.description, url: `${SITE_URL}/${m.slug}` },
	};
}

export default function ModelPage({ model }: { model: 'offsite' | 'onsite' }) {
	const m = models[model];
	const other = model === 'offsite' ? models.onsite : models.offsite;
	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Service',
					name: m.title,
					serviceType: m.h1,
					description: m.description,
					url: `${SITE_URL}/${m.slug}`,
					provider,
					areaServed: m.areaServed.map((name) => ({ '@type': 'City', name })),
				}}
			/>
			<JsonLd data={breadcrumbs([{ name: m.h1, path: `/${m.slug}` }])} />
			<PageHero eyebrow='Dishwashing as a service' title={m.h1} image={m.slug === 'offsite-dishwashing' ? 'cambros-rows' : 'plate-racks-clean'}>
				{m.intro.map((p) => (
					<p key={p}>{p}</p>
				))}
			</PageHero>
			<Section title='Who it suits'>
				<CheckList items={m.suits} />
			</Section>
			<Section title='What InfinityBox handles'>
				<CheckList items={m.weHandle} />
			</Section>
			<Section title='What you provide'>
				<CheckList items={m.youProvide} />
			</Section>
			<Section title='Where it is available'>
				<p>
					{cities
						.filter((c) => m.areaServed.includes(c.name))
						.map((c, i, arr) => (
							<span key={c.slug}>
								<Link href={`/dishwashing/${c.slug}`} className='text-emerald-700 hover:underline'>
									{c.name}
								</Link>
								{i < arr.length - 1 ? ', ' : '.'}
							</span>
						))}{' '}
					Looking for the other model? See{' '}
					<Link href={`/${other.slug}`} className='text-emerald-700 hover:underline'>
						{other.h1.toLowerCase()}
					</Link>
					.
				</p>
			</Section>
			<PhotoBreak img='lids-wide' alt='Washed Cambro lids at one of our facilities' title='Every item checked before it leaves.' text='A dedicated quality check.' />
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
