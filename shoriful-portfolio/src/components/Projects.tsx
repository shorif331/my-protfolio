import { useState } from 'react';
import { Github, ExternalLink, Download, ChevronRight, X, CheckSquare, Layers } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [downloadingDocs, setDownloadingDocs] = useState<string | null>(null);

  const handleDownloadDocs = (projectName: string) => {
    setDownloadingDocs(projectName);
    setTimeout(() => {
      setDownloadingDocs(null);
    }, 2500);
  };

  return (
    <section id="projects" className="py-24 bg-[#050505] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-3">
            05 / Showcase
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display text-white tracking-tight font-normal">
            Featured Projects
          </h3>
          <p className="text-xs text-zinc-400 mt-2 max-w-xl mx-auto font-sans">
            Explore advanced web integrations, custom-styled portals, and interactive CV design suites.
          </p>
          <div className="h-px w-12 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="glass-panel glass-panel-hover rounded-xl overflow-hidden flex flex-col justify-between group h-full border border-white/5"
            >
              {/* Screenshot Placeholder Wrapper */}
              <div className="relative aspect-video w-full bg-[#050505] overflow-hidden border-b border-white/5">
                {/* Simulated screenshot layout using high-contrast CSS patterns representing premium apps */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#121212] via-zinc-950 to-[#121212] flex flex-col justify-between p-4 group-hover:scale-102 transition-transform duration-500">
                  {/* Browser bar */}
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-zinc-800" />
                      <span className="w-2 h-2 rounded-full bg-zinc-700" />
                      <span className="w-2 h-2 rounded-full bg-zinc-600" />
                    </div>
                    <span className="text-[9px] font-mono text-zinc-500 lowercase">
                      https://{project.id === 'p1' ? 'doynik-express' : 'design-cv'}.vercel.app
                    </span>
                  </div>

                  {/* Mock UI elements mimicking screenshot */}
                  <div className="flex-1 flex flex-col justify-center space-y-3 px-4">
                    {project.id === 'p1' ? (
                      /* Doynik Express Mock Screenshot UI */
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-amber-500 font-bold">DOYNIK DAILY EXPRESS</span>
                          <span className="text-[8px] bg-amber-500/10 text-amber-500 px-1 rounded">LIVE FEED</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="bg-zinc-900/60 border border-white/5 p-2 rounded flex flex-col justify-between h-14">
                            <div className="h-1 w-full bg-zinc-800 rounded" />
                            <div className="h-1.5 w-2/3 bg-zinc-900 rounded" />
                            <div className="h-1 w-1/2 bg-amber-500/20 rounded" />
                          </div>
                          <div className="bg-zinc-900/60 border border-white/5 p-2 rounded flex flex-col justify-between h-14">
                            <div className="h-1 w-full bg-zinc-800 rounded" />
                            <div className="h-1.5 w-1/3 bg-zinc-900 rounded" />
                            <div className="h-1 w-3/4 bg-amber-500/20 rounded" />
                          </div>
                          <div className="bg-zinc-900/60 border border-white/5 p-2 rounded flex flex-col justify-between h-14">
                            <div className="h-1 w-2/3 bg-zinc-800 rounded" />
                            <div className="h-1.5 w-4/5 bg-zinc-900 rounded" />
                            <div className="h-1 w-1/3 bg-amber-500/20 rounded" />
                          </div>
                        </div>
                      </div>
                    ) : project.id === 'p2' ? (
                      /* DesignCV Mock Screenshot UI */
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-yellow-500 font-bold">DESIGNCV BUILDER</span>
                          <span className="text-[8px] bg-yellow-500/10 text-yellow-500 px-1 rounded">EXPORT READY</span>
                        </div>
                        <div className="grid grid-cols-12 gap-2">
                          {/* Sidebar */}
                          <div className="col-span-4 bg-zinc-900/80 p-1.5 rounded h-14 space-y-1">
                            <div className="h-1 bg-zinc-700 rounded w-full" />
                            <div className="h-1 bg-zinc-800 rounded w-4/5" />
                            <div className="h-1.5 bg-yellow-500/20 rounded w-2/3" />
                          </div>
                          {/* Main sheet */}
                          <div className="col-span-8 bg-zinc-900 border border-white/5 p-1.5 rounded h-14 space-y-1.5">
                            <div className="h-1 bg-zinc-700 rounded w-1/2" />
                            <div className="space-y-0.5">
                              <div className="h-0.5 bg-zinc-850 rounded w-full" />
                              <div className="h-0.5 bg-zinc-850 rounded w-full" />
                              <div className="h-0.5 bg-zinc-850 rounded w-4/5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Shoriful App Hub Mock Screenshot UI */
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-amber-500 font-bold">SHORIFUL APP HUB</span>
                          <span className="text-[8px] bg-green-500/10 text-green-400 px-1 rounded animate-pulse">ONLINE APKs</span>
                        </div>
                        <div className="flex justify-center space-x-4">
                          {/* Simulated Android Device Mockup */}
                          <div className="w-24 bg-zinc-950 border border-zinc-800 rounded-lg p-1.5 h-14 flex flex-col justify-between">
                            <div className="h-1 bg-zinc-800 rounded-full w-2/3 mx-auto" />
                            <div className="space-y-1">
                              <div className="h-1 bg-amber-500/30 rounded w-full" />
                              <div className="h-1 bg-zinc-900 rounded w-4/5" />
                            </div>
                            <div className="h-1.5 bg-amber-500 rounded-xs w-1/2 mx-auto" />
                          </div>
                          {/* Secondary screen details */}
                          <div className="flex-1 flex flex-col justify-center space-y-1">
                            <div className="h-1.5 bg-zinc-800 rounded w-full" />
                            <div className="h-1 bg-zinc-850 rounded w-5/6" />
                            <div className="h-1.5 bg-amber-500/20 rounded w-2/3" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Screenshot Overlay with blur */}
                  <div className="absolute inset-0 bg-[#050505]/85 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 bg-amber-500 text-black text-xs font-mono uppercase tracking-wider rounded-lg shadow-md hover:bg-amber-400 transition-colors font-medium"
                    >
                      View Architecture
                    </button>
                  </div>
                </div>
              </div>

              {/* Text metadata info */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono bg-zinc-900 text-zinc-400 border border-white/5 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h4 className="text-xl font-display text-white mb-2 tracking-tight font-normal">
                    {project.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-sans">
                    {project.description}
                  </p>
                </div>

                {/* Direct buttons on layout */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-amber-500 hover:text-white transition-colors"
                  >
                    Details & Docs <ChevronRight className="w-4 h-4 ml-0.5" />
                  </button>

                  <div className="flex items-center space-x-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-zinc-900 hover:bg-zinc-850 border border-white/5 hover:border-white/10 rounded-lg text-zinc-400 hover:text-white transition-all"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-zinc-900 hover:bg-zinc-850 border border-white/5 hover:border-white/10 rounded-lg text-zinc-400 hover:text-white transition-all"
                      title="Live Demonstration"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Modal displaying comprehensive Project details (required in Phase 8) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-[#050505]/90 backdrop-blur-sm"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ scale: 0.95, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 20, opacity: 0 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="relative bg-[#121212] border border-white/5 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10 shadow-2xl"
              >
                {/* Header Image Header */}
                <div className="relative aspect-video w-full bg-zinc-950">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover opacity-25"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] to-transparent" />
                  
                  {/* Close trigger button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 bg-[#050505]/80 border border-white/5 text-zinc-400 hover:text-white rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="inline-block px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-500 rounded text-[9px] font-mono tracking-widest uppercase mb-2">
                      {selectedProject.category} Project Page
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display text-white font-normal">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">
                      Project Objective & Scope
                    </h4>
                    <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-sans">
                      {selectedProject.details}
                    </p>
                  </div>

                  {/* Core checklist */}
                  <div>
                    <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">
                      Key Technical Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans">
                      {selectedProject.keyFeatures.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-zinc-300">
                          <CheckSquare className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2.5">
                      Architecture & Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-[#18181b] border border-white/5 rounded text-xs font-mono text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons (Download CV, Documentation download, GitHub) */}
                  <div className="pt-6 border-t border-white/5 flex flex-wrap gap-3 sm:justify-between items-center">
                    <button
                      onClick={() => handleDownloadDocs(selectedProject.title)}
                      className="inline-flex items-center px-4 py-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 hover:bg-amber-500/20 text-[10px] font-mono uppercase tracking-wider rounded-lg transition-colors"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {downloadingDocs === selectedProject.title ? 'Preparing Files...' : 'Technical Docs'}
                    </button>

                    <div className="flex items-center space-x-3 font-mono">
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2.5 bg-zinc-900 border border-white/5 text-zinc-300 hover:text-white rounded-lg text-xs"
                      >
                        <Github className="w-4 h-4 mr-2 text-amber-500" />
                        Code Repo
                      </a>
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2.5 bg-amber-500 text-black font-semibold rounded-lg text-xs hover:bg-amber-400 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </div>
                  </div>

                  {/* Micro interaction notification */}
                  <AnimatePresence>
                    {downloadingDocs === selectedProject.title && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-lg text-xs text-amber-400 text-center font-mono mt-4"
                      >
                        ✓ Package configured: "Shoriful_Specification_{selectedProject.id}.pdf" generation complete. Starting download!
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
