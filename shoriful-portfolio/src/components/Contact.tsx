import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, Github, Linkedin, Facebook, Send as Telegram, PhoneCall as WhatsApp, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { ContactMessage } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ContactProps {
  onMessageSubmit: (msg: ContactMessage) => void;
}

export default function Contact({ onMessageSubmit }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please fill out all required fields.');
      return;
    }

    setLoading(true);

    // Simulate submission latency
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: 'msg-' + Date.now(),
        name: formData.name,
        email: formData.email,
        subject: formData.subject || 'General Inquiry',
        message: formData.message,
        timestamp: new Date().toLocaleString(),
        read: false
      };

      onMessageSubmit(newMessage);
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Clear success banner after some time
      setTimeout(() => setSubmitted(false), 8000);
    }, 1200);
  };

  const contactOptions = [
    {
      icon: Phone,
      title: 'Direct Line / Voice',
      value: PERSONAL_INFO.contact.phone,
      href: `tel:${PERSONAL_INFO.contact.phone}`,
      color: 'text-amber-500 border-amber-500/10'
    },
    {
      icon: Mail,
      title: 'Email Communications',
      value: PERSONAL_INFO.contact.email,
      href: `mailto:${PERSONAL_INFO.contact.email}`,
      color: 'text-yellow-500 border-yellow-500/10'
    },
    {
      icon: MapPin,
      title: 'Permanent Location',
      value: PERSONAL_INFO.contact.location,
      href: 'https://maps.google.com/?q=Dhaka,Bangladesh',
      color: 'text-amber-400 border-amber-400/10'
    }
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: PERSONAL_INFO.contact.github },
    { icon: Linkedin, label: 'LinkedIn', href: PERSONAL_INFO.contact.linkedin },
    { icon: Facebook, label: 'Facebook', href: PERSONAL_INFO.contact.facebook },
    { icon: Telegram, label: 'Telegram', href: PERSONAL_INFO.contact.telegram },
    { icon: WhatsApp, label: 'WhatsApp', href: PERSONAL_INFO.contact.whatsapp }
  ];

  return (
    <section id="contact" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-3">
            08 / Contact Desk
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display text-white tracking-tight font-normal">
            Contact Me
          </h3>
          <p className="text-xs text-zinc-400 mt-2 max-w-xl mx-auto font-sans">
            Ready to build physical automation rigs or responsive high-end web servers? Fire an inquiry or connect instantly on social.
          </p>
          <div className="h-px w-12 bg-amber-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Information Column */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6 font-sans">
              <h4 className="text-lg sm:text-xl font-display text-white font-normal">
                Get in Touch
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Fill out the contact form, and my local state management inbox will cache your inquiry immediately. You can view your sent messages in real-time in the hidden admin drawer at the top right!
              </p>

              {/* Direct channels */}
              <div className="space-y-4">
                {contactOptions.map((opt, idx) => (
                  <a
                    key={idx}
                    href={opt.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-4 p-4 bg-[#121212]/40 border border-white/5 rounded-xl hover:border-white/10 transition-all group"
                  >
                    <div className={`p-2.5 bg-zinc-950 rounded-lg border ${opt.color}`}>
                      <opt.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest leading-none mb-1">
                        {opt.title}
                      </span>
                      <strong className="text-sm text-white font-medium group-hover:text-amber-500 transition-colors">
                        {opt.value}
                      </strong>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social channels (Phase 11 complete requirement list: GitHub, LinkedIn, Facebook, Telegram, WhatsApp) */}
            <div className="pt-6 border-t border-white/5 font-sans">
              <span className="block text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">
                Alternate Social Coordinates
              </span>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-3 py-2 bg-[#121212] hover:bg-zinc-900 border border-white/5 hover:border-white/10 text-zinc-300 hover:text-white rounded-lg text-xs transition-all"
                  >
                    <social.icon className="w-4 h-4 text-amber-500" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden border border-white/5">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-amber-500 to-yellow-500" />
              
              <h4 className="text-lg font-display text-white mb-6 flex items-center font-normal">
                <MessageSquare className="w-5 h-5 mr-2 text-amber-500" /> Direct Inquiry Console
              </h4>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-xl text-center space-y-4 font-sans"
                >
                  <div className="inline-flex p-3 bg-amber-500/20 rounded-full text-amber-500">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h5 className="font-display font-medium text-white text-base">
                    Message Capped & Submitted Successfully!
                  </h5>
                  <p className="text-xs text-zinc-300 leading-relaxed max-w-md mx-auto">
                    Your inquiry has been stored locally in the application memory. Click the lightning-bolt indicator inside the navigation bar to inspect your record.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 bg-zinc-950 border border-white/5 text-zinc-300 text-xs font-mono uppercase tracking-wider rounded hover:bg-[#121212] transition-colors"
                  >
                    Submit Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  
                  {/* Custom state-based error notice */}
                  <AnimatePresence>
                    {errorMsg && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg text-xs text-red-400 flex items-center space-x-2"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-[#050505] border border-white/5 hover:border-white/10 focus:border-amber-500 focus:outline-none rounded-lg p-3 text-sm text-white transition-colors placeholder:text-zinc-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full bg-[#050505] border border-white/5 hover:border-white/10 focus:border-amber-500 focus:outline-none rounded-lg p-3 text-sm text-white transition-colors placeholder:text-zinc-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5">
                      Subject Matter
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Website development, Star-Delta consultation"
                      className="w-full bg-[#050505] border border-white/5 hover:border-white/10 focus:border-amber-500 focus:outline-none rounded-lg p-3 text-sm text-white transition-colors placeholder:text-zinc-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5">
                      Message Content *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Shoriful, I would like to discuss..."
                      className="w-full bg-[#050505] border border-white/5 hover:border-white/10 focus:border-amber-500 focus:outline-none rounded-lg p-3 text-sm text-white transition-colors placeholder:text-zinc-700"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center py-3 px-6 bg-amber-500 text-black font-semibold uppercase tracking-wider rounded-lg hover:bg-amber-400 transition-colors font-mono text-xs disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {loading ? (
                      <span className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        Transmit Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
