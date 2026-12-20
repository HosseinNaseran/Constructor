import { useParams } from "react-router-dom";
import { infoPages } from "../constants/infoPages";
import { useLanguage } from "../context/LanguageContext";
import NotFound from "./NotFound";

export default function InfoPage() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const page = infoPages[slug];
  if (!page) return <NotFound />;

  const title = page.titleKey ? t(page.titleKey, page.title) : page.title;

  return (
    <div className="w-full max-w-3xl mx-auto px-5 pt-28 pb-16 bg-surface text-text-main">
      <h1 className="text-3xl font-bold text-text-main mb-8">{title}</h1>
      <div className="space-y-6">
        {page.sections.map((s) => (
          <section
            key={s.headingKey || s.heading}
            className="p-5 rounded-2xl border border-border-main bg-card"
          >
            <h2 className="text-lg font-semibold text-text-main mb-2">
              {s.headingKey ? t(s.headingKey, s.heading) : s.heading}
            </h2>
            <p className="text-text-muted leading-7">
              {s.bodyKey ? t(s.bodyKey, s.body) : s.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}