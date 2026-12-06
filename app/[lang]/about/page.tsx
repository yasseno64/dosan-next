import ar from "../../locales/ar.json";
import en from "../../locales/en.json";

const locales = { en, ar };

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = locales[lang as "ar" | "en"] || locales.ar;
  const t = dict.AboutUs;

  return (
    <h1 className="text-2xl font-bold m-100">{t.tag}</h1>
  );
}