import type { Metadata } from 'next';
import ServiceScroll from '@/components/what-we-do/ServiceScroll';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/what-we-do' },
	title: 'Commercial Dishwashing Services',
	description:
		'Outsourced commercial dishwashing, onsite in six Indian cities and offsite in Bengaluru, Hyderabad, Mumbai and Delhi NCR, plus bottle washing and palletization.',
};

export default function WhatWeDo() {
	return (
		<main className='min-h-screen bg-neutral-50'>
			{/* Hero Section */}
			<section className='pt-32 pb-16 md:pt-40 md:pb-24 section-padding'>
				<div className='container mx-auto text-center max-w-4xl'>
					<h1 className='text-4xl md:text-5xl lg:text-7xl font-bold text-neutral-900 tracking-tight mb-8'>
						Commercial{' '}
						<span className='bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent'>
							dishwashing services
						</span>
					</h1>
					<p className='text-xl md:text-2xl text-neutral-600 max-w-2xl mx-auto leading-relaxed'>
						InfinityBox provides outsourced commercial dishwashing for corporate cafeterias, tech parks, hospitals, colleges and catering companies. We provide onsite dishwashing in six Indian cities and offsite dishwashing in Bengaluru, Hyderabad, Mumbai and Delhi NCR.
					</p>
				</div>
			</section>

			{/* Sticky Scroll Experience */}
			<ServiceScroll />

			{/* Bottom CTA */}
			<section className='py-24 bg-white border-t border-neutral-100 section-padding'>
				<div className='container mx-auto text-center max-w-3xl'>
					<h2 className='text-3xl md:text-4xl font-bold text-neutral-900 mb-6'>
						Looking to outsource your dishwashing?
					</h2>
					<p className='text-lg text-neutral-600 mb-10'>
						Tell us about your site, and we will come back with the right onsite or offsite model for you.
					</p>
					<Button href='/contact' size='lg'>
						Discuss your dishwashing requirements
					</Button>
				</div>
			</section>
		</main>
	);
}






