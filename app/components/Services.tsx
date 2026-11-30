import AnimatedSection from "../animations/AnimatedSection";

const SERVICES = [
  { id: "kitchen", img: "https://dosanenergy.com/assets/dosan-oxycom-units.webp" },
  { id: "idec", img: "https://dosanenergy.com/assets/dosan-hero.webp" },
  { id: "precooll", img: "https://dosanenergy.com/assets/dosan-damac-precooll.webp" },
  { id: "vrf", img: "https://dosanenergy.com/assets/dosan-vrf-hero.webp" },
  { id: "coatings", img: "https://dosanenergy.com/assets/dosan-coating-hero.webp" },
  { id: "analytics", img: "https://dosanenergy.com/assets/dosan-analytics-hero.webp" },
  { id: "mep", img: "https://dosanenergy.com/assets/dosan-mep-hero.webp" },
  { id: "engineering", img: "https://dosanenergy.com/assets/dosan-psau-chillers.webp" },
];

type Props = {
  lang: "ar" | "en";
  t: any; 
};

export default function Services({ lang, t }: Props) {
  const arrow = lang === "ar" ? "←" : "→";

  return (
    <section id="services" className="w-full bg-[#043742] pb-[100px]">
      <AnimatedSection>
      {/* Header */}
      <div className="mx-auto w-full max-w-[1400px] px-[clamp(16px,4vw,64px)] pt-[clamp(28px,6vw,72px)] pb-[clamp(24px,4vw,48px)] flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="flex items-center gap-2 text-[#1cd2ad] text-xs md:text-sm mb-2">
            <span className="w-6 h-px bg-[#1cd2ad]" />
            {t.tag}
          </p>
          <h2 className="text-white text-[clamp(28px,4vw,42px)] font-bold leading-tight">
            {t.title}
          </h2>
        </div>

        <div className="max-w-md">
          <p className="text-white/70 text-sm md:text-[15px] leading-relaxed">{t.subtitle}</p>
          <a
            href={`/${lang}#contact`}
            className="group mt-4 inline-flex items-center gap-3 text-white/90 text-sm hover:text-[#1cd2ad] transition-colors"
          >
            {t.cta} 
            <span className="inline-block transition-transform duration-300 ltr:group-hover:translate-x-2.5 rtl:group-hover:-translate-x-2.5">{arrow}</span>
          </a>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-wrapper marquee overflow-hidden w-full" dir="ltr">
        <div className="flex w-max animate-marquee marquee-track">
          {[...SERVICES, ...SERVICES].map((s, i) => (
            <a
              key={i}
              href={`/${lang}/services/${s.id}/`}
              className="group relative block flex-none w-[clamp(260px,26vw,380px)] h-[clamp(320px,34vw,460px)] overflow-hidden rounded-[10px] text-white mr-[clamp(16px,2vw,28px)]"
            >
              <img
                src={s.img}
                alt={t.items[s.id].title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-b from-[#003743]/15 via-[#003743]/35 to-[#003743]/86" />

              <span
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="absolute inset-x-0 bottom-0 p-[clamp(18px,2vw,26px)] flex flex-col gap-2"
              >
                <span className="text-[clamp(14.1px,1.2vw,18.2px)] font-semibold">
                  {t.items[s.id].title}
                </span>
                <span className="text-sm leading-relaxed text-white/80">
                  {t.items[s.id].desc}
                </span>
                <span className="mt-7 text-[11.8px] font-semibold tracking-[0.6px] uppercase text-[#1cd2ad]">
                  {t.explore} {arrow}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
      </AnimatedSection>
    </section>
  );
}