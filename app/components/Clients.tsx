import AnimatedSection from "../animations/AnimatedSection";

const CLIENTS = [
  { id: "almarai", logo: "almarai.png" },
  { id: "damac", logo: "damac.png" },
  { id: "edgnex", logo: "edgnex-data-centers.png" },
  { id: "alfanar", logo: "alfanar.png" },
  { id: "extra", logo: "extra.png" },
  { id: "ncb", logo: "ncb-al-ahli.png" },
  { id: "engie", logo: "engie.png" },
  { id: "sattam-univ", logo: "prince-sattam-bin-abdulaziz-university.png" },
  { id: "othaim", logo: "abdullah-al-othaim-markets.png" },
  { id: "tera-mall", logo: "tera-mall.png" },
  { id: "blvd-world", logo: "blvd-world.png" },
  { id: "sela", logo: "sela.png" },
  { id: "shahia", logo: "shahia-food.png" },
  { id: "dunkin", logo: "dunkin-donuts.png" },
  { id: "deraah", logo: "deraah.png" },
  { id: "fipco", logo: "fipco.png" },
  { id: "khayal", logo: "khayal-restaurant.png" },
  { id: "century", logo: "century-burger.png" },
  { id: "american-school", logo: "american-international-school.png" },
];

const BASE = "https://dosanenergy.com/assets/clients/";

type Props = {
  lang: "ar" | "en";
  t: any; 
};

export default function Clients({ lang, t }: Props) {
  return (
    <section id="clients" className="bg-[#f5f5f2]">
      {/* Header */}
      <AnimatedSection>
      <div className="flex flex-col items-start max-w-[1400px] mx-auto mb-[clamp(24px,3.4vw,44px)] px-[clamp(16px,5vw,64px)]">
        <p className="mt-15 mb-3 flex items-center gap-[10px] text-xs md:text-sm font-medium tracking-[1.6px] uppercase text-emerald-600">
          <span className="block w-[22px] h-[1px] bg-emerald-600" />
          {t.tag}
        </p>
        <h2 className="m-0 max-w-[28ch] text-[clamp(21.3px,2.3vw,32px)] leading-[1.08] -tracking-[1px] font-bold text-slate-900">
          {t.title}
        </h2>
      </div>

      {/* Marquee */}
      <div
        className="marquee-wrapper overflow-hidden border-y border-slate-200 py-[clamp(22px,3vw,40px)] bg-[#f5f5f2]"
        dir="ltr"
      >
        <div className="flex w-max animate-marquee marquee-track">
          {[...CLIENTS, ...CLIENTS].map((client, i) => (
            <div
              key={i}
              className="flex-none w-[clamp(150px,15vw,220px)] h-[clamp(84px,9vw,120px)] grid place-items-center px-[clamp(8px,1vw,14px)] mr-[clamp(28px,4vw,64px)] bg-[#f5f5f2]"
            >
              <img
                src={BASE + client.logo}
                alt={t.clients[client.id]}
                loading="lazy"
                className="max-w-full max-h-[clamp(44px,4.8vw,66px)] w-auto h-auto object-contain block"
              />
            </div>
          ))}
        </div>
      </div>
      </AnimatedSection>
    </section>
  );
}