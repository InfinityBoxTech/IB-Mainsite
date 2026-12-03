import type { Metadata } from 'next';
import ContentPage from '@/components/seo/ContentPage';
import { getContentPage } from '@/data/contentPages';
import { SITE_URL } from '@/data/dishwashing';

const page = getContentPage('/insights/food-prices-canteen-costs-around-the-plate');

export const metadata: Metadata = {
	title: { absolute: page.titleTag },
	description: page.description,
	alternates: { canonical: `${SITE_URL}${page.path}` },
};

export default function Page() {
	return <ContentPage page={page} />;
}
