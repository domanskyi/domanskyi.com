import "./global.css";
import type { Metadata, Viewport } from "next";
import { Lora, IBM_Plex_Sans } from "next/font/google";

import { Navbar } from "./components/navbar";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "./components/footer";
import { SiteChrome } from "./components/siteChrome";
import {
  baseUrl,
  ogImageUrl,
  sameAs,
  siteDescription,
  siteName,
  twitterHandle,
} from "./lib/constants";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-plex-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Italic serif accent, used via the `font-serif italic` classes.
const lora = Lora({
  subsets: ["latin", "latin-ext", "cyrillic"],
  style: ["italic"],
  variable: "--font-lora",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteName} | software engineer, learner and adventurer`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: baseUrl }],
  creator: siteName,
  publisher: siteName,
  keywords: [
    "Valentyn Domanskyi",
    "software engineer",
    "development",
    "React",
    "Node.js",
    "Krakow",
    "hiking",
    "travel",
    "photography",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/rss", title: siteName }] },
  },
  openGraph: {
    title: siteName,
    description: siteDescription,
    url: baseUrl,
    siteName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: ogImageUrl(siteName),
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: siteName,
    description: siteDescription,
    images: [ogImageUrl(siteName)],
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

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: ["en", "uk"],
      publisher: { "@id": `${baseUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: siteName,
      givenName: "Valentyn",
      familyName: "Domanskyi",
      url: baseUrl,
      jobTitle: "Software Engineer",
      email: "mailto:mail@valentyndomanskyi.com",
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Krakow",
          addressCountry: "PL",
        },
      },
      sameAs,
    },
  ],
};

// Runs before first paint to avoid a flash of the wrong theme.
const themeScript = `(function(){try{var d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)");var s=localStorage.getItem("theme");var a=function(k){d.classList.toggle("dark",k);d.classList.toggle("light",!k)};a(s?s==="dark":m.matches);m.addEventListener("change",function(e){if(!localStorage.getItem("theme"))a(e.matches)})}catch(e){}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${plexSans.variable} ${lora.variable} w-full h-full text-black bg-white dark:text-white dark:bg-black`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteChrome navbar={<Navbar />} footer={<Footer />}>
          {children}
        </SiteChrome>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
