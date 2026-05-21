/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Award, 
  ShieldCheck, 
  Check, 
  MessageSquare, 
  Mail, 
  MapPin, 
  Clock, 
  Instagram, 
  Heart, 
  Sparkles, 
  Shield, 
  UserCheck, 
  Smile, 
  ChevronDown, 
  Briefcase, 
  BookOpen, 
  Info,
  Calendar,
  Zap,
  Star
} from 'lucide-react';

import Header from './components/Header';
import AboutSection from './components/AboutSection';
import Specialties from './components/Specialties';
import Assessment from './components/Assessment';
import BreathExercise from './components/BreathExercise';
import BookingModal from './components/BookingModal';
import { testimonialsData } from './data';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [methodTab, setMethodTab] = useState<'tcc' | 'humanismo'>('tcc');

  const faqs = [
    {
      q: 'Como funciona a primeira sessão de terapia?',
      a: 'A primeira sessão é um espaço de acolhimento inicial e escuta atenta. Nela, buscamos compreender as suas principais demandas, queixas e dores. Também conversamos sobre como o seu cotidiano tem sido impactado e desenhamos um alinhamento prévio sobre as metas da terapia e a frequência recomendada.'
    },
    {
      q: 'Dra. Raimunda Melo atende por planos de saúde?',
      a: 'Os atendimentos são estritamente particulares para assegurar uma agenda consciente e o tempo necessário de dedicação a cada prontuário. No entanto, fornecemos documentação técnica completa contendo laudo psicológico, carimbo profissional, CRP ativo e recibo detalhado para que você possa solicitar o reembolso integral ou parcial junto ao seu convênio.'
    },
    {
      q: 'Qual é a frequência habitual dos encontros terapêuticos?',
      a: 'No início do tratamento clínico, recomenda-se fortemente que as sessões ocorram em base semanal (uma vez por semana, com duração de 50 minutos). Esse ritmo inicial é vital para construirmos uma forte aliança de confiança e implementarmos as primeiras estratégias pragmáticas de reestruturação cognitiva. Conforme há melhora sensível, podemos espaçar de forma segura para quinzenal.'
    },
    {
      q: 'A Psicoterapia Online é tão eficaz quanto a presencial?',
      a: 'Sim, absolutamente. Diversos estudos científicos mundiais de relevância clínica atestam que a terapia por videoconferência possui taxas idênticas de eficácia e satisfação em comparação aos encontros presenciais tradicionais, especialmente para demandas de ansiedade, regulação emocional e autoconhecimento.'
    }
  ];

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleWhatsAppRedirect = () => {
    const textBase = `Olá, Dra. Raimunda Melo! Gostaria de uma informação complementar sobre o início dos atendimentos de psicoterapia.`;
    const encodedText = encodeURIComponent(textBase);
    window.open(`https://wa.me/5511999999999?text=${encodedText}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#fdf9ef] text-[#1c1c16] selection:bg-[#3a5a40]/10 selection:text-[#3a5a40] flex flex-col pt-20">
      
      {/* Navigation Header */}
      <Header 
        onOpenBooking={() => setIsBookingOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden bg-[#3a5a40] text-white py-16 lg:py-24">
        {/* Subtle geometric dot matrix texture */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        {/* Decorative blurry green background blobs */}
        <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-[#a3b18a]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
              
              {/* CRP / Header Category */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                <span className="font-sans text-xs font-semibold tracking-wide text-white/95">
                  Psicóloga Clínica e Psicoterapeuta &bull; CRP 06/123456
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-none text-white max-w-xl">
                Reconecte-se com você mesmo.
              </h1>

              {/* Supporting Subtext */}
              <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed max-w-lg">
                Um espaço seguro, ético e perfeitamente acolhedor para explorar a sua mente, tratar feridas de ansiedade e luto, e reconquistar o equilíbrio para viver uma vida autêntica e consciente.
              </p>

              {/* Actions row */}
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-2">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="bg-white text-[#3a5a40] hover:bg-[#f4f1de] px-8 py-4 rounded-xl font-sans text-sm font-bold tracking-wide shadow-lg hover:shadow-xl transition-all hover:scale-[1.01] text-center cursor-pointer transform active:scale-95"
                >
                  Começar Terapia
                </button>
                <button
                  onClick={() => handleNavigate('metodo')}
                  className="bg-transparent border border-white/35 hover:border-white text-white px-8 py-4 rounded-xl font-sans text-sm font-semibold hover:bg-white/5 transition-all text-center cursor-pointer"
                >
                  Conhecer Método
                </button>
              </div>

              {/* Professional trust icons */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10 w-full lg:w-auto">
                <div className="flex -space-x-3 select-none">
                  {[
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuDZY9MqywotrkIVSigLdIPvie7kSpQ5Dk9H4fhPEiEDKk3VxwLBJGsNH6_UcdTPyjkJ1QZ1J_ml9jGQlJOlykKvGMZzx9LLWYhyz9iI8Mb245QAnjOPmA6Pbb100WcT5mM1C2zRY3UNer7XTavKbbd5m5tuEgDlC9LJNormO8MlNOVrrbA3Gv4TVp_KMdSlPDbnOq1nD0yOICCMqXsISqMpb0vKfZxSX3sxVt8O8XVONHXPTYQQVxSiY-KOJ5nkmz07G3papRDtrA',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuCFnwus6JvM9KIMgvukvWOI7aoIuDh4Ih7f-u1XKlpQZ3J3ftyN8Xlvf_ocVb0KSCrQrAAPYqQlbarUxdwFG8Or5SIpNv4bpUG89eUQYnyKu5BjaJS5W_xB85GvxjMNsbe2TO3_UCL94NqYKeGM-zimILnwylEboM1VSk2GPJvw5Gnjxnyb70tmZGU7miEBwDcR-AdHmt4Q1pNlgp-D6EpxkmYtRM2Y8gp6htAjphCMbLZYlI3HMAD5-OpRRASdlPvPL6ntGFmwhQ',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuDgcRqcWTnG7y8OZVsBBIJ8oaCKXgkPcvXgzIo6DeBmTMHJLiDccfzysKvixiVsNRt9GBrXafnTf0V1VmEvSjNfcm4f2PLIj8jdTXiZ76b8QAgQ_GLSJA4UHI1cpm4GG7LTp6hwNlgse-9yQP0yTLy62zj_09NHhqpOTC-JKs-j9h5PkZYai6w8fPU726u6zzQxDD_QFAT7Abb34Nq9r1l12jzEeO9PzreGWFXmjxOXtrbS_Mzn9YxjydOkoPyvYPaJC-7-dz0zvA'
                  ].map((url, i) => (
                    <img 
                      key={i}
                      alt="Avatar de Paciente Acolhido" 
                      className="w-10 h-10 rounded-full border-2 border-[#3a5a40] object-cover bg-white"
                      src={url}
                    />
                  ))}
                </div>
                <div className="text-xs font-semibold text-white/80 font-sans tracking-wide">
                  Espaço ético com supervisão de excelência
                </div>
              </div>

            </div>

            {/* Right Interactive Image Column to display the centered badge of Raimunda Melo */}
            <div className="lg:col-span-5 relative flex flex-col items-center justify-center py-8">
              {/* Central Circle with organic breathing-pulse */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-[#566342] shadow-2xl overflow-hidden border-8 border-white/20 select-none breath-pulse flex items-center justify-center">
                <img 
                  alt="Dra. Raimunda Melo" 
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYd4Lg876qBUBvNl6CsYnQr2uL-x8AeqJxdoVtkwNy44DxZdh_yNKZqv9rUN5OVThETlcNwUz9KyuRcwJdQt1YtNVtLDA8PnU-LOfOUr15EsJXrekCc137bsg1rA7Rhu2S_IyCkISiCSUC9hj0hQrrBUuV5wRP7yeeg0Bwm4u6ZRrf15XVmhtzM-qhS13-HQc3PfnlR_1c-39zjBXqrp444iMgbDm2KHWhXCN8gbNi3zzw-mFvgh2_hbiERmnFAipeVy1B5MAr7w"
                />
              </div>

              {/* Stats badges - Stacked one below another on mobile, absolute on sm and up */}
              <div className="w-full max-w-xs mt-6 flex flex-col gap-3 sm:contents">
                {/* Floating Stat Badge 1 - Left bottom */}
                <div className="sm:absolute sm:bottom-2 sm:left-[-10px] bg-white text-[#1c1c16] px-5 py-3 rounded-2xl shadow-xl border border-[#dad7cd] flex items-center gap-2 animate-bounce-slow">
                  <Smile className="w-5 h-5 text-[#3a5a40] shrink-0" />
                  <div className="text-left font-sans">
                    <p className="text-sm font-bold text-[#3a5a40] leading-none">800+</p>
                    <p className="text-[10px] text-[#5a625a] font-medium leading-tight">vidas impactadas</p>
                  </div>
                </div>

                {/* Floating Stat Badge 2 - Right top */}
                <div className="sm:absolute sm:top-4 sm:right-[-10px] bg-white text-[#1c1c16] px-5 py-3 rounded-2xl shadow-xl border border-[#dad7cd] flex items-center gap-2 animate-bounce-slow" style={{ animationDelay: '1.5s' }}>
                  <Shield className="w-5 h-5 text-[#3a5a40] shrink-0" />
                  <div className="text-left font-sans">
                    <p className="text-sm font-bold text-[#3a5a40] leading-none">10+ anos</p>
                    <p className="text-[10px] text-[#5a625a] font-medium leading-tight">de experiência acadêmica</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* The Method / Approach Segment (Added functionality that adds extreme polish to standard therapist apps) */}
      <section id="metodo" className="bg-white py-20 border-t border-[#dad7cd]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <span className="text-xs uppercase tracking-widest font-bold text-[#3a5a40]">— FUNDAMENTOS TEÓRICOS</span>
            <h2 className="text-3xl font-serif font-bold text-[#3a5a40] mt-2 mb-4">O Método Psicoterapêutico</h2>
            <p className="text-base text-[#5a625a] max-w-2xl mx-auto font-sans">
              As ações terapêuticas combinam a precisão reflexiva e pragmática da TCC com o acolhimento empático incondicional do Humanismo. Clique para compreender os dois pilares conceituais do consultório:
            </p>

            {/* Selector Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center mt-8 gap-4 max-w-md mx-auto sm:max-w-none">
              <button
                onClick={() => setMethodTab('tcc')}
                className={`w-full sm:w-auto px-6 py-3 rounded-xl font-sans text-sm font-bold transition-all border shrink-0 cursor-pointer text-center ${
                  methodTab === 'tcc'
                  ? 'bg-[#3a5a40] text-white border-[#3a5a40]'
                  : 'bg-white text-[#3e463e] border-[#dad7cd] hover:bg-gray-50'
                }`}
              >
                Terapia Cognitivo-Comportamental
              </button>
              <button
                onClick={() => setMethodTab('humanismo')}
                className={`w-full sm:w-auto px-6 py-3 rounded-xl font-sans text-sm font-bold transition-all border shrink-0 cursor-pointer text-center ${
                  methodTab === 'humanismo'
                  ? 'bg-[#3a5a40] text-white border-[#3a5a40]'
                  : 'bg-white text-[#3e463e] border-[#dad7cd] hover:bg-gray-50'
                }`}
              >
                Abordagem Humanista
              </button>
            </div>
          </div>

          {/* Tab content panel */}
          <div className="max-w-3xl mx-auto bg-[#fdf9ef] rounded-2xl border border-[#dad7cd] p-6 sm:p-10 shadow-sm animate-fade-in">
            {methodTab === 'tcc' ? (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#3a5a40] uppercase tracking-wider bg-[#3a5a40]/5 px-3 py-1 rounded-full">
                  <Zap className="w-3.5 h-3.5" /> Foco na Reestruturação e Ação
                </div>
                <h3 className="text-xl font-serif font-bold text-[#3a5a40]">Como a TCC atua nas suas dores</h3>
                <p className="text-sm text-[#1c1c16]/80 leading-relaxed font-sans">
                  A TCC preconiza que a maneira como interpretamos as situações cotidianas influi diretamente no que sentimos e em como nos comportamos, e não a situação em si mesma. Durante as sessões clínicas, investigamos padrões disfuncionais inconscientes e elaboramos estratégias práticas focadas:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#3a5a40] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#1c1c16]/95 leading-relaxed font-sans">Monitoramento ativo de pensamentos automáticos e comportamentos autossabotadores.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#3a5a40] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#1c1c16]/95 leading-relaxed font-sans">Desafios lógicos e testes pragmáticos de realidade para combater distorções.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#3a5a40] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#1c1c16]/95 leading-relaxed font-sans">Treinos práticos para redução ativa dos sintomas corporais da ansiedade.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#3a5a40] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#1c1c16]/95 leading-relaxed font-sans">Restabelecimento consciente de hábitos comportamentais sadios.</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#3a5a40] uppercase tracking-wider bg-[#3a5a40]/5 px-3 py-1 rounded-full">
                  <Heart className="w-3.5 h-3.5" /> Foco na Pessoa e Crescimento
                </div>
                <h3 className="text-xl font-serif font-bold text-[#3a5a40]">Como o Humanismo conduz a sua escuta</h3>
                <p className="text-sm text-[#1c1c16]/80 leading-relaxed font-sans">
                  A abordagem Humanista (com foco na Abordagem Centrada na Pessoa - ACP) compreende que o indivíduo é o ator primordial e soberano do seu progresso emocional. No consultório, a postura do terapeuta é pautada por três atitudes transformadoras essenciais:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#3a5a40] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#1c1c16]/95 leading-relaxed font-sans"><strong>Aceitação Positiva Incondicional:</strong> Acolhimento genuíno de quem você é, livre de rótulos ou julgamentos morais.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                     <Check className="w-4 h-4 text-[#3a5a40] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#1c1c16]/95 leading-relaxed font-sans"><strong>Escuta Empática Atenta:</strong> Esforço real para perscrutar o mundo pelos seus olhos e compreender sua dor.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#3a5a40] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#1c1c16]/95 leading-relaxed font-sans"><strong>Congruência Terapêutica:</strong> Presença transparente, humana e pautada no estabelecimento espontâneo de conexões.</span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#3a5a40] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#1c1c16]/95 leading-relaxed font-sans"><strong>Liberdade Existencial:</strong> Estímulo ativo para assumir a autoria sobre os rumos e sentidos da própria vida.</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Specialties Module */}
      <Specialties onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Testimonials Segment */}
      <section id="depoimentos" className="py-20 bg-white relative overflow-hidden">
        {/* Subtle decorative quotation mark icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#3a5a40]/3 text-[400px] font-black select-none pointer-events-none">
          ”
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-[1px] w-8 bg-[#3a5a40]/55" />
            <span className="text-xs uppercase tracking-widest font-bold text-[#3a5a40]">Depoimentos</span>
            <div className="h-[1px] w-8 bg-[#3a5a40]/55" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1c1c16] mb-4">
            O que dizem meus pacientes
          </h2>
          <p className="text-sm sm:text-base text-[#5a625a] max-w-2xl mx-auto mb-16 font-sans">
            Histórias reais de pessoas que encontraram um novo caminho através da terapia de apoio. Identidades integralmente preservadas por consideração estrita ao sigilo e a ética psicoterapêutica profissional.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {testimonialsData.map((test) => (
              <div 
                key={test.id}
                className="bg-[#fdf9ef] rounded-2xl p-6 border border-[#dad7cd] shadow-inner flex flex-col justify-between"
              >
                <div>
                  {/* Stars Row */}
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current text-yellow-500" />
                    ))}
                  </div>

                  <p className="text-sm italic text-[#1c1c16]/90 leading-relaxed font-sans mb-6">
                    {test.text}
                  </p>
                </div>

                {/* Patient Signature Row */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#dad7cd]/50">
                  <div className="w-10 h-10 rounded-full bg-[#3a5a40]/10 text-[#3a5a40] font-sans font-bold text-xs flex items-center justify-center border border-[#3a5a40]/20">
                    {test.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#1c1c16] leading-none mb-0.5">{test.author}</p>
                    <p className="text-[10px] text-[#5a625a] font-medium leading-none">{test.age} anos</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness Diagnostic Screening Assessment */}
      <Assessment onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Guided Breathing Regulative Tool ("The Breath Pause") */}
      <BreathExercise />

      {/* Contact Section - Solid Deep Green Background */}
      <section id="contato" className="bg-[#3a5a40] text-white py-20 relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1.54px 1.54px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 text-left space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-8 bg-white/40" />
                <span className="text-xs uppercase tracking-widest font-bold text-white/80 font-sans">Agende sua Consulta</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
                Dê o primeiro passo rumo ao seu bem-estar
              </h2>
              <p className="text-base text-white/80 font-sans leading-relaxed max-w-md">
                A primeira sessão de psicoterapia consiste num espaço seguro de conhecimento mútuo, onde conversamos detalhadamente sobre suas necessidades pessoais e definimos juntos o melhor rumo terapêutico.
              </p>
              
              <div className="pt-2">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#25D366]/90 py-4 px-8 rounded-xl font-sans font-bold text-sm text-white shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 cursor-pointer max-w-xs justify-center"
                >
                  <MessageSquare className="w-5 h-5 shrink-0 fill-current" />
                  Falar pelo WhatsApp
                </button>
              </div>
            </div>

            {/* Right Information Badges Column */}
            <div className="lg:col-span-6 space-y-4">
              
              {/* Mail Card */}
              <div className="bg-white/10 border border-white/10 backdrop-blur-md p-5 rounded-2xl flex items-center gap-4 transition-all hover:bg-white/15">
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 text-[#f4f1de]">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left font-sans text-xs">
                  <p className="text-white/60 font-bold uppercase tracking-wider mb-0.5">E-mail de Contato</p>
                  <p className="text-white text-sm font-semibold">contato@raimundamelo.psi.br</p>
                </div>
              </div>

              {/* MapPin Card */}
              <div className="bg-white/10 border border-white/10 backdrop-blur-md p-5 rounded-2xl flex items-center gap-4 transition-all hover:bg-white/15">
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 text-[#f4f1de]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-left font-sans text-xs">
                  <p className="text-white/60 font-bold uppercase tracking-wider mb-0.5">Consultório Físico</p>
                  <p className="text-white text-sm font-semibold leading-snug">Av. Paulista, 1000 — Bela Vista, São Paulo/SP</p>
                </div>
              </div>

              {/* Clock Card */}
              <div className="bg-white/10 border border-white/10 backdrop-blur-md p-5 rounded-2xl flex items-center gap-4 transition-all hover:bg-white/15">
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 text-[#f4f1de]">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-left font-sans text-xs">
                  <p className="text-white/60 font-bold uppercase tracking-wider mb-0.5">Horário de Atendimento</p>
                  <p className="text-white text-sm font-semibold">Terça a Sex: 8h às 20h | Sáb: 9h às 13h</p>
                </div>
              </div>

              {/* Instagram Card */}
              <a 
                href="https://instagram.com/raimundamelo.psicologa" 
                target="_blank" 
                rel="noreferrer" 
                className="bg-white/10 border border-white/10 backdrop-blur-md p-5 rounded-2xl flex items-center gap-4 transition-all hover:bg-white/15 select-none text-left cursor-pointer decoration-transparent block"
              >
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 text-[#f4f1de]">
                  <Instagram className="w-5 h-5" />
                </div>
                <div className="font-sans text-xs">
                  <p className="text-white/60 font-bold uppercase tracking-wider mb-0.5">Acompanhe no Instagram</p>
                  <p className="text-white text-sm font-semibold flex items-center gap-1">
                    @raimundamelo.psicologa
                  </p>
                </div>
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Accordion Segment */}
      <section className="bg-white py-20 border-t border-[#dad7cd]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest font-bold text-[#3a5a40]">Esclarecimento ao Paciente</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3a5a40] mt-1.5 mb-2">Dúvidas Frequentes (FAQ)</h2>
            <p className="text-sm text-[#5a625a] font-sans">
              Compreenda melhor o funcionamento prático do processo de psicoterapia individual e agendamentos.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isActive = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-[#fdf9ef] border border-[#dad7cd] rounded-xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isActive ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between font-serif font-bold text-sm sm:text-base text-[#3a5a40] hover:bg-gray-50 focus:outline-none cursor-pointer select-none"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#5a625a] transition-transform duration-300 ${
                      isActive ? 'rotate-180 text-[#3a5a40]' : ''
                    }`} />
                  </button>
                  
                  <div className={`transition-all duration-300 overflow-hidden ${
                    isActive ? 'max-h-48 border-t border-[#dad7cd]/60' : 'max-h-0'
                  }`}>
                    <div className="px-5 py-4 text-xs sm:text-sm text-[#1c1c16]/90 leading-relaxed font-sans bg-white">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer Area */}
      <footer className="bg-[#1c1c16] text-[#dad7cd] py-10 border-t border-white/5 font-sans mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            
            {/* Left Brand Area */}
            <div className="flex items-center gap-3">
              <img 
                alt="Logo Raimunda Melo" 
                className="h-8 w-auto object-contain brightness-95 opacity-80" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkOa6XJb4pPGiEY9sgD4CDleNv_rnzpcOuizHuOKbv_jNmVuj1bVmWJaWKBKIYuP4Zbsu9QDg062lOMCxyp_i3MJVOqdMVtmgxYq-wq1DUmKvc6UCp-v91HU0yoBkyM8OTmmHVofP4W3geZUCXPUOlpJQ3kWUCSkQcga32IhWslmDfySL6gNV1CjnHpmMwxL_uUABPyxtMndB8eKbHcRnurK0iOEzcIyVdqS-DEMxP5z8qcKPWgDYbZI09_j2EWUVKZN_RalUPrg"
              />
              <div className="text-left text-xs text-[#dad7cd]/80 leading-none">
                <p className="font-serif font-bold text-sm text-white leading-none mb-1">Dra. Raimunda Melo</p>
                <p className="text-[10px] text-white/60">Psicóloga Clínica &bull; CRP 06/123456</p>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-xs text-[#dad7cd]/60">
              &copy; {new Date().getFullYear()} Raimunda Melo Psicologia Clínica. Todos os direitos reservados.
            </div>

            {/* Anchors */}
            <div className="flex gap-4 text-xs font-semibold text-[#dad7cd]/80">
              <button onClick={() => alert('Termos de Privacidade de acordo com a LGPD e o Código de Ética do Psicólogo.')} className="hover:text-white transition-colors cursor-pointer">Privacidade</button>
              <button onClick={() => alert('Contrato de Prestação de Serviços Psicoterapêuticos em conformidade com as diretrizes do Conselho Federal de Psicologia.')} className="hover:text-white transition-colors cursor-pointer">Contrato Clínico</button>
              <button onClick={() => handleNavigate('faq')} className="hover:text-white transition-colors cursor-pointer">Dúvidas</button>
            </div>

          </div>
        </div>
      </footer>

      {/* Appointment Scheduler Multi-step Modal */}
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

    </div>
  );
}
