'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import LeadModal from './LeadModal';

interface PropertySlide {
  src: string;
  alt: string;
  isLightPlan?: boolean;
}

interface PropertyItem {
  id: string;
  name: string;
  coverBg: string;
  logo: string;
  pin: string;
  city: string;
  neighborhoodLines: string[];
  developerLogo: string;
  developerName: string;
  slides: PropertySlide[];
}

const properties: PropertyItem[] = [
  {
    id: 'jardim-dos-marcos',
    name: 'Residencial Jardim dos Marcos',
    coverBg: '/jardim-dos-marcos/bg.png',
    logo: '/jardim-dos-marcos/logo.svg',
    pin: '/jardim-dos-marcos/pin.svg',
    city: 'Igarassu',
    neighborhoodLines: ['Sítio dos', 'Marcos'],
    developerLogo: '/jardim-dos-marcos/albuquerque.svg',
    developerName: 'Albuquerque Empreendimentos',
    slides: [
      {
        src: '/jardim-dos-marcos/foto-01.png',
        alt: 'Fachada do Residencial Jardim dos Marcos em Igarassu',
      },
      {
        src: '/jardim-dos-marcos/foto-02.png',
        alt: 'Implantação e áreas de lazer do Residencial Jardim dos Marcos',
        isLightPlan: true,
      },
      {
        src: '/jardim-dos-marcos/foto-03.png',
        alt: 'Playground do Residencial Jardim dos Marcos',
      },
      {
        src: '/jardim-dos-marcos/foto-04.png',
        alt: 'Área gourmet com churrasqueira do Residencial Jardim dos Marcos',
      },
    ],
  },
];

export default function Imoveis() {
  const [currentPropIndex] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  const property = properties[currentPropIndex];
  const currentSlide = property.slides[currentSlideIndex];

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % property.slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex(
      (prev) => (prev - 1 + property.slides.length) % property.slides.length
    );
  };

  return (
    <section
      id="imoveis"
      className="relative bg-[#efefef] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 lg:px-16 scroll-mt-16"
    >
      <div className="w-full max-w-[1180px] mx-auto">
        {/* Título centralizado conforme referência do Adobe Illustrator */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-7 sm:mb-9 md:mb-10"
        >
          <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-bold tracking-[0.04em] uppercase text-[#001638]">
            IMÓVEIS
          </h2>
        </motion.div>

        {/* Grid Bento 2 Colunas — Proporção fiel ao Illustrator (~32% esquerda / ~68% direita) */}
        <div className="grid grid-cols-1 md:grid-cols-[32fr_68fr] gap-4 sm:gap-5 items-stretch">
          {/* =====================================================
              CARD ESQUERDO — Capa vertical Residencial Jardim dos Marcos
             ===================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative w-full aspect-[188/262] md:aspect-auto md:min-h-[470px] lg:min-h-[540px] rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-sm bg-[#dce7f2]"
          >
            {/* Imagem de fundo da capa */}
            <img
              src={property.coverBg}
              alt={property.name}
              className="absolute inset-0 w-full h-full object-cover object-bottom scale-[1.02] select-none pointer-events-none"
            />

            {/* Leve gradiente inferior apenas para destacar a assinatura branca RM Home */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-black/35 via-black/10 to-transparent pointer-events-none"
            />

            {/* Camada de elementos sobrepostos na posição exata do design */}
            <div className="relative z-10 h-full w-full flex flex-col items-center justify-between px-5 sm:px-6 pt-[7%] pb-[5%]">
              {/* Grupo superior: Logo do Empreendimento + Pin/Localização + Construtora */}
              <div className="flex flex-col items-center w-full">
                {/* 1. Logotipo Residencial Jardim dos Marcos */}
                <img
                  src={property.logo}
                  alt={property.name}
                  className="w-[82%] max-w-[270px] h-auto object-contain select-none"
                />

                {/* 2. Pin de local + Igarassu / Sítio dos / Marcos */}
                <div className="mt-[6%] flex flex-col items-center text-center">
                  <img
                    src={property.pin}
                    alt="Localização"
                    className="w-9 sm:w-10 md:w-11 h-auto object-contain select-none"
                  />
                  <div className="mt-1 leading-[1.15]">
                    <span className="block text-[13px] sm:text-[14px] md:text-[14.5px] font-bold text-[#582780]">
                      {property.city}
                    </span>
                    {property.neighborhoodLines.map((line) => (
                      <span
                        key={line}
                        className="block text-[13px] sm:text-[14px] md:text-[14.5px] font-bold text-[#009155]"
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 3. Logotipo da Construtora Branco (Albuquerque) */}
                <div className="mt-[6.5%] flex items-center justify-center">
                  <img
                    src={property.developerLogo}
                    alt={property.developerName}
                    className="w-[82px] sm:w-[90px] md:w-[88px] lg:w-[96px] h-auto object-contain select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                  />
                </div>
              </div>

              {/* 4. Assinatura RM HOME IMOBILIÁRIA branca na base */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 -translate-y-[36px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
                <img
                  src="/jardim-dos-marcos/rm-icon-white.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-5 sm:h-6 md:h-6 w-auto select-none"
                />
                <img
                  src="/jardim-dos-marcos/rm-home-white.svg"
                  alt="RM Home Imobiliária"
                  className="h-3.5 sm:h-4 md:h-[17px] w-auto select-none"
                />
              </div>
            </div>
          </motion.div>

          {/* =====================================================
              CARD DIREITO — Galeria Carrossel + Selo RM + Botão Saiba mais...
             ===================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className={`relative w-full aspect-[921/556] md:aspect-auto md:min-h-[470px] lg:min-h-[540px] rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-sm select-none ${
              currentSlide.isLightPlan ? 'bg-[#dde5ec]' : 'bg-[#2a221e]'
            }`}
          >
            {/* Slides com transição suave */}
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide.src}
                src={currentSlide.src}
                alt={currentSlide.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`absolute inset-0 w-full h-full ${
                  currentSlide.isLightPlan
                    ? 'object-contain'
                    : 'object-cover object-center'
                }`}
              />
            </AnimatePresence>

            {/* Ícone RM no canto superior direito */}
            <img
              src={
                currentSlide.isLightPlan
                  ? '/rm-icon.svg'
                  : '/jardim-dos-marcos/rm-icon-white.svg'
              }
              alt=""
              aria-hidden="true"
              className={`absolute top-[6.5%] right-[4.5%] w-10 sm:w-12 md:w-[54px] h-auto pointer-events-none select-none z-20 ${
                currentSlide.isLightPlan
                  ? 'opacity-80'
                  : 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]'
              }`}
            />

            {/* Seta Esquerda do Carrossel */}
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Imagem anterior do empreendimento"
              className={`absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all active:scale-95 ${
                currentSlide.isLightPlan
                  ? 'bg-[#001638]/20 hover:bg-[#001638]/40 text-[#001638]'
                  : 'bg-white/45 hover:bg-white/75 backdrop-blur-[2px] text-white hover:text-[#001638]'
              }`}
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.6} />
            </button>

            {/* Seta Direita do Carrossel */}
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Próxima imagem do empreendimento"
              className={`absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all active:scale-95 ${
                currentSlide.isLightPlan
                  ? 'bg-[#001638]/20 hover:bg-[#001638]/40 text-[#001638]'
                  : 'bg-white/45 hover:bg-white/75 backdrop-blur-[2px] text-white hover:text-[#001638]'
              }`}
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.6} />
            </button>

            {/* Botão "Saiba mais..." no canto inferior esquerdo — exato ao Illustrator */}
            <button
              type="button"
              onClick={() => setIsLeadModalOpen(true)}
              className="absolute bottom-[6.5%] left-[5.5%] z-20 px-6 sm:px-9 py-2.5 sm:py-3 rounded-full bg-[#001638] hover:bg-[#072452] text-[#e6b938] text-[14px] sm:text-[17px] md:text-[18px] font-medium tracking-[0.01em] shadow-[0_10px_24px_-4px_rgba(0,22,56,0.55)] hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer"
            >
              Saiba mais...
            </button>

            {/* Indicadores discretos dos 4 slides no canto inferior direito */}
            <div className="absolute bottom-[7.5%] right-[5%] z-20 flex items-center gap-1.5 bg-black/25 backdrop-blur-[2px] px-2.5 py-1.5 rounded-full">
              {property.slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setCurrentSlideIndex(idx)}
                  aria-label={`Ver imagem ${idx + 1} de ${property.slides.length}`}
                  className={`h-1.5 rounded-full transition-all ${
                    currentSlideIndex === idx
                      ? 'w-5 bg-[#e6b938]'
                      : 'w-1.5 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modal de Captação conectado à distribuição para corretores online */}
      <LeadModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        propertyName={property.name}
        propertyBg="bg-[#001638]"
      />
    </section>
  );
}
