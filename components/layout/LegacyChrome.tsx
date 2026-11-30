'use client';
import { usePathname } from 'next/navigation';

// The old header/footer are not rendered at all on pages already on the new design system,
// so their markup is neither visible nor crawlable there.
const NEW_SYSTEM = (p: string) => p === '/' || p.startsWith('/concepts');

export default function LegacyChrome({ children }: { children: React.ReactNode }) {
	const p = usePathname() || '';
	return NEW_SYSTEM(p) ? null : <>{children}</>;
}
