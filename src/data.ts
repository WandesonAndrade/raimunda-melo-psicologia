/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Specialty, Testimonial, ScreeningQuestion } from './types';

export const specialtiesData: Specialty[] = [
  {
    id: 'ansiedade-estresse',
    iconName: 'Activity',
    title: 'Ansiedade e Estresse',
    description: 'Estratégias baseadas em evidências para reconhecer gatilhos, regular emoções e retomar o equilíbrio na sua vida.',
    details: [
      'Identificação de pensamentos ansiosos disfuncionais (TCC)',
      'Treino de regulação fisiológica e técnicas de respiração guiada',
      'Prevenção de crises de pânico e redução ativa de sintomas de estresse',
      'Mindfulness estruturado voltado para manejo do foco no momento presente'
    ]
  },
  {
    id: 'depressao',
    iconName: 'Droplet',
    title: 'Depressão',
    description: 'Suporte especializado para atravessar períodos de baixa energia, tristeza persistente e falta de motivação.',
    details: [
      'Ativação comportamental progressiva para recuperação da rotina',
      'Acolhimento da dor existencial em perspectiva humanista',
      'Identificação e enfrentamento de distorções cognitivas de autodesvalorização',
      'Construção conjunta de metas realistas e reconexão com interesses significativos'
    ]
  },
  {
    id: 'relacionamentos',
    iconName: 'Heart',
    title: 'Relacionamentos',
    description: 'Trabalho com padrões relacionais, comunicação não violenta e construção de vínculos mais saudáveis.',
    details: [
      'Diagnóstico de dinâmicas afetivas recorrentes na família ou casal',
      'Treino prático de comunicação assertiva e não violenta',
      'Desenvolvimento de inteligência emocional para resolução de conflitos',
      'Estabelecimento de limites saudáveis nas relações cotidianas'
    ]
  },
  {
    id: 'autoconhecimento',
    iconName: 'Compass',
    title: 'Autoconhecimento',
    description: 'Um espaço para explorar seus valores, crenças e potencialidades rumo a uma vida mais autêntica.',
    details: [
      'Alinhamento de escolhas de vida aos seus valores fundamentais',
      'Investigação profunda das próprias forças de caráter',
      'Desenvolvimento de melhor e mais realista autoestima',
      'Ampliação da consciência sobre escolhas e responsabilidade individual'
    ]
  },
  {
    id: 'luto-perdas',
    iconName: 'Leaf',
    title: 'Luto e Perdas',
    description: 'Acolhimento respeitoso nos processos de perda — seja de pessoas, relacionamentos ou fases da vida.',
    details: [
      'Elaboração de rituais de passagem pessoais',
      'Navegação saudável através das fases reflexivas e reestruturação do luto',
      'Processamento empático de culpa, desamparo e desorganização emocional',
      'Construção de uma nova narrativa de significado após perdas profundas'
    ]
  },
  {
    id: 'terapia-online',
    iconName: 'Laptop',
    title: 'Terapia Online',
    description: 'Todo o cuidado e profissionalismo da terapia presencial, com a comodidade de um ambiente que você escolhe.',
    details: [
      'Ambiente virtual seguro e sigiloso certificado pelo e-Psi',
      'Flexibilidade de horários para conciliação com rotinas executivas',
      'Economia de tempo com deslocamento sem perda de eficácia terapêutica',
      'Acolhimento de brasileiros residentes no exterior'
    ]
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    rating: 5,
    text: '"A Dra. Raimunda Melo mudou minha relação com a ansiedade. Depois de 8 meses de terapia, consigo reconhecer meus gatilhos e responder de forma muito mais tranquila. Recomendo de coração."',
    author: 'M. C.',
    age: 34,
    initials: 'MC'
  },
  {
    id: 't2',
    rating: 5,
    text: '"O processo psicoterapêutico mudou minha forma de encarar os desafios de carreira e o cansaço crônico. A Dra. Raimunda une uma escuta atenta, humanizada e direcionamentos cientificamente sólidos."',
    author: 'R. R.',
    age: 28,
    initials: 'RR'
  },
  {
    id: 't3',
    rating: 5,
    text: '"Depois de um luto muito difícil, encontrei na Dra. Raimunda Melo o suporte que precisava. Sua escuta é única, você sente que realmente importa. Sou infinitamente grata pela presença e ética dela."',
    author: 'L. E.',
    age: 42,
    initials: 'LE'
  }
];

export const screeningQuestions: ScreeningQuestion[] = [
  {
    id: 1,
    text: 'Como você avalia o nível geral de ansiedade ou preocupação que sentiu nas últimas duas semanas?',
    options: [
      { text: 'Quase imperceptível ou ausente. Sinto-me tranquilo.', score: 0 },
      { text: 'Leve. Preocupações ocasionais que consigo controlar com facilidade.', score: 1 },
      { text: 'Moderado. Preocupações frequentes que afetam meu foco em momentos do dia.', score: 2 },
      { text: 'Elevado. Pensamentos acelerados diários e sintomas físicos como tensão ou aperto no peito.', score: 3 }
    ]
  },
  {
    id: 2,
    text: 'Nas últimas semanas, com que frequência você teve dificuldade em relaxar ou descansar a mente?',
    options: [
      { text: 'Nenhum dia. Consigo desacelerar sempre que preciso.', score: 0 },
      { text: 'Alguns dias. Às vezes a mente continua atenta mesmo no descanso.', score: 1 },
      { text: 'Mais da metade dos dias. Sinto cansaço persistente e dificuldade constante.', score: 2 },
      { text: 'Quase todos os dias. Meu corpo e mente parecem estar em alerta contínuo.', score: 3 }
    ]
  },
  {
    id: 3,
    text: 'Com que frequência você tem sentido desânimo, desesperança ou falta de prazer nas atividades cotidianas?',
    options: [
      { text: 'Raramente ou nunca. Consigo extrair alegria e interesse do dia a dia.', score: 0 },
      { text: 'Poucos dias. Momentos isolados de oscilação desfavorável de energia.', score: 1 },
      { text: 'Vários dias. Preciso fazer muito esforço mental para iniciar tarefas simples.', score: 2 },
      { text: 'Quase todos os dias. Sinto um vazio significativo e persistente de motivação.', score: 3 }
    ]
  },
  {
    id: 4,
    text: 'Como está o padrão de qualidade do seu sono e pensamentos noturnos recentemente?',
    options: [
      { text: 'Muito bom. Durmo rápido e acordo rejuvenescido.', score: 0 },
      { text: 'Levemente alterado. Demoro um pouco para dormir devido a ruminações pontuais.', score: 1 },
      { text: 'Fragmentado. Acordo no meio da noite pensando em problemas e tarefas vencidas.', score: 2 },
      { text: 'Sério impacto. Insônia severa, mente barulhenta ou hipersonia exaustiva.', score: 3 }
    ]
  },
  {
    id: 5,
    text: 'Em relação aos seus sentimentos de autovalorização e cobrança pessoal:',
    options: [
      { text: 'Sinto-me seguro de minhas capacidades e trato-me com autocompaixão.', score: 0 },
      { text: 'Às vezes me cobro excessivamente, mas consigo equilibrar e me perdoar.', score: 1 },
      { text: 'Costumo me culpar frequentemente e focar quase unicamente em falhas.', score: 2 },
      { text: 'Sinto-me profundamente inadequado e me cobro de maneira severa e punitiva.', score: 3 }
    ]
  }
];
