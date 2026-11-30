import type { Metadata } from 'next';
import SectorPage, { type Sector } from '@/components/seo/SectorPage';

const sector: Sector = {
	"name": "Breweries and industrial sites",
	"title": "Bottle washing and dishwashing for breweries and industrial sites",
	"intro": "InfinityBox provides commercial bottle washing and palletization for breweries and beverage companies, and dishwashing for factory and plant cafeterias.",
	"needs": [
		"Bottle washing and palletization, up to 7 lakh bottles a day",
		"Dishwashing for plant cafeterias, onsite or offsite",
		"One accountable partner runs your dishwashing, so you don’t manage a washing team",
		"A sustainability report you can use in your ESG reporting"
	],
	"washes": [
		{
			"name": "Bottles (washing and palletization)",
			"href": "/bottle-washing-and-palletization"
		},
		{
			"name": "Plates and cutlery",
			"href": "/plate-and-cutlery-washing"
		},
		{
			"name": "Glassware",
			"href": "/glassware-washing"
		}
	],
	"slug": "industrial"
};

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/who-we-serve/industrial' },
	title: "Bottle washing and dishwashing for breweries and industrial sites",
	description: sector.intro,
};

export default function Page() {
	return <SectorPage sector={sector} />;
}
