// Zdroj návštevy (napr. LinkedIn, Google) pre interný e-mail s dopytom z formulára.
// Bez súhlasu s analytickými cookies sa do prehliadača nič neukladá: zdroj poznáme len vtedy,
// keď návštevník príde priamo na stránku s formulárom. So súhlasom sa zdroj podrží
// v sessionStorage, kým návštevník nezavrie kartu prehliadača.
//
// Odkazy v príspevkoch označujte takto (dátum = deň zverejnenia príspevku):
//   https://novorsa.sk/?utm_source=linkedin&utm_campaign=2026-12-14
import { readConsent } from "@/lib/tracking";

const STORAGE_KEY = "novorsa_source";
const DIRECT = "Priamo alebo neznámy odkaz";

const NAMES: Record<string, string> = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
  google: "Google",
  bing: "Bing",
  seznam: "Seznam",
};

const OWN_HOST = /^(www\.)?novorsa\.(sk|cz|com|eu)$/;

const REFERRERS: [RegExp, string][] = [
  [/(^|\.)linkedin\.com$|^lnkd\.in$|^com\.linkedin\./, "LinkedIn"],
  [/(^|\.)facebook\.com$|^com\.facebook\./, "Facebook"],
  [/(^|\.)instagram\.com$|^com\.instagram\./, "Instagram"],
  [/^(www\.)?google\.[a-z.]+$|^com\.google\.android\.googlequicksearchbox$/, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/^search\.seznam\.cz$/, "Seznam"],
];

function campaignLabel(campaign: string) {
  const d = campaign.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return d ? `príspevok z ${Number(d[3])}. ${Number(d[2])}. ${d[1]}` : `kampaň ${campaign}`;
}

/** Zdroj podľa adresy stránky a odkazujúceho webu; null = prechod v rámci webu Novorsa. */
export function describeSource(href: string, referrer: string): string | null {
  const url = new URL(href);
  const source = url.searchParams.get("utm_source")?.trim();
  const campaign = url.searchParams.get("utm_campaign")?.trim();
  if (source) {
    const name = NAMES[source.toLowerCase()] ?? source;
    return campaign ? `${name}, ${campaignLabel(campaign)}` : name;
  }
  if (!referrer) return DIRECT;
  let host: string;
  try {
    host = new URL(referrer).hostname;
  } catch {
    return DIRECT;
  }
  if (host === url.hostname || OWN_HOST.test(host)) return null;
  return REFERRERS.find(([re]) => re.test(host))?.[1] ?? `Odkaz z webu ${host}`;
}

function readStored() {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Podrží zdroj počas návštevy, ak je povolená analytika; bez súhlasu uložený zdroj zmaže. */
export function rememberSource(analyticsAllowed: boolean) {
  try {
    if (!analyticsAllowed) {
      sessionStorage.removeItem(STORAGE_KEY);
      return;
    }
    const current = describeSource(location.href, document.referrer);
    if (!current || (current === DIRECT && readStored())) return;
    sessionStorage.setItem(STORAGE_KEY, current);
  } catch {
    // Úložisko je v prehliadači vypnuté: zdroj sa jednoducho nepodrží.
  }
}

/** Text do riadku „Zdroj“ v internom e-maile. */
export function visitSource(): string {
  const analytics = Boolean(readConsent()?.analytics);
  const current = describeSource(location.href, document.referrer);
  if (current && current !== DIRECT) return current;
  return (
    (analytics ? readStored() : null) ??
    current ??
    (analytics ? "Nezistený" : "Nezistený (bez súhlasu s analytickými cookies)")
  );
}
