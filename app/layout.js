import "./globals.css";
import Header from "../components/Header";
import { AuthProvider } from "../context/AuthContext";
import { base_api_url } from "../config/config";
import Footer from '../components/Footer';
import AdSenseScript from '../components/AdSenseScript';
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
  let news = {};
  try {
    const news_data = await fetch(`${base_api_url}/api/all/news`, {
      next: {
        revalidate: 300
      },
      signal: AbortSignal.timeout(8000),
    });
    if (news_data.ok) {
      const parsed = await news_data.json();
      news = parsed?.news || {};
    }
  } catch (error) {
    console.error("[RootLayout] News fetch failed:", error.message);
  }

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
        <link rel="preconnect" href="https://bakendtopbrefing.onrender.com" />
        <link rel="dns-prefetch" href="https://bakendtopbrefing.onrender.com" />
        <link rel="preconnect" href="https://bakendtopbrefing.onrender.com" />
        <link rel="dns-prefetch" href="https://bakendtopbrefing.onrender.com" />
      </head>
      <body>
        {/* Structured Data: Organization & WebSite Schemas */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />


        <AuthProvider>
          <Header />
          <main>
            <div className="container mx-auto">
              <GoogleAnalytics />

              {children}
            </div>
          </main>
          <Footer news={news?.['राजनीति']} />
        </AuthProvider>

        {/* Deferred Google AdSense loading */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8439565499673815"
          crossorigin="anonymous"></script>
        {/* <AdSenseScript /> */}
      </body>
    </html>
  );
}

