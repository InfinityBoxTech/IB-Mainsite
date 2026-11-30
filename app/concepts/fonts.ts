import { Inter_Tight, IBM_Plex_Mono, Fraunces } from 'next/font/google';

export const display = Inter_Tight({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display' });
export const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });
export const serif = Fraunces({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-serif' });
