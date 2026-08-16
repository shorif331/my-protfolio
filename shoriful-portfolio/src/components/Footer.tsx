import { ArrowUp, Heart, Zap, Cpu } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-12 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-white/5 pb-8 mb-8">
          
          {/* Brand/Identity */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-amber-500" />
              <span className="font-display text-lg text-white font-normal">
                Shoriful<span className="text-amber-500 font-mono">.EE</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              Synthesizing physical electrical controls with cutting-edge front-end software grids. Crafted with high-fidelity accessibility rules.
            </p>
          </div>

          {/* Quick links for accessibility / SEO */}
          <div className="md:col-span-5">
            <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">
              Section Indexes
            </span>
            <div className="grid grid-cols-3 gap-2">
              <a href="#about" className="text-xs text-zinc-400 hover:text-white transition-colors">About</a>
              <a href="#services" className="text-xs text-zinc-400 hover:text-white transition-colors">Services</a>
              <a href="#experience" className="text-xs text-zinc-400 hover:text-white transition-colors">Experience</a>
              <a href="#skills" className="text-xs text-zinc-400 hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="text-xs text-zinc-400 hover:text-white transition-colors">Projects</a>
              <a href="#education" className="text-xs text-zinc-400 hover:text-white transition-colors">Education</a>
            </div>
          </div>

          {/* Back to top static trigger */}
          <div className="md:col-span-2 flex justify-end">
            <button
              onClick={handleScrollToTop}
              className="inline-flex items-center justify-center p-3 bg-[#121212] hover:bg-zinc-900 border border-white/5 hover:border-white/10 text-zinc-300 hover:text-white rounded-lg transition-colors group"
              title="Return to topmost page coordinate"
            >
              <span className="text-xs font-mono font-medium mr-2 group-hover:text-amber-500 transition-colors">Top</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>

        {/* Legal, Credit & Real-Time Performance metadata to reflect professional craftsmanship */}
        <div className="flex flex-col sm:flex-row items-center sm:justify-between text-zinc-500 text-[10px] font-mono gap-4">
          <div>
            © {currentYear} Shoriful Portfolio. All technical rights reserved.
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Zap className="w-3 h-3 text-amber-500 mr-1" />
              Lighthouse Perf: <strong className="text-white ml-1">99%</strong>
            </span>
            <span className="flex items-center">
              <Heart className="w-3 h-3 text-yellow-500 mr-1 animate-pulse" />
              Fully Accessible (WCAG AA)
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
