import type { Metadata } from 'next';
import { generalSans, inter, plexMono } from '@/app/fonts';
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';
import Reveal from '@/components/home/Reveal';
import { Button, Container, Label } from '@/components/home/ui';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/hygiene' },
	title: 'Hygiene',
	description:
		'Every item InfinityBox washes is inspected before it leaves. Water and swab samples are tested regularly by independent laboratories. Test reports on request.',
};

// Hygiene, Industrial Editorial. Plan agreed with ChatGPT on 30 Nov 2026 (docs/design/design-system-and-assets.md).
// Keep the three kinds of evidence distinct: internal inspection, independent hygiene testing, food-contact material testing.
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
		t: 'Independent testing',
		d: 'Water and swab samples are tested regularly by independent laboratories, providing an additional check on hygiene standards.',
	},
	{
		id: 'material-testing',
		n: '03',
		t: 'Food-contact material testing',
		meta: 'Tested in 2022',
		d: 'In 2022, PP plates and containers were tested after 50 and 200 washes by an NABL-accredited independent laboratory. For the parameters tested, overall migration and heavy-metal migration were below the limit of quantification and met the applicable limits under the Food Safety and Standards Regulations, 2011.',
	},
];

export default function Hygiene() {
	return (
		<div className={`ib-v2 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
			<SiteNav />

			{/* 01 Hero, typographic */}
			<section className='border-b ib-rule'>
				<Container className='pt-16 pb-20 md:pt-28 md:pb-32'>
					<Label>Hygiene</Label>
					<h1 className='mt-6 max-w-5xl text-[44px] leading-[1.02] md:text-[76px] xl:text-[92px]'>Clean you can check.</h1>
					<p className='mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-[#10251D]/80'>
						Every item is inspected before it leaves us. Independent laboratory testing provides additional evidence of the standards we work to.
					</p>
				</Container>
			</section>

			{/* 02 Three kinds of evidence */}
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
										{p.meta && <p className='ib-label mt-3 inline-block bg-[#10251D] px-2 py-1 text-white'>{p.meta}</p>}
									</div>
									<p className='lg:col-span-6 text-lg leading-relaxed text-[#10251D]/85'>{p.d}</p>
								</Reveal>
							</li>
						))}
					</ol>
				</Container>
			</section>

			{/* 03 Why it matters */}
			<section className='border-t ib-rule'>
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
						Ask for our latest <span className='text-[#4FD618]'>test reports.</span>
					</h2>
					<p className='mt-6 max-w-xl text-white/75 leading-relaxed'>We share our test reports with prospective clients on request.</p>
					<div className='mt-12'>
						<Button href='/contact' tone='green'>
							Request test reports
						</Button>
					</div>
				</Container>
			</section>

			<SiteFooter />
		</div>
	);
}
