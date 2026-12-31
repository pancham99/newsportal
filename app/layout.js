import "./globals.css";
import { Mukta } from "next/font/google";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import GoogleAnalytics from "../components/GoogleAnalytics";
import JsonLd from "../components/ui/JsonLd";
import { AuthProvider } from "../context/AuthContext";
import { getCategories, getLatestNews } from "../lib/api/news";
import { organizationSchema, websiteSchema } from "../lib/seo";
import { formatToday } from "../lib/format";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_LOCALE,
  EDITORIAL_TEAM,
  TWITTER_HANDLE,
  LOGO_URL,
  LOGO_SIZE,
  ADSENSE_CLIENT,
} from "../config/site";

// Mukta covers both Devanagari and Latin, so Hindi headlines and English
// names share one typeface. It is self-hosted by Next.js (no layout shift).
const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-mukta",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: EDITORIAL_TEAM, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "News",
  manifest: "/manifest.json",
  // No canonical here on purpose: children would inherit the home URL.
  alternates: {
    types: { "application/rss+xml": [{ url: "/rss.xml", title: `${SITE_NAME} RSS` }] },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: LOGO_URL, width: LOGO_SIZE, height: LOGO_SIZE, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary",
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [LOGO_URL],
  },
  icons: { icon: "/favicon.ico", apple: "/logo-square-badge.png" },
  // Only emitted when a real Search Console code is configured.
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } }
    : {}),
  other: { "google-adsense-account": ADSENSE_CLIENT },
};

export const viewport = {
  themeColor: "#c8191f",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const [categories, latest] = await Promise.all([getCategories(), getLatestNews()]);
  const categoryNames = categories.map((category) => category.name);

  return (
    <html lang="hi" className={mukta.variable}>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-brand-600 focus:shadow-lg"
        >
          मुख्य सामग्री पर जाएं
        </a>

        <JsonLd data={[organizationSchema(), websiteSchema()]} />

        <AuthProvider>
          <Header categories={categoryNames} today={formatToday()} />
          <main id="main-content" className="min-h-[60vh]">
            {children}
          </main>
          <Footer categories={categoryNames} latest={latest} />
        </AuthProvider>

        <GoogleAnalytics />
      </body>
    </html>
  );
}
