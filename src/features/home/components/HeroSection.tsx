import heroGlobe from "@/assets/images/hero-globe.png";
import { HERO_COINS } from "../data";

/**
 * Top hero: full-width golden globe artwork above the headline and the
 * scrolling list of supported coins.
 */
export default function HeroSection() {
  return (
    <section className="px-4 pt-2">
      <div className="overflow-hidden rounded-2xl">
        <img
          src={heroGlobe}
          alt="Global digital currency network"
          className="h-44 w-full object-cover"
          loading="eager"
        />
      </div>

      <div className="mt-7 text-center">
        <h1 className="text-[22px] font-bold leading-tight text-white">
          Global <span className="text-gold">Top</span> Digital Currency Exchange
          <br />
          Choice Of <span className="text-gold">Professional</span> Investors
        </h1>

        <p className="mt-4 text-sm font-semibold tracking-wide text-sky-300/90">
          {HERO_COINS.join("  ,  ")}
        </p>
      </div>
    </section>
  );
}
