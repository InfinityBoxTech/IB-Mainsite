import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LegacyChrome from "@/components/layout/LegacyChrome";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Commercial Dishwashing as a Service in India | InfinityBox",
    template: "%s | InfinityBox",
  },
  description:
    "InfinityBox provides outsourced commercial dishwashing as a service for corporate cafeterias, tech parks, hospitals, colleges and caterers across six Indian cities. Onsite and offsite.",
  keywords: [
    "commercial dishwashing",
    "dishwashing as a service",
    "outsourced dishwashing",
    "offsite dishwashing",
    "onsite dishwashing",
    "commercial dishwashing service",
    "plate and cutlery washing",
    "glassware washing",
    "crate washing",
    "bottle washing",
    "kitchen stewarding",
    "warewashing India",
  ],
  authors: [{ name: "InfinityBox" }],
  creator: "InfinityBox",
  publisher: "InfinityBox",
  metadataBase: new URL("https://getinfinitybox.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://getinfinitybox.com",
    siteName: "InfinityBox",
    title: "Commercial Dishwashing as a Service in India | InfinityBox",
    description:
      "InfinityBox provides outsourced commercial dishwashing as a service for corporate cafeterias, tech parks, hospitals, colleges and caterers across six Indian cities. Onsite and offsite.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial Dishwashing as a Service in India | InfinityBox",
    description:
      "InfinityBox provides outsourced commercial dishwashing as a service for corporate cafeterias, tech parks, hospitals, colleges and caterers across six Indian cities. Onsite and offsite.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://getinfinitybox.com/#organization",
              name: "InfinityBox",
              legalName: "InfinityBox Private Limited",
              url: "https://getinfinitybox.com",
              logo: "https://getinfinitybox.com/IBlogo.jpeg",
              foundingDate: "2019",
              email: "admin@getinfinitybox.com",
              description:
                "InfinityBox Private Limited is a Bengaluru-headquartered commercial dishwashing service provider founded in 2019. It provides outsourced onsite and offsite dishwashing as a service for corporate cafeterias, tech parks, hospitals, colleges and catering companies, washing 4 lakh+ items a day across Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune. Services include plate and cutlery washing, glassware washing, crate and Cambro washing, and bottle washing and palletization.",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "2010, 1st Building, 3rd Floor, Hustlehub Tech Park, PWD Quarters, 1st Sector, HSR Layout",
                addressLocality: "Bengaluru",
                addressRegion: "Karnataka",
                postalCode: "560102",
                addressCountry: "IN",
              },
              areaServed: ["Bengaluru", "Hyderabad", "Mumbai", "Delhi NCR", "Chennai", "Pune"].map(
                (name) => ({ "@type": "City", name })
              ),
              knowsAbout: [
                "Commercial dishwashing",
                "Dishwashing as a service",
                "Outsourced dishwashing",
                "Offsite dishwashing",
                "Onsite dishwashing",
                "Plate and cutlery washing",
                "Glassware washing",
                "Crate and Cambro washing",
                "Bottle washing and palletization",
              ],
              sameAs: [
                "https://www.linkedin.com/company/infinitybox/",
                "https://instagram.com/getinfinitybox",
                "https://www.crunchbase.com/organization/infinitybox-fdeb",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${publicSans.variable} antialiased`}
        suppressHydrationWarning
      >
        <LegacyChrome>
          <Header />
        </LegacyChrome>
        <main>{children}</main>
        <LegacyChrome>
          <Footer />
        </LegacyChrome>
      </body>
    </html>
  );
}
