import Link from 'next/link';

export const Label = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
	<span className={`ib-label ${className}`}>{children}</span>
);

export const Container = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
	<div className={`mx-auto w-full max-w-[1440px] px-4 md:px-8 lg:px-12 ${className}`}>{children}</div>
);

export function Button({ href, children, tone = 'ink' }: { href: string; children: React.ReactNode; tone?: 'ink' | 'green' }) {
	return (
		<Link href={href} className={`ib-btn px-7 ${tone === 'green' ? 'ib-btn-green' : 'ib-btn-ink'}`}>
			{children}
		</Link>
	);
}

export function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
	return (
		<Link href={href} className={`font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2 ${light ? 'text-white' : ''}`}>
			{children}
		</Link>
	);
}
