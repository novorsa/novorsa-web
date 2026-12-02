import { site } from "@/content/site";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";

/** Ikona LinkedIn (vlastná kresba „in“), farbu berie z textu. */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <circle cx="5.5" cy="5.2" r="2.1" />
      <rect x="3.5" y="8.8" width="4" height="11.7" rx="0.6" />
      <path d="M10 8.8h3.7v1.7c.6-1.1 2-2 3.9-2 3.3 0 4.1 2.1 4.1 5v7h-3.9v-6.2c0-1.5-.3-2.7-1.9-2.7s-2.1 1.2-2.1 2.7v6.2H10z" />
    </svg>
  );
}

/** Ikona Facebook (vlastná kresba „f“), farbu berie z textu. */
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M13.6 21v-7.6h2.6l.4-3.1h-3V8.4c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3.1h2.6V21z" />
    </svg>
  );
}

const labels: Record<Lang, { linkedin: string; facebook: string }> = {
  sk: { linkedin: "Novorsa na LinkedIne", facebook: "Novorsa na Facebooku" },
  cz: { linkedin: "Novorsa na LinkedInu", facebook: "Novorsa na Facebooku" },
  en: { linkedin: "Novorsa on LinkedIn", facebook: "Novorsa on Facebook" },
};

/** Ikony sociálnych sietí v jednom riadku. Zobrazí sa len sieť, ktorá má vyplnenú adresu v content/site.ts. */
export function SocialLinks({ lang }: { lang: Lang }) {
  const items = [
    site.linkedin && { href: site.linkedin, label: labels[lang].linkedin, icon: <LinkedInIcon /> },
    site.facebook && { href: site.facebook, label: labels[lang].facebook, icon: <FacebookIcon /> },
  ].filter(Boolean) as { href: string; label: string; icon: ReactNode }[];
  if (items.length === 0) return null;
  return (
    <div className="social">
      {items.map((i) => (
        <a key={i.href} className="social__link" href={i.href} rel="noopener noreferrer" target="_blank" aria-label={i.label} title={i.label}>
          {i.icon}
        </a>
      ))}
    </div>
  );
}
