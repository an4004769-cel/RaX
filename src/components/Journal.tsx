import { motion } from "framer-motion";

interface Entry {
  title: string;
  image: string;
  readTime: string;
  date: string;
}

const ENTRIES: Entry[] = [
  {
    title: "Designing with restraint",
    image: "Picture/1-3.png",
    readTime: "",
    date: "",
  },
  {
    title: "Motion as meaning",
    image: "Picture/2-3.jpg",
    readTime: "",
    date: "",
  },
  {
    title: "Systems over screens",
    image: "Picture/3-33.jpg",
    readTime: "",
    date: "",
  },
  {
    title: "Notes on brand identity",
    image: "Picture/4-3.jpg",
    readTime: "",
    date: "",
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

export default function Journal() {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24">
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
                Journal
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display text-text-primary mb-3">
              Main <span className="italic">Colours</span>
            </h2>
            <p className="text-sm md:text-base text-muted max-w-md">
              Writing on design systems, process, and the craft behind the
              work.
            </p>
          </div>

          <a
            href="https://drive.google.com/drive/folders/1sAGewTtCqNndzMQkvmvMjUKXsG8mM09G?usp=sharing"
            className="group relative hidden md:inline-flex rounded-full flex-shrink-0"
          >
            <span
              className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                backgroundImage:
                  
                "linear-gradient(90deg, #C31432 0%, #240B36 100%)",
              }}
            />
            <span className="relative flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 text-sm text-text-primary">
              View all
              <span aria-hidden="true">→</span>
            </span>
          </a>
        </motion.div>

        <div className="flex flex-col gap-4">
          {ENTRIES.map((entry, i) => (
            <motion.a
              key={entry.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.7,
                ease: [0.25, 0.1, 0.25, 1] as const,
                delay: i * 0.06,
              }}
              className="flex items-center gap-6 p-4 rounded-[40px] sm:rounded-full border border-stroke bg-surface/30 hover:bg-surface transition-colors duration-300"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-stroke">
                <img
                  src={entry.image}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-display italic text-xl md:text-2xl text-text-primary truncate">
                  {entry.title}
                </h3>
              </div>

              <div className="hidden sm:flex flex-col items-end text-xs text-muted flex-shrink-0 pr-2">
                <span>{entry.readTime}</span>
                <span>{entry.date}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
