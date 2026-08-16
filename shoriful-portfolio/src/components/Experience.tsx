import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Award, Code, Cpu, Sparkles, Zap } from 'lucide-react';
import { EXPERIENCE } from '../data';

export default function Experience() {
  const getIcon = (role: string) => {
    if (role.includes('Web')) return <Code className="w-5 h-5 text-amber-500" />;
    if (role.includes('Engineering')) return <Cpu className="w-5 h-5 text-yellow-500" />;
    if (role.includes('AI Assisted')) return <Sparkles className="w-5 h-5 text-amber-400" />;
    return <Zap className="w-5 h-5 text-yellow-600" />;
  };

  return (
    <section id="experience" className="py-24 bg-[#050505] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-3">
            02 / Work History
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display text-white tracking-tight font-normal">
            Professional Experience
          </h3>
          <p className="text-xs text-zinc-400 mt-2 max-w-lg mx-auto font-sans">
            A comprehensive track record spanning independent software systems, automation, and electrical testing.
          </p>
          <div className="h-px w-12 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-zinc-800/80 ml-4 md:ml-8 space-y-12 max-w-4xl mx-auto">
          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 sm:pl-12 group"
            >
              {/* Timeline Marker (Glow point) */}
              <div className="absolute -left-[6px] top-2 w-3 h-3 rounded-full bg-[#050505] border border-zinc-800 group-hover:border-amber-500 flex items-center justify-center transition-all duration-300">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-800 group-hover:bg-amber-500 transition-colors" />
              </div>

              {/* Card wrapper */}
              <div className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-xl relative overflow-hidden">
                {/* Glowing subtle top border for high visual craft */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent group-hover:via-amber-500/20 transition-all duration-500" />
                
                {/* Top Meta info */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-[#18181b] rounded-lg border border-white/5">
                      {getIcon(item.role)}
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-display text-white group-hover:text-amber-400 transition-colors font-medium">
                        {item.role}
                      </h4>
                      <p className="text-xs font-mono text-zinc-500">
                        {item.companyOrType}
                      </p>
                    </div>
                  </div>
                  
                  {/* Period Badge */}
                  <div className="flex items-center space-x-1.5 text-xs font-mono text-zinc-400 bg-zinc-900/40 border border-white/5 px-3 py-1.5 rounded-full w-fit">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Subtitle / Description */}
                <p className="text-sm text-zinc-400 leading-relaxed mb-5 font-sans">
                  {item.description}
                </p>

                {/* Achievements List */}
                <div className="space-y-3 mb-6">
                  <h5 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center">
                    <Award className="w-4 h-4 mr-2 text-amber-500" /> Key Actions & Achievements
                  </h5>
                  <ul className="space-y-2.5">
                    {item.achievements.map((achievement, actIdx) => (
                      <li key={actIdx} className="flex items-start space-x-3 text-xs text-zinc-300 font-sans">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Gained Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {item.skillsGained.map((skill, skIdx) => (
                    <span
                      key={skIdx}
                      className="px-2 py-1 rounded-md text-[10px] font-mono tracking-wide bg-zinc-900/40 border border-white/5 text-zinc-400"
                    >
                      #{skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
