import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/5 bg-background pt-16 pb-8 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-2">
            <Code2 className="text-accent-cyan" />
            <span className="font-heading font-bold text-xl tracking-wide">Chinmay<span className="text-accent-purple">.</span></span>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com/chinmay-2411" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-accent-cyan transition-all hover:-translate-y-1">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/chinmay-jain-306559361/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-accent-blue transition-all hover:-translate-y-1">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:chinmayjain798@gmail.com" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:border-accent-purple transition-all hover:-translate-y-1">
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="text-center text-gray-600 text-sm border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Chinmay Jain. All rights reserved.</p>
          <p>Designed & Built with <span className="text-accent-purple">♥</span> using React & Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
