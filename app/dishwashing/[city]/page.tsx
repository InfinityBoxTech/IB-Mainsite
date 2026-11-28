import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_URL, cities } from '@/data/dishwashing';
import { CheckList, ContactCTA, JsonLd, PageHero, Proof, RelatedLinks, Section, breadcrumbs, provider } from '@/components/seo/InfoPage';

export const dynamicParams = false;

export function generateStaticParams() {
	return cities.map((c) => ({ city: c.slug }));
}

type Props = { params: Promise<{ city: string }> };

function describe(name: string, offsite: boolean) {
	return `Outsourced dishwashing as a service in ${name} for corporate cafeterias, tech parks and hospitals. ${
		offsite ? 'Offsite and onsite' : 'Onsite'
	} plate, cutlery and glass washing.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { city } = await params;
	const c = cities.find((x) => x.slug === city);
	if (!c) return {};
	const url = `${SITE_URL}/dishwashing/${c.slug}`;
	const title = `Dishwashing Service in ${c.searchName}`;
	return {
		title,
		description: describe(c.name, c.offsite),
		alternates: { canonical: url },
		openGraph: { title: `${title} | InfinityBox`, description: describe(c.name, c.offsite), url },
	};
}

export default async function CityPage({ params }: Props) {
	const { city } = await params;
	const c = cities.find((x) => x.slug === city);
	if (!c) notFound();
	const searchWord = c.slug === 'bangalore' ? 'Bangalore' : c.name;

	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Service',
					name: `Dishwashing service in ${c.name}`,
					serviceType: 'Dishwashing as a service',
					description: describe(c.name, c.offsite),
					url: `${SITE_URL}/dishwashing/${c.slug}`,
					provider,
					areaServed: { '@type': 'City', name: c.name },
				}}
			/>
			<JsonLd
				data={breadcrumbs([
					{ name: 'Dishwashing by city', path: '/dishwashing' },
					{ name: c.name, path: `/dishwashing/${c.slug}` },
				])}
			/>
			<PageHero eyebrow={`Dishwashing service in ${c.name}`} title={`Dishwashing as a service in ${c.name}`}>
				<p>
					Looking for outsourced dishwashing in {searchWord}? InfinityBox provides dishwashing as a service in {c.name} for
					corporate cafeterias, tech parks, hospitals and campuses.{' '}
					{c.offsite
						? 'Our team washes at your site (onsite), or we collect used items, wash them at our own facilities and bring them back clean (offsite).'
						: 'Our team washes at your site.'}{' '}
					It is also known as kitchen stewarding, warewashing or centralised dishwashing.
				</p>
			</PageHero>
			<Section title='What we wash'>
				<CheckList items={['Plates and cutlery', 'Glassware', 'Crates and Cambros', 'Bottles']} />
			</Section>
			<Section title={`Why companies in ${c.name} choose us`}>
				<CheckList
					items={[
						'No dishwashing machines or washing staff for you to manage',
						'One partner and one SOP across all your sites',
						'Up to 30% water and energy saving',
					]}
				/>
				{c.proof && <Proof text={c.proof} />}
			</Section>
			<Section title={`Who does outsourced dishwashing in ${searchWord}?`}>
				<p>
					InfinityBox runs dishwashing as a service across {c.name},{' '}
					{c.offsite ? 'with onsite teams and our own washing facilities in the city.' : 'with onsite teams.'}
				</p>
			</Section>
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
