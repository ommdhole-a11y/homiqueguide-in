import { DM_Sans, Fraunces } from "next/font/google";
import Script from "next/script";
import { SITE_URL } from "@/lib/site";
import { ADSENSE_ACCOUNT, GA_ID, GSC_VERIFICATION, CONSENT_DEFAULT_SCRIPT } from "@/lib/analytics";
import CookieConsent from "@/components/consent/CookieConsent";
import { JsonLd, organizationLd, websiteLd, DEFAULT_DESCRIPTION } from "@/lib/seo";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileTabBar from "@/components/layout/MobileTabBar";
import CityProvider from "@/components/city/CityProvider";
import PostPropertyLinks from "@/components/property/PostPropertyLinks";
import nextDynamic from "next/dynamic";

const GharDost = nextDynamic(() => import("@/components/smart/GharDost"), { ssr: false });

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HomiqueGuide India | Real Estate Guide for Indian Home Buyers",
    template: "%s | HomiqueGuide India",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "HomiqueGuide",
  openGraph: { siteName: "HomiqueGuide India", locale: "en_IN", type: "website" },
  twitter: { card: "summary" },
  other: { "google-adsense-account": ADSENSE_ACCOUNT },
  verification: { google: GSC_VERIFICATION, ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}) },
};

// Pages that are not built per visitor are rebuilt after this many seconds. The
// shared list in lib/api.js relies on it: without it such a page would never change.
export const revalidate = 30;

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <script id="consent-default" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }} />
      </head>
      <body
        className={`${dmSans.variable} ${fraunces.variable} font-sans antialiased`}
      >
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <CityProvider>
        <PostPropertyLinks />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <MobileTabBar />
        <GharDost />
        <CookieConsent />
        </CityProvider>
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
