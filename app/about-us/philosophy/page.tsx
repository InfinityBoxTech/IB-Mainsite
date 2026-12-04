import type { Metadata } from 'next';
import { ContactCTA, JsonLd, PageHero, RelatedLinks, Section, breadcrumbs } from '@/components/seo/InfoPage';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/about-us/philosophy' },
	title: 'Our Approach to Commercial Dishwashing',
	description:
		'InfinityBox provides commercial dishwashing as a service. Onsite in six Indian cities; offsite in Bengaluru, Hyderabad, Mumbai and Delhi NCR.',
};

export default function Philosophy() {
	return (
		<div className='bg-neutral-50'>
			<JsonLd data={breadcrumbs([{ name: 'Our approach', path: '/about-us/philosophy' }])} />
			<PageHero eyebrow='Our approach' title='Our approach to commercial dishwashing' image='plate-racks-clean'>
				<p>
					InfinityBox provides commercial dishwashing as a service for corporate cafeterias, tech parks, hospitals,
					colleges and catering companies. Onsite in six Indian cities; offsite in Bengaluru, Hyderabad, Mumbai and
					Delhi NCR.
				</p>
			</PageHero>
			<Section title='One accountable partner'>
				<p className='text-lg text-neutral-700'>
					Dishwashing takes space, people, machines and daily supervision. We take it off your team: our people run it in
					your kitchen, or we collect used items, wash them at our own facilities and return them clean.
				</p>
			</Section>
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
