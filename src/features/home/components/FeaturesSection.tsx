import featureBull from "@/assets/images/feature-bull.png";
import { FEATURES } from "../data";

/**
 * Golden bull banner followed by numbered feature cards.
 */
export default function FeaturesSection() {
  return (
    <section className="px-4 pt-10">
      <div className="overflow-hidden rounded-2xl">
        <img
          src={featureBull}
          alt="Golden bull market"
          className="h-40 w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="mt-5 space-y-4">
        {FEATURES.map((feature) => (
          <article
            key={feature.index}
            className="flex gap-4 rounded-2xl bg-gradient-to-b from-[#1c1407] to-[#141414] p-5"
          >
            <span className="text-2xl font-extrabold text-gold">{feature.index}</span>
            <div>
              <h3 className="text-base font-bold text-white">{feature.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-gold/80">
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
