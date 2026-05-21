/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Check, ArrowRight, RefreshCw, MessageSquare } from 'lucide-react';
import { screeningQuestions } from '../data';

interface AssessmentProps {
  onOpenBooking: () => void;
}

export default function Assessment({ onOpenBooking }: AssessmentProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [completed, setCompleted] = useState(false);

  const handleSelectOption = (score: number) => {
    const updatedAnswers = [...answers, score];
    setAnswers(updatedAnswers);
    
    if (currentIdx < screeningQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setAnswers([]);
    setCompleted(false);
  };

  const calculateTotalScore = () => {
    return answers.reduce((sum, current) => sum + current, 0);
  };

  const getResultFeedback = (score: number) => {
    // Total max score is 15 (5 questions * 3 max score)
    if (score <= 3) {
      return {
        level: 'Estabilidade Emocional / Ajustamento Leve',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        text: 'Seus scores indicam estabilidade emocional no momento presente. Eventuais oscilações de humor ou cansaço fazem parte do ajustamento às demandas da rotina. A psicoterapia para você pode ser um excelente aliado para autoconhecimento preventivo, desenvolvimento de forças pessoais de caráter e aprofundamento existencial.'
      };
    } else if (score <= 8) {
      return {
        level: 'Sobrecarga Leve a Moderada',
        color: 'text-[#3a5a40] bg-[#3a5a40]/5 border-[#3a5a40]/20',
        text: 'Seus índices apontam para uma sobrecarga adaptativa leve ou moderada. Preocupações frequentes, mente hiperativa e oscilações do padrão do sono podem estar drenando sua energia vital. A abordagem Cognitivo-Comportamental (TCC) pode ajudar você a identificar vieses de reações exageradas a estressores e introduzir técnicas ativas de respiração e relaxamento para reequilíbrio.'
      };
    } else {
      return {
        level: 'Indicadores Elevados de Estresse e Ansiedade',
        color: 'text-amber-800 bg-amber-50 border-amber-200',
        text: 'Seus resultados sugerem estresse severo ou ansiedade persistente impactando de maneira sensível sua qualidade de vida diária. Quando o corpo permanece em estado de alerta e o sono ou disposição são drenados de forma crônica, é recomendada uma avaliação psicoterapêutica formal. O acompanhamento em psicoterapia clínica oferecerá o espaço ético necessário para reorganização de limites comportamentais e tratamento das causas profundas desse desgaste emocional.'
      };
    }
  };

  const result = getResultFeedback(calculateTotalScore());

  return (
    <section id="autoavaliacao" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Sparkles className="w-4 h-4 text-[#3a5a40]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#3a5a40]">Ferramenta Auxiliar</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3a5a40] mb-3">
            Autoavaliação de Sobrecarga e Bem-Estar
          </h2>
          <p className="text-sm text-[#5a625a] leading-relaxed">
            Responda mentalmente a esta triagem rápida de 5 perguntas. O objetivo é fornecer suporte educativo e identificar se o seu nível de estresse e estofamento mental necessitam de acolhimento profissional.
          </p>
        </div>

        {/* Screening Card */}
        <div className="bg-[#fdf9ef] rounded-2xl border border-[#dad7cd] shadow-sm p-6 sm:p-10">
          {!completed ? (
            <div>
              {/* Question progress and question indicator */}
              <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-[#5a625a] mb-6">
                <span>Triagem Clínica</span>
                <span>Pergunta {currentIdx + 1} de {screeningQuestions.length}</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-[#dad7cd]/40 h-1.5 rounded-full mb-8 overflow-hidden">
                <div 
                  className="bg-[#3a5a40] h-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / screeningQuestions.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <h3 className="text-md sm:text-lg font-serif font-bold text-[#3a5a40] mb-6 leading-snug">
                {screeningQuestions[currentIdx].text}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {screeningQuestions[currentIdx].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectOption(option.score)}
                    className="w-full text-left bg-white border border-[#dad7cd] hover:border-[#3a5a40] hover:ring-2 hover:ring-[#3a5a40]/10 p-4 rounded-xl text-xs sm:text-sm transition-all duration-200 outline-none flex items-center justify-between text-[#1c1c16]/90 active:scale-[0.99] cursor-pointer"
                  >
                    <span>{option.text}</span>
                    <ArrowRight className="w-4 h-4 text-[#a3b18a] shrink-0" />
                  </button>
                ))}
              </div>

              <div className="mt-8 flex justify-between items-center text-xs text-[#5a625a]">
                <span>&bull; Totalmente confidencial / local</span>
                {currentIdx > 0 && (
                  <button 
                    onClick={() => {
                      setCurrentIdx(currentIdx - 1);
                      setAnswers(answers.slice(0, -1));
                    }}
                    className="flex items-center gap-1 hover:text-[#1c1c16]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Voltar anterior
                  </button>
                )}
              </div>
            </div>
          ) : (
            // Completed Results screen
            <div className="space-y-6 animate-scale-up text-left">
              <div className="text-center">
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#5a625a]">Resultado da Sua Avaliação</span>
                <h3 className="text-xl font-serif font-bold text-[#3a5a40] mt-1">Nível de Ajustamento Adaptativo</h3>
                
                {/* Score badge */}
                <div className="mt-4 inline-flex items-center gap-2 bg-[#3a5a40] text-[#fdf9ef] px-4 py-2 rounded-full font-sans text-sm font-bold">
                  Sua Pontuação: {calculateTotalScore()} / 15
                </div>
              </div>

              {/* Diagnostic Box detail */}
              <div className={`p-5 rounded-2xl border text-sm leading-relaxed space-y-3 ${result.color}`}>
                <div className="font-serif font-bold text-base flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-current" />
                  {result.level}
                </div>
                <p className="text-xs sm:text-sm font-normal text-[#1c1c16]/90 leading-relaxed font-sans">
                  {result.text}
                </p>
              </div>

              <div className="pt-4 border-t border-[#dad7cd] space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#3a5a40]">Qual o próximo passo recomendado?</h4>
                <p className="text-xs text-[#5a625a] leading-relaxed">
                  Avaliações digitais pontuais são instrumentos puramente educativos. O diagnóstico preciso do seu nível de equilíbrio mental é uma prerrogativa decorrente de entrevista psicoterapêutica estruturada. Considere usar esses índices como motivação inicial para investir no seu próprio bem-estar.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={onOpenBooking}
                    className="flex-1 bg-[#3a5a40] hover:bg-[#3a5a40]/90 text-white text-center py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    Agendar Horário / Psicoterapia
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex-1 bg-white border border-[#dad7cd] hover:bg-gray-50 text-center py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-[#1c1c16] flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4 text-[#5a625a]" />
                    Refazer Autoavaliação
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
