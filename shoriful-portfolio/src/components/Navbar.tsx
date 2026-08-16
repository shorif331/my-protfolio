import { useState, useEffect } from 'react';
import { Menu, X, Zap, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onAdminInboxToggle: () => void;
  inboxCount: number;
}

export default function Navbar({ onAdminInboxToggle, inboxCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#050505]/85 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/40'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo with high-tech badge */}
          <a href="#hero" className="flex items-center space-x-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-500 p-0.5 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#121212] rounded-[6px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-amber-500 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500"></span>
              </span>
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-amber-400 transition-colors">
                Shoriful<span className="text-amber-500">.EE</span>
              </span>
              <span className="block text-[9px] text-zinc-500 tracking-widest uppercase font-mono leading-none">
                Eng & Dev
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-amber-400 hover:bg-zinc-900/40 rounded-md transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
            
            {/* View Submissions Dashboard button as a secret admin drawer */}
            <button
              onClick={onAdminInboxToggle}
              className="relative ml-2 p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition-colors"
              title="Admin Message Inbox"
            >
              <Zap className="w-4.5 h-4.5 text-amber-500 animate-pulse" />
              {inboxCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-amber-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {inboxCount}
                </span>
              )}
            </button>
            
            <a
              href="#contact"
              className="ml-3 px-4 py-2 text-xs font-mono uppercase tracking-wider text-black bg-amber-500 hover:bg-amber-400 rounded-md transition-all font-semibold"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            {/* Admin toggle for mobile */}
            <button
              onClick={onAdminInboxToggle}
              className="relative p-2 rounded-lg text-zinc-400 hover:text-white transition-colors"
            >
              <Zap className="w-5 h-5 text-amber-500" />
              {inboxCount > 0 && (
                <span className="absolute top-1 right-1 bg-amber-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {inboxCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900/50 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-zinc-900 bg-[#050505]/95 backdrop-blur-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 text-base font-medium text-zinc-300 hover:text-amber-400 hover:bg-zinc-900/60 rounded-md transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-2 px-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onAdminInboxToggle();
                  }}
                  className="w-full py-2.5 text-center text-sm font-medium text-amber-500 border border-amber-500/40 rounded-md hover:bg-amber-500/10 transition-colors"
                >
                  View Client Inquiries ({inboxCount})
                </button>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-2.5 text-center text-sm font-semibold uppercase tracking-wider text-black bg-amber-500 rounded-md"
                >
                  Contact Direct
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
