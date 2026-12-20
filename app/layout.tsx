import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/home/SiteNav";
import SiteFooter from "@/components/home/SiteFooter";
import { generalSans, inter, plexMono } from "@/app/fonts";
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
    siteName: "InfinityBox",
  },
  twitter: {
    card: "summary_large_image",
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
                "InfinityBox Private Limited is a Bengaluru-headquartered commercial dishwashing service provider founded in 2019. It provides outsourced onsite and offsite dishwashing as a service for corporate cafeterias, tech parks, hospitals, colleges and catering companies, washing 4 lakh+ items a day, with onsite dishwashing in Bengaluru, Hyderabad, Mumbai, Delhi NCR, Chennai and Pune, and offsite dishwashing in Bengaluru, Hyderabad, Mumbai and Delhi NCR. Services include plate and cutlery washing, glassware washing, crate and Cambro washing, and bottle washing and palletization.",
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
          <div className={`ib-v2 sticky top-0 z-50 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
            <SiteNav />
          </div>
        </LegacyChrome>
        <main>{children}</main>
        <LegacyChrome>
          <div className={`ib-v2 ${generalSans.variable} ${inter.variable} ${plexMono.variable}`}>
            <SiteFooter />
          </div>
        </LegacyChrome>
      </body>
    </html>
  );
}
