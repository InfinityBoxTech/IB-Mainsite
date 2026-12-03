import type { Metadata } from 'next';
import { generalSans, inter, plexMono } from '@/app/fonts';
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';
import Reveal from '@/components/home/Reveal';
import { Button, Container, Label } from '@/components/home/ui';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/hygiene' },
	title: { absolute: 'Hygiene in Commercial Dishwashing: Quality Checks and Lab Testing | InfinityBox' },
	description:
		'Every item InfinityBox washes is inspected before it leaves. Our hygiene tests are certified by TÜV, including anti-microbial, migration and water testing. Reach out to us to know more.',
};

// Hygiene, Industrial Editorial. Plan agreed with ChatGPT on 30 Nov 2026 (docs/design/design-system-and-assets.md).
// Two kinds of evidence: internal inspection and TÜV-certified hygiene testing (anti-microbial, migration, water, among others).
const proof = [
	{
		id: 'inspection',
		n: '01',
		t: 'Every item inspected',
		d: 'Every item is inspected through a dedicated quality check before it leaves our service.',
	},
	{
		id: 'independent-testing',
		n: '02',
		t: 'TÜV-certified testing',
		d: 'Our hygiene tests are certified by TÜV, including anti-microbial testing, migration testing and water testing, among others.',
	},
];

export default function Hygiene() {
	return (
		<div className={`ib-v2 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
			<SiteNav />

			{/* 01 Hero, typographic */}
			<section className='relative overflow-hidden bg-[#10251D] text-white'>
				<div aria-hidden='true' className='pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#4FD618]/15 blur-3xl' />
				<Container className='relative grid gap-10 pt-16 pb-16 md:pt-24 md:pb-24 lg:grid-cols-12 lg:items-center'>
					<div className='lg:col-span-7'>
						<Label className='text-[#4FD618]'>Hygiene</Label>
						<h1 className='mt-6 text-[48px] leading-[1.0] md:text-[84px] xl:text-[100px]'>
							Clean you <span className='text-[#4FD618]'>can check.</span>
						</h1>
						<p className='mt-8 max-w-xl text-lg md:text-xl leading-relaxed text-white/80'>
							Hygiene in commercial dishwashing starts with checking. Every item is inspected before it leaves us, and TÜV-certified testing provides additional evidence of the standards we work to.
						</p>
					</div>
					<figure className='lg:col-span-5'>
						<div className='aspect-[4/5] overflow-hidden'>
							<img src='/images/ops/cambros-close.webp' alt='Washed Cambro lids at our own facility' className='h-full w-full object-cover' />
						</div>
					</figure>
				</Container>
			</section>

			{/* 02 Two kinds of evidence */}
			<section>
				<Container className='py-24 md:py-32'>
					<Label>The evidence</Label>
					<ol className='mt-10 border-t ib-rule'>
						{proof.map((p, i) => (
							<li key={p.id} id={p.id} className='scroll-mt-24 border-b ib-rule'>
								<Reveal delay={i * 80} className='grid gap-4 py-10 md:py-14 lg:grid-cols-12 lg:gap-10'>
									<p className='ib-label lg:col-span-2 pt-2 text-[#10251D]/60'>{p.n}</p>
									<div className='lg:col-span-4'>
										<h2 className='text-[30px] md:text-[40px] leading-[1.05]'>{p.t}</h2>
									</div>
									<p className='lg:col-span-6 text-lg leading-relaxed text-[#10251D]/85'>{p.d}</p>
								</Reveal>
							</li>
						))}
					</ol>
				</Container>
			</section>

			{/* 02b Photo break */}
			<section className='relative isolate flex min-h-[55vh] items-end overflow-hidden'>
				<img src='/images/ops/cambros-rows.webp' alt='Rows of washed Cambros at our own facility' loading='lazy' className='absolute inset-0 -z-10 h-full w-full object-cover' />
				<div className='absolute inset-0 -z-10 bg-gradient-to-t from-[#10251D] via-[#10251D]/30 to-transparent' />
				<Container className='pb-12 md:pb-20 text-white'>
					<h2 className='max-w-3xl text-[40px] md:text-[72px] leading-[0.98] tracking-[-0.04em]'>Every item checked before it leaves.</h2>
				</Container>
			</section>

			{/* 03 Why it matters */}
			<section className='bg-[#E3F5D3]'>
				<Container className='py-24 md:py-32 grid gap-10 lg:grid-cols-12'>
					<div className='lg:col-span-6'>
						<Label>Why it matters to you</Label>
						<h2 className='mt-6 text-[34px] md:text-[56px] leading-[1.05]'>Your utensil hygiene is part of your food-safety programme.</h2>
					</div>
					<p className='lg:col-span-5 lg:col-start-8 lg:pt-14 text-lg md:text-xl leading-relaxed text-[#10251D]/85'>
						Our dishwashing service supports the cleaning and hygiene requirements of your cafeteria. Your food business remains responsible for its overall
						FSSAI compliance.
					</p>
				</Container>
			</section>

			{/* 04 CTA */}
			<section className='bg-[#10251D] text-white'>
				<Container className='py-24 md:py-32'>
					<h2 className='max-w-4xl text-[40px] md:text-[72px] leading-[1] tracking-[-0.04em]'>
						Questions about our hygiene? <span className='text-[#4FD618]'>Talk to us.</span>
					</h2>
					<p className='mt-6 max-w-xl text-white/75 leading-relaxed'>Get in touch and we will answer them.</p>
					<div className='mt-12'>
						<Button href='/contact' tone='green'>
							Talk to us
						</Button>
					</div>
				</Container>
			</section>

			<SiteFooter />
		</div>
	);
}
