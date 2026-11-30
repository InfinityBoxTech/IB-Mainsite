import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import MetricsStrip from '@/components/sections/MetricsStrip';
import CaseStudiesSection from '@/components/sections/CaseStudiesSection';
import CTASection from '@/components/sections/CTASection';
import WhatWeWash from '@/components/sections/WhatWeWash';

export const metadata: Metadata = {
	title: { absolute: 'Commercial Dishwashing as a Service in India | InfinityBox' },
	description:
		'InfinityBox provides outsourced commercial dishwashing as a service for corporate cafeterias, tech parks, hospitals, colleges and caterers across six Indian cities. Onsite and offsite.',
	alternates: { canonical: 'https://getinfinitybox.com' },
	openGraph: {
		title: 'Dishwashing as a Service in India',
		description:
			'InfinityBox provides outsourced commercial dishwashing as a service for corporate cafeterias, tech parks, hospitals, colleges and caterers across six Indian cities. Onsite and offsite.',
	},
};

const metrics = [
	{
		value: '30%',
		label: 'Water Reduction',
		description: 'Up to 30% water and energy saving',
	},
	{
		value: '4L+',
		label: 'Items Washed a Day',
		description: 'Across six Indian cities',
	},
	{
		value: '6',
		label: 'Cities Served',
		description: 'Onsite in six, offsite in four',
	},
];

export default function Home() {
	return (
		<>
			<Hero
				headline='Commercial dishwashing as a service, offsite and onsite'
				subhead='InfinityBox provides outsourced commercial dishwashing for corporate cafeterias, tech parks, hospitals, colleges and catering companies across India. We run dishwashing at your site, or collect used plates, cutlery and glassware, wash them at our own facilities and return them clean. 4 lakh+ items a day across six cities.'
				primaryCTA={{ text: 'Discuss your dishwashing requirements', href: '/contact' }}
				secondaryCTA={{ text: 'See what we wash', href: '#what-we-wash' }}
			/>

			<WhatWeWash />



			{/* Section 4 - Stats Section - Redesigned */}
			<MetricsStrip metrics={metrics} />

			<CaseStudiesSection />

			<CTASection
				headline='Looking to outsource your dishwashing?'
				description='Tell us about your site, and we will come back with the right onsite or offsite model for you.'
				primaryCTA={{ text: 'Discuss your dishwashing requirements', href: '/contact' }}
				secondaryCTA={{
					text: 'Request a Site Assessment',
					href: '/contact?type=assessment',
				}}
			/>
		</>
	);
}
