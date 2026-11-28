import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, cities } from '@/data/dishwashing';
import { ContactCTA, JsonLd, PageHero, RelatedLinks, Section, breadcrumbs } from '@/components/seo/InfoPage';

export const metadata: Metadata = {
	title: 'Dishwashing Service by City in India',
	description:
		'InfinityBox provides dishwashing as a service in Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune for corporate cafeterias, tech parks and hospitals.',
	alternates: { canonical: `${SITE_URL}/dishwashing` },
};

export default function DishwashingCities() {
	return (
		<div className='bg-neutral-50'>
			<JsonLd data={breadcrumbs([{ name: 'Dishwashing by city', path: '/dishwashing' }])} />
			<PageHero eyebrow='Dishwashing as a service' title='Dishwashing service by city'>
				<p>InfinityBox runs dishwashing as a service in six cities in India, offsite and onsite.</p>
			</PageHero>
			<Section>
				<ul className='grid gap-3 sm:grid-cols-2 md:grid-cols-3'>
					{cities.map((c) => (
						<li key={c.slug}>
							<Link
								href={`/dishwashing/${c.slug}`}
								className='block rounded-2xl bg-white p-5 font-semibold text-neutral-900 ring-1 ring-neutral-200 hover:ring-emerald-400'
							>
								Dishwashing in {c.name}
							</Link>
						</li>
					))}
				</ul>
			</Section>
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
