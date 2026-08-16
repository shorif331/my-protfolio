import { useState } from 'react';
import { Cpu, Code, Sparkles, AlertTriangle } from 'lucide-react';
import { SKILLS } from '../data';
import { motion } from 'motion/react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'electrical' | 'web' | 'ai'>('all');

  const filteredSkills = SKILLS.filter(
    (skill) => activeCategory === 'all' || skill.category === activeCategory
  );

  const categories = [
    { id: 'all', label: 'All Disciplines', icon: Sparkles },
    { id: 'electrical', label: 'Electrical Engineering', icon: Cpu },
    { id: 'web', label: 'Web Development', icon: Code },
    { id: 'ai', label: 'AI Assisted Workflow', icon: Sparkles },
  ];

  return (
    <section id="skills" className="py-24 bg-[#050505] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-3">
            04 / Technical Stack
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display text-white tracking-tight font-normal">
            Skills & Expertise
          </h3>
          <p className="text-xs text-zinc-400 mt-2 max-w-xl mx-auto font-sans">
            Hands-on capability metrics mapping electrical automation rules, front-end software design, and smart AI developer prompts.
          </p>
          <div className="h-px w-12 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`inline-flex items-center space-x-2 px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-all border ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-black border-amber-500 font-bold shadow-md shadow-amber-500/10'
                  : 'bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredSkills.map((skill, idx) => {
            // Pick corresponding indicator color
            let barColor = 'from-amber-600 to-amber-400';
            let categoryLabel = 'Electrical';
            let icon = <Cpu className="w-4 h-4 text-amber-500" />;

            if (skill.category === 'web') {
              barColor = 'from-yellow-600 to-amber-500';
              categoryLabel = 'Web';
              icon = <Code className="w-4 h-4 text-yellow-500" />;
            } else if (skill.category === 'ai') {
              barColor = 'from-amber-500 to-yellow-500';
              categoryLabel = 'AI Assisted';
              icon = <Sparkles className="w-4 h-4 text-amber-400" />;
            }

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-[#121212]/40 border border-white/5 p-5 rounded-xl flex flex-col justify-between hover:border-white/10 transition-colors"
              >
                <div>
                  <div className="flex justify-between items-start mb-2 font-sans">
                    <span className="text-sm font-semibold text-white tracking-tight">
                      {skill.name}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 font-medium">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Meter Track */}
                  <div className="w-full bg-[#18181b] rounded-full h-1.5 mb-3.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full bg-gradient-to-r ${barColor} rounded-full`}
                    />
                  </div>
                </div>

                {/* Subtitle tag */}
                <div className="flex items-center justify-between font-sans">
                  <div className="flex items-center space-x-1.5">
                    {icon}
                    <span className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider">
                      {categoryLabel} Discipline
                    </span>
                  </div>
                  
                  {skill.level >= 90 ? (
                    <span className="text-[9px] uppercase font-mono text-amber-500 tracking-widest font-semibold bg-amber-500/5 border border-amber-500/20 px-1.5 py-0.5 rounded">
                      Expert
                    </span>
                  ) : (
                    <span className="text-[9px] uppercase font-mono text-zinc-500 tracking-widest px-1.5 py-0.5">
                      Core
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Electrical Safety Accent Quote Box as requested in Phase 7 ("Safety") */}
        <div className="mt-12 p-6 rounded-xl border border-amber-500/10 bg-[#121212] max-w-3xl mx-auto flex items-start space-x-4">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="font-sans">
            <h5 className="font-display font-semibold text-white text-xs">
              Electrical Safety Commitment (OSHA / IEEE Standards)
            </h5>
            <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
              Every industrial wiring, panel board layout, and load sizing exercise strictly adheres to standard protective gear (PPE), thermal safety triggers, precise breaker calculations, and protective grounding loops to secure physical machinery and human operators.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
