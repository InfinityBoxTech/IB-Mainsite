import type { Metadata } from 'next';
import { CITY_NAMES, SITE_URL, services } from '@/data/dishwashing';
import { CheckList, ContactCTA, JsonLd, PageHero, PhotoBreak, Proof, RelatedLinks, Section, breadcrumbs, provider } from './InfoPage';

export function serviceMetadata(slug: string): Metadata {
	const s = services.find((x) => x.slug === slug)!;
	const TITLES: Record<string, string> = {
		'plate-and-cutlery-washing': 'Commercial Plate and Cutlery Washing for Cafeterias',
		'glassware-washing': 'Commercial Glassware Washing for Cafeterias and Campuses',
		'crate-washing': 'Commercial Crate and Cambro Washing for Caterers',
		'bottle-washing-and-palletization': 'Commercial Bottle Washing and Palletization for Breweries',
	};
	const t = TITLES[s.slug] ?? s.title;
	return {
		title: { absolute: `${t} | InfinityBox` },
		description: s.description,
		alternates: { canonical: `${SITE_URL}/${s.slug}` },
		openGraph: { title: `${t} | InfinityBox`, description: s.description, url: `${SITE_URL}/${s.slug}` },
	};
}


// Photos from our own facility footage; services without matching footage keep the plain hero.
const SERVICE_IMAGES: Record<string, string | undefined> = {
	'plate-and-cutlery-washing': 'plate-racks-clean',
	'crate-washing': 'cambros-rows',
	'glassware-washing': 'cambros-close',
	'bottle-washing-and-palletization': 'lids-wide',
};
const BREAK_IMAGES: Record<string, string> = {
	'plate-and-cutlery-washing': 'cambros-close',
	'crate-washing': 'lids-wide',
	'glassware-washing': 'plate-racks',
	'bottle-washing-and-palletization': 'cambros-rows',
};

export default function ServicePage({ slug }: { slug: string }) {
	const s = services.find((x) => x.slug === slug)!;
	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Service',
					name: s.title,
					serviceType: s.name,
					description: s.description,
					url: `${SITE_URL}/${s.slug}`,
					provider,
					areaServed: CITY_NAMES.map((name) => ({ '@type': 'City', name })),
				}}
			/>
			<JsonLd data={breadcrumbs([{ name: s.name, path: `/${s.slug}` }])} />
			<PageHero eyebrow='Dishwashing as a service' title={s.h1} image={SERVICE_IMAGES[s.slug]}>
				{s.intro.map((p) => (
					<p key={p}>{p}</p>
				))}
			</PageHero>
			<Section title={s.listHeading}>
				<CheckList items={s.points} />
				{s.proof && <Proof text={s.proof} />}
			</Section>
			<PhotoBreak
				img={BREAK_IMAGES[s.slug] ?? 'cambros-rows'}
				alt='Washed items at one of our own facilities'
				title='Every item checked before it leaves.'
				text='A dedicated quality check.'
			/>
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
