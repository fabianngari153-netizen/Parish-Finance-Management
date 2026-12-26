import React, { useState } from 'react';
import { HelpCircle, Phone, MessageSquare, Instagram, Mail, X } from 'lucide-react';

export default function HelpHub() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating help trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[var(--primary)] text-[var(--bg-color)] rounded-full flex items-center justify-center shadow-lg hover:scale-110 cursor-pointer transition-transform duration-200 z-[999] border hover:border-[var(--primary-light)]"
        aria-label="Get assistance"
        id="btn-help-floating"
      >
        <HelpCircle className="w-7 h-7" />
      </button>

      {/* Slide-over / Modal Assistance Hub */}
      {isOpen && (
        <div className="fixed inset-0 w-full h-full bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-[1001] p-4 animate-fade-in">
          <div 
            className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-modal)] relative w-full max-w-[400px] p-6 text-center animate-scale-up"
            id="help-modal-panel"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--primary)] text-xl w-8 h-8 rounded-full bg-[var(--bg-color)] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-[var(--text-h3)] font-extrabold text-[var(--primary)] mb-1 tracking-tight leading-none mt-2">
              Assistance Hub
            </h3>
            <p className="text-xs text-[var(--text-muted)] font-medium mb-6">
              Select your preferred contact channel to connect.
            </p>

            <div className="flex flex-col gap-3 font-semibold text-sm" id="help-contacts-list">
              {/* Call */}
              <a 
                href="tel:0143222527"
                className="flex items-center gap-4 p-3.5 bg-[var(--sub-box-bg)] border border-[var(--border-color)] rounded-[var(--radius-md)] text-[var(--text-main)] hover:border-[var(--primary)] hover:bg-[var(--card-bg)] hover:text-[var(--primary)] hover:-translate-y-0.5 transition-all"
              >
                <div className="w-10 h-10 bg-blue-600 text-white rounded-[var(--radius-sm)] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <span>Call Treasurer</span>
              </a>

              {/* Whatsapp */}
              <a 
                href="https://wa.me/254143222527"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3.5 bg-[var(--sub-box-bg)] border border-[var(--border-color)] rounded-[var(--radius-md)] text-[var(--text-main)] hover:border-[var(--primary)] hover:bg-[var(--card-bg)] hover:text-[var(--primary)] hover:-translate-y-0.5 transition-all"
              >
                <div className="w-10 h-10 bg-green-500 text-white rounded-[var(--radius-sm)] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 fill-current" />
                </div>
                <span>WhatsApp Message</span>
              </a>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/mr_fabs.1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3.5 bg-[var(--sub-box-bg)] border border-[var(--border-color)] rounded-[var(--radius-md)] text-[var(--text-main)] hover:border-[var(--primary)] hover:bg-[var(--card-bg)] hover:text-[var(--primary)] hover:-translate-y-0.5 transition-all"
              >
                <div className="w-10 h-10 bg-pink-600 text-white rounded-[var(--radius-sm)] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <span>Message on Instagram</span>
              </a>

              {/* Email */}
              <a 
                href="mailto:fabianngari153@gmail.com?subject=Inquiry"
                className="flex items-center gap-4 p-3.5 bg-[var(--sub-box-bg)] border border-[var(--border-color)] rounded-[var(--radius-md)] text-[var(--text-main)] hover:border-[var(--primary)] hover:bg-[var(--card-bg)] hover:text-[var(--primary)] hover:-translate-y-0.5 transition-all"
              >
                <div className="w-10 h-10 bg-red-500 text-white rounded-[var(--radius-sm)] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <span>Send Email</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
