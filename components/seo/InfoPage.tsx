import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { CONTACT_EMAIL, SITE_URL, cities, services } from '@/data/dishwashing';

// Plain server-rendered layout for the dishwashing pages: every word is in the HTML,
// so search engines and AI crawlers read it without running JavaScript.

export function JsonLd({ data }: { data: object }) {
	return (
		<script
			type='application/ld+json'
			dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
		/>
	);
}

export function breadcrumbs(items: { name: string; path: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [{ name: 'Home', path: '' }, ...items].map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			item: `${SITE_URL}${item.path}`,
		})),
	};
}

export const provider = {
	'@type': 'Organization',
	'@id': `${SITE_URL}/#organization`,
	name: 'InfinityBox',
	url: SITE_URL,
};

export function PageHero({
	eyebrow,
	title,
	children,
	image,
}: {
	eyebrow: string;
	title: string;
	children?: React.ReactNode;
	image?: string; // file name in /images/ops, e.g. 'van-loading'
}) {
	return (
		<section className='relative isolate overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-emerald-950 text-white'>
			{image && (
				<>
					<img src={`/images/ops/${image}.webp`} alt='' className='absolute inset-0 -z-10 h-full w-full object-cover' />
					<div className='absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/30' />
				</>
			)}
			<div className={`container-inner pt-36 pb-16 md:pt-44 max-w-5xl ${image ? 'md:pb-28' : 'md:pb-20'}`}>
				<p className='text-sm font-semibold uppercase tracking-wider text-emerald-400 mb-4'>{eyebrow}</p>
				<h1 className='text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6'>{title}</h1>
				{children && <div className='text-lg md:text-xl text-neutral-300 leading-relaxed max-w-3xl flex flex-col gap-4'>{children}</div>}
			</div>
		</section>
	);
}

// Full-bleed photo break (people-free facility photos only) with one short line.
export function PhotoBreak({ img, alt, title, text }: { img: string; alt: string; title: string; text?: string }) {
	return (
		<section className='relative isolate my-6 flex min-h-[50vh] items-end overflow-hidden bg-neutral-900'>
			<img src={`/images/ops/${img}.webp`} alt={alt} loading='lazy' className='absolute inset-0 -z-10 h-full w-full object-cover' />
			<div className='absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-transparent' />
			<div className='container-inner w-full max-w-5xl pb-10 pt-24 md:pb-14 text-white'>
				<h2 className='max-w-2xl text-3xl md:text-5xl font-bold tracking-tight leading-tight'>{title}</h2>
				{text && <p className='mt-3 max-w-xl text-lg text-neutral-200'>{text}</p>}
			</div>
		</section>
	);
}

export function Section({ title, children }: { title?: string; children: React.ReactNode }) {
	return (
		<section className='container-inner py-10 md:py-12 max-w-5xl'>
			{title && <h2 className='text-2xl md:text-3xl font-bold text-neutral-900 tracking-tight mb-6'>{title}</h2>}
			<div className='text-lg text-neutral-700 leading-relaxed space-y-4'>{children}</div>
		</section>
	);
}

export function CheckList({ items }: { items: string[] }) {
	return (
		<ul className='grid gap-3 sm:grid-cols-2'>
			{items.map((item) => (
				<li key={item} className='flex gap-3 rounded-2xl border-t-4 border-emerald-500 bg-white p-5 shadow-sm ring-1 ring-neutral-200'>
					<span className='mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500' />
					<span>{item}</span>
				</li>
			))}
		</ul>
	);
}

export function Proof({ text }: { text: string }) {
	return (
		<p className='rounded-2xl bg-emerald-100 p-6 text-lg text-emerald-950 ring-1 ring-emerald-200'>
			<strong>Proof: </strong>
			{text}
		</p>
	);
}

export function ContactCTA({ text = 'Tell us about your site and we will come back with the right model for you.' }: { text?: string }) {
	return (
		<section className='container-inner pb-20 pt-6 max-w-5xl'>
			<div className='rounded-[2rem] bg-neutral-900 p-8 md:p-12 text-white'>
				<h2 className='text-2xl md:text-3xl font-bold mb-3'>Talk to InfinityBox</h2>
				<p className='text-neutral-300 mb-8 max-w-2xl'>{text}</p>
				<div className='flex flex-col sm:flex-row gap-4'>
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						className='inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-3.5 font-semibold'
					>
						<Mail className='h-5 w-5' /> Email {CONTACT_EMAIL}
					</a>
					<Link
						href='/contact'
						className='inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-neutral-900'
					>
						Contact form <ArrowRight className='h-5 w-5' />
					</Link>
				</div>
			</div>
		</section>
	);
}

// Cross-links so every service, city and guide page links to the others.
export function RelatedLinks() {
	return (
		<section className='container-inner py-10 max-w-5xl'>
			<div className='grid gap-8 md:grid-cols-3 text-base'>
				<div>
					<h2 className='font-bold text-neutral-900 mb-3'>More from InfinityBox</h2>
					<ul className='space-y-2'>
						{services.map((s) => (
							<li key={s.slug}>
								<Link className='text-emerald-700 hover:underline' href={`/${s.slug}`}>
									{s.name}
								</Link>
							</li>
						))}
					</ul>
				</div>
				<div>
					<h2 className='font-bold text-neutral-900 mb-3'>Dishwashing service by city</h2>
					<ul className='space-y-2'>
						{cities.map((c) => (
							<li key={c.slug}>
								<Link className='text-emerald-700 hover:underline' href={`/dishwashing/${c.slug}`}>
									Dishwashing in {c.name}
								</Link>
							</li>
						))}
					</ul>
				</div>
				<div>
					<h2 className='font-bold text-neutral-900 mb-3'>Service models and guides</h2>
					<ul className='space-y-2'>
						<li>
							<Link className='text-emerald-700 hover:underline' href='/offsite-dishwashing'>
								Offsite commercial dishwashing
							</Link>
						</li>
						<li>
							<Link className='text-emerald-700 hover:underline' href='/onsite-dishwashing'>
								Onsite commercial dishwashing
							</Link>
						</li>
						<li>
							<Link className='text-emerald-700 hover:underline' href='/faq'>
								Dishwashing as a service: FAQ
							</Link>
						</li>
						<li>
							<Link className='text-emerald-700 hover:underline' href='/in-house-vs-outsourced-dishwashing'>
								In-house vs outsourced dishwashing costs
							</Link>
						</li>
						<li>
							<Link className='text-emerald-700 hover:underline' href='/what-we-do/hygiene-solutions'>
								Dishwashing as a service: offsite and onsite
							</Link>
						</li>
						<li>
							<Link className='text-emerald-700 hover:underline' href='/insights/tax-free-meal-limit-200-cost-per-plate'>
								The ₹200 tax-free meal limit and cost per plate
							</Link>
						</li>
						<li>
							<Link className='text-emerald-700 hover:underline' href='/insights/pune-water-cut-canteen-dishwashing'>
								Pune&apos;s water cut and dishwashing water
							</Link>
						</li>
						<li>
							<Link className='text-emerald-700 hover:underline' href='/insights/food-prices-canteen-costs-around-the-plate'>
								Food prices and the costs around the plate
							</Link>
						</li>
					</ul>
				</div>
			</div>
		</section>
	);
}
