import type { Metadata } from 'next';
import SectorPage, { type Sector } from '@/components/seo/SectorPage';

const sector: Sector = {
	"name": "Colleges and campuses",
	"title": "Commercial dishwashing for colleges and campuses",
	"intro": "InfinityBox runs dishwashing for college and university cafeterias and hostel kitchens, onsite in your kitchen or offsite at our own facilities.",
	"needs": [
		"One accountable partner runs your dishwashing, so you don’t manage a washing team",
		"Onsite or offsite, depending on your campus",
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
	"slug": "education"
};

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/who-we-serve/education' },
	title: "Commercial dishwashing for colleges and campuses",
	description: sector.intro,
};

export default function Page() {
	return <SectorPage sector={sector} />;
}
