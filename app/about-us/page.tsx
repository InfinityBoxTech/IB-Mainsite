import type { Metadata } from 'next';
import Link from 'next/link';
import OpsJourney from '@/components/sections/OpsJourney';
import TeamGrid from '@/components/about-us/TeamGrid';
import { ContactCTA } from '@/components/seo/InfoPage';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/about-us' },
	title: 'About Us',
	description:
		'InfinityBox provides commercial dishwashing as a service for corporate cafeterias, tech parks, hospitals, colleges and catering companies. Onsite in six Indian cities; offsite in Bengaluru, Hyderabad, Mumbai and Delhi NCR.',
};

const numbers = [
	{ v: '4 lakh+', l: 'items washed a day' },
	{ v: '6', l: 'Indian cities served' },
	{ v: '4', l: 'cities with our own facilities' },
	{ v: 'Up to 30%', l: 'water and energy saving' },
];

const mosaic = [
	{ img: 'cambros-rows', alt: 'Rows of washed Cambros', cls: 'col-span-2 row-span-2' },
	{ img: 'tray-finish', alt: 'A clean plate being finished by hand', cls: '' },
	{ img: 'plates-lift', alt: 'Clean plates being stacked', cls: '' },
	{ img: 'crates-move', alt: 'Crates of clean plates being moved for dispatch', cls: '' },
	{ img: 'cambro-dispatch', alt: 'Cambros ready for dispatch', cls: '' },
];

export default function AboutUs() {
	return (
		<main className='bg-neutral-50'>
			{/* Hero */}
			<section className='relative isolate min-h-[88vh] flex items-end overflow-hidden bg-neutral-900'>
				<img src='/images/ops/team-cambros-2.webp' alt='InfinityBox team at work in one of our facilities' className='absolute inset-0 -z-10 h-full w-full object-cover' />
				<div className='absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-black/25' />
				<div className='container-inner mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-40 w-full text-white'>
					<p className='text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-5'>About InfinityBox</p>
					<h1 className='text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight max-w-5xl leading-[1.05]'>
						We run dishwashing for India&apos;s corporate cafeterias
					</h1>
					<p className='mt-6 text-lg md:text-xl text-neutral-200 max-w-3xl leading-relaxed'>
						Onsite in six Indian cities, and offsite at our own facilities in Bengaluru, Hyderabad, Mumbai and Delhi NCR.
					</p>
				</div>
			</section>

			{/* Numbers */}
			<section className='bg-emerald-700 text-white'>
				<div className='container-inner mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8'>
					{numbers.map((n) => (
						<div key={n.l}>
							<p className='text-3xl md:text-5xl font-bold tracking-tight'>{n.v}</p>
							<p className='text-emerald-100 mt-1'>{n.l}</p>
						</div>
					))}
				</div>
			</section>

			{/* Why we exist */}
			<section className='container-inner mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid gap-12 lg:grid-cols-2 items-center'>
				<div>
					<p className='text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4'>Why we exist</p>
					<h2 className='text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 mb-6'>Dishwashing shouldn&apos;t be your problem</h2>
					<div className='flex flex-col gap-4 text-lg text-neutral-600 leading-relaxed'>
						<p>
							Every cafeteria needs a dish area: space, machines, water, power, people and someone supervising it every day. For a facility or admin team, that
							is one more operation to manage.
						</p>
						<p>
							InfinityBox takes it off your team. Our people run dishwashing in your kitchen, or we collect used plates, cutlery and glassware, wash them at our own
							facilities and bring them back clean.
						</p>
					</div>
				</div>
				<div className='aspect-[4/3] overflow-hidden rounded-[2rem] bg-neutral-200'>
					<img src='/images/ops/qc-table.webp' alt='InfinityBox team checking clean plates' loading='lazy' className='h-full w-full object-cover' />
				</div>
			</section>

			{/* Two models */}
			<section className='container-inner mx-auto px-4 sm:px-6 lg:px-8 pb-20 grid gap-6 md:grid-cols-2'>
				{[
					{
						href: '/onsite-dishwashing',
						img: 'qc-team',
						t: 'Onsite dishwashing',
						d: 'Our team runs dishwashing inside your kitchen. Available in all six cities we serve.',
					},
					{
						href: '/offsite-dishwashing',
						img: 'van-loading',
						t: 'Offsite dishwashing',
						d: 'We collect used items, wash them at our own facilities and return them clean. In Bengaluru, Hyderabad, Mumbai and Delhi NCR.',
					},
				].map((m) => (
					<Link key={m.href} href={m.href} className='group relative isolate overflow-hidden rounded-[2rem] min-h-[420px] flex items-end p-8 text-white'>
						<img src={`/images/ops/${m.img}-sm.webp`} alt='' loading='lazy' className='absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105' />
						<div className='absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/30 to-transparent' />
						<div>
							<h3 className='text-2xl md:text-3xl font-bold mb-2'>{m.t}</h3>
							<p className='text-neutral-200 max-w-md'>{m.d}</p>
							<span className='inline-block mt-4 font-semibold text-emerald-300'>Learn more →</span>
						</div>
					</Link>
				))}
			</section>

			<OpsJourney />

			{/* Mosaic */}
			<section className='container-inner mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28'>
				<h2 className='text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 mb-10'>Inside our facilities</h2>
				<div className='grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4'>
					{mosaic.map((m) => (
						<div key={m.img} className={`overflow-hidden rounded-3xl bg-neutral-200 ${m.cls}`}>
							<img src={`/images/ops/${m.img}${m.cls ? '' : '-sm'}.webp`} alt={m.alt} loading='lazy' className='h-full w-full object-cover' />
						</div>
					))}
				</div>
			</section>

			{/* Team */}
			<section className='bg-white py-20 md:py-28'>
				<div className='container-inner mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='flex flex-wrap items-end justify-between gap-4 mb-10'>
						<h2 className='text-3xl md:text-5xl font-bold tracking-tight text-neutral-900'>Who runs InfinityBox</h2>
						<Link href='/about-us/leadership' className='font-semibold text-emerald-700 hover:underline'>
							Meet the team →
						</Link>
					</div>
					<TeamGrid compact />
				</div>
			</section>

			{/* Sustainability */}
			<section className='container-inner mx-auto px-4 sm:px-6 lg:px-8 py-20 grid gap-10 lg:grid-cols-2 items-center'>
				<div className='aspect-[4/3] overflow-hidden rounded-[2rem] bg-neutral-200 order-last lg:order-first'>
					<img src='/images/ops/tray-finish-2.webp' alt='A reusable plate being finished by hand' loading='lazy' className='h-full w-full object-cover' />
				</div>
				<div>
					<p className='text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 mb-4'>Sustainability reporting</p>
					<h2 className='text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 mb-5'>Up to 30% water and energy saving</h2>
					<p className='text-lg text-neutral-600 leading-relaxed'>
						Clients can use our sustainability report for their ESG reporting. The numbers come from our internal calculations, using methods certified by EMC.
					</p>
				</div>
			</section>

			<ContactCTA />
		</main>
	);
}
