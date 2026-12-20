import type { Metadata } from 'next';
import { generalSans, inter, plexMono } from '@/app/fonts';
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';
import Reveal from '@/components/home/Reveal';
import { Button, Container, Label } from '@/components/home/ui';
import { team } from '@/data/team';

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/about-us/leadership' },
	title: 'Our Team',
	description:
		'The people who lead InfinityBox: commercial dishwashing as a service for corporate cafeterias, onsite in six Indian cities and offsite in four.',
};

const founders = team.filter((m) => m.founder);
const leaders = team.filter((m) => !m.founder);

function LinkedIn({ href, name }: { href: string; name: string }) {
	return (
		<a
			href={href}
			target='_blank'
			rel='noopener noreferrer'
			aria-label={`${name} on LinkedIn`}
			className='ib-label inline-block border-b border-[#10251D]/40 pb-1 hover:border-[#10251D]'
		>
			LinkedIn ↗
		</a>
	);
}

// Team, Industrial Editorial. Spec agreed with ChatGPT on 30 Nov 2026 (docs/design/design-system-and-assets.md).
export default function Leadership() {
	return (
		<div className={`ib-v2 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
			<SiteNav />

			{/* 01 Hero, typographic */}
			<section className='border-b ib-rule'>
				<Container className='pt-16 pb-20 md:pt-28 md:pb-32'>
					<Label>Team</Label>
					<h1 className='mt-6 max-w-5xl text-[44px] leading-[1.02] md:text-[76px] xl:text-[92px]'>The people behind the service.</h1>
					<p className='mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-[#10251D]/80'>
						InfinityBox is run by operators. Founder Shashwat Gangwal worked at McKinsey and in impact investing before starting the company with co-founder Keshav Godala, who came from Société Générale. The leaders who run our sales, sites, bottle line and technology bring experience from Compass Group, Amazon and ANZ, and between them they keep onsite and offsite dishwashing running in six cities, every day.
					</p>
				</Container>
			</section>

			{/* 02 Founders */}
			<section>
				<Container className='py-24 md:py-32'>
					<Label>Founders</Label>
					<div className='mt-10 grid gap-16 md:grid-cols-2 md:gap-10'>
						{founders.map((m, i) => (
							<Reveal key={m.name} delay={i * 120}>
								<article className='grid gap-6 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2 xl:gap-8'>
									<div className='aspect-[4/5] w-full max-w-[280px] sm:max-w-none overflow-hidden bg-[#AEB9B1]/30'>
										<img src={m.image} alt={m.name} className='h-full w-full object-cover' />
									</div>
									<div className='flex flex-col'>
										<h2 className='text-[30px] md:text-[36px] leading-[1.05]'>{m.name}</h2>
										<p className='mt-2 text-[#10251D]/70'>{m.role}</p>
										<p className='mt-6 leading-relaxed text-[#10251D]/85'>{m.bio}</p>
										<div className='mt-6'>
											<LinkedIn href={m.linkedin} name={m.name} />
										</div>
									</div>
								</article>
							</Reveal>
						))}
					</div>
				</Container>
			</section>

			{/* 03 Leadership team */}
			<section className='border-t ib-rule'>
				<Container className='py-24 md:py-32'>
					<Label>Leadership</Label>
					<h2 className='mt-6 text-[34px] md:text-[56px] leading-[1.05]'>The leadership team.</h2>
					<ul className='mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12'>
						{leaders.map((m) => (
							<li key={m.name} className='flex flex-col'>
								<div className='aspect-[4/5] overflow-hidden bg-[#AEB9B1]/30'>
									<img src={m.image} alt={m.name} loading='lazy' className='h-full w-full object-cover' />
								</div>
								<h3 className='mt-5 text-[20px] md:text-[24px] leading-tight'>{m.name}</h3>
								<p className='mt-1 text-sm text-[#10251D]/70'>{m.role}</p>
								<p className='mt-4 text-[15px] leading-relaxed text-[#10251D]/85'>{m.summary}</p>
								<div className='mt-5'>
									<LinkedIn href={m.linkedin} name={m.name} />
								</div>
							</li>
						))}
					</ul>
				</Container>
			</section>

			{/* 04 Wider team, typographic */}
			<section className='bg-[#10251D] text-white'>
				<Container className='py-24 md:py-32'>
					<Label className='text-white/60'>Our teams</Label>
					<p className='ib-display mt-6 max-w-5xl text-[36px] md:text-[64px] leading-[1.03] font-semibold tracking-[-0.04em]'>
						Our own people run the service, <span className='text-[#4FD618]'>onsite and at our own facilities.</span>
					</p>
				</Container>
			</section>

			{/* 05 Careers */}
			<section>
				<Container className='py-24 md:py-32 flex flex-wrap items-end justify-between gap-8'>
					<h2 className='text-[40px] md:text-[64px] leading-[1] tracking-[-0.04em]'>Want to work with us?</h2>
					<Button href='/about-us/careers'>See open roles</Button>
				</Container>
			</section>

			<SiteFooter />
		</div>
	);
}
