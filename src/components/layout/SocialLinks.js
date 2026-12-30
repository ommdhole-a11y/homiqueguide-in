import { SOCIAL } from "@/data/social";

// Brand logos: the icon set we use has none.
const ICONS = {
  Facebook: "M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.45-4 4.1v2.3H7.6V13h2.7v8h3.2Z",
  Instagram: "M12 3c-2.44 0-2.75.01-3.71.05-.96.05-1.61.2-2.18.42a4.4 4.4 0 0 0-1.6 1.04 4.4 4.4 0 0 0-1.04 1.6c-.22.57-.37 1.22-.42 2.18C3.01 9.25 3 9.56 3 12s.01 2.75.05 3.71c.05.96.2 1.61.42 2.18.23.59.54 1.1 1.04 1.6.5.5 1.01.81 1.6 1.04.57.22 1.22.37 2.18.42.96.04 1.27.05 3.71.05s2.75-.01 3.71-.05c.96-.05 1.61-.2 2.18-.42a4.4 4.4 0 0 0 1.6-1.04c.5-.5.81-1.01 1.04-1.6.22-.57.37-1.22.42-2.18.04-.96.05-1.27.05-3.71s-.01-2.75-.05-3.71c-.05-.96-.2-1.61-.42-2.18a4.4 4.4 0 0 0-1.04-1.6 4.4 4.4 0 0 0-1.6-1.04c-.57-.22-1.22-.37-2.18-.42C14.75 3.01 14.44 3 12 3Zm0 1.62c2.4 0 2.69.01 3.63.05.88.04 1.35.19 1.67.31.42.16.72.36 1.03.67.32.31.51.61.67 1.03.12.32.27.79.31 1.67.04.94.05 1.23.05 3.63s-.01 2.69-.05 3.63c-.04.88-.19 1.35-.31 1.67-.16.42-.35.72-.67 1.03-.31.32-.61.51-1.03.67-.32.12-.79.27-1.67.31-.94.04-1.23.05-3.63.05s-2.69-.01-3.63-.05c-.88-.04-1.35-.19-1.67-.31a2.8 2.8 0 0 1-1.03-.67 2.8 2.8 0 0 1-.67-1.03c-.12-.32-.27-.79-.31-1.67-.04-.94-.05-1.23-.05-3.63s.01-2.69.05-3.63c.04-.88.19-1.35.31-1.67.16-.42.35-.72.67-1.03.31-.31.61-.51 1.03-.67.32-.12.79-.27 1.67-.31.94-.04 1.23-.05 3.63-.05Zm0 2.76a4.62 4.62 0 1 0 0 9.24 4.62 4.62 0 0 0 0-9.24Zm0 7.62a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.88-7.8a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0Z",
  LinkedIn: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5ZM9.5 9.5h3.8v1.6h.06c.53-1 1.83-1.9 3.76-1.9 4 0 4.75 2.55 4.75 5.9V21h-4v-5.2c0-1.25-.02-2.85-1.8-2.85-1.8 0-2.07 1.35-2.07 2.75V21h-4V9.5Z",
};

export default function SocialLinks() {
  return (
    <div className="mt-7">
      <p className="text-sm font-semibold text-white">Follow us</p>
      <ul className="mt-3 flex gap-3">
        {SOCIAL.map(([name, href]) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`HomiqueGuide on ${name} (opens in a new tab)`} title={name}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-slate-200 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-primary hover:text-white hover:ring-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transform-none">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d={ICONS[name]} /></svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
