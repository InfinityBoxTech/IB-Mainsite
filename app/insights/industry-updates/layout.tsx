import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Industry Updates',
	description:
		'Regulatory and industry updates for corporate cafeterias and institutional kitchens in India.',
	alternates: { canonical: 'https://getinfinitybox.com/insights/industry-updates' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
