import type { Metadata } from 'next';
import Link from 'next/link';
import { generalSans, inter, plexMono } from '@/app/fonts';
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';
import RippleHero from '@/components/home/RippleHero';
import { Container, Label } from '@/components/home/ui';
import { team } from '@/data/team';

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

// Home v3, dark cinematic. Plan agreed with ChatGPT and approved by Shashwat on 19 Dec 2026:
// hero film > scale > two service models > hygiene > when to call us > the trip (scroll story) > growth, investors, leadership > CTA.
// Rules: no client names, no pricing/SLAs/process detail, no addresses, no ops-staff portraits; only our own facility film.

const scale = [
	{ v: '4 lakh+', l: 'items washed every day' },
	{ v: '100+', l: 'clients' },
	{ v: '6', l: 'Indian cities' },
	{ v: '30%', l: 'lower dishwashing cost at an enterprise campus in Bengaluru', green: true, href: '/insights/case-studies' },
];

const models = [
	{
		k: 'Offsite · 4 cities',
		t: 'Offsite',
		d: 'We collect your used ware, wash it at our own facilities and bring it back ready to serve. Your kitchen gets its dish area back.',
		a: 'Bengaluru · Hyderabad · Mumbai · Delhi NCR',
		href: '/offsite-dishwashing',
	},
	{
		k: 'Onsite · 6 cities',
		t: 'Onsite',
		d: 'Our trained team runs the dish area inside your kitchen, with the staffing, the backups and the hygiene standard on us.',
		a: 'All six cities, including Chennai and Pune',
		href: '/onsite-dishwashing',
	},
];

const wash = [
	{ t: 'Plates and cutlery', href: '/plate-and-cutlery-washing' },
	{ t: 'Glassware', href: '/glassware-washing' },
	{ t: 'Cambros and crates', href: '/crate-washing' },
	{ t: 'Bottles', href: '/bottle-washing-and-palletization' },
];

const hygiene = [
	{ t: 'Every batch checked', d: 'Nothing goes back to your cafeteria without a quality check.', href: '/hygiene#inspection' },
	{ t: 'Hygiene tests certified by TÜV', d: 'Including anti-microbial, migration and water testing, among others.', href: '/hygiene#independent-testing' },
	{ t: 'Lab-tested regularly', d: 'Testing is part of how we run, not a one-time certificate.', href: '/hygiene' },
];

const triggers = [
	{ t: 'Moving into a new office or campus', d: 'Plan the dish area before the fit-out locks it in.' },
	{ t: 'Your dishwasher has broken down', d: 'Keep the cafeteria serving while the machine is repaired or replaced.' },
	{ t: 'Renovating the kitchen', d: 'Keep meals running while the dish area is out of action.' },
	{ t: 'A hygiene audit flagged the dish area', d: 'Move to a service where every batch is checked.' },
	{ t: 'Changing your caterer', d: 'Dishwashing that works with whichever caterer you choose.' },
];

const trip = [
	{ t: 'Collected', d: 'We pick up used ware from your cafeteria on our own vehicles.', img: 'collected', alt: 'Used food containers being loaded into an InfinityBox vehicle' },
	{ t: 'Washed', d: 'Washed at our own facility, using a fraction of the water of an open-tap kitchen.', img: 'washed', alt: 'Freshly washed red and blue food containers' },
	{ t: 'Checked', d: 'Every batch is checked before it is packed.', img: 'checked', alt: 'Gloved hands checking a clean plate' },
	{ t: 'Returned', d: 'Back at your cafeteria, ready for the next service.', img: 'returned', alt: 'Clean containers stacked and ready to load for return' },
];

const journey = [
	{ k: 'Where we started', t: 'Onsite dishwashing', d: 'Trained teams running dish areas inside client kitchens.' },
	{ k: 'Today', t: 'Offsite warewashing', d: 'Our own central facilities in four cities, washing 4 lakh+ items a day.' },
	{ k: 'New', t: 'Bottle washing', d: 'Glass bottles washed and returned for reuse, for breweries.', green: true, href: '/bottle-washing-and-palletization' },
];

// Investors as listed by Shashwat on 3 Dec 2026 (logos used with permission). Logos are shown white on the dark page.
const investors: { name: string; logo?: string; h: string }[] = [
	{ name: 'Rainmatter', logo: '/images/investors/rainmatter.svg', h: 'h-10' },
	{ name: 'Capital A', logo: '/images/investors/capital-a.png', h: 'h-9' },
	{ name: 'WEH Ventures', logo: '/images/investors/weh-ventures.png', h: 'h-11' },
	{ name: 'Spectrum Impact', logo: '/images/investors/spectrum-impact.svg', h: 'h-10' },
	{ name: 'Enrission India Capital', logo: '/images/investors/enrission-india-capital.png', h: 'h-12' },
	{ name: 'AAR EM Ventures', h: '' },
];

const pedigree: Record<string, string> = { 'Yasaswini Rallabandi': 'ex-Compass', 'Piyush Kumar Khan': 'ex-Amazon' };

const H2 = 'text-[40px] md:text-[64px] xl:text-[76px] leading-[0.98] !tracking-[-0.04em]';

export default function Home() {
	return (
		<div className={`ib-v2 ib-home ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
			<SiteNav />
			<div className='relative'>
				<main className='relative z-10 bg-[#0A0B0A]'>
					<RippleHero />

					{/* Scale */}
					<section aria-label='Scale'>
						<Container className='pt-24 pb-20 md:pt-32 md:pb-28'>
							<Label className='text-[#8E978C]'>01 — Scale</Label>
							<div className='mt-12 grid gap-x-10 border-t ib-rule-d sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.7fr_1.3fr]'>
								{scale.map((s) => (
									<div key={s.v} className='pt-9'>
										<p className={`ib-display text-[56px] leading-none font-semibold tracking-[-0.04em] md:text-[80px] ${s.green ? 'text-[#4FD618]' : ''}`}>{s.v}</p>
										<p className='mt-4 max-w-[260px] leading-relaxed text-[#AEB5AC]'>
											{s.href ? (
												<Link href={s.href} className='underline decoration-white/30 underline-offset-4 hover:text-white'>
													{s.l}
												</Link>
											) : (
												s.l
											)}
										</p>
									</div>
								))}
							</div>
							<p className='mt-14 max-w-3xl text-sm leading-relaxed text-[#8E978C]'>
								Clients and daily volume are our own operating figures for December 2026. Cost and water figures come from our internal calculations, using
								methods certified by EMC.{' '}
								<Link href='/insights/case-studies' className='underline underline-offset-4 hover:text-white'>
									Read the case studies
								</Link>
							</p>
						</Container>
					</section>

					{/* Two service models */}
					<section id='models' className='scroll-mt-20'>
						<Container className='pb-28 md:pb-32'>
							<Label className='text-[#8E978C]'>02 — Services</Label>
							<h2 className={`mt-6 ${H2}`}>Two ways to work with us</h2>
							<div className='mt-12 grid gap-px border ib-rule-d bg-[rgba(242,244,240,.16)] md:grid-cols-2'>
								{models.map((m) => (
									<Link key={m.t} href={m.href} className='ib-trow flex flex-col gap-5 bg-[#0A0B0A] p-8 md:p-12'>
										<Label className='text-[#4FD618]'>{m.k}</Label>
										<h3 className='ib-ttl text-[52px] leading-none !tracking-[-0.04em] transition-colors md:text-[64px]'>{m.t}</h3>
										<p className='max-w-md text-lg leading-relaxed text-[#C3C9C1]'>{m.d}</p>
										<p className='text-[15px] text-[#8E978C]'>{m.a}</p>
										<span aria-hidden='true' className='ib-arrow text-2xl transition-transform'>
											→
										</span>
									</Link>
								))}
							</div>
							<h3 className='ib-label mt-16 text-[#8E978C]'>What we wash</h3>
							<ul className='mt-6 grid border-t ib-rule-d sm:grid-cols-2 lg:grid-cols-4'>
								{wash.map((w) => (
									<li key={w.t} className='border-b ib-rule-d'>
										<Link href={w.href} className='ib-trow flex items-baseline justify-between gap-4 py-6 pr-6'>
											<span className='ib-ttl ib-display text-[22px] font-semibold tracking-[-0.015em] transition-colors'>{w.t}</span>
											<span aria-hidden='true' className='ib-arrow text-xl transition-transform'>
												→
											</span>
										</Link>
									</li>
								))}
							</ul>
						</Container>
					</section>

					{/* Hygiene */}
					<section id='hygiene' className='bg-[#F2F4F0] text-[#0A0B0A]'>
						<Container className='grid gap-14 py-24 md:py-32 lg:grid-cols-2'>
							<div>
								<Label className='text-[#3D6B1F]'>03 — Hygiene first</Label>
								<h2 className={`mt-6 ${H2}`}>Clean you can check.</h2>
								<p className='mt-7 max-w-md text-lg leading-relaxed text-[#3A3F39]'>
									Hygiene is the reason clients move to us, so we test it independently and report it.
								</p>
								<Link href='/contact' className='mt-9 inline-block font-semibold underline underline-offset-[6px]'>
									Reach out to us
								</Link>
							</div>
							<ul className='border-b-[1.5px] border-[#0A0B0A]'>
								{hygiene.map((h, i) => (
									<li key={h.t} className='border-t-[1.5px] border-[#0A0B0A]'>
										<Link href={h.href} className='group flex gap-7 py-7'>
											<span className='ib-label pt-2 text-[#3D6B1F]'>0{i + 1}</span>
											<span>
												<span className='ib-display block text-[24px] font-semibold tracking-[-0.015em] group-hover:underline underline-offset-4 md:text-[26px]'>{h.t}</span>
												<span className='mt-2 block leading-relaxed text-[#3A3F39]'>{h.d}</span>
											</span>
										</Link>
									</li>
								))}
							</ul>
						</Container>
					</section>

					{/* When to call us */}
					<section id='when'>
						<Container className='py-28 md:py-32'>
							<Label className='text-[#8E978C]'>04 — When to call us</Label>
							<h2 className={`mt-6 max-w-3xl ${H2}`}>Most clients call us at one of these moments.</h2>
							<ul className='mt-14 border-t ib-rule-d'>
								{triggers.map((t, i) => (
									<li key={t.t} className='border-b ib-rule-d'>
										<Link href='/contact' className='ib-trow flex flex-wrap items-baseline gap-x-8 gap-y-3 py-7'>
											<span className='ib-label w-12 text-[#4FD618]'>0{i + 1}</span>
											<span className='ib-ttl ib-display flex-[1_1_380px] text-[24px] font-semibold tracking-[-0.02em] transition-colors md:text-[32px]'>{t.t}</span>
											<span className='flex-[1_1_300px] leading-relaxed text-[#AEB5AC]'>{t.d}</span>
											<span aria-hidden='true' className='ib-arrow w-8 text-2xl transition-transform'>
												→
											</span>
										</Link>
									</li>
								))}
							</ul>
							<p className='mt-10 text-[#AEB5AC]'>
								Not sure which fits?{' '}
								<Link href='/contact' className='font-semibold text-white underline underline-offset-4'>
									Talk to us
								</Link>
								.
							</p>
						</Container>
					</section>

					{/* The trip: scroll story */}
					<section className='ib-story' aria-label='How offsite dishwashing works'>
						<Container className='pt-10 pb-32'>
							<Label className='text-[#8E978C]'>05 — From your cafeteria and back</Label>
							<h2 className={`mt-6 mb-20 max-w-4xl ${H2}`}>Every day, 4 lakh+ items make this trip.</h2>
							<div className='flex gap-6 md:gap-12'>
								<div aria-hidden='true' className='relative w-1 shrink-0 rounded bg-white/10'>
									<div className='ib-story-fill absolute inset-0 rounded bg-[#4FD618]' />
								</div>
								<div className='flex min-w-0 flex-1 flex-col gap-24 md:gap-32'>
									{trip.map((s, i) => (
										<div key={s.t} className='ib-story-step grid items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-12'>
											<img src={`/images/home/${s.img}.webp`} alt={s.alt} loading='lazy' className='aspect-[16/10] w-full rounded-md object-cover' />
											<div>
												<Label className='text-[#4FD618]'>0{i + 1}</Label>
												<h3 className='mt-3 text-[44px] leading-none !tracking-[-0.04em] md:text-[56px]'>{s.t}</h3>
												<p className='mt-4 max-w-sm text-lg leading-relaxed text-[#C3C9C1]'>{s.d}</p>
											</div>
										</div>
									))}
									<div className='flex flex-wrap items-baseline gap-x-16 gap-y-6 border-t ib-rule-d pt-12'>
										<p className='ib-display text-[56px] leading-none font-semibold tracking-[-0.04em] text-[#4FD618] md:text-[84px]'>9 lakh litres</p>
										<p className='flex-[1_1_340px] text-lg leading-relaxed text-[#C3C9C1]'>
											of water saved in a year at one Bengaluru campus (<Link href='/insights/case-studies' className='text-white underline underline-offset-4'>case study</Link>). Up to 30% water and energy saving, and a sustainability report clients use for their ESG
											reporting.{' '}
											<Link href='/sustainability' className='text-white underline underline-offset-4'>
												Sustainability
											</Link>
										</p>
									</div>
								</div>
							</div>
						</Container>
					</section>

					{/* Growth, investors, leadership */}
					<section id='about' className='border-t ib-rule-d'>
						<Container className='py-28 md:py-32'>
							<Label className='text-[#8E978C]'>06 — Built to scale</Label>
							<h2 className={`mt-6 max-w-4xl ${H2}`}>From one kitchen&apos;s dish area to a network of washing facilities.</h2>
							<div className='mt-16 grid gap-10 border-t ib-rule-d pt-8 md:grid-cols-3'>
								{journey.map((j) => (
									<div key={j.t}>
										<Label className={j.green ? 'text-[#4FD618]' : 'text-[#8E978C]'}>{j.k}</Label>
										{j.href ? (
											<Link href={j.href} className='ib-display mt-4 block text-[24px] font-semibold tracking-[-0.015em] underline decoration-[#4FD618] underline-offset-[6px] hover:text-[#4FD618] md:text-[26px]'>
												{j.t} →
											</Link>
										) : (
											<p className='ib-display mt-4 text-[24px] font-semibold tracking-[-0.015em] md:text-[26px]'>{j.t}</p>
										)}
										<p className='mt-2 leading-relaxed text-[#AEB5AC]'>{j.d}</p>
									</div>
								))}
							</div>

							<Label className='mt-24 block text-[#8E978C]'>Backed by</Label>
							<ul className='mt-9 flex flex-wrap items-center gap-x-16 gap-y-10'>
								{investors.map((v) => (
									<li key={v.name}>
										{v.logo ? (
											<img src={v.logo} alt={v.name} loading='lazy' className={`${v.h} w-auto brightness-0 invert`} />
										) : (
											<span className='ib-display text-[22px] font-semibold'>{v.name}</span>
										)}
									</li>
								))}
							</ul>
							<p className='mt-7 text-[15px] text-[#8E978C]'>With angels Dhyanesh Shah (Mosaic Wellness) and Sachin Oswal.</p>

							<div className='mt-24 flex flex-wrap items-baseline justify-between gap-4'>
								<Label className='text-[#8E978C]'>Leadership</Label>
								<Link href='/about-us/leadership' className='text-[15px] text-[#AEB5AC] underline underline-offset-4 hover:text-white'>
									Meet the team
								</Link>
							</div>
							<p className='mt-6 max-w-3xl text-lg leading-relaxed text-[#C3C9C1]'>
								InfinityBox is run by operators. Founder Shashwat Gangwal worked at McKinsey and in impact investing before starting the company with co-founder Keshav Godala, who came from Société Générale. The leaders who run our sales, sites, bottle line and technology bring experience from Compass Group, Amazon and ANZ, and between them they keep onsite and offsite dishwashing running in six cities, every day.
							</p>
							<ul className='mt-10 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-4 lg:grid-cols-7'>
								{team.map((m) => (
									<li key={m.name}>
										<img src={m.image} alt={m.name} loading='lazy' className='aspect-[4/5] w-full rounded object-cover grayscale contrast-105' />
										<p className='mt-3.5 font-semibold'>{m.name}</p>
										<p className='mt-1 text-sm leading-snug text-[#AEB5AC]'>
											{m.role}
											{pedigree[m.name] ? ` · ${pedigree[m.name]}` : ''}
										</p>
									</li>
								))}
							</ul>
						</Container>
					</section>
				</main>

				{/* Final CTA, revealed from under the page as it scrolls away */}
				<section className='sticky bottom-0 z-0 bg-[#4FD618] text-[#0A0B0A]'>
					<Container className='py-24 md:py-32'>
						<h2 className='max-w-6xl text-[56px] leading-[0.9] !tracking-[-0.05em] md:text-[110px] xl:text-[140px]'>Leave dishwashing to us.</h2>
						<div className='mt-12 flex flex-wrap gap-3'>
							<Link href='/contact' className='ib-btn ib-btn-ink px-7'>
								Discuss your requirements
							</Link>
						</div>
					</Container>
				</section>
			</div>
			<SiteFooter />
		</div>
	);
}
