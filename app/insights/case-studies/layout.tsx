import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Case Studies',
	description:
		'How companies cut water, waste and cost by moving to dishwashing as a service with InfinityBox.',
	alternates: { canonical: 'https://getinfinitybox.com/insights/case-studies' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
