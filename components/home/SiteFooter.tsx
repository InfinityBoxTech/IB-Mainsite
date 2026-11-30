import Link from 'next/link';

const groups = [
	{
		t: 'Services',
		l: [
			['Dishwashing as a service', '/what-we-do/hygiene-solutions'],
			['Onsite dishwashing', '/onsite-dishwashing'],
			['Offsite dishwashing', '/offsite-dishwashing'],
			['Hygiene', '/hygiene'],
			['Sustainability', '/sustainability'],
			['Plates and cutlery', '/plate-and-cutlery-washing'],
			['Glassware', '/glassware-washing'],
			['Cambros and crates', '/crate-washing'],
			['Bottle washing and palletization', '/bottle-washing-and-palletization'],
		],
	},
	{
		t: 'Industries',
		l: [
			['Corporates and tech parks', '/who-we-serve/corporates'],
			['Colleges and campuses', '/who-we-serve/education'],
			['Hospitals', '/who-we-serve/healthcare'],
			['Caterers and food service', '/who-we-serve/hospitality'],
			['Breweries and industrial', '/who-we-serve/industrial'],
		],
	},
	{
		t: 'Company',
		l: [
			['About', '/about-us'],
			['Team', '/about-us/leadership'],
			['Careers', '/about-us/careers'],
			['Contact', '/contact'],
		],
	},
	{
		t: 'Resources',
		l: [
			['Case studies', '/insights/case-studies'],
			['Dishwashing by city', '/dishwashing'],
			['In-house vs outsourced costs', '/in-house-vs-outsourced-dishwashing'],
			['FAQ', '/faq'],
		],
	},
];

export default function SiteFooter() {
	return (
		<footer className='bg-[#10251D] text-white'>
			<div className='mx-auto max-w-[1440px] px-4 md:px-8 lg:px-12 pt-20 pb-10'>
				<div className='grid gap-12 lg:grid-cols-12'>
					<div className='lg:col-span-4'>
						<img src='/brand/infinitybox-logo-white.png' alt='InfinityBox' className='h-10 w-auto' />
						<p className='mt-6 max-w-sm text-white/70 leading-relaxed'>
							Commercial dishwashing as a service. Onsite in six Indian cities; offsite in Bengaluru, Hyderabad, Mumbai and Delhi NCR.
						</p>
						<p className='mt-6 text-white/70'>
							<a href='mailto:admin@getinfinitybox.com' className='underline underline-offset-4 hover:text-white'>
								admin@getinfinitybox.com
							</a>
						</p>
						<p className='mt-2 text-white/50 text-sm'>Head office: Hustlehub Tech Park, HSR Layout, Bengaluru 560102</p>
					</div>
					{groups.map((g) => (
						<div key={g.t} className='lg:col-span-2'>
							<p className='ib-label text-white/50'>{g.t}</p>
							<ul className='mt-4 space-y-2.5'>
								{g.l.map(([n, h]) => (
									<li key={h}>
										<Link href={h} className='text-white/80 hover:text-white'>
											{n}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
				<div className='mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/50'>
					<p>© 2026 InfinityBox Private Limited</p>
					<div className='flex gap-6'>
						<a href='https://www.linkedin.com/company/infinitybox/' target='_blank' rel='noopener noreferrer' className='hover:text-white'>
							LinkedIn
						</a>
						<a href='https://instagram.com/getinfinitybox' target='_blank' rel='noopener noreferrer' className='hover:text-white'>
							Instagram
						</a>
						<Link href='/privacy-policy' className='hover:text-white'>
							Privacy
						</Link>
						<Link href='/terms-of-service' className='hover:text-white'>
							Terms
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}
