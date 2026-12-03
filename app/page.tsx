import type { Metadata } from 'next';
import Link from 'next/link';
import { generalSans, inter, plexMono } from '@/app/fonts';
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';
import HeroVideo from '@/components/home/HeroVideo';
import Reveal from '@/components/home/Reveal';
import { Button, Container, Label, TextLink } from '@/components/home/ui';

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

// Home, Industrial Editorial. Sections and assets follow docs/design/design-system-and-assets.md.
const scale = [
	{ v: '4 lakh+', l: 'Items washed a day' },
	{ v: '6', l: 'Indian cities served' },
	{ v: '4', l: 'Cities with our own facilities' },
];

const proof = [
	{ t: 'Every item checked before it leaves', d: 'A dedicated quality check', href: '/hygiene#inspection' },
	{ t: 'Hygiene tests certified by TÜV', d: 'Anti-microbial, migration and water testing, among others', href: '/hygiene#independent-testing' },
];

const models = [
	{
		t: 'Onsite',
		d: 'Our team runs dishwashing inside your kitchen.',
		a: 'Available in all six cities',
		img: 'plate-racks',
		alt: 'Plates racked in a wash tank',
		href: '/onsite-dishwashing',
	},
	{
		t: 'Offsite',
		d: 'We collect used items, wash them at our own facilities and return them clean.',
		a: 'Bengaluru, Hyderabad, Mumbai and Delhi NCR',
		img: '',
		alt: 'InfinityBox team members moving crates of clean plates',
		href: '/offsite-dishwashing',
	},
];

const wash = [
	{ n: '01', t: 'Plates and cutlery', d: 'For corporate cafeterias, tech parks, hospitals and colleges.', img: 'plate-racks', href: '/plate-and-cutlery-washing' },
	{ n: '02', t: 'Glassware', d: 'For cafeterias and campuses.', img: '', href: '/glassware-washing' },
	{ n: '03', t: 'Cambros and crates', d: 'For corporate catering companies.', img: 'cambros-rows', href: '/crate-washing' },
	{
		n: '04',
		t: 'Bottles',
		d: 'A separate capability: bottle washing and palletization for breweries and beverage companies, up to 7 lakh bottles a day.',
		img: '',
		href: '/bottle-washing-and-palletization',
	},
];

export default function Home() {
	return (
		<div className={`ib-v2 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
			<SiteNav />

			{/* 02 Hero */}
			<section className='relative overflow-hidden bg-[#10251D] text-white'>
				<div aria-hidden='true' className='pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#4FD618]/15 blur-3xl' />
				<Container className='relative grid gap-10 pt-12 pb-16 md:pt-20 md:pb-24 lg:grid-cols-12 lg:items-end'>
					<div className='lg:col-span-7'>
						<Label className='text-[#4FD618]'>The work behind every meal</Label>
						<h1 className='mt-6 text-[48px] leading-[1.0] md:text-[84px] xl:text-[104px]'>
							Hygienic dishwashing, <span className='text-[#4FD618]'>handled.</span>
						</h1>
						<p className='mt-8 max-w-xl text-lg md:text-xl leading-relaxed text-white/80'>
							InfinityBox runs commercial dishwashing as a service for corporate cafeterias, campuses, hospitals and caterers. Onsite in six Indian cities, offsite
							in four.
						</p>
						<div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-4'>
							<Button href='/contact' tone='green'>Discuss your dishwashing requirements</Button>
							<TextLink href='#models' light>Explore our service models</TextLink>
						</div>
					</div>
					<figure className='lg:col-span-5'>
						<HeroVideo />
						<figcaption className='mt-3 flex justify-between text-white/70'>
							<Label>Our own facility</Label>
							<Label>Washed and ready</Label>
						</figcaption>
					</figure>
				</Container>
			</section>

			{/* 03a Hygiene proof ribbon */}
			<section className='border-t ib-rule' aria-label='Hygiene proof'>
				<Container className='py-8 md:py-10'>
					<div className='flex flex-wrap items-baseline justify-between gap-4 mb-6'>
						<Label>Hygiene checks</Label>
						<TextLink href='/hygiene'>How we keep it hygienic</TextLink>
					</div>
					<ul className='grid gap-6 md:grid-cols-3 md:gap-10'>
						{proof.map((p) => (
							<li key={p.t} className='flex gap-4'>
								<span aria-hidden='true' className='mt-[9px] h-2.5 w-2.5 shrink-0 bg-[#4FD618]' />
								<a href={p.href} className='group'>
									<span className='block text-[18px] md:text-[20px] leading-snug font-semibold tracking-[-0.01em] group-hover:underline underline-offset-4' style={{ fontFamily: 'var(--font-gs)' }}>
										{p.t}
									</span>
									<Label className='block mt-2 text-[#10251D]/60'>{p.d}</Label>
								</a>
							</li>
						))}
					</ul>
				</Container>
			</section>

			{/* 03b Scale */}
			<section className='bg-[#4FD618] text-[#10251D]'>
				<Container className='grid md:grid-cols-3'>
					{scale.map((f, i) => (
						<Reveal key={f.l} delay={i * 120} className={`py-10 md:py-14 ${i ? 'border-t md:border-t-0 md:border-l border-[#10251D]/25 md:pl-10' : ''}`}>
							<p className='ib-display text-[72px] md:text-[120px] leading-none font-semibold tracking-[-0.045em]'>{f.v}</p>
							<Label className='block mt-4 text-[#10251D]/80'>{f.l}</Label>
						</Reveal>
					))}
				</Container>
			</section>

			{/* 04 Service models */}
			<section id='models' className='scroll-mt-20'>
				<Container className='py-16 md:py-24'>
					<div className='grid gap-6 lg:grid-cols-12 mb-10 md:mb-12'>
						<Label className='lg:col-span-3 pt-3'>Two service models</Label>
						<h2 className='lg:col-span-9 text-[34px] md:text-[56px] leading-[1.05]'>Two ways to run your dishwashing.</h2>
					</div>
					{models.map((m, i) => (
						<Reveal key={m.t}>
							<Link href={m.href} className='group grid gap-6 md:grid-cols-12 md:gap-10 items-center border-t ib-rule py-10'>
								<div className={`md:col-span-7 overflow-hidden ${m.img ? 'aspect-[16/9]' : 'md:aspect-[16/9]'} ${m.img ? (i % 2 ? 'md:order-last' : '') : 'order-last'}`}>
									{m.img ? (
										<img
											src={`/images/ops/${m.img}.webp`}
											alt={m.alt}
											loading='lazy'
											className='h-full w-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.02]'
										/>
									) : (
										<div className='flex h-full w-full flex-col justify-between gap-10 bg-[#10251D] p-8 md:p-12 text-white'>
											<span className='ib-label text-[#4FD618]'>Collected · washed at our own facilities · returned</span>
											<p className='ib-display text-[40px] md:text-[64px] leading-[0.95] font-semibold tracking-[-0.04em]'>
												Bengaluru
												<br />
												Hyderabad
												<br />
												Mumbai
												<br />
												Delhi NCR
											</p>
										</div>
									)}
								</div>
								<div className='md:col-span-5'>
									<h3 className='text-[48px] md:text-[72px] leading-none tracking-[-0.04em]'>{m.t}</h3>
									<p className='mt-5 text-lg md:text-xl leading-relaxed'>{m.d}</p>
									<Label className={`mt-6 text-[#10251D]/70 ${m.img ? 'block' : 'hidden md:block'}`}>{m.a} →</Label>
								</div>
								{!m.img && <Label className='order-last md:hidden -mt-2 text-[#10251D]/70'>{m.a} →</Label>}
							</Link>
						</Reveal>
					))}
				</Container>
			</section>

			{/* 05 What we wash */}
			<section className='bg-[#10251D] text-white'>
				<Container className='py-16 md:py-24'>
					<div className='grid gap-6 lg:grid-cols-12 mb-12'>
						<Label className='lg:col-span-3 pt-3 text-white/60'>What we wash</Label>
						<h2 className='lg:col-span-9 text-[34px] md:text-[56px] leading-[1.05]'>The items behind every food service operation.</h2>
					</div>
					<ul>
						{wash.map((w) => (
							<li key={w.n}>
								<Link href={w.href} className='group grid grid-cols-12 gap-4 items-center border-t border-white/15 py-8'>
									<Label className='col-span-2 md:col-span-1 text-white/50'>{w.n}</Label>
									<span className='ib-display col-span-10 md:col-span-4 text-[28px] md:text-[36px] font-semibold tracking-[-0.03em] group-hover:text-[#4FD618]'>
										{w.t}
									</span>
									<span className={`col-span-12 text-white/70 leading-relaxed ${w.img ? 'md:col-span-4' : 'md:col-span-7'}`}>{w.d}</span>
									{w.img && (
										<span className='hidden md:block md:col-span-3'>
											<img src={`/images/ops/${w.img}-sm.webp`} alt='' loading='lazy' className='aspect-[3/2] w-full object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]' />
										</span>
									)}
								</Link>
							</li>
						))}
					</ul>
				</Container>
			</section>

			{/* 06 Full-bleed chapter (static until a clean wide clip exists) */}
			<section className='relative isolate flex min-h-[75vh] items-end overflow-hidden'>
				<img
					src='/images/ops/lids-wide.webp'
					alt='Washed Cambro lids at one of our facilities'
					loading='lazy'
					className='absolute inset-0 -z-10 h-full w-full object-cover'
				/>
				<div className='absolute inset-0 -z-10 bg-gradient-to-t from-[#10251D] via-[#10251D]/30 to-transparent' />
				<Container className='pb-16 md:pb-24 text-white'>
					<Reveal>
						<h2 className='max-w-4xl text-[48px] md:text-[96px] leading-[0.95] tracking-[-0.04em]'>Our own teams. Our own facilities.</h2>
					</Reveal>
				</Container>
			</section>

			{/* 07 Documented results */}
			<section className='bg-[#E3F5D3]'>
				<Container className='py-16 md:py-24 grid gap-10 lg:grid-cols-12'>
					<div className='lg:col-span-3'>
						<Label>Documented results</Label>
						<p className='mt-6'>
							<TextLink href='/insights/case-studies'>Read the case studies</TextLink>
						</p>
					</div>
					<div className='lg:col-span-9 grid gap-12'>
						<Reveal>
							<article className='border-t-2 border-[#10251D] pt-8'>
								<Label className='text-[#10251D]/70'>Enterprise campus, Bengaluru · offsite dishwashing</Label>
								<div className='mt-8 grid gap-8 sm:grid-cols-3'>
									{[
										['30%', 'lower dishwashing cost'],
										['9 lakh', 'litres of water saved a year'],
										['41,000 kg', 'less waste a year'],
									].map(([v, l]) => (
										<div key={l}>
											<p className='ib-display text-[52px] md:text-[64px] xl:text-[76px] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap'>{v}</p>
											<p className='mt-3 text-[#10251D]/80'>{l}</p>
										</div>
									))}
								</div>
							</article>
						</Reveal>
						<Reveal>
							<article className='border-t ib-rule pt-8 grid gap-8 md:grid-cols-3'>
								<div>
									<Label className='text-[#10251D]/70'>Multi-site enterprise · offsite dishwashing</Label>
									<p className='mt-4 text-[#10251D]/80 leading-relaxed'>
										13 locations, 25,000+ employees, 14,000 plates and 50,000 glasses a day.
									</p>
								</div>
								<div>
									<p className='ib-display text-[44px] md:text-[56px] leading-none font-semibold tracking-[-0.04em]'>15%</p>
									<p className='mt-3 text-[#10251D]/80'>lower dishwashing cost</p>
								</div>
								<div>
									<p className='ib-display text-[44px] md:text-[56px] leading-none font-semibold tracking-[-0.04em]'>15 lakh</p>
									<p className='mt-3 text-[#10251D]/80'>litres of water saved per year</p>
								</div>
							</article>
						</Reveal>
					</div>
				</Container>
			</section>

			{/* 08 Sustainability teaser */}
			<section className='border-t ib-rule'>
				<Container className='py-16 md:py-20 grid gap-6 lg:grid-cols-12'>
					<Label className='lg:col-span-3 pt-2'>Sustainability</Label>
					<div className='lg:col-span-9 grid gap-6 md:grid-cols-2 md:items-end'>
						<p className='ib-display text-[40px] md:text-[64px] leading-[1.0] font-semibold tracking-[-0.035em]'>
							Up to <span className='text-[#2E8F0C]'>30%</span> water and energy saving.
						</p>
						<div>
							<p className='text-[#10251D]/80 leading-relaxed'>
								Clients can use our sustainability report for their ESG reporting. The numbers come from our internal calculations, using methods certified
								by EMC.
							</p>
							<p className='mt-5'>
								<TextLink href='/sustainability'>Sustainability</TextLink>
							</p>
						</div>
					</div>
				</Container>
			</section>

			{/* 09 Final CTA */}
			<section className='bg-[#10251D] text-white'>
				<Container className='py-24 md:py-36'>
					<h2 className='max-w-5xl text-[44px] md:text-[88px] leading-[0.98] tracking-[-0.04em]'>
						Your cafeteria has enough to manage. <span className='text-[#4FD618]'>Leave dishwashing to us.</span>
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
