import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2 } from "lucide-react";
import { assetUrl } from "@/lib/api";
import ToolHero from "@/components/smart/ToolHero";
import ListingCard from "@/components/property/ListingCard";
import Reveal from "@/components/home/Reveal";
import { Heading, Wrap, glassBtn, whiteBtn } from "@/components/packages/Sections";
import HeroCard from "./HeroCard";
import PageQr from "./PageQr";
import PhotoMarquee from "./PhotoMarquee";

const homes = (n) => `${n} live ${n === 1 ? "property" : "properties"}`;

// Everything one owner, broker, company or HomiqueGuide itself has live.
// qr: { type, slug } of the card that opens this page. enquiry: optional form.
export default function ListerPage({ name, role, person, city, photoUrl, verified, listings, qr, enquiry }) {
  const n = listings.length;
  return (
    <>
      <ToolHero bare crumb={name} Icon={verified ? BadgeCheck : Building2} eyebrow={[role, verified && "Verified"].filter(Boolean).join(" · ")} before={city ? name : `${name}:`} highlight={city ? `in ${city}` : "all properties"}
        lead={`${person ? `${person}. ` : ""}${n ? `See all ${homes(n)} in one place, with photos, prices and details.` : "No property is live right now."}`}
        action={<div className="flex flex-wrap gap-3">{n > 0 && <a href="#listings" className={`btn-shine ${whiteBtn}`}>See {n === 1 ? "the property" : `all ${n} properties`}</a>}{enquiry ? <a href="#enquiry" className={glassBtn}>Send enquiry</a> : <Link href="/properties" className={glassBtn}>Search more homes</Link>}</div>}>
        <HeroCard>
          <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl bg-primary-light">{photoUrl ? <img src={assetUrl(photoUrl)} alt={name} width="96" height="96" className="h-full w-full object-contain" /> : <span aria-hidden="true" className="text-5xl font-extrabold text-primary">{name[0]}</span>}</div>
          <p translate="no" className="mt-3 break-words text-lg font-extrabold text-heading">{name}</p>
          {n > 0 && <p className="text-sm text-muted">{homes(n)}</p>}
          {qr && <PageQr {...qr} name={name} text="All properties, prices and photos on your phone." className="mt-5 border-t border-slate-100 pt-5" />}
        </HeroCard>
      </ToolHero>
      <PhotoMarquee listings={listings} />
      <Wrap id="listings">
        <Heading title={name === "HomiqueGuide" ? "Our live properties" : `All properties by ${name}`} />
        {n ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{listings.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 90} className="h-full"><ListingCard p={p} eager={i < 3} /></Reveal>)}</div>
          : <p className="mt-6 rounded-3xl bg-slate-50 p-10 text-center">No live property right now. {enquiry ? "Send an enquiry with what you need." : "See other homes on HomiqueGuide."}</p>}
        {(!enquiry || n >= 60) && <Link href="/properties" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-primary px-5 text-sm font-bold text-primary hover:bg-primary-light">See all properties on HomiqueGuide <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>}
      </Wrap>
      {enquiry && <Wrap id="enquiry" className="bg-slate-50"><div className="mx-auto max-w-3xl rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"><h2 className="text-2xl font-extrabold text-heading">Send an enquiry to {name}</h2><p className="mb-6 mt-1 text-sm text-body">Tell them the area, budget and type you want.</p>{enquiry}</div></Wrap>}
    </>
  );
}
