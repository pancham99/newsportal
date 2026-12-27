import "./globals.css";
import Header from "../components/Header";
import { AuthProvider } from "../context/AuthContext";
import { fetchApi } from "../utils/api";
import Footer from '../components/Footer';
import GoogleAnalytics from "../components/GoogleAnalytics";
export const metadata = {
  metadataBase: new URL("https://topbriefing.in"),
  title: {
    default: "Top Briefing - Latest Hindi News, Breaking News & Live Updates",
    template: "%s | Top Briefing",
  },
  description:
    "Read the latest Hindi News, Breaking News, India News, World News, Politics, Sports, Entertainment, Business, Technology and Live Updates only on Top Briefing.",
  applicationName: "Top Briefing",
  authors: [{ name: "Top Briefing Editorial Team" }],
  creator: "Top Briefing",
  publisher: "Top Briefing",
  category: "News",
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default async function RootLayout({ children }) {
  const [newsData, categoryData] = await Promise.all([
    fetchApi("/api/all/news"),
    fetchApi("/api/category/all"),
  ]);
  const news = newsData?.news || {};
  const categories = categoryData?.categories || [];

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsMediaOrganization',
    name: 'Top Briefing',
    url: 'https://topbriefing.in',
    logo: {
      '@type': 'ImageObject',
      url: 'https://topbriefing.in/topbrefing-mobile.png',
      width: 600,
      height: 60,
    },
    sameAs: [
      'https://www.facebook.com/people/Top-Briefing/61552965021716/',
      'https://www.instagram.com/topbriefing/',
      'https://www.youtube.com/results?search_query=topbriefing',
    ],
    foundingDate: '2023',
    description: 'Top Briefing is India\'s trusted Hindi news portal covering breaking news, politics, sports, entertainment, technology and more.',
    inLanguage: 'hi',
  };
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Top Briefing',
    url: 'https://topbriefing.in',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://topbriefing.in/news/search?value={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://bakendtopbrefing.vercel.app" crossOrigin="anonymous" />

        {/* Google AdSense: site verification and ads */}
        <meta name="google-adsense-account" content="ca-pub-8439565499673815" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8439565499673815"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {/* Structured Data: Organization & WebSite Schemas */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />


        <AuthProvider>
          <Header categories={categories} />
          <main>
            <div className="container mx-auto">
              <GoogleAnalytics />

              {children}
            </div>
          </main>
          <Footer news={news?.['राजनीति']} />
        </AuthProvider>
      </body>
    </html>
  );
}

