'use client';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
	{ name: 'Services', href: '/what-we-do' },
	{ name: 'Hygiene', href: '/hygiene' },
	{ name: 'Sustainability', href: '/sustainability' },
	{ name: 'Industries', href: '/who-we-serve' },
	{ name: 'About', href: '/about-us' },
	{ name: 'Insights', href: '/insights' },
	{ name: 'Careers', href: '/about-us/careers' },
];

// Ink navigation bar, sticky, not oversized.
export default function SiteNav() {
	const [open, setOpen] = useState(false);
	return (
		<header className='sticky top-0 z-50 bg-[#10251D] text-white'>
			<div className='mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8 lg:px-12'>
				<Link href='/' aria-label='InfinityBox home' className='shrink-0'>
					<img src='/brand/infinitybox-logo-white.png' alt='InfinityBox' className='h-8 w-auto' />
				</Link>
				<nav className='hidden md:flex items-center gap-5 lg:gap-10 text-[14px] lg:text-[15px]' aria-label='Main'>
					{links.map((l) => (
						<Link key={l.href} href={l.href} className='text-white/80 hover:text-white'>
							{l.name}
						</Link>
					))}
				</nav>
				<div className='flex items-center gap-3'>
					<Link href='/contact' className='ib-btn ib-btn-green !h-10 !px-5 !text-sm'>
						Talk to us
					</Link>
					<button className='md:hidden p-2' aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
						{open ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
					</button>
				</div>
			</div>
			{open && (
				<nav className='md:hidden border-t border-white/10 px-4 pb-6' aria-label='Mobile'>
					{links.map((l) => (
						<Link key={l.href} href={l.href} className='block py-4 text-2xl border-b border-white/10' onClick={() => setOpen(false)}>
							{l.name}
						</Link>
					))}
				</nav>
			)}
		</header>
	);
}
