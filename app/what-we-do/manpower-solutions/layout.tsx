import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Event and High-Volume Dishwashing Operations',
	description:
		'Serviceware, dishwashing and hygiene operations for corporate events and high-volume gatherings, run by InfinityBox.',
	alternates: { canonical: 'https://getinfinitybox.com/what-we-do/manpower-solutions' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
