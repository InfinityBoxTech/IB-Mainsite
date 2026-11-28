import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Commercial Kitchen Solutions',
	description:
		'Commercial kitchen design, equipment and maintenance support from InfinityBox for corporate cafeterias and institutional kitchens in India.',
	alternates: { canonical: 'https://getinfinitybox.com/what-we-do/commercial-kitchen-solutions' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
