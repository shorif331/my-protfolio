import { motion } from 'motion/react';
import { Cpu, BookOpen, CheckSquare } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  const qualities = [
    {
      icon: Cpu,
      title: 'Industrial Automation',
      desc: 'Deep interest in PLCs, relay starters, and physical hardware control pipelines.',
      color: 'text-amber-500'
    },
    {
      icon: CheckSquare,
      title: 'Problem Solver',
      desc: 'Analytical focus on designing practical electrical and digital software solutions.',
      color: 'text-yellow-500'
    },
    {
      icon: BookOpen,
      title: 'Continuous Learner',
      desc: 'Rapidly adapting to modern web stacks, serverless engines, and AI development systems.',
      color: 'text-amber-400'
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#050505] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-3">
            01 / Professional Profile
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display text-white tracking-tight font-normal">
            About Me
          </h3>
          <div className="h-px w-12 bg-amber-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative Content */}
          <div className="lg:col-span-7 space-y-6">
            <h4 className="text-xl sm:text-2xl font-display text-zinc-100 font-normal leading-relaxed">
              Bridging the gap between Electrical Hardware & Software Systems.
            </h4>
            
            <p className="text-zinc-400 leading-relaxed font-sans text-sm">
              I am a dedicated <strong className="text-white font-medium">Diploma Electrical Engineering student</strong> with an intense passion for modernizing physical automation and controls. My academic journey has trained me extensively in electrical power distribution, Star-Delta motor controls, control panel safety, and relay configurations.
            </p>

            <p className="text-zinc-400 leading-relaxed font-sans text-sm">
              However, I believe that modern industrial systems do not operate in a vacuum. To unlock their full potential, they require powerful, user-centric software interfaces. That realization led me to master <strong className="text-white font-medium">Web Design and Frontend Web Development</strong>, focusing on clean Tailwind styles, highly-optimized interactive React platforms, and secure Firebase backend solutions.
            </p>

            <p className="text-zinc-400 leading-relaxed font-sans text-sm">
              By utilizing <strong className="text-white font-medium">AI-assisted development environments</strong>, I supercharge my software coding efficiency—enabling me to rapidly write production-quality Express backend APIs, design clean databases, and build beautiful telemetry dashboards. My ultimate goal is to solve complex, real-world problems with both physical cables and software logic.
            </p>

            <div className="pt-6 grid grid-cols-2 gap-4 border-t border-white/5">
              <div>
                <span className="block text-2xl font-display text-amber-500">8th Sem</span>
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Current Academic Standing</span>
              </div>
              <div>
                <span className="block text-2xl font-display text-amber-500">25+</span>
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Web & HW Exercises Done</span>
              </div>
            </div>
          </div>

          {/* Cards Displaying core competencies */}
          <div className="lg:col-span-5 space-y-6">
            {/* Beautiful Profile Photo Card */}
            <div className="p-[1px] rounded-2xl bg-gradient-to-br from-amber-500/20 to-transparent shadow-lg shadow-amber-500/5">
              <div className="p-6 bg-[#121212] rounded-2xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.03] rounded-full blur-2xl" />
                <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
                  <div className="relative shrink-0 group/photo">
                    <div className="absolute inset-0 bg-amber-500/15 rounded-2xl blur-xs group-hover/photo:bg-amber-500/25 transition-colors" />
                    <img
                      src={PERSONAL_INFO.profilePhoto}
                      alt="Shoriful Islam"
                      className="w-28 h-32 sm:w-32 sm:h-36 rounded-2xl object-cover border-2 border-amber-500/40 relative z-10 shadow-md group-hover/photo:border-amber-500 transition-colors duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-center sm:text-left flex-1">
                    <h4 className="font-display font-medium text-white text-lg tracking-wide">Shoriful Islam</h4>
                    <p className="text-xs text-amber-500 font-mono mt-0.5 font-bold tracking-wider uppercase">Electrical Engineer & Web Developer</p>
                    <p className="text-xs text-zinc-400 mt-2.5 font-sans leading-relaxed">
                      Bridging industrial hardware systems (PLC, Relay control wiring) with highly responsive, custom-styled modern web dashboards and state-of-the-art AI development tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-[1px] rounded-2xl bg-white/5">
              <div className="p-6 bg-[#121212] rounded-2xl space-y-6 border border-white/5">
                <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider border-b border-white/5 pb-3">
                  My Core Engineering Philosophy
                </h4>

                <div className="space-y-4">
                  {qualities.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="p-2 bg-[#18181b] rounded-lg border border-white/5">
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div>
                        <h5 className="font-display font-medium text-white text-sm">
                          {item.title}
                        </h5>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
