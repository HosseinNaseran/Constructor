import { useParams } from "react-router-dom";
import { infoPages } from "../constants/infoPages";
import NotFound from "./NotFound";

export default function InfoPage() {
  const { slug } = useParams();
  const page = infoPages[slug];
  if (!page) return <NotFound />;

  return (
    <div className="w-full max-w-3xl mx-auto px-5 pt-28 pb-16">
      <h1 className="text-3xl font-bold text-gray-700 mb-8">{page.title}</h1>
      {page.sections.map((s) => (
        <section key={s.heading} className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">{s.heading}</h2>
          <p className="text-gray-500 leading-7">{s.body}</p>
        </section>
      ))}
    </div>
  );
}