import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Seo from "@/components/Seo";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Resume() {
  const { t } = useLanguage();

  return (
    <div className="bg-bg text-text-primary min-h-screen">
      <Seo title={`${t.resume.label} · RaX`} description={t.hero.description} />
      <Navbar />
      <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10 lg:px-16 max-w-[900px] mx-auto">
        <span className="text-xs text-muted uppercase tracking-[0.3em]">
          {t.resume.label}
        </span>
        <h1 className="text-5xl md:text-7xl font-display italic text-text-primary mt-4 mb-16">
          {t.resume.brand}
        </h1>

        <div className="flex flex-col gap-8">
          {t.resume.statements.map((text, index) => (
            <div key={index} className="border-b border-stroke pb-6">
              <p className="text-2xl md:text-3xl lg:text-4xl font-display italic font-bold leading-snug text-text-primary">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
      <Contact />
    </div>
  );
}