import { motion } from 'framer-motion';

const skills = [
  {
    category: "Frontend", items: [
      { name: "React / Next.js", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 80 }
    ]
  },
  {
    category: "Backend & Data", items: [
      { name: "Node.js / Express", level: 85 },
      { name: "Python", level: 80 },
      { name: "SQL / NoSQL", level: 75 }
    ]
  },
  {
    category: "IoT & Hardware", items: [
      { name: "C++ / Arduino", level: 85 },
      { name: "Raspberry Pi", level: 70 },
      { name: "Sensor Integration", level: 80 }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-card/30 border-y border-white/5 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:text-center flex flex-col md:items-center"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-accent-cyan">Arsenal</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-cyan to-accent-blue rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl text-lg">A comprehensive toolkit spanning the complete stack, from pixel-perfect interfaces to low-level hardware communication.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="font-heading text-xl font-semibold mb-8 text-white">{skillGroup.category}</h3>
              <div className="space-y-6">
                {skillGroup.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 + (idx * 0.1), ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full relative"
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-2 bg-white/30 rounded-full animate-pulse" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
