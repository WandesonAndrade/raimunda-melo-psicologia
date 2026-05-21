/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, ShieldCheck, Heart, User } from 'lucide-react';

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<'profile' | 'credentials' | 'ethics'>('profile');

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Styled Portrait Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/3] w-full bg-[#f4f1de] rounded-[24px] border-4 border-white shadow-xl overflow-hidden group">
              <img 
                alt="Raimunda Melo - Psicóloga Clínica" 
                className="w-full h-full object-cover rounded-[20px] transition-transform duration-700 group-hover:scale-102"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnwQFTU0IOiTT-fAvoQYL6RcN5FqOgHlayDX34Q1vGvsRhzjzBVGb3GgMvna_kCj8RmMrDhJAMutyQLYczXRUBoww1I7OSF9DPu5yzcvl_iDs7jA7zYj1VXRZrqRc3vaE5-64snZQgdeJzCgwInRrFY72qq5Z6aKMAhkljEpWQoo-ao_d-BTN0R2qcJRQRYoby4520MeeGz3YksKeN7InnD6ew_D_ScWNenR9rzEX4YtpiAtCE__WjeG1jmkB_UYF_GBxrQqsjNg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3a5a40]/20 via-transparent to-transparent opacity-80" />
            </div>
            
            {/* Organic/Earthy overlay badges */}
            <div className="absolute -bottom-6 -right-4 bg-[#3a5a40] text-white p-4 rounded-2xl shadow-lg border border-white/20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#f4f1de]" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">CRP Ativo</p>
                <p className="text-sm font-bold font-serif">06/123456</p>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="w-16 h-1.5 bg-[#3a5a40] mb-6 rounded-full" />
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3a5a40] leading-tight mb-6">
              Olá, eu sou a Raimunda Melo
            </h2>

            {/* Interactive Tabs for depth */}
            <div className="flex border-b border-[#dad7cd] w-full mb-6 gap-2 sm:gap-4">
              <button
                onClick={() => setActiveTab('profile')}
                className={`py-2 px-1 text-sm font-semibold transition-colors border-b-2 cursor-pointer pb-2.5 ${
                  activeTab === 'profile'
                  ? 'border-[#3a5a40] text-[#3a5a40]'
                  : 'border-transparent text-[#5a625a] hover:text-[#1c1c16]'
                }`}
              >
                Minha Trajetória
              </button>
              <button
                onClick={() => setActiveTab('credentials')}
                className={`py-2 px-1 text-sm font-semibold transition-colors border-b-2 cursor-pointer pb-2.5 ${
                  activeTab === 'credentials'
                  ? 'border-[#3a5a40] text-[#3a5a40]'
                  : 'border-transparent text-[#5a625a] hover:text-[#1c1c16]'
                }`}
              >
                Formação & Especialidade
              </button>
              <button
                onClick={() => setActiveTab('ethics')}
                className={`py-2 px-1 text-sm font-semibold transition-colors border-b-2 cursor-pointer pb-2.5 ${
                  activeTab === 'ethics'
                  ? 'border-[#3a5a40] text-[#3a5a40]'
                  : 'border-transparent text-[#5a625a] hover:text-[#1c1c16]'
                }`}
              >
                Pilares Éticos
              </button>
            </div>

            {/* Tab Panes */}
            <div className="min-h-[220px] w-full">
              {activeTab === 'profile' && (
                <div className="space-y-4 text-base text-[#1c1c16]/90 leading-relaxed font-sans animate-fade-in">
                  <p>
                    Dedico minha trajetória clínica a oferecer um espaço seguro, livre de julgamentos e altamente ético, estruturando um acolhimento onde cada pessoa possa explorar suas emoções e superar desafios reais com dignidade.
                  </p>
                  <p>
                    Formada com ênfase em abordagens baseadas em evidências científicas, meu objetivo central é promover transformações profundas e duradouras por meio de uma escuta genuinamente atenta, empática e humanizada.
                  </p>
                </div>
              )}

              {activeTab === 'credentials' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in">
                  <div className="p-4 bg-[#fdf9ef] rounded-xl border border-[#dad7cd] flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#3a5a40] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif font-bold text-[#3a5a40] text-base mb-1">Formação Principal</h4>
                      <p className="text-sm text-[#1c1c16]/80 leading-relaxed">
                        Terapia Cognitivo-Comportamental (TCC) integrada à Psicologia Existencial Humanista, oferecendo intervenções adaptadas à singularidade de cada demanda.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 bg-[#fdf9ef] rounded-xl border border-[#dad7cd] flex items-start gap-3">
                    <Heart className="w-5 h-5 text-[#3a5a40] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif font-bold text-[#3a5a40] text-base mb-1">Especialidade Clínica</h4>
                      <p className="text-sm text-[#1c1c16]/80 leading-relaxed">
                        Manejo qualificado de Transtornos de Ansiedade, Burnout, Depressão e suporte terapêutico humanizado em processos de Luto e Ajustamento Pessoal.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'ethics' && (
                <div className="space-y-3 font-sans animate-fade-in">
                  {[
                    { title: 'Sigilo Profissional Absoluto', text: 'Conformidade estrita com o Artigo 9º do Código de Ética do Psicólogo, assegurando a inviolabilidade da sua história.' },
                    { title: 'Prática Baseada em Evidências', text: 'Técnicas clínicas com eficácia atestada pela ciência para redução de sintomas e reorganização comportamental.' },
                    { title: 'Acolhimento Integral e Individualizado', text: 'Compreensão de que o indivíduo é o autor principal do seu processo de cura e ajustamento existencial.' }
                  ].map((pilar, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="w-5 h-5 rounded-full bg-[#3a5a40]/10 flex items-center justify-center shrink-0 mt-0.5 text-[#3a5a40] font-bold text-xs">
                        {idx + 1}
                      </div>
                      <div>
                        <h5 className="font-semibold text-sm text-[#3a5a40]">{pilar.title}</h5>
                        <p className="text-xs text-[#5a625a]">{pilar.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick stats bottom row */}
            <div className="mt-8 pt-6 border-t border-[#dad7cd] w-full grid grid-cols-1 sm:grid-cols-2 gap-4 text-center sm:text-left">
              <div className="py-2">
                <p className="text-2xl font-serif font-bold text-[#3a5a40]">10+ Anos</p>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#5a625a] mt-0.5">De Atuação Clínica</p>
              </div>
              <div className="py-2">
                <p className="text-2xl font-serif font-bold text-[#3a5a40]">800+ Vidas</p>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#5a625a] mt-0.5">Acolhidas em Psicoterapia</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
