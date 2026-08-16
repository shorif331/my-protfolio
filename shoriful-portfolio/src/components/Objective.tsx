import { Target, Lightbulb, TrendingUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Objective() {
  return (
    <section id="objective" className="py-20 bg-[#050505] border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Callout Card layout for premium look */}
        <div className="relative glass-panel p-8 sm:p-12 rounded-2xl overflow-hidden text-center border border-white/5">
          {/* Neon side glows */}
          <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-amber-500 to-yellow-500" />
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />

          {/* Decorative Target Icon */}
          <div className="inline-flex items-center justify-center p-3 bg-zinc-900 border border-white/5 rounded-full text-amber-500 mb-6">
            <Target className="w-5 h-5 animate-pulse" />
          </div>

          <h3 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-4">
            07 / Career Focus
          </h3>

          <h4 className="text-2xl sm:text-3xl font-display text-white tracking-tight mb-6 font-normal">
            Career Objective
          </h4>

          {/* The Big Statement */}
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light font-sans">
            "{PERSONAL_INFO.objective}"
          </p>

          {/* Supporting Micro-Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/5">
            <div className="flex items-center justify-center space-x-2 text-xs text-zinc-500 font-mono">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>Double-Sided Stack: HW PLC + JS Web</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-xs text-zinc-500 font-mono">
              <TrendingUp className="w-4 h-4 text-yellow-500" />
              <span>Committed to continuous 1% daily growth</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
