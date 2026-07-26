import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Hls from "hls.js";
import { useLanguage } from "@/i18n/LanguageContext";

const HLS_SRC =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export default function Contact() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const { t } = useLanguage();
  
  const marqueeText = t.contact.marqueeText.repeat(10);

  const socials = [
    { label: t.contact.socials.facebook, href: "https://www.facebook.com/share/1Cpur9gjFa/" },
    { label: t.contact.socials.instagram, href: "https://www.instagram.com/rax608168/" },
    { label: t.contact.socials.tiktok, href: "https://www.tiktok.com/@rax32310" },
    { label: t.contact.socials.whatsapp, href: "https://wa.me/01227101754" },
  ];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(HLS_SRC);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_SRC;
    }

    return () => {
      hls?.destroy();
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      {/* Background video, flipped vertically */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,61,0,0.55) 0%, rgba(20,0,0,0.75) 100%)",
            mixBlendMode: "color",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10">
        {/* Marquee */}
        <div className="overflow-hidden border-y border-white/10 py-6 mb-16 md:mb-24">
          <div ref={marqueeRef} className="flex whitespace-nowrap w-max">
            <span className="text-3xl md:text-5xl font-display italic text-text-primary/40 pr-2">
              {marqueeText}
            </span>
            <span className="text-3xl md:text-5xl font-display italic text-text-primary/40 pr-2">
              {marqueeText}
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center text-center px-6 mb-16 md:mb-20">
          <span className="text-xs text-muted uppercase tracking-[0.3em] mb-6">
            {t.contact.label}
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary mb-10 max-w-2xl">
            {t.contact.title}
          </h2>
          <a
            href={`mailto:${t.contact.email}`}
            className="group relative inline-flex rounded-full"
          >
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #FF512F 0%, #F09819 100%)",
              }}
            />
            <span className="relative flex items-center gap-2 rounded-full bg-text-primary text-bg px-7 py-3.5 text-sm">
              {t.contact.email}
              <span aria-hidden="true">↗</span>
            </span>
          </a>
        </div>

        {/* Footer bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 px-6 md:px-10 lg:px-16 pt-8 border-t border-white/10">
          <div className="flex items-center gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-muted hover:text-text-primary transition-colors duration-200 uppercase tracking-[0.15em]"
              >
                {social.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center sm:items-end gap-1">
            {t.contact.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone}`}
                className="text-sm font-bold text-text-primary hover:opacity-70 transition-opacity duration-200"
              >
                {phone}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
