import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: { absolute: 'Insights | InfinityBox', template: '%s | InfinityBox' },
	description:
		'Case studies and updates from InfinityBox, the dishwashing as a service company for corporate cafeterias in India.',
	alternates: { canonical: 'https://getinfinitybox.com/insights' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
