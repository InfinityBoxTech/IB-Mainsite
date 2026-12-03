import type { Metadata } from 'next';
import Link from 'next/link';
import { generalSans, inter, plexMono } from '@/app/fonts';
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';
import Reveal from '@/components/home/Reveal';
import CoverageGraphic from '@/components/home/CoverageGraphic';
import { Button, Container, Label, TextLink } from '@/components/home/ui';
import { team } from '@/data/team';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/about-us' },
	title: { absolute: 'About InfinityBox: Commercial Dishwashing as a Service, Bengaluru | InfinityBox' },
	description:
		'InfinityBox provides commercial dishwashing as a service for corporate cafeterias, campuses, hospitals and caterers. Onsite in six Indian cities; offsite in Bengaluru, Hyderabad, Mumbai and Delhi NCR.',
};

// Investors named on the About page, as listed by Shashwat on 3 Dec 2026 (logos used with permission).
const investors: { name: string; logo?: string; tall?: boolean }[] = [
	{ name: 'Rainmatter', logo: '/images/investors/rainmatter.svg' },
	{ name: 'Capital A', logo: '/images/investors/capital-a.png' },
	{ name: 'WEH Ventures', logo: '/images/investors/weh-ventures.png' },
	{ name: 'Spectrum Impact', logo: '/images/investors/spectrum-impact.svg' },
	{ name: 'Enrission India Capital', logo: '/images/investors/enrission-india-capital.png', tall: true },
	{ name: 'AAR EM Ventures' },
];
const angels = ['Dhyanesh Shah (Mosaic Wellness)', 'Sachin Oswal'];

// About, Industrial Editorial. Spec agreed with ChatGPT on 30 Nov 2026 (docs/design/design-system-and-assets.md).
export default function AboutUs() {
	return (
		<div className={`ib-v2 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
			<SiteNav />

			{/* 01 Hero, typographic */}
			<section className='border-b ib-rule'>
				<Container className='pt-16 pb-20 md:pt-28 md:pb-32'>
					<Label>About InfinityBox</Label>
					<h1 className='mt-6 max-w-5xl text-[44px] leading-[1.02] md:text-[76px] xl:text-[92px]'>We take the dish area off your team&apos;s hands.</h1>
					<p className='mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-[#10251D]/80'>
						InfinityBox provides commercial dishwashing for India&apos;s corporate cafeterias, campuses, hospitals and caterers.
					</p>
				</Container>
			</section>

			{/* 02 Why we exist, split editorial */}
			<section>
				<Container className='py-24 md:py-32 grid gap-10 lg:grid-cols-12'>
					<Reveal className='lg:col-span-6'>
						<Label>Why we exist</Label>
						<h2 className='mt-6 text-[34px] md:text-[56px] leading-[1.05]'>Every cafeteria has a dish area. It shouldn&apos;t be your problem.</h2>
					</Reveal>
					<Reveal className='lg:col-span-5 lg:col-start-8 lg:pt-14' delay={120}>
						<p className='text-lg md:text-xl leading-relaxed text-[#10251D]/85'>
							It takes space, utilities, people and daily oversight. InfinityBox takes that responsibility off your team. Our people run the service in your
							kitchen, or we collect used plates, cutlery and glassware, wash them at our own facilities and bring them back clean.
						</p>
					</Reveal>
				</Container>
			</section>

			{/* 03 Where we work */}
			<section className='border-y ib-rule'>
				<Container className='py-24 md:py-32 grid gap-12 lg:grid-cols-12 lg:items-center'>
					<div className='lg:col-span-5'>
						<Label>Where we work</Label>
						<h2 className='mt-6 text-[34px] md:text-[56px] leading-[1.05]'>Six cities. Offsite in four.</h2>
						<p className='mt-6 text-lg leading-relaxed text-[#10251D]/80'>
							Onsite dishwashing in Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune. Offsite dishwashing in Bengaluru, Hyderabad, Mumbai and Delhi
							NCR.
						</p>
						<p className='mt-6'>
							<TextLink href='/dishwashing'>Dishwashing by city</TextLink>
						</p>
					</div>
					<div className='lg:col-span-6 lg:col-start-7 max-w-[440px] w-full justify-self-center'>
						<CoverageGraphic />
					</div>
				</Container>
			</section>

			{/* 04 Service models, short */}
			<section>
				<Container className='py-24 md:py-32'>
					<Label>Service models</Label>
					<div className='mt-10 grid md:grid-cols-2 border-t ib-rule'>
						{[
							{ t: 'Onsite', d: 'Our team runs the service inside your kitchen, in all six cities.', href: '/onsite-dishwashing' },
							{ t: 'Offsite', d: 'We collect, wash at our own facilities and return, in four cities.', href: '/offsite-dishwashing' },
						].map((m, i) => (
							<Link key={m.t} href={m.href} className={`group block py-10 ${i ? 'md:border-l md:pl-10 border-t md:border-t-0 ib-rule' : 'md:pr-10'}`}>
								<h3 className='text-[40px] md:text-[56px] leading-none tracking-[-0.04em] group-hover:underline decoration-2 underline-offset-8'>{m.t}</h3>
								<p className='mt-4 text-lg text-[#10251D]/80'>{m.d}</p>
							</Link>
						))}
					</div>
				</Container>
			</section>

			{/* 05 Our teams and facilities */}
			<section className='bg-[#10251D] text-white'>
				<Container className='py-24 md:py-32 grid gap-10 lg:grid-cols-12 lg:items-end'>
					<figure className='lg:col-span-7'>
						<div className='aspect-[16/9] overflow-hidden'>
							<img src='/images/ops/plate-racks.webp' alt='Plates racked in a wash tank at one of our facilities' loading='lazy' className='h-full w-full object-cover' />
						</div>
						<figcaption className='mt-3'>
							<Label className='text-white/50'>Commercial dishwashing at an InfinityBox facility</Label>
						</figcaption>
					</figure>
					<div className='lg:col-span-4 lg:col-start-9 grid gap-10'>
						<div>
							<h3 className='text-[28px] md:text-[32px]'>Our own teams</h3>
							<p className='mt-3 text-white/75 leading-relaxed'>InfinityBox&apos;s own people run the service, onsite and offsite.</p>
						</div>
						<div>
							<h3 className='text-[28px] md:text-[32px]'>Our own facilities</h3>
							<p className='mt-3 text-white/75 leading-relaxed'>Offsite dishwashing runs at our own facilities in Bengaluru, Hyderabad, Mumbai and Delhi NCR.</p>
						</div>
					</div>
				</Container>
			</section>

			{/* 05b Investors */}
			<section className='border-b ib-rule'>
				<Container className='py-24 md:py-32'>
					<div className='grid gap-6 lg:grid-cols-12 lg:items-end'>
						<div className='lg:col-span-7'>
							<Label>Our investors</Label>
							<h2 className='mt-6 text-[34px] md:text-[56px] leading-[1.05]'>Backed by investors for the long term.</h2>
						</div>
						<p className='lg:col-span-4 lg:col-start-9 text-lg leading-relaxed text-[#10251D]/80'>
							InfinityBox is a venture-backed company. Our investors back us to build dishwashing infrastructure that clients can rely on for years.
						</p>
					</div>
					<ul className='mt-12 grid grid-cols-2 md:grid-cols-3 gap-px bg-[#10251D]/15 border ib-rule'>
						{investors.map((inv) => (
							<li key={inv.name} className='bg-white flex items-center justify-center h-32 md:h-40 px-6'>
								{inv.logo ? (
									<img src={inv.logo} alt={inv.name} loading='lazy' className={`${inv.tall ? 'max-h-20 md:max-h-24' : 'max-h-12 md:max-h-16'} max-w-full w-auto object-contain`} />
								) : (
									<span className='text-xl md:text-2xl font-semibold tracking-[-0.01em] text-[#10251D]' style={{ fontFamily: 'var(--font-gs)' }}>
										{inv.name}
									</span>
								)}
							</li>
						))}
					</ul>
					<p className='mt-8 text-lg text-[#10251D]/80'>
						<span className='font-semibold text-[#10251D]'>Angel investors: </span>
						{angels.join(', ')} and many others
					</p>
				</Container>
			</section>

			{/* 06 Leadership preview */}
			<section>
				<Container className='py-24 md:py-32'>
					<div className='flex flex-wrap items-end justify-between gap-6 mb-10'>
						<div>
							<Label>Leadership</Label>
							<h2 className='mt-6 text-[34px] md:text-[56px] leading-[1.05]'>The people accountable to you.</h2>
						</div>
						<TextLink href='/about-us/leadership'>Meet the team</TextLink>
					</div>
					<ul className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-5 gap-y-10'>
						{team.map((m) => (
							<li key={m.name}>
								<div className='aspect-[4/5] overflow-hidden bg-[#AEB9B1]/30'>
									<img src={m.image} alt={m.name} loading='lazy' className='h-full w-full object-cover' />
								</div>
								<p className='mt-4 font-semibold leading-tight' style={{ fontFamily: 'var(--font-gs)' }}>
									{m.name}
								</p>
								<p className='mt-1 text-sm text-[#10251D]/70'>{m.role}</p>
							</li>
						))}
					</ul>
				</Container>
			</section>

			{/* 07 CTA */}
			<section className='bg-[#10251D] text-white'>
				<Container className='py-24 md:py-32'>
					<h2 className='max-w-4xl text-[40px] md:text-[72px] leading-[1] tracking-[-0.04em]'>
						Tell us about your site. <span className='text-[#4FD618]'>We&apos;ll recommend onsite or offsite.</span>
					</h2>
					<div className='mt-12'>
						<Button href='/contact' tone='green'>
							Discuss your dishwashing requirements
						</Button>
					</div>
				</Container>
			</section>

			<SiteFooter />
		</div>
	);
}
