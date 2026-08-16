import { Laptop, Sparkles, UserCheck, LayoutDashboard, Database, Zap, Settings, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data';
import { motion } from 'motion/react';

export default function Services() {
  const iconMap: { [key: string]: any } = {
    Laptop: Laptop,
    Sparkles: Sparkles,
    UserCheck: UserCheck,
    LayoutDashboard: LayoutDashboard,
    Database: Database,
    Zap: Zap,
  };

  return (
    <section id="services" className="py-24 bg-[#050505] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-3">
            03 / Capabilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display text-white tracking-tight font-normal">
            What I Offer
          </h3>
          <p className="text-xs text-zinc-400 mt-2 max-w-xl mx-auto font-sans">
            High-performance web software combined with practical electrical design services tailored for modern tech and automation industries.
          </p>
          <div className="h-px w-12 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Services Bento-like Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const IconComponent = iconMap[service.iconName] || Settings;
            
            // Generate visual color accents based on index
            const accentColors = [
              'text-amber-500 border-amber-500/10 hover:border-amber-500/30 bg-amber-500/5',
              'text-yellow-500 border-yellow-500/10 hover:border-yellow-500/30 bg-yellow-500/5',
              'text-amber-400 border-amber-400/10 hover:border-amber-400/30 bg-amber-400/5',
            ];
            const currentAccent = accentColors[idx % accentColors.length];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-panel glass-panel-hover p-6 rounded-xl flex flex-col justify-between"
              >
                <div>
                  {/* Icon Block with subtle colored frame */}
                  <div className={`p-2.5 rounded-lg border w-fit mb-5 ${currentAccent}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title & Description */}
                  <h4 className="text-lg sm:text-xl font-display text-white mb-2 tracking-tight font-normal">
                    {service.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>
                </div>

                {/* Bullet Deliverables */}
                <div className="space-y-2.5 pt-4 border-t border-white/5">
                  <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    Included Deliverables
                  </span>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-center space-x-2 text-xs text-zinc-300 font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}

          {/* Plus two extra highlights requested in Phase 6 context */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass-panel p-6 rounded-xl border border-white/5 bg-[#121212]/40 relative overflow-hidden flex flex-col justify-center items-center text-center lg:col-span-3 lg:mt-6"
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600" />
            <span className="inline-flex px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-[10px] font-mono text-amber-500 uppercase tracking-widest mb-3">
              Performance Focus
            </span>
            <h4 className="text-xl font-display text-white tracking-tight font-normal">
              UI Implementation & Extreme Optimization
            </h4>
            <p className="text-xs text-zinc-400 mt-2 max-w-2xl leading-relaxed font-sans">
              Every interface is handcrafted without bulky third-party layouts. I ensure maximum asset caching, light CSS bundles, and accessibility scores exceeding 95% on Lighthouse.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
