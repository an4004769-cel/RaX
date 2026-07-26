import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { lang, toggleLang, t } = useLanguage();

  const NAV_LINKS = [
    { label: t.nav.home, to: "/" },
    { label: t.nav.work, to: "/work" },
    { label: t.nav.resume, to: "/resume" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        {/* Logo */}
        <Link
          to="/"
          aria-label="Home"
          className="group relative w-9 h-9 rounded-full accent-gradient flex items-center justify-center transition-transform duration-300 hover:scale-110"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #F00000 0%, #DC281E 100%)",
          }}
        >
          <span
            className="w-full h-full rounded-full flex items-center justify-center bg-bg transition-transform duration-500 group-hover:[background-image:linear-gradient(270deg,#89AACC_0%,#4E85BF_100%)]"
            style={{
              margin: "1.5px",
              width: "calc(100% - 3px)",
              height: "calc(100% - 3px)",
            }}
          >
            <span className="font-display italic text-[13px] text-text-primary">
              JA
            </span>
          </span>
        </Link>

        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Nav links */}
        <div className="flex items-center">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
                  isActive
                    ? "text-text-primary bg-stroke/50"
                    : "text-muted hover:text-text-primary hover:bg-stroke/50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <span className="w-px h-5 bg-stroke mx-1" />

        {/* Language toggle */}
        <button
          type="button"
          onClick={toggleLang}
          aria-label="Toggle language"
          className="text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-muted hover:text-text-primary hover:bg-stroke/50 transition-colors duration-200"
        >
          {lang === "en" ? "عربي" : "EN"}
        </button>

        <span className="w-px h-5 bg-stroke mx-1" />

        {/* Say hi button */}
        <a
          href="mailto:rax608168@gmail.com"
          className="group relative inline-block rounded-full"
        >
          <span
            className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #FF8008 0%, #FFC837 100%)",
            }}
          />
          <span className="relative flex items-center gap-1 rounded-full bg-surface backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-text-primary">
            {t.nav.sayHi}
            <span aria-hidden="true">↗</span>
          </span>
        </a>
      </div>
    </nav>
  );
}
