import type { Metadata } from 'next';
import SectorPage, { type Sector } from '@/components/seo/SectorPage';

const sector: Sector = {
	"name": "Hospitals",
	"title": "Commercial dishwashing for hospitals",
	"intro": "InfinityBox runs dishwashing for hospital cafeterias and patient kitchens, onsite in your kitchen or offsite at our own facilities.",
	"needs": [
		"One accountable partner runs your dishwashing, so you don’t manage a washing team",
		"Onsite or offsite, depending on your hospital",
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
	"slug": "healthcare"
};

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/who-we-serve/healthcare' },
	title: "Commercial dishwashing for hospitals",
	description: sector.intro,
};

export default function Page() {
	return <SectorPage sector={sector} />;
}
