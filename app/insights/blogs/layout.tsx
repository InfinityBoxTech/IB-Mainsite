import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Blogs',
	description:
		'Articles from InfinityBox on dishwashing, hygiene and sustainability in corporate cafeterias.',
	alternates: { canonical: 'https://getinfinitybox.com/insights/blogs' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
