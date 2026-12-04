import type { Metadata } from 'next';
import { SITE_URL } from '@/data/dishwashing';
import { CheckList, ContactCTA, JsonLd, PageHero, RelatedLinks, Section, breadcrumbs } from '@/components/seo/InfoPage';

const url = `${SITE_URL}/in-house-vs-outsourced-dishwashing`;
const description =
	'What in-house dishwashing really costs, from machines and staff to water and space, and how dishwashing as a service compares.';

export const metadata: Metadata = {
	title: 'In-house vs Outsourced Dishwashing Costs',
	description,
	alternates: { canonical: url },
};

const costs = [
	['Machines', 'Buying, installing, servicing and replacing them'],
	['Washing team', 'Hiring, training, shifts and covering absences'],
	['Water and power', 'Paid for every wash cycle, every day'],
	['Detergents', 'Buying and stocking cleaning supplies'],
	['Space', 'A wash area inside your kitchen or cafeteria'],
	['Hygiene checks', 'Quality checks and fixing issues when they come up'],
];

export default function InHouseVsOutsourced() {
	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Article',
					headline: 'In-house vs outsourced dishwashing: what it really costs',
					description,
					url,
					datePublished: '2026-11-28',
					dateModified: '2026-11-28',
					author: { '@type': 'Organization', name: 'InfinityBox' },
					publisher: { '@type': 'Organization', name: 'InfinityBox' },
				}}
			/>
			<JsonLd data={breadcrumbs([{ name: 'In-house vs outsourced dishwashing', path: '/in-house-vs-outsourced-dishwashing' }])} />
			<PageHero eyebrow='Cost guide' title='In-house vs outsourced dishwashing: what it really costs' image='plate-racks-clean'>
				<p>A dishwashing machine is only one part of the cost of washing in-house. These are the costs most sites carry.</p>
			</PageHero>
			<Section title='The costs of washing in-house'>
				<div className='overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-200'>
					<table className='w-full text-left'>
						<thead className='bg-neutral-100 text-neutral-900'>
							<tr>
								<th className='p-4'>Cost</th>
								<th className='p-4'>What it involves in-house</th>
							</tr>
						</thead>
						<tbody>
							{costs.map(([cost, what]) => (
								<tr key={cost} className='border-t border-neutral-200'>
									<td className='p-4 font-semibold text-neutral-900'>{cost}</td>
									<td className='p-4'>{what}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className='mt-4 text-sm text-neutral-600'>Your food business stays responsible for its own FSSAI compliance. Our service supports your hygiene requirements.</p>
			</Section>
			<Section title='What changes with dishwashing as a service'>
				<CheckList
					items={[
						'InfinityBox runs the dishwashing, so your facilities team manages one partner instead of machines and staff.',
						'With offsite washing, used items leave your site and come back clean, so you need less wash space.',
						'Up to 30% water and energy saving.',
						'Two large tech clients cut their costs by 15% and 30% after moving to InfinityBox.',
					]}
				/>
			</Section>
			<Section title='Which model fits you?'>
				<p>
					Onsite suits sites that want washing in their own kitchen. Offsite suits sites that want to free up space and
					staff.
				</p>
			</Section>
			<RelatedLinks />
			<ContactCTA text='Email us to discuss your site, and we will show you how the two models compare for it.' />
		</div>
	);
}
