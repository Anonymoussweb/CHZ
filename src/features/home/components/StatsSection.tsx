import { STATS } from "../data";

/**
 * "Top 30 Worldwide" headline followed by four overlapping golden stat circles.
 */
export default function StatsSection() {
  return (
    <section className="px-4 pt-8">
      <h2 className="text-center text-2xl font-bold leading-snug text-white">
        Top 30 Worldwide
        <br />
        <span className="text-gradient-gold">Futures Cryptocurrency Exchange</span>
      </h2>

      <div className="mt-6 grid grid-cols-2 place-items-center">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={[
              "relative flex aspect-square w-[88%] flex-col items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold text-center text-ink shadow-glow",
              // Overlap rows vertically and columns horizontally like the reference
              i >= 2 ? "-mt-6" : "",
              i % 2 === 0 ? "translate-x-[12%]" : "-translate-x-[12%]",
            ].join(" ")}
          >
            <span className="text-2xl font-extrabold leading-none">{stat.value}</span>
            <span className="mt-1 px-3 text-[12px] font-medium leading-tight">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
