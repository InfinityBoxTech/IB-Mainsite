import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { OFFSITE_CITIES, SITE_URL, cities, listJoin } from '@/data/dishwashing';
import { CheckList, ContactCTA, JsonLd, PageHero, PhotoBreak, Proof, RelatedLinks, Section, breadcrumbs, provider } from '@/components/seo/InfoPage';


const CITY_IMAGES: Record<string, string> = {
	bangalore: 'cambros-rows',
	hyderabad: 'cambros-close',
	mumbai: 'plate-racks-clean',
	ncr: 'cambros-rows',
	chennai: 'cambros-close',
	pune: 'plate-racks-clean',
};

export const dynamicParams = false;

export function generateStaticParams() {
	return cities.map((c) => ({ city: c.slug }));
}

type Props = { params: Promise<{ city: string }> };

function describe(name: string, offsite: boolean) {
	return offsite
		? `Outsourced commercial dishwashing in ${name} for corporate cafeterias, tech parks, hospitals, colleges and caterers. Onsite and offsite, from InfinityBox.`
		: `Onsite commercial dishwashing in ${name} for corporate cafeterias, tech parks, hospitals, colleges and caterers, run by InfinityBox.`;
}

function pageTitle(searchName: string, offsite: boolean) {
	return offsite
		? `Outsourced Commercial Dishwashing in ${searchName}`
		: `Onsite Commercial Dishwashing in ${searchName}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { city } = await params;
	const c = cities.find((x) => x.slug === city);
	if (!c) return {};
	const url = `${SITE_URL}/dishwashing/${c.slug}`;
	const title = pageTitle(c.searchName, c.offsite);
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
	const isHQ = c.slug === 'bangalore';
	const searchWord = isHQ ? 'Bangalore (Bengaluru)' : c.name;

	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Service',
					name: `${c.offsite ? 'Outsourced' : 'Onsite'} commercial dishwashing in ${c.name}`,
					serviceType: 'Commercial dishwashing as a service',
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
			<PageHero
				image={CITY_IMAGES[c.slug]}
				eyebrow={`Dishwashing as a service in ${c.name}`}
				title={`Commercial dishwashing services in ${searchWord}`}
			>
				<p>
					InfinityBox Private Limited provides {c.offsite ? 'outsourced' : 'onsite'} commercial dishwashing in {searchWord}{' '}
					for corporate cafeterias, tech parks, hospitals, colleges and catering companies.
				</p>
				{c.offsite ? (
					<p>
						Our offsite service collects used plates, cutlery and glassware, washes them at our own {c.name === 'Bengaluru' ? 'facilities' : 'facility'} in {c.name}{' '}
						and returns them clean. Our onsite service runs dishwashing inside your kitchen.
					</p>
				) : (
					<p>
						Our onsite service runs dishwashing inside your kitchen. Offsite washing is available in{' '}
						{listJoin(OFFSITE_CITIES)}.
					</p>
				)}
				<p>
					InfinityBox was founded in 2019, is headquartered in Bengaluru and washes 4 lakh+ items a day.
				</p>
			</PageHero>
			<Section title={`Onsite and offsite dishwashing in ${c.name}`}>
				<div className='overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-200'>
					<table className='w-full text-left'>
						<tbody>
							<tr className='border-b border-neutral-200'>
								<th className='p-4 text-neutral-900'>
									<Link href='/onsite-dishwashing' className='text-emerald-700 hover:underline'>Onsite dishwashing</Link>
								</th>
								<td className='p-4'>Available in {c.name}: our team runs dishwashing in your kitchen.</td>
							</tr>
							<tr>
								<th className='p-4 text-neutral-900'>
									<Link href='/offsite-dishwashing' className='text-emerald-700 hover:underline'>Offsite dishwashing</Link>
								</th>
								<td className='p-4'>
									{c.offsite
										? `Available in ${c.name}: we collect, wash at our own ${c.name === 'Bengaluru' ? 'facilities' : 'facility'} in ${c.name} and return items clean.`
										: `Not yet available in ${c.name}. Offsite is available in ${listJoin(OFFSITE_CITIES)}.`}
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</Section>
			<Section title={`Dishwashing for cafeterias, campuses and caterers in ${c.name}`}>
				<CheckList
					items={[
						'Plate and cutlery washing',
						'Glassware washing',
						'One accountable partner runs your dishwashing, so you don’t manage a washing team',
						'Up to 30% water and energy saving',
					]}
				/>
				<p className='text-base text-neutral-600'>
					Need <Link href='/crate-washing' className='text-emerald-700 hover:underline'>crate and Cambro washing</Link> or{' '}
					<Link href='/bottle-washing-and-palletization' className='text-emerald-700 hover:underline'>bottle washing</Link> in{' '}
					{c.name}? Ask us about availability.
				</p>
				{c.proof && <Proof text={c.proof} />}
			</Section>
			<PhotoBreak img='lids-wide' alt='Washed Cambro lids at one of our facilities' title='Every item checked before it leaves.' text='A dedicated quality check.' />
			<RelatedLinks />
			<ContactCTA text={`Tell us about your site in ${c.name} and we will come back with the right model for you.`} />
		</div>
	);
}
