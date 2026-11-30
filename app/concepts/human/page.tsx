import Link from 'next/link';
import { ConceptBar, facts, leaders } from '../shared';

// Concept C: Human Operations. Light, warm, serif voice; people first.
const cream = '#FBF8F3';
const forest = '#1F3D2B';
const serif = { fontFamily: 'var(--font-serif)' } as const;

export default function Human() {
	return (
		<main style={{ background: cream, color: forest, fontFamily: 'var(--font-display)' }} className='min-h-screen'>
			<nav className='mx-auto max-w-7xl px-6 h-20 flex items-center justify-between'>
				<img src='/IBlogo.jpeg' alt='InfinityBox' className='h-9 mix-blend-multiply' />
				<div className='hidden md:flex gap-8 text-sm'>
					<span>Services</span>
					<span>Industries</span>
					<span>About</span>
					<span>Insights</span>
				</div>
				<Link href='/contact' className='rounded-full px-5 py-2 text-sm font-semibold text-white' style={{ background: forest }}>
					Talk to us
				</Link>
			</nav>

			{/* Hero */}
			<section className='mx-auto max-w-7xl px-6 pt-10 pb-20 grid lg:grid-cols-2 gap-12 items-center'>
				<div>
					<p className='text-sm font-semibold tracking-wide text-emerald-700'>Commercial dishwashing as a service</p>
					<h1 className='mt-5 text-5xl md:text-7xl leading-[1.02] tracking-tight' style={serif}>
						Behind every clean plate is a team that runs it every day.
					</h1>
					<p className='mt-7 text-lg md:text-xl leading-relaxed text-[#1F3D2B]/80 max-w-xl'>
						InfinityBox runs dishwashing for corporate cafeterias, campuses, hospitals and caterers, onsite in six Indian cities and offsite at our own facilities in four.
					</p>
					<div className='mt-9 flex flex-wrap gap-4'>
						<Link href='/contact' className='rounded-full px-7 py-4 font-semibold text-white' style={{ background: forest }}>
							Discuss your dishwashing requirements
						</Link>
						<Link href='/about-us/leadership' className='rounded-full px-7 py-4 font-semibold border' style={{ borderColor: forest }}>
							Meet the team
						</Link>
					</div>
				</div>
				<div className='relative'>
					<div className='aspect-[4/5] overflow-hidden rounded-[2.5rem]'>
						<video className='h-full w-full object-cover' autoPlay muted loop playsInline poster='/images/ops/clean-plates-stack.webp' aria-hidden='true'>
							<source src='/images/ops/hero-loop.mp4' type='video/mp4' />
						</video>
					</div>
					<div className='absolute -bottom-6 -left-6 rounded-3xl bg-white px-6 py-5 shadow-xl max-w-[260px]'>
						<p className='text-4xl font-bold' style={serif}>
							4 lakh+
						</p>
						<p className='text-sm text-[#1F3D2B]/70'>items washed a day, by our own teams</p>
					</div>
				</div>
			</section>

			{/* What changes */}
			<section className='mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-3 gap-10 border-t border-[#1F3D2B]/15'>
				{[
					['One partner runs it', 'Our people run dishwashing in your kitchen, or take it to our own facility and bring everything back clean.'],
					['Onsite or offsite', 'Onsite in Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune. Offsite in the first four.'],
					['A report for your ESG team', `Up to 30% water and energy saving. ${facts.esg}`],
				].map(([t, d]) => (
					<div key={t}>
						<h3 className='text-3xl' style={serif}>
							{t}
						</h3>
						<p className='mt-3 text-[#1F3D2B]/75 leading-relaxed'>{d}</p>
					</div>
				))}
			</section>

			{/* People */}
			<section className='py-20' style={{ background: forest }}>
				<div className='mx-auto max-w-7xl px-6 text-white'>
					<h2 className='text-4xl md:text-6xl max-w-3xl leading-tight' style={serif}>
						The people accountable to you.
					</h2>
					<ul className='mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5'>
						{leaders.map((l) => (
							<li key={l.n}>
								<div className='aspect-[4/5] overflow-hidden rounded-2xl bg-white/10'>
									<img src={l.i} alt={l.n} loading='lazy' className='h-full w-full object-cover object-top grayscale contrast-110' />
								</div>
								<p className='mt-3 font-semibold leading-tight'>{l.n}</p>
								<p className='text-sm text-white/60'>{l.r}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* On the floor */}
			<section className='mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-5 gap-6 items-end'>
				<div className='lg:col-span-3 aspect-[16/10] overflow-hidden rounded-[2rem]'>
					<img src='/images/ops/qc-table.webp' alt='InfinityBox team checking clean plates' loading='lazy' className='h-full w-full object-cover' />
				</div>
				<div className='lg:col-span-2'>
					<div className='aspect-[4/3] overflow-hidden rounded-[2rem]'>
						<img src='/images/ops/crates-move-sm.webp' alt='InfinityBox team moving crates of clean plates' loading='lazy' className='h-full w-full object-cover' />
					</div>
					<h2 className='mt-8 text-4xl leading-tight' style={serif}>
						Our own teams. Our own facilities.
					</h2>
				</div>
			</section>

			{/* Results */}
			<section className='mx-auto max-w-7xl px-6 pb-24'>
				<div className='rounded-[2.5rem] bg-white p-10 md:p-16 grid md:grid-cols-3 gap-10'>
					<p className='md:col-span-3 text-sm font-semibold text-emerald-700'>What clients have measured</p>
					{[
						['30%', 'lower dishwashing cost at an enterprise campus in Bengaluru, with 9 lakh litres of water saved a year'],
						['15%', 'lower dishwashing cost across a 13-location enterprise, with 15 lakh litres of water saved a year'],
						['Up to 30%', 'water and energy saving with InfinityBox'],
					].map(([v, l]) => (
						<div key={l}>
							<p className='text-6xl' style={serif}>
								{v}
							</p>
							<p className='mt-3 text-[#1F3D2B]/75'>{l}</p>
						</div>
					))}
				</div>
			</section>

			{/* CTA */}
			<section className='mx-auto max-w-7xl px-6 pb-28 text-center'>
				<h2 className='text-5xl md:text-7xl leading-tight' style={serif}>
					Let us take dishwashing off your team&apos;s hands.
				</h2>
				<Link href='/contact' className='inline-block mt-10 rounded-full px-8 py-4 font-semibold text-white' style={{ background: forest }}>
					Discuss your dishwashing requirements
				</Link>
			</section>
			<ConceptBar name='C · Human Operations' />
		</main>
	);
}
