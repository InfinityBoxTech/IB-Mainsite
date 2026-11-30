'use client';
import { usePathname } from 'next/navigation';

// The old header/footer are not rendered at all on pages already on the new design system,
// so their markup is neither visible nor crawlable there.
const norm = (p: string) => p.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
const NEW_SYSTEM = (raw: string) => {
	const p = norm(raw);
	return p === '/' || p === '/about-us' || p === '/about-us/leadership' || p === '/hygiene' || p === '/sustainability' || p.startsWith('/concepts');
};

export default function LegacyChrome({ children }: { children: React.ReactNode }) {
	const p = usePathname() || '';
	return NEW_SYSTEM(p) ? null : <>{children}</>;
}
