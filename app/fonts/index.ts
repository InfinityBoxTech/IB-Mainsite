import localFont from 'next/font/local';
import { Inter, IBM_Plex_Mono } from 'next/font/google';

// General Sans: self-hosted, unmodified WOFF2 from Fontshare (ITF Free Font License, see LICENSE-ITF-FFL.txt).
export const generalSans = localFont({
	src: [
		{ path: './general-sans/GeneralSans-Regular.woff2', weight: '400' },
		{ path: './general-sans/GeneralSans-Medium.woff2', weight: '500' },
		{ path: './general-sans/GeneralSans-Semibold.woff2', weight: '600' },
		{ path: './general-sans/GeneralSans-Bold.woff2', weight: '700' },
	],
	variable: '--font-gs',
	display: 'swap',
});
export const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
export const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex', display: 'swap' });
