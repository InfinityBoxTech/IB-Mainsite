import Link from 'next/link';
import { SITE_URL, cities } from '@/data/dishwashing';
import { ContactCTA, JsonLd, PageHero, RelatedLinks, Section, breadcrumbs, provider } from '@/components/seo/InfoPage';

// One layout for the "who it's for" pages and the blogs. All copy is server-rendered,
// so search engines and AI crawlers read it without running JavaScript.

export type ContentBlock = {
	heading: string;
	paragraphs?: string[];
	bullets?: string[];
	steps?: string[];
	after?: string[]; // paragraphs shown after the list
};

export type ContentPageData = {
	kind: 'audience' | 'blog';
	path: string; // e.g. /who-we-serve/new-cafeterias
	breadcrumbName: string;
	titleTag: string;
	description: string;
	h1: string;
	answer: string; // one-line answer at the top
	image: string; // file name in /images/ops
	published: string; // ISO date
	blocks: ContentBlock[];
	faqs?: { q: string; a: string }[];
	cta: string;
	links: { name: string; href: string }[];
	sources?: { name: string; href: string }[];
};

function formatDate(iso: string) {
	return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}

export default function ContentPage({ page }: { page: ContentPageData }) {
	const url = `${SITE_URL}${page.path}`;
	const isBlog = page.kind === 'blog';
	const parent = isBlog ? { name: 'Insights', path: '/insights/blogs' } : { name: 'Who we serve', path: '/who-we-serve' };

	return (
		<div className='bg-neutral-50'>
			<JsonLd
				data={
					isBlog
						? {
								'@context': 'https://schema.org',
								'@type': 'Article',
								headline: page.h1,
								description: page.description,
								url,
								datePublished: page.published,
								dateModified: page.published,
								author: { '@type': 'Organization', name: 'InfinityBox' },
								publisher: { '@type': 'Organization', name: 'InfinityBox' },
							}
						: {
								'@context': 'https://schema.org',
								'@type': 'Service',
								name: page.h1,
								serviceType: 'Commercial dishwashing',
								description: page.description,
								url,
								provider,
								areaServed: cities.map((c) => ({ '@type': 'City', name: c.name })),
							}
				}
			/>
			{page.faqs && page.faqs.length > 0 && (
				<JsonLd
					data={{
						'@context': 'https://schema.org',
						'@type': 'FAQPage',
						mainEntity: page.faqs.map((f) => ({
							'@type': 'Question',
							name: f.q,
							acceptedAnswer: { '@type': 'Answer', text: f.a },
						})),
					}}
				/>
			)}
			<JsonLd data={breadcrumbs([parent, { name: page.breadcrumbName, path: page.path }])} />

			<PageHero eyebrow={isBlog ? `Insights · ${formatDate(page.published)}` : 'Who we serve'} title={page.h1} image={page.image}>
				<p>{page.answer}</p>
			</PageHero>

			{page.blocks.map((b) => (
				<Section key={b.heading} title={b.heading}>
					{b.paragraphs?.map((p) => <p key={p}>{p}</p>)}
					{b.bullets && (
						<ul className='grid gap-3'>
							{b.bullets.map((item) => (
								<li key={item} className='flex gap-3 rounded-2xl bg-white p-5 ring-1 ring-neutral-200'>
									<span className='mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500' />
									<span>{item}</span>
								</li>
							))}
						</ul>
					)}
					{b.steps && (
						<ol className='grid gap-3'>
							{b.steps.map((item, i) => (
								<li key={item} className='flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-neutral-200'>
									<span className='font-bold text-emerald-700'>{i + 1}.</span>
									<span>{item}</span>
								</li>
							))}
						</ol>
					)}
					{b.after?.map((p) => <p key={p}>{p}</p>)}
				</Section>
			))}

			{page.faqs && page.faqs.length > 0 && (
				<Section title='Questions'>
					<div className='space-y-4'>
						{page.faqs.map((f) => (
							<div key={f.q} className='rounded-2xl bg-white p-6 ring-1 ring-neutral-200'>
								<h3 className='text-xl font-bold text-neutral-900 mb-2'>{f.q}</h3>
								<p>{f.a}</p>
							</div>
						))}
					</div>
				</Section>
			)}

			<Section title='Read next'>
				<ul className='flex flex-wrap gap-3'>
					{page.links.map((l) => (
						<li key={l.href}>
							<Link
								href={l.href}
								className='inline-block rounded-full bg-white px-5 py-2 ring-1 ring-neutral-200 hover:ring-emerald-400 font-medium text-neutral-900'
							>
								{l.name}
							</Link>
						</li>
					))}
				</ul>
			</Section>

			{page.sources && (
				<Section title='Sources'>
					<ul className='space-y-2 text-base'>
						{page.sources.map((s) => (
							<li key={s.href}>
								<a className='text-emerald-700 hover:underline' href={s.href} target='_blank' rel='noopener noreferrer'>
									{s.name}
								</a>
							</li>
						))}
					</ul>
				</Section>
			)}

			<RelatedLinks />
			<ContactCTA text={page.cta} />
		</div>
	);
}
