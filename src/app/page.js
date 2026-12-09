import Link from "next/link";
import {
  Building2,
  Calculator,
  MapPin,
  BookOpen,
  Shield,
  TrendingUp,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";
import CtaBanner from "@/components/ui/CtaBanner";
import Button from "@/components/ui/Button";
import { cities } from "@/data/cities";
import { blogPosts } from "@/data/blog";
import { calculators } from "@/data/calculators";
import { createSiteApi } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

const api = createSiteApi("India");

export const metadata = {
  title: "HomiqueGuide India | Real Estate Guide for Indian Home Buyers",
  description:
    "Explore properties, city guides, calculators, and expert advice for buying, selling, and investing in Indian real estate.",
};

export default async function HomePage() {
  // Featured listings come from the API (managed in the admin panel), so
  // every card links to a property page that actually exists.
  let featuredProperties = [];
  try {
    const res = await api.getProperties();
    featuredProperties = (res.data || []).slice(0, 3);
  } catch {
    featuredProperties = [];
  }
  const featuredCities = cities.slice(0, 6);
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      <PageHero
        title="Your Complete Guide to Indian Real Estate"
        subtitle="Discover properties, compare cities, calculate EMIs, and make informed decisions with expert insights tailored for India."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/properties" size="lg">
            Browse Properties
          </Button>
          <Button href="/calculators" variant="secondary" size="lg">
            Try Calculators
          </Button>
        </div>
      </PageHero>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Everything you need in one place"
            subtitle="From first-time buying to investment strategies — HomiqueGuide covers the full real estate journey."
            align="center"
          />
          <FeatureGrid
            items={[
              {
                icon: <Building2 className="h-5 w-5" />,
                title: "Property Listings",
                description:
                  "Browse curated residential listings across India's top cities with detailed descriptions and pricing.",
                href: "/properties",
                linkLabel: "View properties",
              },
              {
                icon: <MapPin className="h-5 w-5" />,
                title: "City Guides",
                description:
                  "In-depth guides for Mumbai, Bangalore, Delhi NCR, Pune, and more with market trends and price insights.",
                href: "/cities",
                linkLabel: "Explore cities",
              },
              {
                icon: <Calculator className="h-5 w-5" />,
                title: "Financial Tools",
                description:
                  "EMI, SIP, stamp duty, rental yield, and budget calculators to plan your purchase with confidence.",
                href: "/calculators",
                linkLabel: "Use calculators",
              },
              {
                icon: <BookOpen className="h-5 w-5" />,
                title: "Expert Blog",
                description:
                  "Articles on buying, selling, RERA, home loans, and market trends written for Indian homebuyers.",
                href: "/blog",
                linkLabel: "Read blog",
              },
              {
                icon: <Shield className="h-5 w-5" />,
                title: "Legal & Safety",
                description:
                  "Guides on 7/12 extracts, RERA compliance, and safety tips to protect your investment.",
                href: "/safety-guide",
                linkLabel: "Stay safe",
              },
              {
                icon: <TrendingUp className="h-5 w-5" />,
                title: "Investment Advisor",
                description:
                  "Strategic guidance for buyers, sellers, renters, and investors navigating the Indian market.",
                href: "/advisor",
                linkLabel: "Get advice",
              },
            ]}
            columns={3}
          />
        </div>
      </section>

      {featuredProperties.length > 0 && (
      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Featured Properties"
            subtitle="Handpicked listings from India's leading metros."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProperties.map((property) => (
              <Link
                key={property.slug}
                href={`/properties/${property.slug}`}
                className="group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-primary-light to-secondary-light">
                  <Building2 className="h-12 w-12 text-primary/40" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-primary">
                    {property.city} · {property.type}
                  </p>
                  <h3 className="mt-1 font-semibold text-heading group-hover:text-primary">
                    {property.title}
                  </h3>
                  <p className="mt-2 text-lg font-semibold text-heading">
                    {formatCurrency(property.price)}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {property.bedrooms != null ? `${property.bedrooms} BHK · ` : ""}
                    {property.area != null ? `${property.area} sq.ft · ` : ""}
                    {property.status}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href="/properties" variant="outline">
              View All Properties
            </Button>
          </div>
        </div>
      </section>
      )}

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Explore Top Cities"
            subtitle="Market insights and neighbourhood guides for India's most active property markets."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCities.map((city) => (
              <Link
                key={city.slug}
                href={`/cities/${city.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:border-primary/20 hover:shadow-md"
              >
                <div>
                  <h3 className="font-semibold text-heading">{city.name}</h3>
                  <p className="text-sm text-muted">{city.state}</p>
                </div>
                <span className="text-sm font-medium text-primary">
                  {city.avgPrice}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Popular Calculators"
            subtitle="Plan your finances before you buy."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {calculators.slice(0, 4).map((calc) => (
              <Link
                key={calc.slug}
                href={`/calculators/${calc.slug}`}
                className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <Calculator className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-semibold text-heading">{calc.name}</h3>
                <p className="mt-1 text-sm text-muted line-clamp-2">
                  {calc.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Latest from the Blog"
            subtitle="Expert articles on buying, investing, and market trends."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.category}/${post.slug}`}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {post.category.replace(/-/g, " ")}
                </p>
                <h3 className="mt-2 font-semibold text-heading">{post.title}</h3>
                <p className="mt-2 text-sm text-body line-clamp-2">{post.excerpt}</p>
                <p className="mt-3 text-xs text-muted">{post.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
