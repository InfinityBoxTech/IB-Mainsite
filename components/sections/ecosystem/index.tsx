'use client';

import { Droplets, ChefHat, Users, Recycle } from 'lucide-react';
import SectionHeader from './SectionHeader';
import PillarCard from '../PillarCard';
import BottomCTA from './BottomCTA';

const pillars = [
	{
		title: 'Hygiene & Dishwashing Operations',
		description:
			'On-site and off-site dishwashing services designed for institutional scale. Our team washes at your site, or we collect used items, wash them at our own facilities and return them clean.',
		icon: <Droplets className='w-8 h-8' />,
		href: '/what-we-do/hygiene-solutions',
	},
	{
		title: 'Reuse & Bottle Washing Systems',
		description:
			'Commercial bottle washing and palletization for breweries and beverage companies, up to 7 lakh bottles a day.',
		icon: <Recycle className='w-8 h-8' />,
		href: '/bottle-washing-and-palletization',
	},
];

export default function EcosystemSection() {
	return (
		<section className='relative bg-white section-padding py-16 md:py-24 overflow-hidden z-10 max-w-[1920px] mx-auto'>
			{/* Subtle Background Pattern */}
			<div className='absolute inset-0 opacity-[0.02]'>
				<div
					className='absolute inset-0'
					style={{
						backgroundImage: `radial-gradient(circle at 2px 2px, #059669 1px, transparent 0)`,
						backgroundSize: '40px 40px',
					}}
				/>
			</div>

			<div className='container mx-auto relative z-10'>
				<div className='flex flex-col !gap-0'>
					{/* Section Header */}
					<SectionHeader />

					{/* Pillars Grid - 2x2 layout at 1024px, 4 columns at larger screens */}
					<div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 items-stretch'>
						{pillars.map((pillar, idx) => (
							<PillarCard
								key={idx}
								title={pillar.title}
								description={pillar.description}
								icon={pillar.icon}
								href={pillar.href}
								index={idx}
							/>
						))}
					</div>

					{/* Bottom CTA */}
					{/* <div className='mt-8 sm:mt-12 md:mt-16 lg:mt-20'>
						<BottomCTA />
					</div> */}
				</div>
			</div>
		</section>
	);
}
