import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
	return (
		<section className='bg-neutral-50'>
			<div className='container-inner pt-40 pb-24 max-w-3xl text-center'>
				<p className='text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-4'>404</p>
				<h1 className='text-4xl md:text-5xl font-bold text-neutral-900 mb-6'>This page doesn&apos;t exist</h1>
				<p className='text-lg text-neutral-600 mb-10'>
					InfinityBox provides dishwashing as a service, offsite and onsite. Try one of these pages instead.
				</p>
				<div className='flex flex-wrap justify-center gap-3'>
					<Link href='/' className='rounded-full bg-neutral-900 px-6 py-3 font-semibold text-white'>Home</Link>
					<Link href='/what-we-do/hygiene-solutions' className='rounded-full bg-white px-6 py-3 font-semibold text-neutral-900 ring-1 ring-neutral-200'>Dishwashing as a service</Link>
					<Link href='/faq' className='rounded-full bg-white px-6 py-3 font-semibold text-neutral-900 ring-1 ring-neutral-200'>FAQ</Link>
					<Link href='/contact' className='rounded-full bg-white px-6 py-3 font-semibold text-neutral-900 ring-1 ring-neutral-200'>Contact</Link>
				</div>
			</div>
		</section>
	);
}
