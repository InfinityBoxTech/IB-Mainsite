import type { Metadata } from 'next';
import { display, mono, serif } from './fonts';

// Design concepts for review only: not linked, not in the sitemap, not indexed.
export const metadata: Metadata = { robots: { index: false, follow: false }, title: 'Design concepts' };

export default function ConceptsLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className={`${display.variable} ${mono.variable} ${serif.variable}`}>
			<style>{'#site-header,#site-footer{display:none!important}'}</style>
			{children}
		</div>
	);
}
