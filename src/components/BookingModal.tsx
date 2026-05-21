/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Check, Calendar, ArrowRight, ArrowLeft, MessageSquare, Shield } from 'lucide-react';
import { AppointmentBooking } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<AppointmentBooking>({
    name: '',
    phone: '',
    email: '',
    preference: 'online',
    mainReason: 'Ansiedade e Estresse',
    preferredDay: 'Terça-feira',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const reasons = [
    'Ansiedade e Estresse',
    'Depressão e Falta de Motivação',
    'Relacionamentos e Conflitos de Casal',
    'Autoconhecimento e Autoestima',
    'Luto e Processos de Perda',
    'Transição de Carreira ou Desafios',
    'Outros Assuntos Clínicos'
  ];

  const days = [
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado'
  ];

  const handleReasonChange = (reason: string) => {
    setFormData({ ...formData, mainReason: reason });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Complete submission
      setSubmitted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleWhatsAppRedirect = () => {
    const textBase = `Olá, Dra. Raimunda Melo! Gostaria de agendar uma consulta inicial de psicoterapia.
*Meus Dados:*
- *Nome:* ${formData.name}
- *Telefone:* ${formData.phone}
- *E-mail:* ${formData.email}
- *Modalidade:* ${formData.preference === 'online' ? 'Terapia Online 💻' : 'Presencial (Av. Paulista) 🏢'}
- *Motivo Primário:* ${formData.mainReason}
- *Preferência de Dia:* ${formData.preferredDay}
- *Mensagem:* ${formData.message || 'Sem mensagem adicional.'}`;
    
    const encodedText = encodeURIComponent(textBase);
    window.open(`https://wa.me/5511999999999?text=${encodedText}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#1c1c16]/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-[#fdf9ef] text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-[#dad7cd] animate-scale-up">
          
          {/* Header */}
          <div className="bg-[#3a5a40] px-6 py-4 flex justify-between items-center text-white">
            <div>
              <h3 className="text-lg font-serif font-bold leading-6">Agendar Consulta</h3>
              <p className="text-xs text-white/80 font-sans mt-0.5">Espaço Ético &bull; Dra. Raimunda Melo</p>
            </div>
            <button 
              onClick={onClose}
              className="rounded-full p-1 text-white/80 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="px-6 py-6 font-sans text-[#1c1c16]">
            {!submitted ? (
              <form onSubmit={handleNext}>
                {/* Step indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3].map((s) => (
                      <div 
                        key={s}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                          step === s 
                          ? 'bg-[#3a5a40] text-white ring-4 ring-[#3a5a40]/20' 
                          : step > s 
                          ? 'bg-[#a3b18a] text-white' 
                          : 'bg-[#dad7cd] text-[#5a625a]'
                        }`}
                      >
                        {step > s ? <Check className="w-4 h-4" /> : s}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#5a625a]">
                    Passo {step} de 3
                  </span>
                </div>

                {/* Step 1: Contact Details */}
                {step === 1 && (
                  <div className="space-y-4 animate-fade-in">
                    <h4 className="text-md font-serif font-bold text-[#3a5a40] mb-2">Seus dados básicos</h4>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5a625a] mb-1">
                        Nome Completo
                      </label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border border-[#dad7cd] focus:border-[#3a5a40] focus:ring-2 focus:ring-[#3a5a40]/20 rounded-xl px-4 py-2.5 transition-all text-sm outline-none"
                        placeholder="Ex: Maria Oliveira"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#5a625a] mb-1">
                          Telefone / WhatsApp
                        </label>
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-white border border-[#dad7cd] focus:border-[#3a5a40] focus:ring-2 focus:ring-[#3a5a40]/20 rounded-xl px-4 py-2.5 transition-all text-sm outline-none"
                          placeholder="Ex: (11) 99999-9999"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#5a625a] mb-1">
                          E-mail
                        </label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white border border-[#dad7cd] focus:border-[#3a5a40] focus:ring-2 focus:ring-[#3a5a40]/20 rounded-xl px-4 py-2.5 transition-all text-sm outline-none"
                          placeholder="Ex: maria@provedor.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5a625a] mb-2">
                        Modalidade Preferida
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <label className={`border-2 rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer transition-all ${
                          formData.preference === 'online'
                          ? 'border-[#3a5a40] bg-[#3a5a40]/5 text-[#3a5a40]'
                          : 'border-[#dad7cd] bg-white hover:bg-[#dad7cd]/10'
                        }`}>
                          <input 
                            type="radio" 
                            name="preference" 
                            value="online" 
                            checked={formData.preference === 'online'}
                            onChange={() => setFormData({ ...formData, preference: 'online' })}
                            className="sr-only" 
                          />
                          <span className="text-sm font-semibold">Terapia Online</span>
                          <span className="text-[10px] text-[#5a625a] mt-0.5 mt-1 text-center font-normal">No conforto da sua casa</span>
                        </label>
                        <label className={`border-2 rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer transition-all ${
                          formData.preference === 'presencial'
                          ? 'border-[#3a5a40] bg-[#3a5a40]/5 text-[#3a5a40]'
                          : 'border-[#dad7cd] bg-white hover:bg-[#dad7cd]/10'
                        }`}>
                          <input 
                            type="radio" 
                            name="preference" 
                            value="presencial" 
                            checked={formData.preference === 'presencial'}
                            onChange={() => setFormData({ ...formData, preference: 'presencial' })}
                            className="sr-only" 
                          />
                          <span className="text-sm font-semibold">Presencial (SP)</span>
                          <span className="text-[10px] text-[#5a625a] mt-0.5 mt-1 text-center font-normal">Consultório na Av. Paulista</span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Main Reason & Preference */}
                {step === 2 && (
                  <div className="space-y-4 animate-fade-in">
                    <h4 className="text-md font-serif font-bold text-[#3a5a40] mb-2">Sobre suas necessidades</h4>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5a625a] mb-1.5">
                        Qual o foco principal que gostaria de abordar?
                      </label>
                      <div className="max-h-52 overflow-y-auto space-y-2 border border-[#dad7cd] rounded-xl p-2 bg-white">
                        {reasons.map((reason) => (
                          <div 
                            key={reason}
                            onClick={() => handleReasonChange(reason)}
                            className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors text-xs font-medium ${
                              formData.mainReason === reason 
                              ? 'bg-[#3a5a40] text-white' 
                              : 'hover:bg-[#dad7cd]/20 text-[#1c1c16]'
                            }`}
                          >
                            <span>{reason}</span>
                            {formData.mainReason === reason && <Check className="w-3.5 h-3.5" />}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5a625a] mb-1.5">
                        Preferência para atendimento inicial
                      </label>
                      <select
                        value={formData.preferredDay}
                        onChange={(e) => setFormData({ ...formData, preferredDay: e.target.value })}
                        className="w-full bg-white border border-[#dad7cd] focus:border-[#3a5a40] focus:ring-2 focus:ring-[#3a5a40]/20 rounded-xl px-4 py-2.5 transition-all text-sm outline-none"
                      >
                        {days.map((day) => (
                          <option key={day} value={day}>{day}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 3: Message & Confirmation */}
                {step === 3 && (
                  <div className="space-y-4 animate-fade-in">
                    <h4 className="text-md font-serif font-bold text-[#3a5a40] mb-2">Mensagem complementar</h4>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5a625a] mb-1">
                        Há algo que queira compartilhar previamente? (Opcional)
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={4}
                        placeholder="Descreva brevemente como tem se sentido ou suas expectativas para a terapia..."
                        className="w-full bg-white border border-[#dad7cd] focus:border-[#3a5a40] focus:ring-2 focus:ring-[#3a5a40]/20 rounded-xl px-4 py-2.5 transition-all text-sm outline-none resize-none"
                      />
                    </div>
                    <div className="p-3 bg-[#3a5a40]/5 rounded-xl border border-[#3a5a40]/20 flex items-start gap-2.5">
                      <Shield className="w-4 h-4 text-[#3a5a40] shrink-0 mt-0.5" />
                      <p className="text-[11px] text-[#5a625a] leading-relaxed">
                        <strong>Sigilo profissional absoluto:</strong> Todas as informações fornecidas aqui são estritamente confidenciais e protegidas pelo Código de Ética Profissional do Psicólogo (CRP).
                      </p>
                    </div>
                  </div>
                )}

                {/* Footer Buttons */}
                <div className="mt-8 pt-4 border-t border-[#dad7cd] flex items-center justify-between">
                  <div>
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="flex items-center gap-1.5 text-sm font-semibold text-[#5a625a] hover:text-[#1c1c16] px-3 py-2 rounded-lg transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Voltar
                      </button>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="flex items-center gap-2 bg-[#3a5a40] hover:bg-[#3a5a40]/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                  >
                    {step === 3 ? 'Finalizar Agendamento' : 'Avançar'}
                    {step < 3 && <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </form>
            ) : (
              // Success Presentation screen
              <div className="text-center py-6 space-y-6 animate-scale-up">
                <div className="w-16 h-16 bg-[#3a5a40]/10 text-[#3a5a40] rounded-full flex items-center justify-center mx-auto border-2 border-[#3a5a40]/20">
                  <Check className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-[#3a5a40]">Pré-agendamento Criado!</h4>
                  <p className="text-sm text-[#1c1c16]/80 px-4 mt-2">
                    Olá <strong>{formData.name}</strong>, as informações da sua solicitação foram compiladas com total segurança ética.
                  </p>
                </div>

                {/* Summary Box */}
                <div className="bg-white rounded-xl p-4 border border-[#dad7cd] text-left text-xs space-y-2 max-w-sm mx-auto shadow-inner">
                  <div><span className="text-[#5a625a]">Motivo Clínico:</span> <strong>{formData.mainReason}</strong></div>
                  <div><span className="text-[#5a625a]">Modalidade:</span> <strong>{formData.preference === 'online' ? 'Terapia Online (e-Psi)' : 'Presencial (Av. Paulista, SP)'}</strong></div>
                  <div><span className="text-[#5a625a]">Preferência:</span> <strong>{formData.preferredDay}</strong></div>
                </div>

                <p className="text-xs text-[#5a625a] leading-relaxed max-w-sm mx-auto">
                  Para acelerarmos sua reserva e definir o horário ideal direto com a Dra. Raimunda Melo, clique no botão seguro abaixo para encaminhar no WhatsApp do consultório:
                </p>

                <div className="space-y-3 pt-3 flex flex-col items-center">
                  <button
                    onClick={handleWhatsAppRedirect}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#25D366]/90 text-white font-semibold px-6 py-3 rounded-xl shadow-md cursor-pointer transition-all text-sm"
                  >
                    <MessageSquare className="w-5 h-5 shrink-0" />
                    Enviar pelo WhatsApp Seguro
                  </button>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setStep(1);
                      onClose();
                    }}
                    className="text-xs text-[#5a625a] hover:text-[#1c1c16] underline py-1 transition-all"
                  >
                    Voltar ao início / Fechar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
