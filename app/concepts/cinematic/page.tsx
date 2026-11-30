import Link from 'next/link';
import { ConceptBar, facts } from '../shared';

// Concept B: Cinematic Infrastructure. Dark, full-bleed footage, numbered chapters.
const Chapter = ({ n, t }: { n: string; t: string }) => (
	<div className='flex items-center gap-4 text-white/60' style={{ fontFamily: 'var(--font-mono)' }}>
		<span className='text-xs tracking-[0.2em]'>{n}</span>
		<span className='h-px w-12 bg-white/30' />
		<span className='text-xs uppercase tracking-[0.2em]'>{t}</span>
	</div>
);

export default function Cinematic() {
	return (
		<main className='bg-black text-white min-h-screen' style={{ fontFamily: 'var(--font-display)' }}>
			{/* Hero: full-screen film */}
			<section className='relative isolate h-[100svh] min-h-[640px] overflow-hidden'>
				<video className='absolute inset-0 -z-10 h-full w-full object-cover' autoPlay muted loop playsInline poster='/images/ops/cambros-rows.webp' aria-hidden='true'>
					<source src='/images/ops/cambro-loop.mp4' type='video/mp4' />
				</video>
				<div className='absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/30 to-black/50' />
				<nav className='absolute top-0 inset-x-0 px-6 lg:px-12 h-20 flex items-center justify-between'>
					<span className='text-xl font-bold tracking-tight'>InfinityBox</span>
					<div className='hidden md:flex gap-8 text-sm text-white/70'>
						<span>Services</span>
						<span>Industries</span>
						<span>About</span>
						<span>Insights</span>
					</div>
					<Link href='/contact' className='rounded-full border border-white/40 px-5 py-2 text-sm hover:bg-white hover:text-black'>
						Talk to us
					</Link>
				</nav>
				<div className='absolute bottom-0 inset-x-0 px-6 lg:px-12 pb-14'>
					<Chapter n='00' t='Commercial dishwashing as a service' />
					<h1 className='mt-6 text-[52px] md:text-[120px] font-extrabold leading-[0.9] tracking-[-0.045em] max-w-6xl'>
						Commercial dishwashing, handled.
					</h1>
					<div className='mt-8 flex flex-wrap items-end justify-between gap-6'>
						<p className='max-w-xl text-lg text-white/75'>
							For corporate cafeterias, campuses, hospitals and caterers. Onsite in six Indian cities, offsite in four.
						</p>
						<Link href='/contact' className='rounded-full bg-white text-black px-7 py-4 font-semibold'>
							Discuss your dishwashing requirements
						</Link>
					</div>
				</div>
			</section>

			{/* 01 Scale */}
			<section className='relative isolate min-h-[90vh] flex items-center overflow-hidden'>
				<img src='/images/ops/clean-plates-stack.webp' alt='Stacks of clean plates at an InfinityBox facility' loading='lazy' className='absolute inset-0 -z-10 h-full w-full object-cover opacity-60' />
				<div className='absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-transparent' />
				<div className='px-6 lg:px-12 w-full'>
					<Chapter n='01' t='Scale' />
					<p className='mt-8 text-[72px] md:text-[180px] font-extrabold leading-[0.85] tracking-[-0.05em]'>4,00,000+</p>
					<p className='mt-4 text-2xl md:text-3xl text-white/80'>items washed every day.</p>
					<div className='mt-14 flex flex-wrap gap-12'>
						{facts.scale.slice(1).map((f) => (
							<div key={f.l}>
								<p className='text-5xl font-bold'>{f.v}</p>
								<p className='text-white/60 mt-1'>{f.l}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* 02 Models */}
			<section className='px-6 lg:px-12 py-24'>
				<Chapter n='02' t='Two service models' />
				<div className='mt-10 grid md:grid-cols-2 gap-px bg-white/15'>
					{[
						{ t: 'Onsite', d: 'Our team runs dishwashing inside your kitchen. All six cities.', img: 'qc-table', href: '/onsite-dishwashing' },
						{ t: 'Offsite', d: 'We collect, wash at our own facilities and return. Four cities.', img: 'crates-move', href: '/offsite-dishwashing' },
					].map((m) => (
						<Link key={m.t} href={m.href} className='group relative isolate h-[70vh] min-h-[480px] overflow-hidden bg-black flex items-end p-8 md:p-12'>
							<img src={`/images/ops/${m.img}.webp`} alt='' loading='lazy' className='absolute inset-0 -z-10 h-full w-full object-cover opacity-50 transition duration-700 group-hover:opacity-70 group-hover:scale-[1.03]' />
							<div className='absolute inset-0 -z-10 bg-gradient-to-t from-black to-transparent' />
							<div>
								<p className='text-6xl md:text-8xl font-extrabold tracking-[-0.04em]'>{m.t}</p>
								<p className='mt-4 text-lg text-white/75 max-w-sm'>{m.d}</p>
							</div>
						</Link>
					))}
				</div>
			</section>

			{/* 03 Coverage */}
			<section className='px-6 lg:px-12 py-24 border-t border-white/10'>
				<Chapter n='03' t='Where we work' />
				<ul className='mt-10'>
					{facts.cities.map((c) => (
						<li key={c.n} className='flex items-baseline justify-between border-b border-white/10 py-5'>
							<span className='text-4xl md:text-7xl font-bold tracking-[-0.03em]'>{c.n}</span>
							<span className='text-sm text-white/60' style={{ fontFamily: 'var(--font-mono)' }}>
								ONSITE{c.offsite ? ' · OFFSITE' : ''}
							</span>
						</li>
					))}
				</ul>
			</section>

			{/* 04 Proof */}
			<section className='px-6 lg:px-12 py-24 border-t border-white/10'>
				<Chapter n='04' t='Documented results' />
				<div className='mt-12 grid md:grid-cols-3 gap-12'>
					{[
						['30%', 'lower dishwashing cost at an enterprise campus in Bengaluru'],
						['9 lakh', 'litres of water saved a year at the same campus'],
						['15%', 'lower dishwashing cost across 13 locations'],
					].map(([v, l]) => (
						<div key={l}>
							<p className='text-7xl md:text-8xl font-extrabold tracking-[-0.04em]'>{v}</p>
							<p className='mt-3 text-white/70 max-w-xs'>{l}</p>
						</div>
					))}
				</div>
				<p className='mt-16 max-w-2xl text-white/60'>Up to 30% water and energy saving. {facts.esg}</p>
			</section>

			{/* CTA */}
			<section className='relative isolate overflow-hidden'>
				<img src='/images/ops/cambros-close.webp' alt='' loading='lazy' className='absolute inset-0 -z-10 h-full w-full object-cover opacity-40' />
				<div className='absolute inset-0 -z-10 bg-black/50' />
				<div className='px-6 lg:px-12 py-32 md:py-48'>
					<h2 className='text-5xl md:text-[110px] font-extrabold leading-[0.9] tracking-[-0.045em] max-w-6xl'>Leave dishwashing to us.</h2>
					<Link href='/contact' className='inline-block mt-12 rounded-full bg-white text-black px-8 py-4 font-semibold'>
						Discuss your dishwashing requirements
					</Link>
				</div>
			</section>
			<ConceptBar name='B · Cinematic Infrastructure' dark />
		</main>
	);
}
