import type { Metadata } from 'next';
import { ContactCTA, JsonLd, PageHero, RelatedLinks, Section, breadcrumbs } from '@/components/seo/InfoPage';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/about-us/sustainability' },
	title: 'Sustainability Reporting',
	description:
		'Clients can use the InfinityBox sustainability report for their ESG reporting. Up to 30% water and energy saving with outsourced commercial dishwashing.',
};

export default function Sustainability() {
	return (
		<div className='bg-neutral-50'>
			<JsonLd data={breadcrumbs([{ name: 'Sustainability reporting', path: '/about-us/sustainability' }])} />
			<PageHero eyebrow='About us' title='Sustainability reporting' image='tray-finish'>
				<p>
					Clients can use our sustainability report for their ESG reporting. The numbers come from our internal
					calculations, using methods certified by EMC.
				</p>
			</PageHero>
			<Section title='Up to 30% water and energy saving'>
				<p className='text-lg text-neutral-700'>
					Clients moving their dishwashing to InfinityBox can see up to 30% water and energy saving.
				</p>
			</Section>
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
