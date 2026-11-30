import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cities, services } from '@/data/dishwashing';

// Server-rendered so the service and city links are plain HTML for crawlers.
export default function WhatWeWash() {
	return (
		<section id='what-we-wash' className='bg-white py-16 md:py-20'>
			<div className='container-inner mx-auto px-4 sm:px-6 lg:px-8'>
				<p className='text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-3'>Commercial dishwashing as a service</p>
				<h2 className='text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 mb-4'>
					Two ways to outsource dishwashing
				</h2>
				<p className='text-lg text-neutral-600 max-w-3xl mb-10'>
					<Link href='/onsite-dishwashing' className='font-semibold text-emerald-700 hover:underline'>Onsite</Link>, our
					team runs dishwashing in your kitchen in all six cities.{' '}
					<Link href='/offsite-dishwashing' className='font-semibold text-emerald-700 hover:underline'>Offsite</Link>, we
					collect used items, wash them at our own facilities and return them clean, in Bengaluru, Hyderabad, Mumbai and
					Delhi NCR.
				</p>
				<div className='grid gap-4 md:grid-cols-3 mb-10'>
					{[
						{
							title: 'Onsite dishwashing',
							href: '/onsite-dishwashing',
							text: 'Our team runs dishwashing in your kitchen. Available in all six cities we serve.',
						},
						{
							title: 'Offsite dishwashing',
							href: '/offsite-dishwashing',
							text: 'We collect used plates, cutlery and glassware, wash them at our own facilities and return them clean. Available in Bengaluru, Hyderabad, Mumbai and Delhi NCR.',
						},
						{
							title: 'Bottle washing and palletization',
							href: '/bottle-washing-and-palletization',
							text: 'Commercial bottle washing and palletization for breweries and beverage companies, up to 7 lakh bottles a day.',
						},
					].map((m) => (
						<Link
							key={m.href}
							href={m.href}
							className='rounded-3xl bg-neutral-900 p-6 text-white hover:bg-neutral-800 transition'
						>
							<h3 className='text-xl font-bold mb-2'>{m.title}</h3>
							<p className='text-neutral-300 text-base'>{m.text}</p>
						</Link>
					))}
				</div>
				<h3 className='text-2xl font-bold text-neutral-900 mb-4'>What we wash</h3>
				<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10'>
					{services.map((s) => (
						<Link
							key={s.slug}
							href={`/${s.slug}`}
							className='group rounded-3xl bg-neutral-50 p-6 ring-1 ring-neutral-200 hover:ring-emerald-400 transition'
						>
							<h3 className='text-xl font-bold text-neutral-900 mb-2'>{s.name}</h3>
							<p className='text-neutral-600 text-base mb-4'>{s.description.split('. ')[0]}.</p>
							<span className='inline-flex items-center gap-2 font-semibold text-emerald-700'>
								Learn more <ArrowRight className='h-4 w-4 transition group-hover:translate-x-1' />
							</span>
						</Link>
					))}
				</div>
				<p className='text-neutral-600'>
					Dishwashing service in{' '}
					{cities.map((c, i) => (
						<span key={c.slug}>
							<Link href={`/dishwashing/${c.slug}`} className='font-semibold text-emerald-700 hover:underline'>
								{c.name}
							</Link>
							{i < cities.length - 2 ? ', ' : i === cities.length - 2 ? ' and ' : '. '}
						</span>
					))}
					<Link href='/faq' className='font-semibold text-emerald-700 hover:underline'>
						Read the FAQ
					</Link>{' '}
					or{' '}
					<Link href='/in-house-vs-outsourced-dishwashing' className='font-semibold text-emerald-700 hover:underline'>
						compare in-house and outsourced costs
					</Link>
					.
				</p>
			</div>
		</section>
	);
}
