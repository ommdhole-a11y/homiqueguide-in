import { DM_Sans, Fraunces } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileTabBar from "@/components/layout/MobileTabBar";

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
  description:
    "Your trusted guide to buying, selling, and investing in Indian real estate. Properties, calculators, city guides, and expert advice.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${fraunces.variable} font-sans antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <MobileTabBar />
      </body>
    </html>
  );
}
