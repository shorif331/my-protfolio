import { ContactMessage } from '../types';
import { X, Mail, Trash2, CheckCircle2, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminInboxProps {
  messages: ContactMessage[];
  onClose: () => void;
  onMarkRead: (id: string) => void;
  onClear: () => void;
}

export default function AdminInbox({ messages, onClose, onMarkRead, onClear }: AdminInboxProps) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#050505]"
      />

      {/* Drawer content */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-md h-full bg-[#050505] border-l border-white/5 shadow-2xl flex flex-col z-10"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#050505]/80 sticky top-0 z-10 backdrop-blur">
          <div>
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-amber-500" />
              <h3 className="font-display font-medium text-lg text-white">Client Inquiry Terminal</h3>
            </div>
            <p className="text-[10px] font-mono text-zinc-500">Local State Persistent Client Cache</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 font-sans">
              <div className="p-4 bg-zinc-900 rounded-full border border-white/5 text-zinc-600">
                <Mail className="w-10 h-10 text-amber-500/40" />
              </div>
              <div>
                <h5 className="font-display text-white text-sm">Inbox is Empty</h5>
                <p className="text-xs text-zinc-500 max-w-xs mt-1">
                  Fill out the Contact Form in the footer section to test this local persistent inbox console instantly.
                </p>
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 rounded-xl border transition-all ${
                  msg.read
                    ? 'bg-[#121212]/20 border-white/5'
                    : 'bg-[#121212]/60 border-amber-500/20'
                }`}
              >
                <div className="flex justify-between items-start mb-2 font-sans">
                  <div>
                    <h5 className="font-display text-white text-sm font-medium">{msg.name}</h5>
                    <span className="text-[10px] text-zinc-500 font-mono block">{msg.email}</span>
                  </div>
                  <span className="text-[9px] text-zinc-500 font-mono">{msg.timestamp}</span>
                </div>

                <div className="bg-[#050505]/80 border border-white/5 p-2.5 rounded-lg mb-3">
                  <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-1">
                    Subject: {msg.subject}
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-line font-sans">{msg.message}</p>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center">
                  {!msg.read ? (
                    <button
                      onClick={() => onMarkRead(msg.id)}
                      className="inline-flex items-center text-[10px] font-mono text-amber-500 hover:text-white transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                      Mark Read
                    </button>
                  ) : (
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest flex items-center">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-zinc-600" /> Read
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer controls */}
        {messages.length > 0 && (
          <div className="p-6 border-t border-white/5 bg-[#050505]/80 flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400">
              Total Messages: <strong>{messages.length}</strong>
            </span>
            <button
              onClick={onClear}
              className="inline-flex items-center px-3 py-1.5 bg-red-950/20 hover:bg-red-950/40 border border-red-900/40 hover:border-red-800 text-red-400 text-xs font-medium rounded-lg transition-colors font-mono"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" />
              Clear All Logs
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
