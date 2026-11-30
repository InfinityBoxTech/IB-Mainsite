'use client';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// 4:5 hero loop. Poster first; the video loads only when motion is allowed and data saver is off.
export default function HeroVideo() {
	const ref = useRef<HTMLVideoElement>(null);
	const [enabled, setEnabled] = useState(false);
	const [playing, setPlaying] = useState(false);

	useEffect(() => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
		if (!reduce && !conn?.saveData) setEnabled(true);
	}, []);

	useEffect(() => {
		const v = ref.current;
		if (!enabled || !v) return;
		v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
	}, [enabled]);

	const toggle = () => {
		const v = ref.current;
		if (!v) return;
		if (v.paused) {
			v.play();
			setPlaying(true);
		} else {
			v.pause();
			setPlaying(false);
		}
	};

	return (
		<div className='relative aspect-[4/5] overflow-hidden bg-[#10251D]'>
			<img
				src='/images/ops/clean-plates-stack.webp'
				alt='InfinityBox team member checking stacks of clean plates at our own facility'
				className='absolute inset-0 h-full w-full object-cover'
			/>
			{enabled && (
				<video
					ref={ref}
					className='absolute inset-0 h-full w-full object-cover'
					muted
					loop
					playsInline
					preload='auto'
					poster='/images/ops/clean-plates-stack.webp'
					aria-hidden='true'
				>
					<source src='/images/ops/hero-loop.mp4' type='video/mp4' />
				</video>
			)}
			{enabled && (
				<button
					type='button'
					onClick={toggle}
					aria-label={playing ? 'Pause video' : 'Play video'}
					className='absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#10251D]/80 text-white backdrop-blur hover:bg-[#10251D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4FD618]'
				>
					{playing ? <Pause className='h-4 w-4' /> : <Play className='h-4 w-4' />}
				</button>
			)}
		</div>
	);
}
