import Link from 'next/link';

export const facts = {
	scale: [
		{ v: '4 lakh+', l: 'Items washed a day' },
		{ v: '6', l: 'Indian cities served' },
		{ v: '4', l: 'Cities with our own facilities' },
	],
	cities: [
		{ n: 'Bengaluru', offsite: true },
		{ n: 'Hyderabad', offsite: true },
		{ n: 'Mumbai', offsite: true },
		{ n: 'Delhi NCR', offsite: true },
		{ n: 'Chennai', offsite: false },
		{ n: 'Pune', offsite: false },
	],
	esg: 'Clients can use our sustainability report for their ESG reporting. The numbers come from our internal calculations, using methods certified by EMC.',
};

export const leaders = [
	{ n: 'Shashwat Gangwal', r: 'Co-Founder & CEO', i: '/images/profilePics/Shashwat.jpeg' },
	{ n: 'Keshav Godala', r: 'Co-Founder & VP – Operations', i: '/images/profilePics/Keshav.jpeg' },
	{ n: 'Yasaswini Rallabandi', r: 'Head of Sales', i: '/images/profilePics/Yashaswini.jpg' },
	{ n: 'Harsh Jain', r: 'On-Site Operations Head', i: '/images/profilePics/Harsh.jpg' },
	{ n: 'Shreyas Ananth', r: 'Head of Technology', i: '/images/profilePics/Shreyas.jpeg' },
	{ n: 'Sourav Kumar Tripathy', r: 'Head of KitchenWright', i: '/images/profilePics/Sourav.jpg' },
];

export function ConceptBar({ name, dark = false }: { name: string; dark?: boolean }) {
	return (
		<div className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 rounded-full px-4 py-2 text-xs font-mono shadow-lg ${dark ? 'bg-white text-black' : 'bg-black text-white'}`}>
			Concept: {name} · <Link href='/concepts' className='underline'>all concepts</Link>
		</div>
	);
}
