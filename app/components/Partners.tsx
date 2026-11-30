import AnimatedSection from "../animations/AnimatedSection";

const PARTNERS = [
  {
    id: "oxycom",
    logo: "https://dosanenergy.com/assets/partner-oxycom.png",
    image: "https://dosanenergy.com/assets/dosan-oxycom-units.webp",
  },
  {
    id: "hisense",
    logo: "https://dosanenergy.com/assets/partner-hisense.png",
    image: "https://dosanenergy.com/assets/dosan-vrf-hero.webp",
  },
  {
    id: "enerco",
    logo: "https://dosanenergy.com/assets/partner-enerco.png",
    image: "https://dosanenergy.com/assets/dosan-coating-hero.webp",
  },
];

type Props = {
  lang: "ar" | "en";
  t: any; 
};

export default function Partners({ lang, t }: Props) {
  return (
    <section id="partners" className="bg-[#f5f5f2] py-16 px-4 md:px-12 lg:px-16 font-sans">
      <AnimatedSection>
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 text-emerald-600 text-xs sm:text-sm font-semibold tracking-wider mb-2">
            <span className="w-5 h-px bg-emerald-600" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight max-w-[520px]">
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PARTNERS.map((partner) => {
            const item = t.items[partner.id];

            return (
              <div
                key={partner.id}
                className="group bg-white rounded-2xl p-6 transition-all duration-300 flex flex-col hover:-translate-y-2 justify-between hover:ring hover:ring-emerald-400/80 hover:bg-[#e9f2ee]"
              >
                <div>
                  <div className="h-12 flex items-center mb-6 hover:scale-105 hover:shadow-xl w-fit me-auto">
                    <img
                      src={partner.logo}
                      alt={item.title}
                      className="max-h-8 w-auto object-contain transition-transform duration-[900ms] scale-105 group-hover:scale-110"
                    />
                  </div>

                  <div className="w-full h-44 sm:h-48 rounded-xl overflow-hidden mb-5 bg-slate-100">
                    <img
                      src={partner.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                  </div>

                  <span className="text-emerald-700 text-xs font-medium block mb-1">
                    {item.badge}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </AnimatedSection>
    </section>
  );
}