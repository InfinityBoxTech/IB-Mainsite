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
		role: "Founder & CEO",
		image: "/images/team/shashwat.webp",
		summary: "Leads strategy and client partnerships as Founder and CEO.",
		bio: "Shashwat co-founded InfinityBox after working with global sustainability investors, including Sagana and Circulate Capital, on businesses addressing plastic waste in oceans and landfills. As CEO, he leads strategy and client partnerships, and is accountable for the service delivered to every client.",
		linkedin: "https://www.linkedin.com/in/shashwat-gangwal-infinitybox/",
		email: "shashwat@getinfinitybox.com",
		founder: true,
	},
	{
		name: "Keshav Godala",
		role: "Co-Founder & VP – Operations",
		image: "/images/team/keshav.webp",
		summary: "Leads onsite and offsite delivery, training and compliance.",
		bio: "An IIT Kharagpur alumnus, Keshav co-founded InfinityBox and built its operations across six cities. He leads onsite and offsite delivery, training and compliance, ensuring consistent service across client sites.",
		linkedin: "https://www.linkedin.com/in/keshavgodala/",
		email: "keshav@getinfinitybox.com",
		founder: true,
	},
	{
		name: "Yasaswini Rallabandi",
		role: "Head of Sales",
		image: "/images/team/yasaswini.webp",
		summary: "Leads client partnerships, drawing on experience at Compass Group and Chai Point.",
		bio: "Yasaswini brings experience from organisations including Compass Group and Chai Point, with a strong understanding of enterprise sales cycles, stakeholder management, and operationally complex accounts. At InfinityBox, she focuses on building long-term partnerships aligned to reliability, compliance, and measurable operational outcomes.",
		linkedin: "https://www.linkedin.com/in/yasaswini-r-610827113/",
		email: "yasaswini@getinfinitybox.com",
		founder: false,
	},
	{
		name: "Harsh Jain",
		role: "On-Site Operations Head",
		image: "/images/team/harsh.webp",
		summary: "Runs onsite service across client sites, having previously co-founded and run his own company.",
		bio: "Harsh brings a strong founder mindset shaped by having co-founded and run a company for several years before joining InfinityBox. His experience building teams and managing execution at ground level informs his leadership of on-site operations. At InfinityBox, Harsh owns execution across enterprise client locations, ensuring hygiene standards, manpower discipline, and SOP adherence are maintained consistently across sites.",
		linkedin: "https://www.linkedin.com/in/hj-50357a61/",
		email: "harsh@getinfinitybox.com",
		founder: false,
	},
	{
		name: "Piyush Kumar Khan",
		role: "Bottle Operations Head",
		image: "/images/team/piyush-bw.webp",
		summary: "Runs our bottle washing line, after five years in planning and risk roles at Amazon.",
		bio: "Piyush leads InfinityBox's bottle washing and palletization line for breweries. He joined from Amazon, where he spent five years across capacity and labour planning for delivery stations and buyer-risk operations, after nearly a decade in production planning and operations in manufacturing.",
		linkedin: "https://www.linkedin.com/in/piyush-k-11803934/",
		email: "",
		founder: false,
	},
	{
		name: "Shreyas Ananth",
		role: "Head of Technology",
		image: "/images/team/shreyas.webp",
		summary: "Builds the systems behind service visibility and reporting, after nearly a decade at ANZ.",
		bio: "Shreyas brings nearly a decade of experience at ANZ, working in large, regulated, high-reliability environments. At InfinityBox, he leads systems that support operational visibility, workflow standardisation, reporting, and performance tracking — ensuring technology strengthens execution rather than adding complexity.",
		linkedin: "https://www.linkedin.com/in/shreyas-ananth-23b0b62b/",
		email: "shreyas@getinfinitybox.com",
		founder: false,
	},
	{
		name: "Sourav Kumar Tripathy",
		role: "Head of KitchenWright",
		image: "/images/team/sourav.webp",
		summary: "Leads KitchenWright by InfinityBox, our commercial kitchen business.",
		bio: "Sourav leads KitchenWright by InfinityBox, our commercial kitchen business: design, equipment, installation and maintenance.",
		linkedin: "https://www.linkedin.com/in/souravkumartripathy/",
		email: "sourav@getinfinitybox.com",
		founder: false,
	},
];

export const initials = (name: string) => name.split(' ').map((w) => w[0]).join('').slice(0, 2);
