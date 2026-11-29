import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import "@fontsource-variable/inter";
import "../styles/index.css";
import { Providers } from "./providers";

const siteUrl = "https://primematrix.co.tz";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PrimeMatrix Tanzania | Engineering Secure Digital Systems",
    template: "%s | PrimeMatrix Tanzania",
  },
  description:
    "Integrated ICT infrastructure, cybersecurity, data-protection compliance, fintech software, project delivery and mining technology for banks, MNOs, government, and enterprise in Tanzania.",
  keywords: [
    "ICT Tanzania",
    "cybersecurity Dar es Salaam",
    "PDPA compliance Tanzania",
    "mining technology Tanzania",
    "data protection",
    "ICT infrastructure",
    "PrimeMatrix",
  ],
  openGraph: {
    title: "PrimeMatrix Tanzania | Engineering Secure Digital Systems",
    description:
      "Secure. Compliant. Scalable. Integrated ICT, cybersecurity, PDPA compliance and mining technology for Tanzanian institutions.",
    url: siteUrl,
    siteName: "PrimeMatrix Tanzania",
    locale: "en_TZ",
    type: "website",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "PrimeMatrix Tanzania" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PrimeMatrix Tanzania | Engineering Secure Digital Systems",
    description:
      "Secure. Compliant. Scalable. Integrated ICT, cybersecurity, PDPA compliance and mining technology for Tanzanian institutions.",
    images: ["/images/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/favicon.png",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "PrimeMatrix Tanzania Company Limited",
  alternateName: "PrimeMatrix",
  url: siteUrl,
  logo: `${siteUrl}/images/logo/lockup.svg`,
  description:
    "One integrated, regulator-aware ICT provider delivering infrastructure, cybersecurity, data protection compliance, software and mining technology across Tanzania.",
  foundingDate: "2026-01-27",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Morogoro Road, Kibamba Ward, Ubungo Municipal Council",
    addressLocality: "Dar es Salaam",
    postalCode: "P. O. Box 22678",
    addressCountry: "TZ",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+255-783-700-007",
      contactType: "customer service",
      email: "info@primematrix.co.tz",
      areaServed: "TZ",
      availableLanguage: ["en", "sw"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+255-767-159-898",
      contactType: "customer service",
      areaServed: "TZ",
    },
  ],
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body
        suppressHydrationWarning
        className="bg-white text-body-color dark:bg-gray-dark dark:text-gray-300"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Providers>
          <div className="isolate">
            <Header />
            {children}
            <Footer />
          </div>
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
