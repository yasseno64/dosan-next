import LangSwitcher from "./LangSwitcher";

const COLUMNS = [
  {
    key: "services",
    heading: "servicesHeading",
    base: "/services/",
    links: ["kitchen", "idec", "precooll", "vrf", "coatings", "analytics", "mep", "engineering"],
  },
  {
    key: "company",
    heading: "companyHeading",
    base: "/",
    links: ["about", "projects", "partners", "insights", "contact"],
  },
  {
    key: "calculators",
    heading: "calculatorsHeading",
    base: "/calculators/",
    links: ["vrf", "idec"],
  },
];

const SOCIAL = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/dosanenergy" },
  { name: "Instagram", href: "https://www.instagram.com/dosanenergy" },
];

const link = "text-white/74 hover:text-[#1dcca0] transition-colors";
const bottomLink = "text-white/62 hover:text-[#1dcca0] transition-colors";

type Props = {
  lang: "ar" | "en";
  t: any; 
};

export default function Footer({ lang, t }: Props) {
  return (
    <footer className="bg-[#043742] text-white/74 px-[clamp(16px,5vw,64px)] pb-[clamp(36px,5vw,60px)]">
      <div className="max-w-[1400px] mx-auto">

        {/* Columns */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-[clamp(26px,4vw,56px)] py-[clamp(36px,5vw,64px)] border-t border-white/14">

          {/* Brand */}
          <div className="flex flex-col">
            <img
              src="https://new.dosanenergy.com/assets/dosan-logo.png"
              alt="Dosan Energy"
              className="h-8 w-auto self-start object-contain mb-4 brightness-0 invert"
            />
            <p className="m-0 mb-4 max-w-[32ch] text-[14px] leading-[1.7]">{t.tagline}</p>
            <p className="m-0 text-[14px] leading-[1.8]">
              {t.address}
              <br />
              <a id="contact" href="tel:+966544311180" className={link}>+966 54 431 1180</a>
              <br />
              <a href="mailto:info@dosanenergy.com" className={link}>info@dosanenergy.com</a>
            </p>
          </div>

          {/* Services / Company / Calculators */}
          {COLUMNS.map((col) => (
            <div key={col.key}>
              <p className="m-0 mb-[14px] text-[11px] font-semibold tracking-[0.9px] uppercase text-white">
                {t[col.heading]}
              </p>
              <div className="flex flex-col gap-[10px] text-[14px]">
                {col.links.map((id) => (
                  <a key={id} href={`/${lang}${col.base}${id}/`} className={link}>
                    {t[col.key][id]}
                  </a>
                ))}

                {col.key === "calculators" && <LangSwitcher lang={lang} />}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-wrap gap-[18px] justify-between pt-[22px] border-t border-white/14 text-[12px]">
          <span>{t.copyright}</span>
          <div className="flex flex-wrap gap-[18px]">
            <a href={`/${lang}/privacy/`} className={bottomLink}>{t.privacy}</a>
            <a href="https://dosanenergy.com/sitemap.xml" className={bottomLink}>{t.sitemap}</a>
            {SOCIAL.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={bottomLink}>
                {s.name}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}