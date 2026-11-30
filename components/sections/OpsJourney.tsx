// "From your cafeteria and back": five real frames from our own facility footage.
const steps = [
	{ n: '01', title: 'Collected from your site', img: 'van-loading', alt: 'InfinityBox team loading Cambros into a delivery van' },
	{ n: '02', title: 'Washed at our own facility', img: 'team-cambros', alt: 'InfinityBox team at work in a washing facility' },
	{ n: '03', title: 'Checked and stacked', img: 'clean-plates-stack', alt: 'Stacks of clean plates checked by an InfinityBox team member' },
	{ n: '04', title: 'Packed in crates', img: 'crates-pack', alt: 'Clean plates being packed into blue crates' },
	{ n: '05', title: 'Back to your cafeteria', img: 'truck-dispatch', alt: 'Cambros loaded onto a truck for return' },
];

export default function OpsJourney({
	eyebrow = 'Offsite dishwashing',
	title = 'From your cafeteria and back, every day',
	text = 'This is what offsite dishwashing looks like at InfinityBox. Used plates, cutlery, glassware and Cambros leave your site, are washed at our own facility and come back clean.',
}: {
	eyebrow?: string;
	title?: string;
	text?: string;
}) {
	return (
		<section className='bg-neutral-950 text-white py-20 md:py-28 overflow-hidden'>
			<div className='container-inner mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='max-w-3xl mb-12'>
					<p className='text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-4'>{eyebrow}</p>
					<h2 className='text-3xl md:text-5xl font-bold tracking-tight mb-5'>{title}</h2>
					<p className='text-lg text-neutral-400 leading-relaxed'>{text}</p>
				</div>
				<ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-5'>
					{steps.map((s) => (
						<li key={s.n} className='group relative aspect-[3/4] overflow-hidden rounded-3xl bg-neutral-900'>
							<img
								src={`/images/ops/${s.img}-sm.webp`}
								alt={s.alt}
								loading='lazy'
								className='absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
							/>
							<div className='absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent' />
							<div className='absolute inset-x-0 bottom-0 p-5'>
								<span className='block text-emerald-400 font-mono text-sm mb-1'>{s.n}</span>
								<span className='block text-lg font-semibold leading-snug'>{s.title}</span>
							</div>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
