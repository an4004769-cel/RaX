import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

interface Project {
  title: string;
  image: string;
  colSpan: string;
  aspect: string;
}

const PROJECTS: Project[] = [
  {
    title: "Automotive Motion",
    image: "Picture/1-1.jpg",
    colSpan: "md:col-span-7",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Urban Architecture",
    image: "Picture/2-2.jpg",
    colSpan: "md:col-span-5",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Human Perspective",
    image: "Picture/3-3.jpg",
    colSpan: "md:col-span-5",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Brand Identity",
    image: "Picture/4-4.jpg",
    colSpan: "md:col-span-7",
    aspect: "aspect-[4/3]",
  },
];

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function SelectedWorks() {
  const { t } = useLanguage();

  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                {t.selectedWorks.label}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display text-text-primary mb-3">
              {t.selectedWorks.titlePrefix}{" "}
              <span className="italic">{t.selectedWorks.titleHighlight}</span>
            </h2>
            <p className="text-sm md:text-base text-muted max-w-md">
              {t.selectedWorks.description}
            </p>
          </div>

          <a
            href="https://drive.google.com/drive/folders/1sAGewTtCqNndzMQkvmvMjUKXsG8mM09G?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="group relative hidden md:inline-flex rounded-full flex-shrink-0"
          >
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #F00000 0%, #DC281E 100%)",
              }}
            />
            <span className="relative flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 text-sm text-text-primary">
              {t.selectedWorks.viewAll}
              <span aria-hidden="true">→</span>
            </span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 1,
                ease: [0.25, 0.1, 0.25, 1] as const,
                delay: i * 0.08,
              }}
              className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface ${project.colSpan} ${project.aspect}`}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Halftone overlay */}
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}