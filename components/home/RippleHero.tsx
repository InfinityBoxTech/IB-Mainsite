'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

// Full-bleed hero: our own facility film (washed Cambro lids, no people) with a water ripple under the cursor.
// The video and the ripple only run when motion is allowed and data saver is off; otherwise the poster shows.
type Ring = { x: number; y: number; flip: boolean };
const SLOTS = 8;

export default function RippleHero() {
	const ref = useRef<HTMLVideoElement>(null);
	const [motion, setMotion] = useState(false);
	// Set when the browser refuses to autoplay (e.g. iPhone Low Power Mode). We then show the still frame only,
	// so the browser's own play button never appears over the hero.
	const [blocked, setBlocked] = useState(false);
	const [rings, setRings] = useState<(Ring | null)[]>(() => Array(SLOTS).fill(null));
	const n = useRef(0);
	const last = useRef(0);

	useEffect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
		const update = () => setMotion(!mq.matches && !conn?.saveData);
		update();
		mq.addEventListener('change', update);
		return () => mq.removeEventListener('change', update);
	}, []);

	useEffect(() => {
		const v = ref.current;
		if (!v) return;
		if (motion) v.play().catch(() => setBlocked(true));
		else v.pause();
	}, [motion]);

	const onMove = useCallback(
		(e: React.PointerEvent<HTMLElement>) => {
			if (!motion || e.pointerType !== 'mouse') return;
			const now = performance.now();
			if (now - last.current < 90) return;
			last.current = now;
			const r = e.currentTarget.getBoundingClientRect();
			const i = n.current % SLOTS;
			const flip = Math.floor(n.current / SLOTS) % 2 === 0;
			n.current += 1;
			setRings((prev) => {
				const next = prev.slice();
				next[i] = { x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top), flip };
				return next;
			});
		},
		[motion]
	);

	return (
		<section onPointerMove={onMove} className='relative isolate flex min-h-[calc(100svh-64px)] flex-col overflow-hidden bg-[#0A0B0A] text-[#F2F4F0]'>
			<img src='/images/home/hero-poster.webp' alt='' className='absolute inset-0 -z-20 h-full w-full object-cover' />
			{motion && !blocked && (
				<video
					ref={ref}
					className='absolute inset-0 -z-20 h-full w-full object-cover'
					muted
					loop
					playsInline
					autoPlay
					preload='auto'
					poster='/images/home/hero-poster.webp'
					aria-hidden='true'
					tabIndex={-1}
					disablePictureInPicture
					disableRemotePlayback
					controls={false}
					onError={() => setBlocked(true)}
				>
					<source src='/images/ops/cambro-loop.mp4' type='video/mp4' />
				</video>
			)}
			<div aria-hidden='true' className='absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,11,10,.55)_0%,rgba(10,11,10,.25)_35%,rgba(10,11,10,.92)_100%)]' />
			{motion && (
				<div aria-hidden='true' className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
					{rings.map((r, i) =>
						r ? <span key={i} className={`ib-ripple ${r.flip ? 'ib-ripple-a' : 'ib-ripple-b'}`} style={{ left: r.x, top: r.y }} /> : null
					)}
				</div>
			)}

			<div className='mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-4 pt-24 pb-14 md:px-8 md:pt-28 md:pb-20 lg:px-12'>
				<span className='ib-label text-[#4FD618]'>Commercial dishwashing as a service · India</span>
				<h1 className='mt-6 max-w-[1150px] text-[clamp(44px,min(7vw,11svh),108px)] leading-[0.96] !tracking-[-0.045em]'>Hygienic, sustainable commercial dishwashing.</h1>
				<div className='mt-10 flex flex-wrap items-end justify-between gap-8'>
					<p className='max-w-2xl text-lg leading-relaxed text-[#D4D9D2] md:text-xl'>
						Every batch checked, TÜV-certified hygiene tests, and up to 30% less water and energy. 4 lakh+ plates, glasses and cutlery back in reuse every day,
						across six cities.
					</p>
					<div className='flex flex-wrap gap-3'>
						<Link href='/contact' className='ib-btn ib-btn-green px-7'>
							Discuss your requirements
						</Link>
						<Link href='/contact' className='ib-btn border border-white/40 px-7 text-white hover:bg-white/10'>
							Talk to our team
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
