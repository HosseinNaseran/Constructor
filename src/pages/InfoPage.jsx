import { useParams } from "react-router-dom";
import { infoPages } from "../constants/infoPages";
import { useLanguage } from "../context/LanguageContext";
import NotFound from "./NotFound";

export default function InfoPage() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const page = infoPages[slug];
  if (!page) return <NotFound />;

  const title = page.titleKey ? t(page.titleKey) : page.title;

  return (
    <div className="w-full max-w-3xl mx-auto px-5 pt-28 pb-16">
      <h1 className="text-3xl font-bold text-gray-700 mb-8">{title}</h1>
      {page.sections.map((s) => (
        <section key={s.headingKey || s.heading} className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            {s.headingKey ? t(s.headingKey) : s.heading}
          </h2>
          <p className="text-gray-500 leading-7">{s.bodyKey ? t(s.bodyKey) : s.body}</p>
        </section>
      ))}
    </div>
  );
}