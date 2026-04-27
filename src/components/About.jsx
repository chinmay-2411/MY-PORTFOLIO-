import { motion } from 'framer-motion';
import { Terminal, Cpu } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">About <span className="text-accent-purple">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              My journey in technology is driven by a deep fascination with how code interacts with the physical world. I call this the <span className="text-white font-medium">"Bits and Atoms"</span> philosophy.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Currently pursuing my degree in Computer Science Engineering, I blend rigorous academic theory with hands-on application. Whether developing scalable web applications, engineering IoT devices, or visualizing complex data, I strive for elegant, efficient solutions.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass p-5 rounded-xl hover:border-accent-purple/50 transition-colors">
                <Terminal className="w-8 h-8 text-accent-purple mb-3" />
                <h3 className="font-heading text-white font-semibold mb-2">Software Dev</h3>
                <p className="text-sm text-gray-500">Building robust frontend and backend architectures.</p>
              </div>
              <div className="glass p-5 rounded-xl hover:border-accent-cyan/50 transition-colors">
                <Cpu className="w-8 h-8 text-accent-cyan mb-3" />
                <h3 className="font-heading text-white font-semibold mb-2">IoT Systems</h3>
                <p className="text-sm text-gray-500">Bridging hardware and software for smart solutions.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden glass p-2 relative z-10 group">
              {/* Placeholder for Profile Image */}
              <div className="w-full h-full bg-card rounded-xl flex flex-col items-center justify-center text-gray-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/10 to-accent-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Terminal className="w-16 h-16 mb-4 opacity-20" />
                <span className="font-heading font-medium tracking-widest uppercase text-sm opacity-50">[ Profile Image ]</span>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-1/2 -right-6 w-32 h-32 bg-accent-cyan/20 blur-3xl rounded-full" />
            <div className="absolute bottom-0 -left-6 w-32 h-32 bg-accent-purple/20 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
