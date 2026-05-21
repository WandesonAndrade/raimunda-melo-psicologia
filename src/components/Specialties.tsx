/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Activity, Droplet, Heart, Compass, Leaf, Laptop, ChevronDown, CheckCircle } from 'lucide-react';
import { Specialty } from '../types';
import { specialtiesData } from '../data';

interface SpecialtiesProps {
  onOpenBooking: () => void;
}

export default function Specialties({ onOpenBooking }: SpecialtiesProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Activity': return <Activity className="w-5 h-5 text-[#3a5a40]" />;
      case 'Droplet': return <Droplet className="w-5 h-5 text-[#3a5a40]" />;
      case 'Heart': return <Heart className="w-5 h-5 text-[#3a5a40]" />;
      case 'Compass': return <Compass className="w-5 h-5 text-[#3a5a40]" />;
      case 'Leaf': return <Leaf className="w-5 h-5 text-[#3a5a40]" />;
      case 'Laptop': return <Laptop className="w-5 h-5 text-[#3a5a40]" />;
      default: return <Activity className="w-5 h-5 text-[#3a5a40]" />;
    }
  };

  const handleCardClick = (id: string) => {
    setSelectedSpecialty(selectedSpecialty === id ? null : id);
  };

  return (
    <section id="especialidades" className="bg-[#f4f1de] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-[1px] w-8 bg-[#3a5a40]/60" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#3a5a40]">Abordagem Clínica</span>
            <div className="h-[1px] w-8 bg-[#3a5a40]/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3a5a40] mb-4">
            Como posso te ajudar
          </h2>
          <p className="text-base text-[#5a625a] font-sans">
            Cada área de atuação é abordada com o mais profundo respeito pela singularidade de cada pessoa, acionando procedimentos embasados em evidências científicas e ética clínica.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialtiesData.map((spec) => {
            const isExpanded = selectedSpecialty === spec.id;
            return (
              <div 
                key={spec.id}
                className={`bg-white rounded-2xl p-6 shadow-sm border transition-all duration-300 flex flex-col justify-between ${
                  isExpanded 
                  ? 'border-[#3a5a40] ring-1 ring-[#3a5a40]' 
                  : 'border-[#dad7cd] hover:border-[#3a5a40]/40 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Icon & Title Row */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#3a5a40]/10 flex items-center justify-center">
                      {getIcon(spec.iconName)}
                    </div>
                    <button 
                      onClick={() => handleCardClick(spec.id)}
                      className={`text-[#5a625a] hover:text-[#3a5a40] p-1.5 rounded-full hover:bg-gray-100 transition-all ${
                        isExpanded ? 'rotate-180 text-[#3a5a40]' : ''
                      }`}
                      title={isExpanded ? "Ocultar detalhes" : "Ver detalhes"}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#3a5a40] mb-2">
                    {spec.title}
                  </h3>
                  <p className="text-sm text-[#5a625a] leading-relaxed mb-4">
                    {spec.description}
                  </p>

                  {/* Expandable Details Container */}
                  <div className={`overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'max-h-[300px] opacity-100 mt-4 pt-4 border-t border-[#dad7cd]/60' : 'max-h-0 opacity-0'
                  }`}>
                    <span className="block text-[10px] font-bold tracking-wider uppercase text-[#3a5a40] mb-2.5">
                      Foco do protocolo terapêutico:
                    </span>
                    <ul className="space-y-2">
                      {spec.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#1c1c16]/90 leading-tight">
                          <CheckCircle className="w-3.5 h-3.5 text-[#3a5a40] mt-0.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer action */}
                <div className="mt-6 pt-4 border-t border-gray-100/60 flex items-center justify-between">
                  <button
                    onClick={() => handleCardClick(spec.id)}
                    className="text-xs font-semibold text-[#5a625a] hover:text-[#3a5a40] underline transition-colors cursor-pointer"
                  >
                    {isExpanded ? 'Ver menos' : 'Ver intervenções'}
                  </button>
                  
                  <button
                    onClick={onOpenBooking}
                    className="text-xs uppercase tracking-wider font-bold bg-[#3a5a40]/5 hover:bg-[#3a5a40] text-[#3a5a40] hover:text-white px-3 py-1.5 rounded-lg transition-all"
                  >
                    Agendar
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
