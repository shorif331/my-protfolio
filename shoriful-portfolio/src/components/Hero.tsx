import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Zap, ChevronRight, FileText, Layout, Mail, Sparkles, Code, Cpu, Download, Smartphone } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onDownloadCV: () => void;
}

export default function Hero({ onDownloadCV }: HeroProps) {
  const words = [
    'Shoriful',
    'Electrical Engineer',
    'Web Designer',
    'Frontend Developer',
    'PLC Automation Expert',
    'AI Assisted Coder'
  ];
  const [wordIdx, setWordIdx] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typewriter effect
  useEffect(() => {
    if (subIndex === words[wordIdx].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1800);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setWordIdx((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, wordIdx]);

  // Blink effect for cursor
  useEffect(() => {
    const timeout2 = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(timeout2);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Visual background ambient blobs and grids */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse duration-10000" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-yellow-600/5 rounded-full blur-3xl animate-pulse duration-7000" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#121212_1px,transparent_1px),linear-gradient(to_bottom,#121212_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text content side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            {/* Status Indicator */}
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/80 rounded-full py-1 px-3 w-fit mb-6">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span className="text-xs font-mono text-zinc-300 tracking-wider">
                Available for Projects & Internships
              </span>
            </motion.div>

            {/* Main Hello */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-display text-white tracking-tight leading-tight mb-4 font-normal min-h-[96px] sm:min-h-[110px] lg:min-h-[144px]">
              Hi, I'm <span className="text-amber-500 font-semibold">{words[wordIdx].substring(0, subIndex)}</span>
              <span className={`inline-block w-[3px] h-[0.9em] ml-1 bg-amber-500 align-middle ${blink ? 'opacity-100' : 'opacity-0'}`} />
            </motion.h1>

            {/* Vertical Stack of Roles - Premium Layout */}
            <motion.div variants={itemVariants} className="space-y-2 mb-6">
              <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                I operate as a:
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {PERSONAL_INFO.titles.map((title, idx) => {
                  const colors = [
                    'border-amber-500/20 text-amber-400 bg-amber-500/5',
                    'border-yellow-500/20 text-yellow-400 bg-yellow-500/5',
                    'border-amber-600/20 text-amber-500 bg-amber-600/5',
                    'border-amber-400/20 text-amber-300 bg-amber-400/5',
                    'border-zinc-800 text-zinc-400 bg-zinc-900/50'
                  ];
                  return (
                    <span
                      key={idx}
                      className={`inline-flex items-center px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium border font-sans tracking-wide ${
                        colors[idx % colors.length]
                      }`}
                    >
                      {idx === 0 && <Cpu className="w-3.5 h-3.5 mr-1.5" />}
                      {idx === 1 && <Layout className="w-3.5 h-3.5 mr-1.5" />}
                      {idx === 2 && <Code className="w-3.5 h-3.5 mr-1.5" />}
                      {idx === 3 && <Zap className="w-3.5 h-3.5 mr-1.5" />}
                      {idx === 4 && <Sparkles className="w-3.5 h-3.5 mr-1.5" />}
                      {title}
                    </span>
                  );
                })}
              </div>
            </motion.div>

            {/* Mini summary sentence */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl mb-8 font-sans">
              A dedicated <strong className="text-white font-medium">Electrical Engineering student</strong> bridging physical industrial controllers (PLC, Relay Controls) with modern client-side software systems and generative AI engineering.
            </motion.p>

            {/* Action Buttons required in Phase 3 */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <button
                onClick={onDownloadCV}
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-black bg-amber-500 hover:bg-amber-400 rounded-lg shadow-md hover:shadow-amber-500/10 transition-all group font-semibold"
              >
                <FileText className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Download CV
              </button>

              <a
                href="https://all-app.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-black bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 rounded-lg shadow-md hover:shadow-amber-500/15 transition-all group font-semibold"
              >
                <Smartphone className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform text-black" />
                Download My Apps
              </a>
              
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-zinc-200 bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 hover:text-white rounded-lg transition-all"
              >
                <Layout className="w-4 h-4 mr-2 text-amber-500" />
                View Projects
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white rounded-lg transition-all group"
              >
                <Mail className="w-4 h-4 mr-2 text-amber-500 group-hover:translate-x-0.5 transition-transform" />
                Contact Me
                <ChevronRight className="w-4 h-4 ml-1 opacity-60" />
              </a>
            </motion.div>
          </motion.div>

          {/* Interactive UI Mockup / Visual Side */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Main Interactive Visual Frame */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-[380px] rounded-2xl p-0.5 bg-gradient-to-br from-amber-500/30 via-transparent to-yellow-600/30 glow-cyan"
            >
              <div className="w-full h-full bg-[#121212] rounded-2xl p-6 flex flex-col justify-between overflow-hidden relative border border-white/5">
                {/* Visual Glass highlights inside card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
                
                {/* Mini Visual Code Screen header */}
                <div className="flex items-center justify-between border-b border-zinc-850 pb-2 mb-3">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-500" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">shoriful_identity.inf</span>
                </div>

                {/* Shoriful ID Profile Section - Redesigned to be larger and extremely premium */}
                <div className="flex flex-col items-center text-center border-b border-zinc-850 pb-4 mb-4 relative z-10">
                  <div className="relative shrink-0 mb-3 group/photo">
                    {/* Pulsing border glowing effects */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-yellow-500 rounded-2xl blur-md opacity-40 group-hover/photo:opacity-60 transition-opacity" />
                    <div className="absolute -inset-1 bg-gradient-to-tr from-amber-500 to-yellow-500 rounded-2xl opacity-20 group-hover/photo:opacity-40 transition-opacity animate-pulse" />
                    <img
                      src={PERSONAL_INFO.profilePhoto}
                      alt="Shoriful Islam"
                      className="w-32 h-36 rounded-2xl border-2 border-amber-500/80 object-cover relative z-10 shadow-lg shadow-black/60 hover:scale-[1.03] transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#121212] z-20 shadow-md animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-base font-display text-white font-semibold tracking-wide">Shoriful Islam</h3>
                    <p className="text-xs font-mono text-amber-500 font-medium mt-0.5">Electrical Engineer & Web Developer</p>
                    <p className="text-[10px] font-mono text-zinc-400">Sherpur, Bangladesh</p>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[8px] font-mono bg-amber-500/10 text-amber-500 border border-amber-500/20 mt-2 font-bold tracking-wider uppercase">
                      VERIFIED ENG & DEV • CORE_ACTIVE
                    </span>
                  </div>
                </div>

                {/* Simulated Oscilloscope Waveform / Custom Grid representing EE */}
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div className="bg-zinc-900/40 border border-zinc-800/80 p-3.5 rounded-lg">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] font-mono text-zinc-400">STAR-DELTA MAIN FEEDER</span>
                      <span className="text-[10px] font-mono text-amber-500">ACTIVE</span>
                    </div>
                    {/* Pulsing signal waveform */}
                    <div className="h-6 flex items-end space-x-1 justify-center overflow-hidden">
                      <motion.div animate={{ height: [4, 18, 4] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.1 }} className="w-1 bg-amber-500 rounded-full" />
                      <motion.div animate={{ height: [8, 24, 8] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.3 }} className="w-1 bg-amber-400 rounded-full" />
                      <motion.div animate={{ height: [6, 12, 6] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.5 }} className="w-1 bg-yellow-500 rounded-full" />
                      <motion.div animate={{ height: [4, 20, 4] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }} className="w-1 bg-amber-300 rounded-full" />
                      <motion.div animate={{ height: [10, 24, 10] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }} className="w-1 bg-yellow-600 rounded-full" />
                      <motion.div animate={{ height: [4, 14, 4] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.6 }} className="w-1 bg-amber-600 rounded-full" />
                    </div>
                  </div>

                  {/* UI Layout block representing Web */}
                  <div className="bg-zinc-900/40 border border-zinc-800/80 p-3 rounded-lg">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-mono text-zinc-400">REACT CONTAINER</span>
                      <span className="text-[10px] font-mono text-zinc-500">render()</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 bg-zinc-800 rounded-full w-4/5" />
                      <div className="h-2 bg-zinc-800 rounded-full w-2/3" />
                      <div className="h-1.5 bg-amber-500/20 rounded-full w-1/2" />
                    </div>
                  </div>
                </div>

                {/* Technical Meta Tagging in footer */}
                <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
                    <span className="text-[10px] font-mono text-zinc-300">400V PLC Grid</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">Tailwind + Vite</span>
                </div>
              </div>
            </motion.div>

            {/* Aesthetic Floating Tags */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 bg-[#121212] border border-zinc-800/80 px-3 py-1.5 rounded-lg shadow-lg flex items-center space-x-2"
            >
              <Cpu className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-mono text-zinc-200">PLC Logic</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -right-4 bg-[#121212] border border-zinc-800/80 px-3 py-1.5 rounded-lg shadow-lg flex items-center space-x-2"
            >
              <Code className="w-4 h-4 text-yellow-500" />
              <span className="text-xs font-mono text-zinc-200">TS / React v19</span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
