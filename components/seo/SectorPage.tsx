import Link from 'next/link';
import { SITE_URL, cities } from '@/data/dishwashing';
import { CheckList, ContactCTA, JsonLd, PageHero, PhotoBreak, RelatedLinks, Section, breadcrumbs, provider } from '@/components/seo/InfoPage';

export type Sector = {
	slug: string;
	name: string;
	title: string;
	intro: string;
	needs: string[];
	washes: { name: string; href: string }[];
};


const SECTOR_IMAGES: Record<string, string> = {
	corporates: 'plate-racks-clean',
	education: 'cambros-close',
	healthcare: 'plate-racks-clean',
	hospitality: 'cambros-rows',
	industrial: 'cambros-close',
};

// Sector landing page: who we wash for, what we wash, where. Dishwashing only.
export default function SectorPage({ sector }: { sector: Sector }) {
	const path = `/who-we-serve/${sector.slug}`;
	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Service',
					name: `Commercial dishwashing for ${sector.name.toLowerCase()}`,
					serviceType: 'Commercial dishwashing',
					description: sector.intro,
					url: `${SITE_URL}${path}`,
					provider,
					areaServed: cities.map((c) => ({ '@type': 'City', name: c.name })),
				}}
			/>
			<JsonLd data={breadcrumbs([{ name: 'Who we serve', path: '/who-we-serve' }, { name: sector.name, path }])} />
			<PageHero eyebrow='Who we serve' title={sector.title} image={SECTOR_IMAGES[sector.slug]}>
				<p>{sector.intro}</p>
				<p>
					Onsite dishwashing in Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune. Offsite dishwashing in
					Bengaluru, Hyderabad, Mumbai and Delhi NCR.
				</p>
			</PageHero>
			<Section title='What you get'>
				<CheckList items={sector.needs} />
			</Section>
			<Section title='What we wash'>
				<ul className='flex flex-wrap gap-3'>
					{sector.washes.map((w) => (
						<li key={w.href}>
							<Link
								href={w.href}
								className='inline-block rounded-full bg-white px-5 py-2 ring-1 ring-neutral-200 hover:ring-emerald-400 font-medium text-neutral-900'
							>
								{w.name}
							</Link>
						</li>
					))}
				</ul>
			</Section>
			<PhotoBreak img='lids-wide' alt='Washed Cambro lids at one of our facilities' title='Every item checked before it leaves.' text='A dedicated quality check.' />
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
