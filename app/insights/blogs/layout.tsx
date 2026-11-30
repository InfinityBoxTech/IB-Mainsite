import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: { absolute: 'Blogs | InfinityBox', template: '%s | InfinityBox' },
	description:
		'Practical guides to commercial dishwashing, onsite and offsite service models, cost considerations and sustainability reporting.',
	alternates: { canonical: 'https://getinfinitybox.com/insights/blogs' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
