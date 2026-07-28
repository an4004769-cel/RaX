import Navbar from "@/components/Navbar";
import SelectedWorks from "@/components/SelectedWorks";
import Contact from "@/components/Contact";
import Seo from "@/components/Seo";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Work() {
  const { t } = useLanguage();

  return (
    <div className="bg-bg text-text-primary min-h-screen">
      <Seo
        title={`${t.work.title} · RaX`}
        description={t.selectedWorks.description}
      />
      <Navbar />
      <div className="pt-32 md:pt-40 pb-8 px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto text-center">
        <span className="text-xs text-muted uppercase tracking-[0.3em]">
          {t.work.label}
        </span>
        <h1 className="text-5xl md:text-7xl font-display italic text-text-primary mt-4">
          {t.work.title}
        </h1>
      </div>
      <SelectedWorks />
      <Contact />
    </div>
  );
}