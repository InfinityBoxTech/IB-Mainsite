import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import EcosystemSection from '@/components/sections/ecosystem';
import MetricsStrip from '@/components/sections/MetricsStrip';
import CaseStudiesSection from '@/components/sections/CaseStudiesSection';
import PhilosophySection from '@/components/sections/PhilosophySection';
import CTASection from '@/components/sections/CTASection';
import WhatWeWash from '@/components/sections/WhatWeWash';

export const metadata: Metadata = {
	title: { absolute: 'Dishwashing as a Service in India | InfinityBox' },
	description:
		'InfinityBox provides dishwashing as a service, offsite and onsite: plate and cutlery, glassware, crate and bottle washing across six cities in India.',
	alternates: { canonical: 'https://getinfinitybox.com' },
	openGraph: {
		title: 'Dishwashing as a Service in India',
		description:
			'InfinityBox provides dishwashing as a service, offsite and onsite: plate and cutlery, glassware, crate and bottle washing across six cities in India.',
	},
};

const metrics = [
	{
		value: '30%',
		label: 'Water Reduction',
		description: 'Average impact',
	},
	{
		value: '25%',
		label: 'Electricity Reduction',
		description: 'Energy efficiency',
	},
	{
		value: '40%',
		label: 'Single Use Waste Reduction',
		description: 'Sustainability impact',
	},
];

export default function Home() {
	return (
		<>
			<Hero
				headline='Dishwashing as a service, offsite and onsite'
				subhead='InfinityBox runs dishwashing for corporate cafeterias, tech parks, hospitals, campuses, caterers and beverage companies. Our team washes at your site, or we collect used items, wash them at our own facilities and bring them back clean. 4 lakh+ items a day across six cities, with up to 30% water and energy saving.'
				primaryCTA={{ text: 'Talk to us about your site', href: '/contact' }}
				secondaryCTA={{ text: 'See what we wash', href: '#what-we-wash' }}
			/>

			<WhatWeWash />

			<PhilosophySection />

			{/* Section Divider */}
			<div className='h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent' />

			<EcosystemSection />


			{/* Section 4 - Stats Section - Redesigned */}
			<MetricsStrip metrics={metrics} />

			<CaseStudiesSection />

			<CTASection
				headline='Looking for a reliable operations partner?'
				description='Get in touch to discuss how InfinityBox can transform your operations infrastructure.'
				primaryCTA={{ text: 'Talk to InfinityBox', href: '/contact' }}
				secondaryCTA={{
					text: 'Request a Site Assessment',
					href: '/contact?type=assessment',
				}}
			/>
		</>
	);
}
