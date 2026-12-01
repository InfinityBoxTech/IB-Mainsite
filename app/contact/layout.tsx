import type { Metadata } from "next";

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/contact' },
  title: { absolute: "Contact InfinityBox for Commercial Dishwashing | InfinityBox" },
  description:
    "Contact InfinityBox to talk about commercial dishwashing as a service for your cafeteria, campus or catering operation. Sales, partnerships and careers enquiries.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}






