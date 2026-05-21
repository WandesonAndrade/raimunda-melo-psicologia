/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Calendar, Leaf } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ onOpenBooking, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Sobre Mim', target: 'sobre' },
    { label: 'Método', target: 'metodo' },
    { label: 'Especialidades', target: 'especialidades' },
    { label: 'Depoimentos', target: 'depoimentos' },
    { label: 'Autoavaliação', target: 'autoavaliacao' },
    { label: 'Respiração', target: 'respiracao' },
    { label: 'Contato', target: 'contato' },
  ];

  const handleItemClick = (target: string) => {
    onNavigate(target);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#3a5a40] text-white border-b border-white/10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        {/* Brand/Logo */}
        <div 
          onClick={() => handleItemClick('hero')} 
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 transition-transform group-hover:scale-105">
            <img 
              alt="Logo Raimunda Melo" 
              className="h-7 w-auto object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkOa6XJb4pPGiEY9sgD4CDleNv_rnzpcOuizHuOKbv_jNmVuj1bVmWJaWKBKIYuP4Zbsu9QDg062lOMCxyp_i3MJVOqdMVtmgxYq-wq1DUmKvc6UCp-v91HU0yoBkyM8OTmmHVofP4W3geZUCXPUOlpJQ3kWUCSkQcga32IhWslmDfySL6gNV1CjnHpmMwxL_uUABPyxtMndB8eKbHcRnurK0iOEzcIyVdqS-DEMxP5z8qcKPWgDYbZI09_j2EWUVKZN_RalUPrg"
            />
          </div>
          <div>
            <span className="font-serif text-lg font-bold tracking-tight block leading-none">Raimunda Melo</span>
            <span className="text-[10px] text-white/70 block uppercase tracking-wide mt-1">Psicologia Clínica</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleItemClick(item.target)}
              className="font-sans text-sm font-medium text-white/85 hover:text-white relative py-2 transition-colors cursor-pointer group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white/60 transition-all group-hover:w-full"></span>
            </button>
          ))}
        </nav>

        {/* Desktop Call to Action */}
        <div className="hidden lg:block">
          <button
            onClick={onOpenBooking}
            className="flex items-center gap-2 bg-[#f4f1de] text-[#3a5a40] hover:bg-white hover:shadow-md px-5 py-2.5 rounded-full font-sans text-sm font-semibold transition-all duration-300 transform active:scale-95 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Agendar Consulta
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center lg:hidden gap-3">
          <button
            onClick={onOpenBooking}
            className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
            title="Agendar Consulta"
          >
            <Calendar className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md hover:bg-white/10 hover:text-white focus:outline-none transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 h-6" /> : <Menu className="h-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#2d4932] border-t border-white/10 animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleItemClick(item.target)}
                className="block w-full text-left px-4 py-3 rounded-md text-base font-medium text-white/90 hover:bg-white/10 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 px-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#f4f1de] text-[#3a5a40] py-3 rounded-xl font-sans font-semibold transition-colors shadow-sm"
              >
                <Calendar className="w-5 h-5" />
                Agendar Consulta
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
