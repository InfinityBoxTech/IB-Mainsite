'use client';
import { useEffect, useRef, useState } from 'react';

// Slow reveal on scroll (opacity + 12px). Shows content immediately if reduced motion is on.
export default function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
			setShown(true);
			return;
		}
		const io = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) {
					setShown(true);
					io.disconnect();
				}
			},
			{ rootMargin: '0px 0px -10% 0px' }
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return (
		<div
			ref={ref}
			className={className}
			style={{
				opacity: shown ? 1 : 0,
				transform: shown ? 'none' : 'translateY(12px)',
				transition: `opacity 700ms ease ${delay}ms, transform 700ms ease ${delay}ms`,
			}}
		>
			{children}
		</div>
	);
}
