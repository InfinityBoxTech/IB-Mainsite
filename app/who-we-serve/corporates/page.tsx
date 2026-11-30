import type { Metadata } from 'next';
import SectorPage, { type Sector } from '@/components/seo/SectorPage';

const sector: Sector = {
	"name": "Corporates and tech parks",
	"title": "Commercial dishwashing for corporate cafeterias and tech parks",
	"intro": "InfinityBox runs dishwashing for corporate cafeterias and tech parks: onsite in your kitchen, or offsite at our own facilities with used plates, cutlery and glassware collected and returned clean.",
	"needs": [
		"One accountable partner runs your dishwashing, so you don’t manage a washing team",
		"One partner for dishwashing across your sites in our service cities",
		"Up to 30% water and energy saving",
		"A sustainability report you can use in your ESG reporting"
	],
	"washes": [
		{
			"name": "Plates and cutlery",
			"href": "/plate-and-cutlery-washing"
		},
		{
			"name": "Glassware",
			"href": "/glassware-washing"
		}
	],
	"slug": "corporates"
};

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/who-we-serve/corporates' },
	title: "Commercial dishwashing for corporate cafeterias and tech parks",
	description: sector.intro,
};

export default function Page() {
	return <SectorPage sector={sector} />;
}
