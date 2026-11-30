// The InfinityBox team shown on the site. Edit here; About and Team pages both read it.
export type TeamMember = {
	name: string;
	role: string;
	image: string; // '' shows initials until a photo is added
	summary: string;
	bio: string;
	linkedin: string;
	email: string;
	founder: boolean;
};

export const team: TeamMember[] = [
	{
		name: "Shashwat Gangwal",
		role: "Co-Founder & CEO",
		image: "/images/team/shashwat.webp",
		summary: "Leads InfinityBox's long-term vision and platform strategy, grounded in global sustainability investing and operational accountability.",
		bio: "Shashwat co-founded InfinityBox with the belief that sustainability must be embedded into real operating systems to work at scale. Prior to InfinityBox, he worked closely with global climate and sustainability investors, including Sagana and Circulate Capital, evaluating and supporting companies focused on preventing plastic waste from entering oceans and landfills across geographies. This exposure shaped InfinityBox's approach — grounding environmental intent in commercially viable, operationally rigorous models. As CEO, Shashwat focuses on long-term partnerships, platform thinking, and building trust through predictable execution and measurable impact.",
		linkedin: "https://www.linkedin.com/in/shashwat-gangwal-infinitybox/",
		email: "shashwat@getinfinitybox.com",
		founder: true,
	},
	{
		name: "Keshav Godala",
		role: "Co-Founder & VP – Operations",
		image: "/images/team/keshav.webp",
		summary: "Owns multi-city execution, compliance readiness, and operational consistency across InfinityBox facilities.",
		bio: "An alumnus of IIT Kharagpur, Keshav is responsible for building and scaling InfinityBox's operational backbone. He leads on-site and off-site operations, SOP standardisation, training-to-execution frameworks, compliance readiness, and performance management across cities. His mandate is to ensure InfinityBox operates predictably at scale — delivering consistent outcomes across facilities, clients, and operating conditions.",
		linkedin: "https://www.linkedin.com/in/keshavgodala/",
		email: "keshav@getinfinitybox.com",
		founder: true,
	},
	{
		name: "Yasaswini Rallabandi",
		role: "Head of Sales",
		image: "/images/team/yasaswini.webp",
		summary: "Leads enterprise partnerships with experience across Compass Group, Chai Point, and B2B food services.",
		bio: "Yasaswini brings experience from organisations including Compass Group and Chai Point, with a strong understanding of enterprise sales cycles, stakeholder management, and operationally complex accounts. At InfinityBox, she focuses on building long-term partnerships aligned to reliability, compliance, and measurable operational outcomes.",
		linkedin: "https://www.linkedin.com/in/yasaswini-r-610827113/",
		email: "yasaswini@getinfinitybox.com",
		founder: false,
	},
	{
		name: "Harsh Jain",
		role: "On-Site Operations Head",
		image: "/images/team/harsh.webp",
		summary: "Leads on-site execution across enterprise campuses with a founder-operator mindset.",
		bio: "Harsh brings a strong founder mindset shaped by having co-founded and run a company for several years before joining InfinityBox. His experience building teams and managing execution at ground level informs his leadership of on-site operations. At InfinityBox, Harsh owns execution across enterprise client locations, ensuring hygiene standards, manpower discipline, and SOP adherence are maintained consistently across sites.",
		linkedin: "https://www.linkedin.com/in/hj-50357a61/",
		email: "harsh@getinfinitybox.com",
		founder: false,
	},
	{
		name: "Shreyas Ananth",
		role: "Head of Technology",
		image: "/images/team/shreyas.webp",
		summary: "Builds the technology backbone that enables visibility, standardisation, and operational control.",
		bio: "Shreyas brings nearly a decade of experience at ANZ, working in large, regulated, high-reliability environments. At InfinityBox, he leads systems that support operational visibility, workflow standardisation, reporting, and performance tracking — ensuring technology strengthens execution rather than adding complexity.",
		linkedin: "https://www.linkedin.com/in/shreyas-ananth-23b0b62b/",
		email: "shreyas@getinfinitybox.com",
		founder: false,
	},
	{
		name: "Sourav Kumar Tripathy",
		role: "Head of KitchenWright",
		image: "/images/team/sourav.webp",
		summary: "Leads KitchenWright by InfinityBox, our commercial kitchen business: design, equipment, installation and maintenance.",
		bio: "Sourav leads KitchenWright by InfinityBox, our commercial kitchen business: design, equipment, installation and maintenance.",
		linkedin: "https://www.linkedin.com/in/souravkumartripathy/",
		email: "sourav@getinfinitybox.com",
		founder: false,
	},
];

export const initials = (name: string) => name.split(' ').map((w) => w[0]).join('').slice(0, 2);
