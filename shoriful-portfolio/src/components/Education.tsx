import { GraduationCap, Award, BookOpen, Layers } from 'lucide-react';
import { EDUCATION } from '../data';

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#050505] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-3">
            06 / Academics
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display text-white tracking-tight font-normal">
            Education History
          </h3>
          <p className="text-xs text-zinc-400 mt-2 max-w-xl mx-auto font-sans">
            Rigorous engineering training combined with practical automation training programs.
          </p>
          <div className="h-px w-12 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Custom Academic Card layout */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Degree Card */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-xl relative overflow-hidden flex flex-col justify-between border border-white/5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
            
            <div>
              {/* Badge & Title */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-500">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    Primary Credentials
                  </span>
                  <h4 className="text-lg sm:text-xl font-display text-white font-medium">
                    {EDUCATION.degree}
                  </h4>
                </div>
              </div>

              {/* Institution and Period */}
              <div className="space-y-2 mb-6 font-sans">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-zinc-500 font-mono">Institute</span>
                  <strong className="text-xs text-white font-medium">{EDUCATION.institution}</strong>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-zinc-500 font-mono">Duration</span>
                  <strong className="text-xs text-white font-medium">{EDUCATION.period}</strong>
                </div>
                {EDUCATION.session && (
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-xs text-zinc-500 font-mono">Session</span>
                    <strong className="text-xs text-white font-medium">{EDUCATION.session}</strong>
                  </div>
                )}
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-zinc-500 font-mono">Result / Score</span>
                  <strong className="text-xs text-amber-500 font-semibold">{EDUCATION.cgpa}</strong>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-xs text-zinc-500 font-mono">Academic Status</span>
                  <strong className="text-xs text-zinc-300 font-medium">{EDUCATION.status}</strong>
                </div>
              </div>
            </div>

            {/* Industrial Training Area */}
            <div className="bg-[#121212]/40 border border-white/5 p-4 rounded-lg mt-4 font-sans">
              <span className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5 flex items-center">
                <Award className="w-4 h-4 mr-1.5 text-amber-500" /> Industrial Simulation Training
              </span>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {EDUCATION.training}
              </p>
            </div>
          </div>

          {/* BSc Goal & Ambitions */}
          <div className="lg:col-span-5 p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent flex flex-col justify-between">
            <div className="h-full p-6 sm:p-8 bg-[#121212]/90 rounded-2xl flex flex-col justify-between relative overflow-hidden border border-white/5">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl" />
              
              <div className="relative z-10 font-sans">
                <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-500 w-fit mb-4">
                  <BookOpen className="w-5 h-5" />
                </div>
                
                <h4 className="text-lg font-display text-white mb-3 font-normal">
                  Future Bachelor Goal (B.Sc.)
                </h4>
                
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6 font-light">
                  {EDUCATION.futureGoals}
                </p>
              </div>

              <div className="relative z-10 border-t border-white/5 pt-4 flex items-center space-x-3 font-sans">
                <Layers className="w-5 h-5 text-amber-500" />
                <div>
                  <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    Target Disciplines
                  </span>
                  <span className="text-xs font-semibold text-zinc-300">
                    Industrial Controls, IoT, Grid automation
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
