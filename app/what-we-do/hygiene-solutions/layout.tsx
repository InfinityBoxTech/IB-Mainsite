import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Commercial Dishwashing as a Service: Onsite and Offsite',
	description:
		'InfinityBox runs dishwashing as a service for corporate cafeterias, tech parks, hospitals and campuses: onsite in your kitchen or offsite at our own facilities, across six cities in India.',
	alternates: { canonical: 'https://getinfinitybox.com/what-we-do/hygiene-solutions' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
