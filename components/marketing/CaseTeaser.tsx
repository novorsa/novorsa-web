import { getDict } from "@/content";
import { path, type Lang } from "@/lib/i18n";
import { ArrowRight } from "../ui/Icons";

/** Referencie na úvodnej stránke (dva príklady z praxe) s odkazom na úspešné projekty. */
export function CaseTeaser({ lang }: { lang: Lang }) {
  const { caseTeaser: c } = getDict(lang);
  const cases = [
    { id: "teaser-case-title", anchor: "projekt-1", title: c.title, text: c.text, stats: c.stats },
    { id: "teaser-case2-title", anchor: "projekt-4", title: c.more.title, text: c.more.text, stats: c.more.stats },
  ];
  return (
    <section className="section teaser-sec" aria-labelledby="teaser-case-title">
      <div className="container teaser-list">
        {cases.map((item) => (
          <div key={item.id} className="teaser">
            <div className="teaser__copy">
              <span className="eyebrow">{c.eyebrow}</span>
              <h2 id={item.id} className="teaser__title">
                {item.title}
              </h2>
              <p>{item.text}</p>
              <a className="teaser__link" href={path(lang, "solutions", item.anchor)}>
                {c.link} <ArrowRight size={16} />
              </a>
            </div>
            <dl className="teaser__stats">
              {item.stats.map((s, i) => (
                <div key={s.dt} className={i === 0 ? "teaser__stat teaser__stat--main" : "teaser__stat"}>
                  <dt>{s.dt}</dt>
                  <dd>{s.dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
