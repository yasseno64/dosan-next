
import ProjectHoverImage from "../animations/ProjectHoverImage";
import AnimatedSection from "../animations/AnimatedSection";

const PROJECTS = [
  { id: "alfanar", image: "/dosan-hero.webp" },
  { id: "damac", image: "/dosan-damac-precooll.webp" },
  { id: "sattam", image: "/dosan-psau-chillers.webp" },
  { id: "extra", image: "/dosan-oxycom-units.webp" },
];

type Props = {
  lang: "ar" | "en";
  t: any; 
};

export default function Projects({ lang, t }: Props) {
  const arrow = lang === "ar" ? "←" : "→";

  return (
    <section id="projects" className="bg-white py-[clamp(80px,11vw,168px)] px-[clamp(16px,5vw,64px)]">
      <AnimatedSection>
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-[clamp(28px,4vw,56px)]">
          <div>
            <p className="m-0 mb-3 flex items-center gap-[10px] text-[12px] font-medium tracking-[1.6px] uppercase text-[#1dcca0]">
              <span className="block w-[22px] h-[1px] bg-[#1dcca0]"></span>
              {t.tag}
            </p>
            <h2 className="m-0 max-w-[20ch] text-[clamp(22.9px,2.4vw,33.6px)] leading-[1.08] tracking-[-2px] font-bold text-[#043742]">
              {t.title}
            </h2>
          </div>

          <p className="hidden md:block m-0 text-[11px] font-semibold tracking-[1.2px] uppercase text-slate-500">
            {t.hoverHint}
          </p>
        </div>

        <div className="flex flex-col">
          {PROJECTS.map(({ id, image }) => {
            const item = t.items[id];

            return (
              <a
                key={id}
                href={`/${lang}/projects/${id}`}
                className="group relative grid grid-cols-[minmax(0,1fr)_auto] gap-[clamp(16px,3vw,40px)] items-baseline py-[clamp(24px,3.4vw,42px)] border-t border-slate-200"
              >
                <div className="transition-all duration-300 ltr:group-hover:translate-x-2 rtl:group-hover:-translate-x-2">
                  <h3 className="text-[#043742] font-bold text-2xl">{item.title}</h3>
                  <span className="block mt-2 text-[11px] font-semibold tracking-[1.2px] uppercase text-[#116c55]">
                    {item.category}
                  </span>
                </div>

                <div className="flex items-center gap-2 transition-all duration-300 ltr:group-hover:translate-x-2 rtl:group-hover:-translate-x-2">
                  <span className="text-[13px] text-[#676767]">{item.location}</span>
                  <span className="text-[13px] text-[#1dcca0]">{arrow}</span>
                </div>

                {/* صورة الموبايل */}
                <div className="block md:hidden ms-9 col-span-2">
                  <img src={image} alt={item.title} className="w-full h-full object-cover block rounded-[10px]" />
                </div>

                {/* صورة الـ hover (Client) */}
                <ProjectHoverImage image={image} />
              </a>
            );
          })}
        </div>
      </div>
      </AnimatedSection>
    </section>
  );
}