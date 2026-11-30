import type { Metadata } from 'next';
import SectorPage, { type Sector } from '@/components/seo/SectorPage';

const sector: Sector = {
	"name": "Caterers and food service",
	"title": "Commercial dishwashing for caterers and food service",
	"intro": "InfinityBox washes plates, cutlery, glassware, crates and Cambros for catering companies and food service operators, onsite or offsite.",
	"needs": [
		"One accountable partner runs your dishwashing, so you don’t manage a washing team",
		"Crate and Cambro washing for corporate catering",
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
		},
		{
			"name": "Crates and Cambros",
			"href": "/crate-washing"
		}
	],
	"slug": "hospitality"
};

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/who-we-serve/hospitality' },
	title: "Commercial dishwashing for caterers and food service",
	description: sector.intro,
};

export default function Page() {
	return <SectorPage sector={sector} />;
}
