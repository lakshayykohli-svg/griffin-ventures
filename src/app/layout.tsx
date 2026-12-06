import type { Metadata } from "next";
import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/600.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/schibsted-grotesk/400.css";
import "@fontsource/schibsted-grotesk/500.css";
import "@fontsource/schibsted-grotesk/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Preloader } from "@/components/motion/Preloader";

const SITE_URL = "https://lakshayykohli-svg.github.io/griffin-ventures/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Griffin Ventures | Student-led Model UN in Delhi NCR and Siliguri",
  description:
    "Griffin Ventures runs student-led Model UN conferences for schools and colleges across Delhi NCR and Siliguri since 2023.",
  openGraph: {
    title: "Griffin Ventures | The floor is open.",
    description:
      "Student-led Model UN conferences for schools and colleges across Delhi NCR and Siliguri since 2023.",
    type: "website",
    url: SITE_URL,
    siteName: "Griffin Ventures",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Griffin Ventures",
  url: SITE_URL,
  foundingDate: "2023",
  founder: {
    "@type": "Person",
    name: "Nayan Bansal",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN",
  },
  email: "info@griffinventures.in",
  sameAs: [
    "https://www.instagram.com/griffin.ventures/",
    "https://www.linkedin.com/company/griffin-ventures-mun/",
    "https://linktr.ee/info.griffin.ventures",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#F2EDEA] font-sans text-[#1C1214] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SmoothScrollProvider>
          <Preloader />
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
