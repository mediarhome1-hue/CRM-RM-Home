'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Phone, User, MessageSquare, AlertCircle } from 'lucide-react';

interface AssignedBroker {
  id: string;
  name: string;
  avatar: string;
  role: string;
  creci?: string;
  bio?: string;
  phone?: string;
}

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyName: string;
  propertyBg?: string;
}

function formatWhatsAppInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function LeadModal({
  isOpen,
  onClose,
  propertyName,
  propertyBg = 'bg-[#001638]',
}: LeadModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [assignedBroker, setAssignedBroker] = useState<AssignedBroker | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (!trimmedName || trimmedName.length < 3) {
      setFormError('Por favor, informe seu Nome e Sobrenome.');
      return;
    }

    if (cleanPhone.length < 10 || cleanPhone.length > 13) {
      setFormError('Insira um número de WhatsApp válido com DDD (ex: (81) 99999-9999).');
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      // Envio via backend (/api/leads) — distribui automaticamente entre os corretores online na plataforma
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: phone.trim(),
          email: '',
          propertyName,
          propertyBg,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setFormError(
          data.error || 'Não foi possível enviar sua solicitação no momento. Tente novamente.'
        );
        return;
      }

      setAssignedBroker(data.broker || null);
      setIsDuplicate(Boolean(data.isDuplicate));
      setIsSubmitted(true);
    } catch (err) {
      console.error('Erro ao registrar lead pelo site:', err);
      setFormError('Falha temporária de conexão com o servidor. Verifique sua internet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setIsDuplicate(false);
    setName('');
    setPhone('');
    setAssignedBroker(null);
    setFormError('');
    onClose();
  };

  const brokerWhatsAppLink = assignedBroker?.phone
    ? `https://wa.me/55${assignedBroker.phone.replace(/\D/g, '').replace(/^55/, '')}?text=${encodeURIComponent(
        `Olá ${assignedBroker.name.split(' ')[0]}, acabei de solicitar mais informações no site da RM Home sobre o *${propertyName}*!`
      )}`
    : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#001638]/65 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 26, stiffness: 360 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Saiba mais sobre ${propertyName}`}
            className="bg-white rounded-[28px] w-full max-w-[470px] overflow-hidden shadow-2xl relative z-10 border border-[#001638]/10"
          >
            {/* Top Accent Bar */}
            <div className="h-2.5 w-full bg-gradient-to-r from-[#001638] via-[#582780] to-[#009155]" />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar formulário"
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-[#001638] hover:bg-slate-100 transition-all"
            >
              <X size={20} />
            </button>

            {!isSubmitted ? (
              <div className="p-7 sm:p-8">
                <span className="inline-block text-[11px] font-bold tracking-[0.12em] text-[#582780] bg-[#582780]/10 px-3 py-1 rounded-full uppercase mb-3">
                  Quero saber mais
                </span>
                <h3 className="text-2xl sm:text-[28px] font-bold text-[#001638] leading-tight mb-2">
                  {propertyName}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  Preencha seus dados abaixo para falar diretamente com um corretor disponível agora na RM Home.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Nome Sobrenome */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-name"
                      className="text-xs font-semibold text-[#001638] tracking-wide block"
                    >
                      Nome Sobrenome
                    </label>
                    <div className="relative">
                      <User
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={18}
                      />
                      <input
                        id="lead-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Digite seu nome e sobrenome"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#f5f6f8] border border-slate-200/80 text-[#001638] placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#001638]/20 focus:border-[#001638] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* Número de Telefone Whatsapp */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-whatsapp"
                      className="text-xs font-semibold text-[#001638] tracking-wide block"
                    >
                      Número de Telefone Whatsapp
                    </label>
                    <div className="relative">
                      <Phone
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={18}
                      />
                      <input
                        id="lead-whatsapp"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="(81) 99999-9999"
                        value={phone}
                        onChange={(e) => {
                          setPhone(formatWhatsAppInput(e.target.value));
                          if (formError) setFormError('');
                        }}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#f5f6f8] border border-slate-200/80 text-[#001638] placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#001638]/20 focus:border-[#001638] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {formError && (
                    <div className="bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-4 py-3 rounded-xl">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 mt-2 bg-[#001638] hover:bg-[#072452] text-[#e6b938] font-semibold rounded-full shadow-lg hover:shadow-xl transition-all text-base flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#e6b938] border-t-transparent rounded-full animate-spin" />
                        Conectando ao corretor...
                      </>
                    ) : (
                      <>
                        <MessageSquare size={18} /> Quero falar com um corretor
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              /* Tela de Confirmação com Corretor Atribuído */
              <div className="p-7 sm:p-8 text-center flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.1 }}
                  className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                    isDuplicate
                      ? 'bg-amber-50 text-amber-500'
                      : 'bg-emerald-50 text-emerald-600'
                  }`}
                >
                  {isDuplicate ? (
                    <AlertCircle size={38} />
                  ) : (
                    <CheckCircle size={38} />
                  )}
                </motion.div>

                <h3 className="text-2xl font-bold text-[#001638] mb-2 leading-tight">
                  {isDuplicate ? 'Seu corretor já foi avisado!' : 'Solicitação enviada!'}
                </h3>
                <p className="text-slate-500 text-sm mb-5 max-w-[350px] leading-relaxed">
                  {isDuplicate
                    ? 'Identificamos seu atendimento anterior. O corretor responsável abaixo já foi notificado e entrará em contato com você em instantes!'
                    : 'Confira abaixo o corretor da RM Home que entrará em contato com você pelo WhatsApp em poucos instantes:'}
                </p>

                {assignedBroker && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-[#f5f6f8] border border-slate-200/80 rounded-2xl p-4 sm:p-5 w-full flex flex-col gap-3.5 mb-5 text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={
                          assignedBroker.avatar ||
                          'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'
                        }
                        alt={assignedBroker.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-[#001638] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-[#009155] uppercase tracking-wider flex items-center gap-1.5">
                          <span className="inline-block w-2 h-2 rounded-full bg-[#25D366]" />
                          Corretor Responsável
                        </span>
                        <span className="font-bold text-[#001638] text-base sm:text-lg block truncate">
                          {assignedBroker.name}
                        </span>
                        <span className="text-xs font-medium text-slate-500 block">
                          {assignedBroker.role === 'admin'
                            ? 'Direção'
                            : assignedBroker.role === 'manager'
                            ? 'Gerente'
                            : 'Corretor RM Home'}
                          {assignedBroker.creci ? ` • CRECI ${assignedBroker.creci}` : ''}
                        </span>
                      </div>
                    </div>

                    {assignedBroker.bio && (
                      <p className="text-xs text-slate-500 italic border-t border-slate-200/80 pt-2.5 leading-relaxed">
                        &ldquo;{assignedBroker.bio}&rdquo;
                      </p>
                    )}

                    {brokerWhatsAppLink && (
                      <a
                        href={brokerWhatsAppLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold rounded-xl text-center text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
                      >
                        <MessageSquare size={16} /> Chamar {assignedBroker.name.split(' ')[0]} no WhatsApp
                      </a>
                    )}
                  </motion.div>
                )}

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3 bg-[#001638] hover:bg-[#072452] text-white font-semibold rounded-full transition-all text-sm active:scale-[0.98]"
                >
                  Fechar
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
