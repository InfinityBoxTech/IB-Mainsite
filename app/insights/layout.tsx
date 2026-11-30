import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: { absolute: 'Insights | InfinityBox', template: '%s | InfinityBox' },
	description:
		'Guides and case studies on commercial dishwashing as a service: onsite and offsite models, costs and sustainability reporting.',
	alternates: { canonical: 'https://getinfinitybox.com/insights' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
