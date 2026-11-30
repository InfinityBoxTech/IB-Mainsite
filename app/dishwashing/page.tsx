import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, cities } from '@/data/dishwashing';
import { ContactCTA, JsonLd, PageHero, RelatedLinks, Section, breadcrumbs } from '@/components/seo/InfoPage';

export const metadata: Metadata = {
	title: 'Commercial Dishwashing Services by City in India',
	description:
		'Where InfinityBox provides onsite and offsite commercial dishwashing: Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune.',
	alternates: { canonical: `${SITE_URL}/dishwashing` },
};

export default function DishwashingCities() {
	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'ItemList',
					name: 'InfinityBox commercial dishwashing by city',
					itemListElement: cities.map((c, i) => ({
						'@type': 'ListItem',
						position: i + 1,
						name: `Commercial dishwashing in ${c.name}`,
						url: `${SITE_URL}/dishwashing/${c.slug}`,
					})),
				}}
			/>
			<JsonLd data={breadcrumbs([{ name: 'Dishwashing by city', path: '/dishwashing' }])} />
			<PageHero eyebrow='Dishwashing as a service' title='Commercial dishwashing services by city' image='truck-dispatch'>
				<p>
					InfinityBox runs onsite dishwashing in six cities in India, and offsite dishwashing at our own facilities in four
					of them.
				</p>
			</PageHero>
			<Section title='Service availability'>
				<div className='overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-200'>
					<table className='w-full text-left'>
						<thead className='bg-neutral-100 text-neutral-900'>
							<tr>
								<th className='p-4'>City</th>
								<th className='p-4'>
									<Link href='/onsite-dishwashing' className='hover:underline'>Onsite</Link>
								</th>
								<th className='p-4'>
									<Link href='/offsite-dishwashing' className='hover:underline'>Offsite</Link>
								</th>
							</tr>
						</thead>
						<tbody>
							{cities.map((c) => (
								<tr key={c.slug} className='border-t border-neutral-200'>
									<td className='p-4 font-semibold'>
										<Link href={`/dishwashing/${c.slug}`} className='text-emerald-700 hover:underline'>
											{c.slug === 'bangalore' ? 'Bengaluru (Bangalore)' : c.name}
										</Link>
									</td>
									<td className='p-4'>Available</td>
									<td className='p-4'>{c.offsite ? 'Available' : 'Not yet available'}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</Section>
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
