import Hero from "../components/Hero";
import Static from "../components/Static";
import AboutUs from "../components/AboutUs";
import KitchenSolution from "../components/KitchenSolution"; 
import CalculatorsSection from "../components/CalculatorsSection"
import Services from "../components/Services";
import Projects from "../components/Projects";
import Partners from "../components/Partners"
import Clients from "../components/Clients"
import Insights from "../components/Insights";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import ar from "../locales/ar.json";
import en from "../locales/en.json";

const locales = { en, ar };

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = locales[lang as "ar" | "en"] || locales.ar;

  return (
    <div>
      <Hero t={dict.Hero} />
      <Static lang={lang as "ar" | "en"} t={dict.Static} />
      <AboutUs lang={lang as "ar" | "en"} t={dict.AboutUs} />
      <KitchenSolution lang={lang as "ar" | "en"} t={dict.KitchenSolution} />    
      <CalculatorsSection lang={lang as "ar" | "en"} t={dict.Calculators}/>
      <Services lang={lang as "ar" | "en"} t={dict.Services} />
      <Projects lang={lang as "ar" | "en"} t={dict.Projects} />
      <Partners lang={lang as "ar" | "en"} t={dict.Partners}/>
      <Clients lang={lang as "ar" | "en"} t={dict.ClientsMarquee}/>
      <Insights lang={lang as "ar" | "en"} t={dict.Insights} />
      <CTASection lang={lang as "ar" | "en"} t={dict.CTA} />
      <Footer lang={lang as "ar" | "en"} t={dict.footer} />
    </div>
  );
}
