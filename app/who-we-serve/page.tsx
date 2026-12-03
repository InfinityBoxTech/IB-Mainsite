import type { Metadata } from 'next';
import Link from 'next/link';
import { generalSans, inter, plexMono } from '@/app/fonts';
import { Button, Container, Label } from '@/components/home/ui';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/who-we-serve' },
	title: { absolute: 'Commercial Dishwashing for Cafeterias, Hospitals, Campuses and Caterers | InfinityBox' },
	description:
		'InfinityBox provides commercial dishwashing as a service for corporate cafeterias, colleges, hospitals, caterers and breweries, onsite or offsite.',
};

const industries = [
	{
		t: 'Corporates and tech parks',
		d: 'Dishwashing for corporate cafeterias and tech parks: onsite in your kitchen, or offsite at our own facilities with used plates, cutlery and glassware collected and returned clean.',
		href: '/who-we-serve/corporates',
	},
	{
		t: 'Colleges and campuses',
		d: 'Dishwashing for college and university cafeterias and hostel kitchens, onsite in your kitchen or offsite at our own facilities.',
		href: '/who-we-serve/education',
	},
	{
		t: 'Hospitals',
		d: 'Dishwashing for hospital cafeterias and patient kitchens, onsite in your kitchen or offsite at our own facilities.',
		href: '/who-we-serve/healthcare',
	},
	{
		t: 'Caterers and food service',
		d: 'Plates, cutlery, glassware, crates and Cambros washed for catering companies and food service operators, onsite or offsite.',
		href: '/who-we-serve/hospitality',
	},
	{
		t: 'Breweries and industrial',
		d: 'Bottle washing and palletization for breweries and beverage companies, and dishwashing for factory and plant cafeterias.',
		href: '/who-we-serve/industrial',
	},
];

const situations = [
	{
		t: 'New cafeterias',
		d: 'Opening a new office cafeteria? Plan dishwashing before the first lunch, onsite in your kitchen or offsite at our own facilities.',
		href: '/who-we-serve/new-cafeterias',
	},
	{
		t: 'Fast-growing offices',
		d: 'More people at lunch means more plates to wash. Dishwashing as a service that grows with your office.',
		href: '/who-we-serve/growing-offices',
	},
	{
		t: 'Cafeterias moving off disposables',
		d: 'Move from disposable plates, cups and cutlery to reusable ones, with the dishwashing taken care of.',
		href: '/who-we-serve/moving-off-disposables',
	},
];

export default function WhoWeServe() {
	return (
		<div className={`ib-v2 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
			<section className='border-b ib-rule'>
				<Container className='pt-16 pb-16 md:pt-28 md:pb-24'>
					<Label>Industries</Label>
					<h1 className='mt-6 max-w-5xl text-[44px] leading-[1.02] md:text-[76px]'>Commercial dishwashing for every kind of cafeteria.</h1>
					<p className='mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-[#10251D]/80'>
						InfinityBox provides dishwashing as a service to organisations that run large, high-volume kitchens and cafeterias, onsite in six Indian cities and offsite in four.
					</p>
				</Container>
			</section>
			<section>
				<Container className='py-16 md:py-24'>
					<ul className='divide-y ib-rule border-y ib-rule'>
						{industries.map((i, n) => (
							<li key={i.href}>
								<Link href={i.href} className='grid gap-4 py-8 md:grid-cols-12 md:items-baseline hover:bg-[#10251D]/[0.03]'>
									<span className='ib-label md:col-span-1 text-[#10251D]/50'>{String(n + 1).padStart(2, '0')}</span>
									<h2 className='md:col-span-4 text-[28px] md:text-[32px] leading-tight'>{i.t}</h2>
									<p className='md:col-span-6 text-lg leading-relaxed text-[#10251D]/80'>{i.d}</p>
									<span className='md:col-span-1 md:text-right font-medium underline underline-offset-[6px]'>Read</span>
								</Link>
							</li>
						))}
					</ul>
				</Container>
			</section>
			<section className='border-t ib-rule'>
				<Container className='py-16 md:py-24'>
					<Label>By situation</Label>
					<h2 className='mt-6 max-w-3xl text-[34px] md:text-[48px] leading-tight'>Where is your cafeteria right now?</h2>
					<ul className='mt-10 divide-y ib-rule border-y ib-rule'>
						{situations.map((i, n) => (
							<li key={i.href}>
								<Link href={i.href} className='grid gap-4 py-8 md:grid-cols-12 md:items-baseline hover:bg-[#10251D]/[0.03]'>
									<span className='ib-label md:col-span-1 text-[#10251D]/50'>{String(n + 1).padStart(2, '0')}</span>
									<h3 className='md:col-span-4 text-[28px] md:text-[32px] leading-tight'>{i.t}</h3>
									<p className='md:col-span-6 text-lg leading-relaxed text-[#10251D]/80'>{i.d}</p>
									<span className='md:col-span-1 md:text-right font-medium underline underline-offset-[6px]'>Read</span>
								</Link>
							</li>
						))}
					</ul>
				</Container>
			</section>
			<section className='bg-[#10251D] text-white'>
				<Container className='py-16 md:py-24'>
					<h2 className='max-w-3xl text-[34px] md:text-[48px] leading-tight'>Tell us about your kitchen.</h2>
					<p className='mt-4 max-w-xl text-white/70 text-lg'>Get in touch and we will explain how dishwashing as a service would work for you.</p>
					<div className='mt-8'>
						<Button href='/contact' tone='green'>
							Talk to us
						</Button>
					</div>
				</Container>
			</section>
		</div>
	);
}
