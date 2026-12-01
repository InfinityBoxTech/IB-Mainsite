// Abstract coverage graphic: six cities at approximate relative positions on a faint grid.
// Deliberately not a map outline (no boundary depiction), no facility pins, no addresses.
const cities = [
	{ n: 'Delhi NCR', lat: 28.6, lon: 77.2, off: true, lx: 18, ly: 5 },
	{ n: 'Mumbai', lat: 19.08, lon: 72.88, off: true, lx: -18, ly: 5, end: true },
	{ n: 'Pune', lat: 18.52, lon: 73.86, off: false, lx: 16, ly: 22 },
	{ n: 'Hyderabad', lat: 17.39, lon: 78.49, off: true, lx: 18, ly: 5 },
	{ n: 'Bengaluru', lat: 12.97, lon: 77.59, off: true, lx: -18, ly: 5, end: true },
	{ n: 'Chennai', lat: 13.08, lon: 80.27, off: false, lx: 16, ly: 5 },
];
const K = 46;
const X = (lon: number) => 60 + (lon - 72) * K;
const Y = (lat: number) => 40 + (29.5 - lat) * K;

export default function CoverageGraphic() {
	return (
		<figure>
			<svg viewBox='0 0 600 840' className='w-full h-auto' role='img' aria-label='InfinityBox coverage: onsite service in Delhi NCR, Mumbai, Pune, Hyderabad, Bengaluru and Chennai; offsite service also in Delhi NCR, Mumbai, Hyderabad and Bengaluru'>
				{Array.from({ length: 11 }).map((_, i) => (
					<line key={`v${i}`} x1={20 + i * 55} y1={0} x2={20 + i * 55} y2={840} stroke='#10251D' strokeOpacity='0.08' />
				))}
				{Array.from({ length: 16 }).map((_, i) => (
					<line key={`h${i}`} x1={0} y1={20 + i * 55} x2={600} y2={20 + i * 55} stroke='#10251D' strokeOpacity='0.08' />
				))}
				{cities.map((c) => (
					<g key={c.n}>
						{c.off && <circle cx={X(c.lon)} cy={Y(c.lat)} r='15' fill='none' stroke='#10251D' strokeWidth='2' />}
						<circle cx={X(c.lon)} cy={Y(c.lat)} r='7' fill='#10251D' />
						<text
							x={X(c.lon) + c.lx}
							y={Y(c.lat) + c.ly}
							textAnchor={c.end ? 'end' : 'start'}
							fontSize='20'
							fontWeight='600'
							fill='#10251D'
							style={{ fontFamily: 'var(--font-gs), sans-serif' }}
						>
							{c.n}
						</text>
					</g>
				))}
			</svg>
			<figcaption className='mt-6 flex flex-wrap gap-x-8 gap-y-3'>
				<span className='flex items-center gap-3'>
					<svg width='16' height='16' aria-hidden='true'>
						<circle cx='8' cy='8' r='5' fill='#10251D' />
					</svg>
					<span className='ib-label !text-[12px] md:!text-[11px]'>Solid dot: Onsite service</span>
				</span>
				<span className='flex items-center gap-3'>
					<svg width='34' height='34' aria-hidden='true'>
						<circle cx='17' cy='17' r='14' fill='none' stroke='#10251D' strokeWidth='2' />
						<circle cx='17' cy='17' r='5' fill='#10251D' />
					</svg>
					<span className='ib-label !text-[12px] md:!text-[11px]'>Outer ring: Offsite service also available</span>
				</span>
			</figcaption>
		</figure>
	);
}
