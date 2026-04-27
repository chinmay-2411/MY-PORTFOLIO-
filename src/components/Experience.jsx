import { motion } from 'framer-motion';

const experiences = [
  {
    year: "2023 - Present",
    role: "B.Tech in Computer Science Engineering",
    company: "University",
    description: "Focusing on core computer science fundamentals, data structures, algorithms, and advanced software engineering practices."
  },
  {
    year: "2023",
    role: "Freelance Developer",
    company: "Self-Employed",
    description: "Designed and developed responsive portfolio websites and web applications for local clients using React and modern CSS frameworks."
  },
  {
    year: "2022",
    role: "IoT Enthusiast & Maker",
    company: "Personal Lab",
    description: "Started building custom hardware solutions with Arduino and ESP32, integrating sensors with cloud platforms for real-time monitoring."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-card/30 border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:text-center flex flex-col md:items-center"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Learning <span className="text-accent-purple">Journey</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-purple via-accent-cyan to-transparent md:-translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col md:flex-row ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} items-start md:items-center gap-8 md:gap-16 pl-12 md:pl-0`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[15px] md:left-1/2 top-1 md:top-1/2 w-2.5 h-2.5 rounded-full bg-accent-cyan shadow-[0_0_15px_rgba(0,242,255,0.8)] md:-translate-x-1/2 md:-translate-y-1/2 z-10 ring-4 ring-background" />

                <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <div className={`inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-accent-cyan font-medium mb-3`}>
                    {exp.year}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-accent-purple font-medium mb-3">{exp.company}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed glass p-4 rounded-xl">
                    {exp.description}
                  </p>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
