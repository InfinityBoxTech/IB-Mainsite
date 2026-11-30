import Link from 'next/link';
import { ConceptBar, facts } from '../shared';

// Concept A: Industrial Editorial. Paper, ink, one signal colour; big left-aligned type; data as editorial proof.
const ink = '#10251D';
const paper = '#F2F1EA';
const signal = '#B9E64B';

const Mono = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
	<span className={`uppercase tracking-[0.18em] text-[11px] ${className}`} style={{ fontFamily: 'var(--font-mono)' }}>
		{children}
	</span>
);

const wash = [
	{ n: '01', t: 'Plates and cutlery', d: 'For corporate cafeterias, tech parks and hospitals.', img: 'clean-plates-stack-2', href: '/plate-and-cutlery-washing' },
	{ n: '02', t: 'Glassware', d: 'For cafeterias, campuses and large events.', img: '', href: '/glassware-washing' },
	{ n: '03', t: 'Cambros and crates', d: 'For corporate catering companies.', img: 'cambros-rows', href: '/crate-washing' },
	{ n: '04', t: 'Bottles', d: 'Washing and palletization for breweries, up to 7 lakh bottles a day.', img: '', href: '/bottle-washing-and-palletization' },
];

export default function IndustrialEditorial() {
	return (
		<main style={{ background: paper, color: ink, fontFamily: 'var(--font-display)' }} className='min-h-screen'>
			{/* Nav */}
			<nav style={{ background: ink }} className='sticky top-0 z-40 text-white'>
				<div className='mx-auto max-w-[1440px] px-6 lg:px-12 h-16 flex items-center justify-between'>
					<span className='text-xl font-bold tracking-tight'>
						Infinity<span style={{ color: signal }}>Box</span>
					</span>
					<div className='hidden md:flex gap-8 text-sm text-white/80'>
						<span>Services</span>
						<span>Industries</span>
						<span>About</span>
						<span>Insights</span>
					</div>
					<Link href='/contact' style={{ background: signal, color: ink }} className='rounded-full px-5 py-2 text-sm font-semibold'>
						Talk to us
					</Link>
				</div>
			</nav>

			{/* Hero */}
			<section className='mx-auto max-w-[1440px] px-6 lg:px-12 pt-16 md:pt-24 pb-20 grid lg:grid-cols-12 gap-10 items-end'>
				<div className='lg:col-span-7'>
					<Mono>The work behind every meal</Mono>
					<h1 className='mt-6 text-[44px] leading-[1.02] md:text-[88px] font-extrabold tracking-[-0.035em]'>Commercial dishwashing, handled.</h1>
					<p className='mt-8 max-w-xl text-lg md:text-xl leading-relaxed' style={{ color: `${ink}cc` }}>
						InfinityBox runs dishwashing for corporate cafeterias, campuses, hospitals and caterers. Onsite in six Indian cities, offsite in four.
					</p>
					<div className='mt-10 flex flex-wrap items-center gap-6'>
						<Link href='/contact' style={{ background: ink }} className='rounded-full px-7 py-4 text-white font-semibold'>
							Discuss your dishwashing requirements
						</Link>
						<Link href='#models' className='font-semibold underline underline-offset-4'>
							Explore our service models
						</Link>
					</div>
				</div>
				<figure className='lg:col-span-5'>
					<div className='aspect-[4/5] overflow-hidden border' style={{ borderColor: `${ink}33` }}>
						<video className='h-full w-full object-cover' autoPlay muted loop playsInline poster='/images/ops/clean-plates-stack.webp' aria-hidden='true'>
							<source src='/images/ops/hero-loop.mp4' type='video/mp4' />
						</video>
					</div>
					<figcaption className='mt-3 flex justify-between'>
						<Mono>Our own facility</Mono>
						<Mono>Clean, checked, stacked</Mono>
					</figcaption>
				</figure>
			</section>

			{/* Scale */}
			<section className='border-y' style={{ borderColor: `${ink}26` }}>
				<div className='mx-auto max-w-[1440px] px-6 lg:px-12 grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x' style={{ borderColor: `${ink}26` }}>
					{facts.scale.map((f) => (
						<div key={f.l} className='py-10 md:px-8 first:md:pl-0'>
							<p className='text-6xl md:text-[96px] font-extrabold tracking-[-0.04em] leading-none'>{f.v}</p>
							<Mono className='block mt-4'>{f.l}</Mono>
						</div>
					))}
				</div>
			</section>

			{/* Models */}
			<section id='models' className='mx-auto max-w-[1440px] px-6 lg:px-12 py-24'>
				<div className='grid lg:grid-cols-12 gap-6 mb-14'>
					<Mono className='lg:col-span-3'>Two service models</Mono>
					<h2 className='lg:col-span-9 text-4xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.05]'>Two ways to run your dishwashing.</h2>
				</div>
				{[
					{ t: 'Onsite', d: 'Our team runs dishwashing inside your kitchen.', a: 'Available in all six cities', img: 'qc-table', href: '/onsite-dishwashing' },
					{ t: 'Offsite', d: 'We collect used items, wash them at our own facilities and return them clean.', a: 'Available in four cities', img: 'crates-move', href: '/offsite-dishwashing' },
				].map((m, i) => (
					<Link key={m.t} href={m.href} className={`group grid md:grid-cols-12 gap-6 md:gap-10 items-center border-t py-10`} style={{ borderColor: `${ink}26` }}>
						<div className={`md:col-span-7 aspect-[16/9] overflow-hidden ${i % 2 ? 'md:order-last' : ''}`}>
							<img src={`/images/ops/${m.img}.webp`} alt='' loading='lazy' className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]' />
						</div>
						<div className='md:col-span-5'>
							<p className='text-5xl md:text-7xl font-extrabold tracking-[-0.04em]'>{m.t}</p>
							<p className='mt-4 text-xl leading-relaxed'>{m.d}</p>
							<Mono className='block mt-6'>{m.a} →</Mono>
						</div>
					</Link>
				))}
			</section>

			{/* What we wash */}
			<section style={{ background: ink }} className='text-white'>
				<div className='mx-auto max-w-[1440px] px-6 lg:px-12 py-24'>
					<div className='grid lg:grid-cols-12 gap-6 mb-12'>
						<Mono className='lg:col-span-3 text-white/60'>What we wash</Mono>
						<h2 className='lg:col-span-9 text-4xl md:text-6xl font-bold tracking-[-0.03em]'>Everything that comes back from the counter.</h2>
					</div>
					<ul>
						{wash.map((w) => (
							<li key={w.n}>
								<Link href={w.href} className='group grid grid-cols-12 gap-4 items-center border-t border-white/15 py-7'>
									<Mono className='col-span-2 md:col-span-1 text-white/50'>{w.n}</Mono>
									<span className='col-span-10 md:col-span-4 text-3xl md:text-4xl font-bold tracking-tight group-hover:underline underline-offset-8' style={{ textDecorationColor: signal }}>
										{w.t}
									</span>
									<span className='col-span-12 md:col-span-4 text-white/70'>{w.d}</span>
									<span className='hidden md:block md:col-span-3'>
										{w.img ? (
											<img src={`/images/ops/${w.img}-sm.webp`} alt='' loading='lazy' className='h-24 w-full object-cover opacity-80 group-hover:opacity-100' />
										) : (
											<span className='block h-24' />
										)}
									</span>
								</Link>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* People */}
			<section className='relative isolate min-h-[70vh] flex items-end overflow-hidden'>
				<img src='/images/ops/clean-plates-stack.webp' alt='InfinityBox team member checking stacks of clean plates' loading='lazy' className='absolute inset-0 -z-10 h-full w-full object-cover' />
				<div className='absolute inset-0 -z-10' style={{ background: `linear-gradient(to top, ${ink}f2, ${ink}33 60%, transparent)` }} />
				<div className='mx-auto max-w-[1440px] w-full px-6 lg:px-12 pb-16 text-white'>
					<h2 className='text-5xl md:text-8xl font-extrabold tracking-[-0.04em] leading-[0.95] max-w-4xl'>Our own teams. Our own facilities.</h2>
				</div>
			</section>

			{/* Results */}
			<section className='mx-auto max-w-[1440px] px-6 lg:px-12 py-24 grid lg:grid-cols-12 gap-10'>
				<div className='lg:col-span-3'>
					<Mono>Documented results</Mono>
				</div>
				<div className='lg:col-span-9 grid md:grid-cols-2 gap-10'>
					<article className='md:col-span-2 border-t pt-8' style={{ borderColor: ink }}>
						<Mono>Enterprise campus, Bengaluru · offsite</Mono>
						<div className='mt-6 grid sm:grid-cols-3 gap-8'>
							<div>
								<p className='text-6xl md:text-8xl font-extrabold tracking-[-0.04em]'>30%</p>
								<p className='mt-2'>lower dishwashing cost</p>
							</div>
							<div>
								<p className='text-6xl md:text-8xl font-extrabold tracking-[-0.04em]'>9L</p>
								<p className='mt-2'>litres of water saved a year</p>
							</div>
							<div>
								<p className='text-6xl md:text-8xl font-extrabold tracking-[-0.04em]'>41t</p>
								<p className='mt-2'>less waste a year</p>
							</div>
						</div>
					</article>
					<article className='border-t pt-8' style={{ borderColor: `${ink}40` }}>
						<Mono>Multi-site enterprise · 13 locations</Mono>
						<p className='mt-4 text-5xl font-extrabold tracking-[-0.04em]'>15%</p>
						<p className='mt-1'>lower dishwashing cost, 15 lakh litres of water saved a year</p>
					</article>
					<article className='border-t pt-8' style={{ borderColor: `${ink}40` }}>
						<Mono>Sustainability reporting</Mono>
						<p className='mt-4 text-5xl font-extrabold tracking-[-0.04em]'>Up to 30%</p>
						<p className='mt-1'>water and energy saving. {facts.esg}</p>
					</article>
				</div>
			</section>

			{/* CTA */}
			<section style={{ background: ink }} className='text-white'>
				<div className='mx-auto max-w-[1440px] px-6 lg:px-12 py-24 md:py-32'>
					<h2 className='text-5xl md:text-[96px] font-extrabold tracking-[-0.04em] leading-[0.95] max-w-5xl'>
						Your cafeteria has enough to manage. <span style={{ color: signal }}>Leave dishwashing to us.</span>
					</h2>
					<Link href='/contact' style={{ background: signal, color: ink }} className='inline-block mt-12 rounded-full px-8 py-4 font-semibold'>
						Discuss your dishwashing requirements
					</Link>
				</div>
			</section>
			<ConceptBar name='A · Industrial Editorial' />
		</main>
	);
}
