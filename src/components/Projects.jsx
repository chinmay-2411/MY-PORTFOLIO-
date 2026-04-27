import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';

const projects = [
  {
    title: "Smart Home Dashboard",
    description: "A centralized IoT control panel visualizing real-time sensor data with interactive charts and automated device triggers.",
    tags: ["React", "Node.js", "MQTT", "Chart.js"],
    link: "#",
    github: "#",
    color: "from-cyan-400 to-blue-500"
  },
  {
    title: "E-Commerce Microservices",
    description: "A scalable backend architecture for an online marketplace, featuring JWT authentication, payment gateway integration, and inventory management.",
    tags: ["Next.js", "Express", "MongoDB", "Stripe"],
    link: "#",
    github: "#",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Weather Station Node",
    description: "Custom-built ESP32 hardware node collecting environmental data, transmitting via WebSockets to a sleek frontend dashboard.",
    tags: ["C++", "React", "WebSockets", "IoT"],
    link: "#",
    github: "#",
    color: "from-blue-500 to-purple-500"
  },
  {
    title: "DataViz Analytics Tool",
    description: "A comprehensive tool for parsing large CSV datasets and generating interactive, exportable visualizations in the browser.",
    tags: ["React", "D3.js", "Tailwind", "Vite"],
    link: "#",
    github: "#",
    color: "from-green-400 to-cyan-400"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Featured <span className="text-blue-400">Work</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md 
                         hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10 
                         transition-all duration-300"
            >

              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 blur-2xl transition duration-500`} />

              {/* Top Icons */}
              <div className="flex justify-between items-center mb-6 relative z-10">
                <Folder className="w-8 h-8 text-blue-400 group-hover:text-white transition" />

                <div className="flex gap-4">
                  <a href={project.github} target="_blank" className="text-gray-400 hover:text-white transition">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={project.link} target="_blank" className="text-gray-400 hover:text-white transition">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition relative z-10">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-6 relative z-10">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 relative z-10">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10 text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}