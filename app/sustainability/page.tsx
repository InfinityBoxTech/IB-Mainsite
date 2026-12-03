import type { Metadata } from 'next';
import { generalSans, inter, plexMono } from '@/app/fonts';
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';
import Reveal from '@/components/home/Reveal';
import { Button, Container, Label } from '@/components/home/ui';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/sustainability' },
	title: { absolute: 'Commercial Dishwashing That Saves Water: ESG Reporting | InfinityBox' },
	description:
		'Up to 30% water and energy saving with InfinityBox commercial dishwashing. Clients can use our sustainability report for their ESG reporting.',
};

// Sustainability, Industrial Editorial. Plan agreed with ChatGPT on 30 Nov 2026.
// Each result is attributed only to the client and metric actually documented.
const results = [
	{
		c: 'Enterprise campus, Bengaluru',
		m: [
			['9 lakh', 'litres of water saved a year'],
			['41,000 kg', 'less waste a year'],
		],
	},
	{ c: 'Multi-site enterprise, 13 locations', m: [['15 lakh', 'litres of water saved a year']] },
];

export default function Sustainability() {
	return (
		<div className={`ib-v2 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
			<SiteNav />

			{/* 01 Hero, typographic */}
			<section className='relative overflow-hidden bg-[#10251D] text-white'>
				<div aria-hidden='true' className='pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#4FD618]/15 blur-3xl' />
				<Container className='relative grid gap-10 pt-16 pb-16 md:pt-24 md:pb-24 lg:grid-cols-12 lg:items-center'>
					<div className='lg:col-span-7'>
						<Label className='text-[#4FD618]'>Sustainability</Label>
						<h1 className='mt-6 text-[44px] leading-[1.0] md:text-[76px] xl:text-[92px]'>
							Less water. Less energy. <span className='text-[#4FD618]'>Less waste.</span>
						</h1>
						<p className='mt-8 max-w-xl text-lg md:text-xl leading-relaxed text-white/80'>
							Commercial dishwashing as a service from InfinityBox has the potential to reduce water and energy use compared with washing in-house, and clients can use our sustainability report for their ESG reporting.
						</p>
					</div>
					<figure className='lg:col-span-5'>
						<div className='aspect-[4/5] overflow-hidden'>
							<img src='/images/ops/plate-racks.webp' alt='Plates racked in a wash tank' className='h-full w-full object-cover object-left' />
						</div>
					</figure>
				</Container>
			</section>

			{/* 02 Headline saving */}
			<section className='bg-[#4FD618] text-[#10251D]'>
				<Container className='py-20 md:py-28'>
					<p className='max-w-5xl ib-display text-[56px] md:text-[104px] leading-[0.95] font-semibold tracking-[-0.045em]'>
						Up to 30% water and energy saving.
					</p>
				</Container>
			</section>

			{/* 03 Client results */}
			<section className='bg-[#E3F5D3]'>
				<Container className='py-24 md:py-32'>
					<Label>Client results</Label>
					<div className='mt-10 grid gap-12 md:grid-cols-2 md:gap-10'>
						{results.map((r, i) => (
							<Reveal key={r.c} delay={i * 120} className={i ? 'md:border-l md:pl-10 ib-rule' : ''}>
								<h2 className='text-[28px] md:text-[36px]'>{r.c}</h2>
								<dl className='mt-8 grid gap-8'>
									{r.m.map(([v, l]) => (
										<div key={l}>
											<dt className='ib-display text-[48px] md:text-[64px] leading-none font-semibold tracking-[-0.04em]'>{v}</dt>
											<dd className='ib-label mt-3 text-[#10251D]/70'>{l}</dd>
										</div>
									))}
								</dl>
							</Reveal>
						))}
					</div>
				</Container>
			</section>

			{/* 04 ESG reporting */}
			<section className='border-t ib-rule'>
				<Container className='py-20 grid gap-6 lg:grid-cols-12'>
					<Label className='lg:col-span-3 pt-2'>ESG reporting</Label>
					<p className='lg:col-span-7 text-xl md:text-2xl leading-relaxed'>
						Clients can use our sustainability report for their ESG reporting. The numbers come from our internal calculations, using methods certified by EMC.
					</p>
				</Container>
			</section>

			{/* 05 CTA */}
			<section className='bg-[#10251D] text-white'>
				<Container className='py-24 md:py-32'>
					<h2 className='max-w-4xl text-[40px] md:text-[72px] leading-[1] tracking-[-0.04em]'>
						See what your site could save. <span className='text-[#4FD618]'>Talk to us.</span>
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
