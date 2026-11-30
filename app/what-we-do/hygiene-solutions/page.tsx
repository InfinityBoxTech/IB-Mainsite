import Link from 'next/link';
import { SITE_URL, cities, services } from '@/data/dishwashing';
import { CheckList, ContactCTA, JsonLd, PageHero, RelatedLinks, Section, breadcrumbs, provider } from '@/components/seo/InfoPage';

// Dishwashing pillar page. Kept at its established URL; rewritten to cover dishwashing only
// (the old facility-hygiene content described chemicals and processes we no longer publish).
export default function DishwashingAsAService() {
	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Service',
					name: 'Commercial dishwashing as a service',
					serviceType: 'Commercial dishwashing',
					description:
						'Outsourced commercial dishwashing for corporate cafeterias, tech parks, hospitals, colleges and catering companies, onsite and offsite.',
					url: `${SITE_URL}/what-we-do/hygiene-solutions`,
					provider,
					areaServed: cities.map((c) => ({ '@type': 'City', name: c.name })),
				}}
			/>
			<JsonLd data={breadcrumbs([{ name: 'Dishwashing as a service', path: '/what-we-do/hygiene-solutions' }])} />
			<PageHero eyebrow='What we do' title='Commercial dishwashing as a service' image='clean-plates-stack'>
				<p>
					InfinityBox provides outsourced commercial dishwashing for corporate cafeterias, tech parks, hospitals, colleges
					and catering companies.
				</p>
				<p>
					Our onsite service manages dishwashing inside your kitchen. Our offsite service collects used plates, cutlery and
					glassware, washes them at our own facilities and returns them clean. We handle 4 lakh+ items a day across six
					Indian cities.
				</p>
			</PageHero>
			<Section title='Onsite or offsite: which model fits you?'>
				<div className='overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-200'>
					<table className='w-full text-left'>
						<thead className='bg-neutral-100 text-neutral-900'>
							<tr>
								<th className='p-4'>Model</th>
								<th className='p-4'>How it works</th>
								<th className='p-4'>Available in</th>
							</tr>
						</thead>
						<tbody>
							<tr className='border-t border-neutral-200'>
								<td className='p-4 font-semibold'>
									<Link href='/onsite-dishwashing' className='text-emerald-700 hover:underline'>Onsite dishwashing</Link>
								</td>
								<td className='p-4'>Our team runs dishwashing inside your kitchen.</td>
								<td className='p-4'>Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune</td>
							</tr>
							<tr className='border-t border-neutral-200'>
								<td className='p-4 font-semibold'>
									<Link href='/offsite-dishwashing' className='text-emerald-700 hover:underline'>Offsite dishwashing</Link>
								</td>
								<td className='p-4'>We collect used items, wash them at our own facilities and return them clean.</td>
								<td className='p-4'>Bengaluru, Hyderabad, Mumbai and Delhi NCR</td>
							</tr>
						</tbody>
					</table>
				</div>
			</Section>
			<Section title='What we wash'>
				<ul className='grid gap-3 sm:grid-cols-2'>
					{services.map((s) => (
						<li key={s.slug}>
							<Link
								href={`/${s.slug}`}
								className='block rounded-2xl bg-white p-5 ring-1 ring-neutral-200 hover:ring-emerald-400'
							>
								<span className='font-semibold text-neutral-900'>{s.name}</span>
								<span className='block text-base text-neutral-600 mt-1'>{s.description.split('. ')[0]}.</span>
							</Link>
						</li>
					))}
				</ul>
			</Section>
			<Section title='Why companies outsource dishwashing to InfinityBox'>
				<CheckList
					items={[
						'One accountable partner runs your dishwashing, so you don’t manage a washing team',
						'One partner for dishwashing across your sites in our service cities',
						'Up to 30% water and energy saving',
						'4 lakh+ items a day across six cities',
					]}
				/>
				<p className='text-base text-neutral-600'>
					Clients can use our sustainability report for their ESG reporting. The numbers come from our internal
					calculations, using methods certified by EMC.
				</p>
			</Section>
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
