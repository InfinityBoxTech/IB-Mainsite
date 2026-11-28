import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dishwashing as a Service in India | InfinityBox",
    template: "%s | InfinityBox",
  },
  description:
    "InfinityBox provides dishwashing as a service, offsite and onsite: plate and cutlery, glassware, crate and bottle washing across six cities in India.",
  keywords: [
    "dishwashing as a service",
    "outsourced dishwashing",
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
    title: "Dishwashing as a Service in India | InfinityBox",
    description:
      "InfinityBox provides dishwashing as a service, offsite and onsite: plate and cutlery, glassware, crate and bottle washing across six cities in India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dishwashing as a Service in India | InfinityBox",
    description:
      "InfinityBox provides dishwashing as a service, offsite and onsite: plate and cutlery, glassware, crate and bottle washing across six cities in India.",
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
                "InfinityBox provides dishwashing as a service, offsite and onsite. We wash plates and cutlery, glassware, crates and Cambros, and bottles for corporate cafeterias, tech parks, hospitals, campuses, catering companies and beverage companies, washing 4 lakh+ items a day across six cities in India.",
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
                "Dishwashing as a service",
                "Outsourced dishwashing",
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
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
