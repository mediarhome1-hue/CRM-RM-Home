'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';

const WHATSAPP_NUMBER = '5581991970667';
const WHATSAPP_MESSAGE =
  'Olá, vim através do site RM Home gostaria de saber mais sobre os imóveis disponíveis...';

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const WhatsAppIcon = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.002 3C8.832 3 3 8.832 3 16.002c0 2.293.6 4.53 1.74 6.5L3 29l6.678-1.71A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.17 29 16.002 29 8.832 23.17 3 16.002 3zm0 23.62c-1.99 0-3.937-.535-5.635-1.547l-.404-.24-3.963 1.015 1.058-3.864-.264-.42a10.56 10.56 0 0 1-1.622-5.562c0-5.862 4.77-10.63 10.632-10.63 5.862 0 10.63 4.768 10.63 10.63 0 5.862-4.768 10.618-10.632 10.618zm5.83-7.958c-.32-.16-1.89-.932-2.184-1.038-.293-.107-.506-.16-.72.16-.212.32-.825 1.038-1.012 1.252-.186.213-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.212-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.732-.986-2.372-.26-.623-.523-.538-.72-.548l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.666 0 1.572 1.146 3.092 1.306 3.305.16.213 2.255 3.443 5.463 4.828.763.33 1.358.526 1.822.673.766.244 1.463.21 2.014.127.614-.092 1.89-.773 2.157-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373z" />
  </svg>
);

export default function WhatsAppFloatingPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);

  // Abre suavemente o popup clean após 2 segundos para dar boas-vindas sem atrapalhar o carregamento inicial
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasDismissed) {
        setIsOpen(true);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [hasDismissed]);

  const handleClose = () => {
    setIsOpen(false);
    setHasDismissed(true);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex flex-col items-end gap-3 font-sans">
      {/* Popup Card Clean */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            role="dialog"
            aria-label="Atendimento via WhatsApp RM Home"
            className="w-[300px] sm:w-[325px] bg-white/95 backdrop-blur-md rounded-[22px] shadow-[0_20px_50px_-12px_rgba(0,22,56,0.28)] border border-[#001638]/10 overflow-hidden"
          >
            {/* Cabeçalho */}
            <div className="bg-[#001638] px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-full bg-[#25D366]/15 border border-[#25D366]/35 flex items-center justify-center text-[#25D366] shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-[#001638]" />
                </div>
                <div className="min-w-0">
                  <p className="text-white text-[14px] font-semibold leading-tight truncate">
                    RM Home Imobiliária
                  </p>
                  <p className="text-[#eaeaea]/75 text-[11px] font-normal flex items-center gap-1.5 mt-0.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                    Online agora • Atendimento rápido
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Fechar janela do WhatsApp"
                className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Corpo Clean */}
            <div className="p-4 bg-[#f7f8fa] space-y-3.5">
              <div className="bg-white rounded-2xl rounded-tl-sm px-3.5 py-3 shadow-sm border border-slate-100">
                <p className="text-[#001638] text-[13px] leading-relaxed font-normal">
                  Olá! 👋 Quer conhecer os imóveis disponíveis e encontrar o endereço ideal para você?
                </p>
                <span className="block text-right text-[10px] text-slate-400 mt-1">
                  Agora
                </span>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] active:scale-[0.98] text-white font-semibold text-[13.5px] shadow-[0_8px_20px_-6px_rgba(37,211,102,0.65)] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Iniciar conversa no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão Flutuante Pulsante */}
      <div className="relative flex items-center justify-center">
        {/* Anéis pulsantes suaves */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping"
          style={{ animationDuration: '2.2s' }}
        />
        <span
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-full bg-[#25D366]/20 animate-pulse"
        />

        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          aria-label={isOpen ? 'Fechar WhatsApp' : 'Falar no WhatsApp RM Home'}
          aria-expanded={isOpen}
          className="relative w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.75)] flex items-center justify-center transition-colors focus:outline-none focus:ring-4 focus:ring-[#25D366]/35"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
          )}

          {/* Badge de notificação quando fechado */}
          {!isOpen && (
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#001638] text-[#d4b036] text-[10px] font-bold flex items-center justify-center ring-2 ring-white shadow-sm"
            >
              1
            </span>
          )}
        </motion.button>
      </div>
    </div>
  );
}
