import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { showPhone, waLink } from "@/lib/builders";
import BuilderForm from "./BuilderForm";
import { Box, H2, link, outline, solid } from "./BuilderFrame";

export default function BuilderContact({ b, project }) {
  const wa = waLink(b, project?.title);
  const rows = [
    [Mail, "Email", b.email && <a href={`mailto:${b.email}`} className={`${link} break-all`}>{b.email}</a>],
    [MapPin, "Office", b.address && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name}, ${b.address}`)}`} target="_blank" rel="noopener noreferrer" className={link}>{b.address}</a>],
    [Clock, "Office Hours", b.hours],
    [Globe, "Website", b.website && <a href={b.website} target="_blank" rel="noopener noreferrer nofollow" className={`${link} break-all`}>{b.website.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</a>],
  ].filter((r) => r[2]);
  return (
    <Box id="contact" className="bg-[var(--b-soft)]">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <H2>{project ? "Ask About This Project" : `Talk to ${b.name}`}</H2>
          <a href={`tel:${b.phone}`} className="mt-5 inline-block rounded text-3xl font-extrabold tabular-nums tracking-tight text-[var(--b-strong)] underline-offset-8 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--b-strong)] sm:text-4xl">{showPhone(b.phone)}</a>
          <div className="mt-6 flex flex-wrap gap-3"><a href={`tel:${b.phone}`} className={solid}><Phone aria-hidden="true" className="h-4 w-4" /> Call Now</a>{wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={outline}><MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp</a>}</div>
          {rows.length > 0 && <dl className="mt-8 divide-y divide-[var(--b-line)] border-y border-[var(--b-line)]">{rows.map(([Icon, t, v]) => <div key={t} className="grid grid-cols-[1.25rem_6.5rem_minmax(0,1fr)] gap-3 py-3.5 text-[15px]"><Icon aria-hidden="true" className="mt-0.5 h-5 w-5 text-[var(--b-strong)]" /><dt className="text-slate-600">{t}</dt><dd className="min-w-0 text-slate-900">{v}</dd></div>)}</dl>}
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7"><BuilderForm builder={{ slug: b.slug, name: b.name }} projects={b.projects.map(({ slug, title }) => ({ slug, title }))} project={project?.slug} /></div>
      </div>
    </Box>
  );
}
