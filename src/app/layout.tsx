import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import "../styles/index.css";
import { Providers } from "./providers";

export const metadata = {
  openGraph: {
    title: "PrimeMatrix Tanzania | Engineering Secure Digital Systems",
    description: "Integrated ICT infrastructure, cybersecurity and digital solutions in Tanzania.",
    images: [{ url: "/images/hero/network-abstract.jpg", alt: "PrimeMatrix digital infrastructure" }],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      {/*
        <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Organization", name: "PrimeMatrix Tanzania Company Limited",
          url: "https://primematrix.co.tz", logo: "https://primematrix.co.tz/images/logo/logo.png",
          email: "info@primematrix.co.tz", telephone: "+255783700007",
          address: { "@type": "PostalAddress", streetAddress: "Morogoro Road, Kibamba Ward", addressLocality: "Dar es Salaam", addressCountry: "TZ" }
        }) }} />
      </head> will contain the components returned by the nearest parent
        head.js. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Organization", name: "PrimeMatrix Tanzania Company Limited",
          url: "https://primematrix.co.tz", logo: "https://primematrix.co.tz/images/logo/logo.png",
          email: "info@primematrix.co.tz", telephone: "+255783700007",
          address: { "@type": "PostalAddress", streetAddress: "Morogoro Road, Kibamba Ward", addressLocality: "Dar es Salaam", addressCountry: "TZ" }
        }) }} />
      </head>

      <body
        suppressHydrationWarning
        className="bg-[#FCFCFC] dark:bg-black"
      >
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

