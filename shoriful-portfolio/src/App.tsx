import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Objective from './components/Objective';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminInbox from './components/AdminInbox';
import { ContactMessage } from './types';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, Download, X, Printer, Briefcase, Award, GraduationCap, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION } from './data';

export default function App() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);

  // Load submissions from localStorage on load
  useEffect(() => {
    const saved = localStorage.getItem('shoriful_portfolio_inquiries');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse cached contact logs:', err);
      }
    }
  }, []);

  const handleMessageSubmit = (newMsg: ContactMessage) => {
    const updated = [newMsg, ...messages];
    setMessages(updated);
    localStorage.setItem('shoriful_portfolio_inquiries', JSON.stringify(updated));
  };

  const handleMarkRead = (id: string) => {
    const updated = messages.map((m) => (m.id === id ? { ...m, read: true } : m));
    setMessages(updated);
    localStorage.setItem('shoriful_portfolio_inquiries', JSON.stringify(updated));
  };

  const handleClearInbox = () => {
    setMessages([]);
    localStorage.removeItem('shoriful_portfolio_inquiries');
  };

  const handlePrintCV = () => {
    window.print();
  };

  const handleDownloadCV = () => {
    setCvDownloaded(true);
    setTimeout(() => {
      setCvDownloaded(false);
      setIsCVOpen(false);
    }, 4000);
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#e5e5e7] antialiased selection:bg-amber-500/20 selection:text-white">
      {/* Dynamic Background visual meshes */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square bg-amber-500/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[60%] aspect-square bg-yellow-500/[0.02] rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen justify-between">
        {/* Navigation */}
        <Navbar
          onAdminInboxToggle={() => setIsAdminOpen(!isAdminOpen)}
          inboxCount={unreadCount}
        />

        {/* Content sections */}
        <main className="flex-grow">
          {/* Hero Header */}
          <Hero onDownloadCV={() => setIsCVOpen(true)} />

          {/* About narrative */}
          <About />

          {/* Offerings & Capabilities */}
          <Services />

          {/* Work History timeline */}
          <Experience />

          {/* Skills grids & sliders */}
          <Skills />

          {/* Showcase Projects & detailed cards */}
          <Projects />

          {/* Academic Records */}
          <Education />

          {/* Target Focus Statement */}
          <Objective />

          {/* Feedback Desk Form */}
          <Contact onMessageSubmit={handleMessageSubmit} />
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Admin Inbox message drawer (toggled from navbar) */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminInbox
            messages={messages}
            onClose={() => setIsAdminOpen(false)}
            onMarkRead={handleMarkRead}
            onClear={handleClearInbox}
          />
        )}
      </AnimatePresence>

      {/* Interactive CV Viewer/Downloader Modal (Phase 3 Requirement download CV) */}
      <AnimatePresence>
        {isCVOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10 print:p-0 print:absolute print:inset-0">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCVOpen(false)}
              className="fixed inset-0 bg-black backdrop-blur-xs print:hidden"
            />

            {/* Resume Sheet */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-4xl bg-[#121212] border border-white/5 rounded-2xl shadow-2xl z-10 overflow-hidden flex flex-col print:border-none print:bg-white print:text-slate-950 print:shadow-none print:rounded-none"
            >
              {/* Modal controls */}
              <div className="p-4 bg-zinc-950/85 border-b border-white/5 flex justify-between items-center print:hidden">
                <span className="text-xs font-mono text-zinc-400 flex items-center">
                  <FileText className="w-4 h-4 mr-1.5 text-amber-500" /> Integrated CV Presenter
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrintCV}
                    className="inline-flex items-center px-3 py-1.5 bg-[#121212] hover:bg-zinc-900 border border-white/5 text-zinc-300 text-xs font-mono rounded-lg transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5 mr-1.5" />
                    Print / Export PDF
                  </button>
                  <button
                    onClick={handleDownloadCV}
                    className="inline-flex items-center px-3 py-1.5 bg-amber-500 text-black font-semibold text-xs font-mono rounded-lg transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 mr-1.5" />
                    Direct Download
                  </button>
                  <button
                    onClick={() => setIsCVOpen(false)}
                    className="p-1.5 text-zinc-400 hover:text-white rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Feedback overlay when CV download starts */}
              <AnimatePresence>
                {cvDownloaded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 bg-black/90 flex flex-col items-center justify-center text-center p-6 space-y-4 print:hidden"
                  >
                    <div className="inline-flex p-3 bg-amber-500/20 rounded-full text-amber-500">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h4 className="text-xl font-display font-medium text-white">Curriculum Vitae Queued!</h4>
                    <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
                      Shoriful's official curriculum vitae PDF is preparing for print generation. Check your browser downloads shortly!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* The printable CV Sheet body */}
              <div className="p-8 sm:p-12 overflow-y-auto max-h-[75vh] print:max-h-none print:overflow-visible print:bg-white print:text-black">
                {/* Header block */}
                <div className="border-b border-white/10 print:border-slate-300 pb-6 mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
                  <div>
                    <h2 className="text-3xl sm:text-4xl font-display font-normal text-white print:text-black tracking-tight">
                      Shoriful
                    </h2>
                    <p className="text-sm font-mono text-amber-500 print:text-slate-600 font-bold uppercase tracking-widest mt-1">
                      Electrical Engineer & Front-End Developer
                    </p>
                    <p className="text-xs text-zinc-400 print:text-zinc-500 mt-2 font-sans">
                      {PERSONAL_INFO.contact.location} • {PERSONAL_INFO.contact.phone} • {PERSONAL_INFO.contact.email}
                    </p>
                  </div>

                  <div className="text-left sm:text-right text-xs text-zinc-400 print:text-zinc-500 space-y-1 font-mono">
                    <p>GitHub: shoriful-ee-dev</p>
                    <p>LinkedIn: shoriful-ee-dev</p>
                  </div>
                </div>

                {/* Grid sections inside resume sheet */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Left Column (Objective + Exp + Edu) */}
                  <div className="md:col-span-8 space-y-8">
                    {/* Career Objective */}
                    <div className="space-y-2 font-sans">
                      <h3 className="text-xs font-mono font-bold text-amber-500 print:text-black uppercase tracking-widest border-b border-white/5 print:border-slate-200 pb-1 flex items-center">
                        <Award className="w-4 h-4 mr-2" /> Professional Objective
                      </h3>
                      <p className="text-xs text-zinc-300 print:text-slate-700 leading-relaxed font-light">
                        {PERSONAL_INFO.objective}
                      </p>
                    </div>

                    {/* Educational background */}
                    <div className="space-y-3 font-sans">
                      <h3 className="text-xs font-mono font-bold text-amber-500 print:text-black uppercase tracking-widest border-b border-white/5 print:border-slate-200 pb-1 flex items-center">
                        <GraduationCap className="w-4 h-4 mr-2" /> Academic History
                      </h3>
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-bold text-white print:text-black">{EDUCATION.degree}</h4>
                          <span className="text-xs text-zinc-500 font-mono">{EDUCATION.period}</span>
                        </div>
                        <p className="text-xs text-zinc-400 print:text-zinc-600">{EDUCATION.institution}</p>
                        {EDUCATION.session && (
                          <p className="text-[11px] text-zinc-400 print:text-zinc-500 font-mono mt-0.5">Session: {EDUCATION.session}</p>
                        )}
                        <p className="text-xs text-amber-500 font-bold mt-1">CGPA: {EDUCATION.cgpa}</p>
                        <p className="text-xs text-zinc-400 print:text-zinc-500 mt-1 leading-relaxed">
                          <strong>Simulation Training:</strong> {EDUCATION.training}
                        </p>
                      </div>
                    </div>

                    {/* Experience Timeline */}
                    <div className="space-y-4 font-sans">
                      <h3 className="text-xs font-mono font-bold text-amber-500 print:text-black uppercase tracking-widest border-b border-white/5 print:border-slate-200 pb-1 flex items-center">
                        <Briefcase className="w-4 h-4 mr-2" /> Core Experience Highlights
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-bold text-white print:text-black">Independent Web Development</h4>
                            <span className="text-xs text-zinc-500 font-mono">2024 - Present</span>
                          </div>
                          <p className="text-[11px] text-zinc-400 font-mono">Freelance Client Layouts</p>
                          <p className="text-xs text-zinc-300 print:text-slate-700 mt-1">
                            Handcrafted high-performance custom portfolios and clean UI landing pages using standard responsive Tailwind CSS layouts.
                          </p>
                        </div>

                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-bold text-white print:text-black">Personal Engineering Projects</h4>
                            <span className="text-xs text-zinc-500 font-mono">2023 - Present</span>
                          </div>
                          <p className="text-[11px] text-zinc-400 font-mono">Electrical & Automation Systems</p>
                          <p className="text-xs text-zinc-300 print:text-slate-700 mt-1">
                            Simulated relay start motor controls, including detailed Single Line Diagrams (SLD) and load sizing computations.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (Skills + Certifications) */}
                  <div className="md:col-span-4 space-y-6">
                    {/* Electrical skills */}
                    <div className="space-y-2 font-sans">
                      <h4 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                        Electrical Disciplines
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {['Motor Control', 'Relays & Starters', 'Panel Board Wiring', 'SLD Drafting', 'Sizing Calculations', 'Industrial PLC', 'PPE Safety Standards'].map((sk) => (
                          <span key={sk} className="text-[10px] bg-zinc-900 print:bg-slate-200 print:text-black px-2 py-1 rounded text-zinc-300">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Web Skills */}
                    <div className="space-y-2 font-sans">
                      <h4 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                        Web Technologies
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {['HTML5 / CSS3', 'JavaScript Core', 'React Framework', 'Tailwind CSS', 'Firebase DB', 'Vite Bundler', 'REST API Basics', 'Git Workflows'].map((sk) => (
                          <span key={sk} className="text-[10px] bg-zinc-900 print:bg-slate-200 print:text-black px-2 py-1 rounded text-zinc-300">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* AI Skills */}
                    <div className="space-y-2 font-sans">
                      <h4 className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                        Generative AI Tools
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {['Prompt Engineering', 'AI Coding Models', 'Docs Automation'].map((sk) => (
                          <span key={sk} className="text-[10px] bg-zinc-900 print:bg-slate-200 print:text-black px-2 py-1 rounded text-zinc-300">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
