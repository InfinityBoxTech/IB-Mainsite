import type { Metadata } from 'next';
import { SITE_URL, faqs } from '@/data/dishwashing';
import { ContactCTA, JsonLd, PageHero, RelatedLinks, Section, breadcrumbs } from '@/components/seo/InfoPage';

export const metadata: Metadata = {
	title: 'Dishwashing as a Service FAQ',
	description:
		'Answers to the questions clients ask about dishwashing as a service: in-house vs outsourced, the items we wash, collection, cities and sustainability.',
	alternates: { canonical: `${SITE_URL}/faq` },
};

export default function FAQ() {
	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'FAQPage',
					mainEntity: faqs.map((f) => ({
						'@type': 'Question',
						name: f.q,
						acceptedAnswer: { '@type': 'Answer', text: f.a },
					})),
				}}
			/>
			<JsonLd data={breadcrumbs([{ name: 'FAQ', path: '/faq' }])} />
			<PageHero eyebrow='FAQ' title='Dishwashing as a service: your questions answered' image='cambros-close'>
				<p>The questions facility, admin and catering teams ask us most often.</p>
			</PageHero>
			<Section>
				<div className='space-y-4'>
					{faqs.map((f) => (
						<div key={f.q} className='rounded-2xl bg-white p-6 ring-1 ring-neutral-200'>
							<h2 className='text-xl font-bold text-neutral-900 mb-2'>{f.q}</h2>
							<p>{f.a}</p>
						</div>
					))}
				</div>
			</Section>
			<RelatedLinks />
			<ContactCTA />
		</div>
	);
}
