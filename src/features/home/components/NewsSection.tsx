import { ChevronRight } from "lucide-react";
import { NEWS } from "../data";

/**
 * WEB3 news feed with a "More" link and image-led article cards.
 */
export default function NewsSection() {
  return (
    <section className="px-4 pb-6 pt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">WEB3 News &amp; Updates</h2>
        <button className="flex items-center gap-0.5 text-sm text-gray-300 transition-opacity active:opacity-60">
          More
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="mt-4 space-y-6">
        {NEWS.map((article) => (
          <article key={article.id}>
            <div className="overflow-hidden rounded-2xl">
              <img
                src={article.image}
                alt={article.title}
                className="h-48 w-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-xs text-gray-500">{article.date}</p>
            <h3 className="mt-1 border-b border-white/10 pb-4 text-base font-bold leading-snug text-white">
              {article.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
