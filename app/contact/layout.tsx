import type { Metadata } from "next";

export const metadata: Metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/contact' },
  title: "Contact",
  description:
    "Get in touch with InfinityBox to discuss solutions for your operations infrastructure. Sales, partnerships, and careers enquiries.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}






