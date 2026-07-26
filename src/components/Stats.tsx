import { motion } from "framer-motion";

const STATS = [
  { value: "2+", label: "Years Experience" },
  { value: "30+", label: "t-shirt Done" },
  { value: "80%", label: "Satisfied Clients" },
];

export default function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 text-center sm:text-left">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1] as const,
                delay: i * 0.1,
              }}
              className={`flex flex-col gap-2 ${
                i !== 0 ? "sm:border-l sm:border-stroke sm:pl-6" : ""
              }`}
            >
              <span className="text-5xl md:text-7xl font-display italic text-text-primary">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm text-muted uppercase tracking-[0.2em]">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
