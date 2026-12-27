import SiteHeader from "./SiteHeader";
import { courses } from "./french-course-content";
import { pathways } from "./french-pathway-content";
import { localizedUrl, siteUrl, languages } from "../seo";
import "./french-course-detail.css";

export default function FrenchCourseDetail({ locale, course }) {
  const d = (courses[course] || pathways[course])[locale];
  const prefix = locale === "en" ? "" : "/" + locale;
  const base = prefix + "/for-you/french";
  const slug = "/for-you/french/" + course;
  const other = { "small-group": "exam-preparation", "exam-preparation": "small-group", "b1-pathway": "b2-pathway", "b2-pathway": "exam-preparation" }[course];
  const email = "mailto:courses@kunaris.ca?subject=" + encodeURIComponent(d.inquiry);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": localizedUrl(locale, slug) + "#course",
    name: d.title,
    description: d.intro,
    url: localizedUrl(locale, slug),
    provider: {
      "@type": "Organization",
      "@id": siteUrl + "/#organization",
      name: "Kunaris Education & Media Inc.",
      url: siteUrl + "/",
    },
  };
  return <main className="frenchPage kfCourseDetail" lang={languages[locale]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <SiteHeader active="you" locale={locale}/>
    <section className="fyShell kfCourseHero">
      <a className="backLink" href={base}>← {d.back}</a>
      <div className="kfCourseHeroGrid">
        <div>
          <p className="eyebrow">{d.eyebrow}</p>
          <h1>{d.title}</h1>
          <p className="kfCourseIntro">{d.intro}</p>
          <div className="kfCourseActions"><a className="kfCoursePrimary" href={prefix + "/contact"}>{d.inquiry}</a><a href={email}>{d.email}</a></div>
        </div>
        <aside className="kfCourseSummary" aria-label={d.eyebrow}>
          {d.facts.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </aside>
      </div>
    </section>
    <section className="fyShell kfCourseSection">
      <h2>{d.approachTitle}</h2>
      <div className={"kfCourseApproach " + (d.approach.length === 4 ? "kfFour" : "")}>
        {d.approach.map(([title,body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
      </div>
    </section>
    <section className="kfCoursePath">
      <div className="fyShell kfCourseSection">
        <h2>{d.pathwayTitle}</h2>
        <p className="kfCourseSectionIntro">{d.pathwayIntro}</p>
        <div className="kfCourseStages">{d.stages.map(([level,title,body]) => <article key={level}><strong>{level}</strong><h3>{title}</h3><p>{body}</p></article>)}</div>
      </div>
    </section>
    <section className="fyShell kfCourseSection kfCourseTwoCol">
      <div><h2>{d.forTitle}</h2><ul className="kfCourseAudience">{d.audience.map(item => <li key={item}>{item}</li>)}</ul></div>
      <aside className="kfCourseRelated"><h3>{d.nextTitle}</h3><p>{d.nextText}</p><a href={base + "/" + other}>{d.nextLink} →</a></aside>
    </section>
    <section className="fyShell kfCourseSection kfCourseFAQ">
      <h2>{d.faqTitle}</h2>
      <div>{d.faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <section className="fyShell kfCourseClosing">
      <div><h2>{d.ctaTitle}</h2><p>{d.ctaText}</p></div>
      <div className="kfCourseActions"><a className="kfCoursePrimary" href={prefix + "/contact"}>{d.inquiry}</a><a href={email}>{d.email}</a></div>
    </section>
  </main>;
}
