import { notFound } from "next/navigation";
import { getDict } from "@/content";
import { path, type Lang } from "@/lib/i18n";
import { CtaBand, PageHero } from "./Blocks";
import { ArrowRight, Check } from "../ui/Icons";

/** Prípadová štúdia: automatické týždenné reporty z náboru (case 4). Údaje sú zo slovníka caseStudies. */
export function CaseHr({ lang }: { lang: Lang }) {
  const { caseHrPage: p, caseStudies: cs } = getDict(lang);
  const c = cs.items.find((i) => i.detail);
  if (!c) notFound();

  const facts = [
    { label: cs.client, value: c.company },
    { label: p.areaLabel, value: p.area },
    ...c.meta,
    { label: p.toolsLabel, value: c.stack.join(", ") },
  ];

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={c.title} lead={p.lead} />

      <section className="section section--flush-top" aria-label={cs.client}>
        <div className="container">
          <dl className="cs-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="cs-solution">
        <div className="container cs-cols">
          <div className="cs-text">
            <h2 className="h3">{p.beforeTitle}</h2>
            <p>{p.beforeText}</p>
            <h2 className="h3">{cs.goal}</h2>
            <p>{c.goal}</p>
          </div>
          <div>
            <h2 id="cs-solution" className="h3">
              {cs.solution}
            </h2>
            <ol className="case__steps">
              {c.steps.map((s, i) => (
                <li key={s}>
                  <span aria-hidden="true">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cs-data">
        <div className="container cs-cols">
          <div>
            <h2 id="cs-data" className="h3">
              {p.dataTitle}
            </h2>
            <ul className="cs-data">
              {p.data.map((d) => (
                <li key={d.strong}>
                  <strong>{d.strong}</strong>
                  <span>{d.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h3">{p.outputTitle}</h2>
            <ul className="cs-outputs">
              {p.outputs.map((o) => (
                <li key={o}>
                  <Check /> {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="cs-result">
        <div className="container cs-result">
          <span className="eyebrow">{cs.result}</span>
          <h2 id="cs-result" className="h2">
            {c.result.headline}
          </h2>
          <p className="lead">{c.result.text}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="cs-fit">
        <div className="container cs-text">
          <h2 id="cs-fit" className="h3">
            {p.fitTitle}
          </h2>
          <p>{p.fitText}</p>
          <a className="teaser__link" href={path(lang, "solutions", "ukazky")}>
            {p.back} <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <CtaBand lang={lang} title={p.ctaTitle} />
    </>
  );
}
