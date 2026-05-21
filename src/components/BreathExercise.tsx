/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Wind, Play, Square, Sparkles, RefreshCw } from 'lucide-react';

export default function BreathExercise() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<'inspire' | 'hold' | 'expire'>('inspire');
  const [timeLeft, setTimeLeft] = useState(4);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Cycle/Phase switch
            if (phase === 'inspire') {
              setPhase('hold');
              return 4; // Hold for 4s
            } else if (phase === 'hold') {
              setPhase('expire');
              return 4; // Expire for 4s
            } else {
              setPhase('inspire');
              setCycles((c) => c + 1);
              return 4; // Inspire for 4s
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setPhase('inspire');
      setTimeLeft(4);
    }

    return () => clearInterval(timer);
  }, [isPlaying, phase]);

  const handleStartStop = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      setCycles(0);
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inspire': return 'Inspirar profundamente...';
      case 'hold': return 'Segurar e reter o ar...';
      case 'expire': return 'Expirar suavemente...';
    }
  };

  const getPhaseInstructions = () => {
    switch (phase) {
      case 'inspire': return 'Sinta seus pulmões expandirem e oxigenarem seu corpo';
      case 'hold': return 'Mantenha a mente tranquila e foque no momento de silêncio';
      case 'expire': return 'Deixe ir toda a fadiga, tensão e pensamentos barulhentos';
    }
  };

  return (
    <section id="respiracao" className="py-20 bg-[#f4f1de] relative overflow-hidden">
      
      {/* Decorative blurry background blobs */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-[#3a5a40]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#a3b18a]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Section Overline */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-2.5 mb-2">
            <Wind className="w-5 h-5 text-[#3a5a40] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#3a5a40]">Espaço de Respiração Guiada</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3a5a40] mb-3">
            O Espaço da Pausa (The Breath Pause)
          </h2>
          <p className="text-sm text-[#5a625a] leading-relaxed max-w-lg mx-auto">
            Utilize essa rápida pausa consciente baseada na técnica terapêutica de regulação autonômica do estresse de 4 tempos. Inspire, segure e solte.
          </p>
        </div>

        {/* Breathing Circle Container */}
        <div className="bg-[#fdf9ef] rounded-3xl p-8 sm:p-12 border border-[#dad7cd] max-w-lg mx-auto shadow-sm">
          
          <div className="relative h-64 flex items-center justify-center mb-8">
            {/* Animated expand/contract circular ripples */}
            <div 
              className={`absolute rounded-full bg-[#3a5a40]/5 border border-[#3a5a40]/10 transition-all duration-4000 ease-in-out ${
                !isPlaying 
                ? 'w-48 h-48 opacity-30Scale' 
                : phase === 'inspire' 
                ? 'w-64 h-64 opacity-60 scale-100' 
                : phase === 'hold' 
                ? 'w-64 h-64 opacity-80 scale-102 bg-[#3a5a40]/10' 
                : 'w-40 h-40 opacity-20 scale-90'
              }`} 
            />

            {/* Inner circle portraying current scale */}
            <div 
              className={`relative rounded-full flex flex-col items-center justify-center text-white transition-all duration-4000 ease-in-out shadow-lg ${
                !isPlaying 
                ? 'w-40 h-40 bg-[#3a5a40]/80' 
                : phase === 'inspire' 
                ? 'w-52 h-52 bg-[#3a5a40] scale-100' 
                : phase === 'hold' 
                ? 'w-52 h-52 bg-[#4f7356] scale-105 ring-8 ring-[#3a5a40]/10' 
                : 'w-36 h-36 bg-[#566342] scale-90'
              }`}
            >
              {isPlaying ? (
                <div className="text-center">
                  <span className="text-3xl font-serif font-black tracking-widest block">{timeLeft}</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#fdf9ef]/80 block mt-1">
                    {phase === 'inspire' ? 'Inpirar' : phase === 'hold' ? 'Segurar' : 'Expirar'}
                  </span>
                </div>
              ) : (
                <div className="text-center px-4">
                  <Wind className="w-8 h-8 text-[#fdf9ef] mx-auto mb-1 animate-bounce" />
                  <span className="text-xs font-semibold uppercase tracking-wider block">Regulação Física</span>
                </div>
              )}
            </div>
          </div>

          {/* Feedback details */}
          <div className="min-h-[80px] mb-6">
            <h4 className="text-lg font-serif font-bold text-[#3a5a40] mb-1">
              {isPlaying ? getPhaseText() : 'Pronto para desacelerar?'}
            </h4>
            <p className="text-xs text-[#5a625a] font-medium leading-relaxed max-w-sm mx-auto">
              {isPlaying ? getPhaseInstructions() : 'Acomode-se em sua cadeira, relaxe os ombros e inicie a pausa.'}
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center justify-center gap-4">
            <button
              onClick={handleStartStop}
              className={`flex items-center gap-2 select-none px-6 py-3 rounded-full text-sm font-bold transition-all transform active:scale-95 text-white ${
                isPlaying 
                ? 'bg-[#566342] hover:bg-[#566342]/90' 
                : 'bg-[#3a5a40] hover:bg-[#3a5a40]/90 shadow-md'
              }`}
            >
              {isPlaying ? (
                <>
                  <Square className="w-4 h-4 fill-white" /> Internomper Pausa
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" /> Iniciar Exercício
                </>
              )}
            </button>

            {isPlaying && (
              <div className="flex items-center gap-2.5 text-xs text-[#5a625a] mt-2 border-t border-[#dad7cd] pt-3 w-full justify-center">
                <Sparkles className="w-3.5 h-3.5 text-[#3a5a40]" />
                <span>Ciclos Concluídos: <strong>{cycles}</strong></span>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
