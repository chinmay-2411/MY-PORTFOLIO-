import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-purple/20 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-cyan/20 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-16 items-center">
        <motion.div
          className="lg:col-span-7 flex flex-col items-start"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 shadow-xl shadow-black/50"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-cyan"></span>
            </span>
            <span className="text-sm font-medium tracking-wide text-gray-200">Available for new opportunities</span>
          </motion.div>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-[80px] lg:text-[88px] font-bold leading-[1.05] tracking-tight mb-8">
            <span className="block text-white">Bridging the gap</span>
            <span className="block text-gray-400">between <span className="text-gradient drop-shadow-sm">Bits & Atoms</span></span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-400 mb-10 max-w-2xl leading-relaxed font-light">
            I'm <span className="text-white font-medium">Chinmay Jain</span>, a CS Engineering student specializing in <span className="text-accent-cyan">Software Development</span>, <span className="text-accent-purple">IoT</span>, and <span className="text-accent-blue">Data Visualization</span>.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-5 mb-12 w-full sm:w-auto">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-indigo-500 px-6 py-3 rounded-xl shadow-lg hover:shadow-indigo-500/50 hover:-translate-y-1 transition duration-300 group"
            >
              <span className="text-lg">View Projects</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 glass hover:bg-white/10 text-white font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] border-white/20">
              <span className="text-lg">Contact Me</span>
              <Sparkles className="w-5 h-5 text-accent-purple" />
            </a>
          </div>

          <div className="flex items-center gap-6 text-gray-400">
            <a href="https://github.com/chinmay-2411" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full glass hover:bg-white/10 hover:text-white transition-all hover:-translate-y-1.5 transform duration-300 hover:shadow-[0_0_20px_rgba(0,242,255,0.3)]">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/chinmay-jain-306559361/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full glass hover:bg-white/10 hover:text-white transition-all hover:-translate-y-1.5 transform duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:chinmayjain798@gmail.com" className="p-3 rounded-full glass hover:bg-white/10 hover:text-white transition-all hover:-translate-y-1.5 transform duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative hidden lg:flex items-center justify-center min-h-[600px]"
        >
          {/* Minimalist abstract geometric representation */}
          <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">

            {/* Soft background glows */}
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.4, 0.6, 0.4]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-[80%] h-[80%] bg-accent-purple/20 rounded-full blur-[80px]"
            />

            {/* Floating glass core */}
            <motion.div
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-48 h-64 glass rounded-3xl flex flex-col items-center justify-center z-10 border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-accent-cyan via-accent-blue to-accent-purple rounded-full blur-xl opacity-60 absolute" />
              <div className="w-16 h-16 bg-gradient-to-br from-accent-cyan via-accent-blue to-accent-purple rounded-full relative z-10 shadow-inner" />

              {/* Minimal vertical line */}
              <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
            </motion.div>

            {/* Subtle orbiting ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-[90%] h-[90%] rounded-full border border-white/5 z-0"
            >
              <div className="absolute -top-1 left-1/2 w-2 h-2 bg-accent-cyan rounded-full shadow-[0_0_10px_#00F2FF]" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
