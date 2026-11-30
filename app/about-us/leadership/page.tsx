import type { Metadata } from 'next';
import Link from 'next/link';
import TeamGrid from '@/components/about-us/TeamGrid';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/about-us/leadership' },
	title: 'Our Team',
	description:
		'The people who run InfinityBox: commercial dishwashing as a service for corporate cafeterias, onsite in six Indian cities and offsite in four.',
};

const floor = [
	{ img: 'team-cambros-2', alt: 'InfinityBox facility team at work' },
	{ img: 'qc-team', alt: 'InfinityBox team checking clean plates' },
	{ img: 'van-loading-2', alt: 'InfinityBox team loading a van' },
	{ img: 'dispatch-desk', alt: 'InfinityBox dispatch desk' },
];

export default function Leadership() {
	return (
		<main className='bg-neutral-50'>
			<section className='relative isolate min-h-[70vh] flex items-end overflow-hidden bg-neutral-900'>
				<img src='/images/ops/team-cambros.webp' alt='InfinityBox team at one of our facilities' className='absolute inset-0 -z-10 h-full w-full object-cover' />
				<div className='absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/20' />
				<div className='container-inner mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-40 w-full text-white'>
					<p className='text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-4'>Our team</p>
					<h1 className='text-4xl md:text-7xl font-bold tracking-tight max-w-4xl'>The people behind 4 lakh+ clean items a day</h1>
				</div>
			</section>

			<section className='container-inner mx-auto px-4 sm:px-6 lg:px-8 py-20'>
				<h2 className='text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-10'>Leadership</h2>
				<TeamGrid />
			</section>

			<section className='bg-neutral-950 text-white py-20'>
				<div className='container-inner mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='max-w-3xl mb-10'>
						<h2 className='text-3xl md:text-4xl font-bold tracking-tight mb-4'>On the floor, every day</h2>
						<p className='text-lg text-neutral-400'>
							Our facility and onsite teams wash, check, pack and deliver for cafeterias in six Indian cities.
						</p>
					</div>
					<div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
						{floor.map((f) => (
							<div key={f.img} className='aspect-[4/5] overflow-hidden rounded-3xl'>
								<img src={`/images/ops/${f.img}-sm.webp`} alt={f.alt} loading='lazy' className='h-full w-full object-cover' />
							</div>
						))}
					</div>
				</div>
			</section>

			<section className='container-inner mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center'>
				<h2 className='text-3xl font-bold text-neutral-900 mb-4'>Work with us</h2>
				<p className='text-neutral-600 mb-8'>See open roles at InfinityBox.</p>
				<Link href='/about-us/careers' className='inline-flex rounded-full bg-emerald-600 px-8 py-4 font-semibold text-white hover:bg-emerald-700'>
					View careers
				</Link>
			</section>
		</main>
	);
}
