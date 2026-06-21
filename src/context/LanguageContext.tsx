import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'es' | 'pt';

export interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

// Core translation table for the interface copy
export const dictionary: Record<string, Record<Language, string>> = {
  // Navigation Bar
  'Home': { en: 'Home', es: 'Inicio', pt: 'Início' },
  'Company': { en: 'Company', es: 'Empresa', pt: 'Empresa' },
  'Solutions': { en: 'Solutions', es: 'Soluciones', pt: 'Soluções' },
  'Connect': { en: 'Connect', es: 'Contacto', pt: 'Contato' },
  'Strategic Partnership & History': {
    en: 'Strategic Partnership & History',
    es: 'Alianza Estratégica e Historia',
    pt: 'Parceria Estratégica e História'
  },
  '6-Step Execution Standard': {
    en: '6-Step Execution Standard',
    es: 'Estándar de Ejecución de 6 Pasos',
    pt: 'Padrão de Execução de 6 Etapas'
  },
  'Client Success & Testimonials': {
    en: 'Client Success & Testimonials',
    es: 'Opiniones y Casos de Éxito',
    pt: 'Depoimentos de Sucesso de Clientes'
  },
  'Framing, Flooring & Decks': {
    en: 'Framing, Flooring & Decks',
    es: 'Estructuras, Pisos y Decks',
    pt: 'Estruturação, Pisos e Decks'
  },
  'Engineering & Construction Portfolio': {
    en: 'Engineering & Construction Portfolio',
    es: 'Portafolio de Obra Fina',
    pt: 'Portfólio de Engenharia e Obra'
  },
  'Tolerances, Licences & Cost Answers': {
    en: 'Tolerances, Licences & Cost Answers',
    es: 'Tolerancias, Licencias y Costos',
    pt: 'Tolerâncias, Licenças e Custos'
  },
  'Instant Strategic Formulation': {
    en: 'Instant Formulation Engine',
    es: 'Formulación de Propuesta en Vivo',
    pt: 'Formulação de Proposta em Tempo Real'
  },
  'Official Project Inquiries': {
    en: 'Official Project Inquiries',
    es: 'Consultas de Obra Directa',
    pt: 'Consultas Diretas do Projeto'
  },
  'About': { en: 'About', es: 'Nosotros', pt: 'Sobre Nós' },
  'Services': { en: 'Services', es: 'Servicios', pt: 'Serviços' },
  'Projects': { en: 'Projects', es: 'Proyectos', pt: 'Projetos' },
  'Process': { en: 'Process', es: 'Proceso', pt: 'Processo' },
  'Reviews': { en: 'Reviews', es: 'Reseñas', pt: 'Avaliações' },
  'FAQ': { en: 'FAQ', es: 'Preguntas', pt: 'Perguntas' },
  'Proposal': { en: 'Proposal', es: 'Propuesta', pt: 'Proposta' },
  'Contact': { en: 'Contact', es: 'Contacto', pt: 'Contato' },

  // Call to Actions
  'Request a Quote': { en: 'Request a Quote', es: 'Obtener Cotización', pt: 'Pedir Orçamento' },
  'Request a Proposal': { en: 'Request a Proposal', es: 'Pedir Propuesta', pt: 'Solicitar Proposta' },
  'Strategic Construction Partnership': {
    en: 'Strategic Construction Partnership',
    es: 'Alianza Estratégica de Construcción',
    pt: 'Parceria Estratégica de Construção'
  },
  'Corporate Partnership': {
    en: 'Corporate Partnership',
    es: 'Alianza Corporativa',
    pt: 'Parceria Corporativa'
  },
  'Massachusetts Licensed & Insured Contractor': {
    en: 'Massachusetts Licensed & Insured Contractor',
    es: 'Contratista con Licencia y Seguro en Massachusetts',
    pt: 'Empreiteiro Licenciado e Segurado em Massachusetts'
  },
  'Licensed & Insured in MA': {
    en: 'Licensed & Insured in MA',
    es: 'Licencia y Seguro en MA',
    pt: 'Licenciado e Segurado em MA'
  },

  // Hero Section highlights
  'Building Spaces.': {
    en: 'Building Spaces.',
    es: 'Construyendo Espacios.',
    pt: 'Construindo Espaços.'
  },
  'Creating Value.': {
    en: 'Creating Value.',
    es: 'Creando Valor.',
    pt: 'Criando Valor.'
  },
  'Premium construction, remodeling, framing, flooring, and contracting services engineered for maximum durability, visual luxury, and real estate equity.': {
    en: 'Premium construction, remodeling, framing, flooring, and contracting services engineered for maximum durability, visual luxury, and real estate equity.',
    es: 'Servicios premium de construcción, remodelación, estructuras, pisos y contratación diseñados para máxima durabilidad, lujo visual y valor inmobiliario.',
    pt: 'Serviços premium de construção, reforma, estruturas, pisos e contratação projetados para máxima durabilidade, luxo visual e valor imobiliário.'
  },
  'View Our Services': {
    en: 'View Our Services',
    es: 'Ver Nuestros Servicios',
    pt: 'Ver Nossos Serviços'
  },
  'Actively Serving Beverly, Salem, Andover, and the North Shore, MA': {
    en: 'Actively Serving Beverly, Salem, Andover, and the North Shore, MA',
    es: 'Sirviendo activamente a Beverly, Salem, Andover y la Costa Norte, MA',
    pt: 'Atendendo ativamente Beverly, Salem, Andover e a Costa Norte, MA'
  },
  'Fully Licensed & Insured': {
    en: 'Fully Licensed & Insured',
    es: 'Licencia y Seguro Completo',
    pt: 'Totalmente Licenciado e Segurado'
  },
  'Complete liability and bonding': {
    en: 'Complete liability and bonding',
    es: 'Responsabilidad y fianza completas',
    pt: 'Seguro total e responsabilidade civil'
  },
  'Premium Finish Work': {
    en: 'Premium Finish Work',
    es: 'Trabajo de Acabado Premium',
    pt: 'Trabalho de Acabamento Premium'
  },
  'Exacting standards of detail': {
    en: 'Exacting standards of detail',
    es: 'Estándares exigentes de detalle',
    pt: 'Padrões rigorosos de detalhes'
  },
  'Residential & Commercial': {
    en: 'Residential & Commercial',
    es: 'Residencial y Comercial',
    pt: 'Residencial e Comercial'
  },
  'Versatile engineering capabilities': {
    en: 'Versatile engineering capabilities',
    es: 'Capacidades de ingeniería versátiles',
    pt: 'Capacidades de engenharia versáteis'
  },
  'Primary Objectives': {
    en: 'Primary Objectives',
    es: 'Objetivos Principales',
    pt: 'Objetivos Principais'
  },
  'Excellence in Project Planning & Refined Trim Carpentry': {
    en: 'Excellence in Project Planning & Refined Trim Carpentry',
    es: 'Excelencia en Planificación y Carpintería de Acabado Fino',
    pt: 'Excelência em Planejamento e Carpintaria de Acabamento Fino'
  },
  'Pioneering Structural Excellence': {
    en: 'Pioneering Structural Excellence',
    es: 'Excelencia Estructural Innovadora',
    pt: 'Excelência Estrutural Pioneira'
  },
  'For Elite Coastal Living': {
    en: 'For Elite Coastal Living',
    es: 'Para una Vida Costera de Élite',
    pt: 'Para um Estilo de Vida Costeiro de Elite'
  },
  'Heavy Framing & Luxury Finish Carpentry': {
    en: 'Heavy Framing & Luxury Finish Carpentry',
    es: 'Estructuras Pesadas y Carpintería de Acabado de Lujo',
    pt: 'Estruturas Pesadas e Carpintaria de Acabamento de Luxo'
  },
  'Certified Structural Warranties': {
    en: 'Certified Structural Warranties',
    es: 'Garantías Estructurales Certificadas',
    pt: 'Garantias Estruturais Certificadas'
  },
  'Rigorous Code Compliance': {
    en: 'Rigorous Code Compliance',
    es: 'Cumplimiento Riguroso de Códigos',
    pt: 'Conformidade Rigorosa de Códigos'
  },
  'Active Field Operations: MA North Shore & Greater Boston': {
    en: 'Active Field Operations: MA North Shore & Greater Boston',
    es: 'Operaciones de Campo Activas: Costa Norte de MA y Gran Boston',
    pt: 'Operações de Campo Ativas: Costa Norte de MA e Grande Boston'
  },
  'Initiate Strategic RFP': {
    en: 'Initiate Strategic RFP',
    es: 'Iniciar Solicitud de Propuesta (RFP)',
    pt: 'Iniciar Solicitação de Proposta (RFP)'
  },
  'Review High-Tolerance Portfolio': {
    en: 'Review High-Tolerance Portfolio',
    es: 'Ver Portafolio de Alta Tolerancia',
    pt: 'Ver Portfólio de Alta Tolerância'
  },

  // Proposal Section / Estimator
  'Premium Investment Indicator': {
    en: 'Premium Investment Indicator',
    es: 'Indicador de Inversión Premium',
    pt: 'Indicador de Investimento Premium'
  },
  'Service Alignment': {
    en: 'Service Alignment',
    es: 'Alineación de Servicio',
    pt: 'Alinhamento do Serviço'
  },
  'Project Area Scale': {
    en: 'Project Area Scale',
    es: 'Escala del Área del Proyecto',
    pt: 'Escala de Área do Projeto'
  },
  'Estimated Project Scale': {
    en: 'Estimated Project Scale',
    es: 'Escala Estimada del Proyecto',
    pt: 'Escala Estimada do Projeto'
  },
  'Full Name *': {
    en: 'Full Name *',
    es: 'Nombre Completo *',
    pt: 'Nome Completo *'
  },
  'Phone Number *': {
    en: 'Phone Number *',
    es: 'Número de Teléfono *',
    pt: 'Número de Telefone *'
  },
  'Email Address *': {
    en: 'Email Address *',
    es: 'Correo Electrónico *',
    pt: 'Endereço de E-mail *'
  },
  'Property Site Address *': {
    en: 'Property Site Address *',
    es: 'Dirección del Terreno *',
    pt: 'Endereço do Terreno *'
  },
  'Project Classification *': {
    en: 'Project Classification *',
    es: 'Clasificación de Proyecto *',
    pt: 'Classificação do Projeto *'
  },
  'Estimated Investment Budget *': {
    en: 'Estimated Investment Budget *',
    es: 'Presupuesto de Inversión *',
    pt: 'Orçamento de Investimento *'
  },
  'Critical Project Scope Details *': {
    en: 'Critical Project Scope Details *',
    es: 'Detalles Críticos del Alcance *',
    pt: 'Detalhes Críticos do Escopo *'
  },

  // Featured Project & Blueprint
  'Featured Project Overview': {
    en: 'Featured Project Overview',
    es: 'Descripción del Proyecto Destacado',
    pt: 'Visão Geral do Projeto em Destaque'
  },
  'Elite Case Study & Showcase': {
    en: 'Elite Case Study & Showcase',
    es: 'Caso de Estudio de Alto Nivel',
    pt: 'Estudo de Caso de Alta Performance'
  },
  'Active Executive Dossier': {
    en: 'Active Executive Dossier',
    es: 'Dossier Ejecutivo Activo',
    pt: 'Dossiê Executivo Ativo'
  },
  'PREPARED FOR': {
    en: 'PREPARED FOR',
    es: 'PREPARADO PARA',
    pt: 'PREPARADO PARA'
  },
  'COMMISSION DATE': {
    en: 'COMMISSION DATE',
    es: 'FECHA DE ADJUDICACIÓN',
    pt: 'DATA DO PROJETO'
  },
  'PARTNERS IN VOL': {
    en: 'PARTNERS IN VOL',
    es: 'SOCIOS COLABORADORES',
    pt: 'PARCEIROS EXECUTIVOS'
  },
  'PROJECT SITE ADDRESS': {
    en: 'PROJECT SITE ADDRESS',
    es: 'DIRECCIÓN DEL PROYECTO',
    pt: 'ENDEREÇO DA OBRA'
  },
  'Completed Asset Photo': {
    en: 'Completed Asset Photo',
    es: 'Foto de la Obra Terminada',
    pt: 'Foto da Obra Concluída'
  },
  'Interactive Blueprint': {
    en: 'Interactive Blueprint',
    es: 'Esquema de Ingeniería Interactivo',
    pt: 'Planta de Engenharia Interativa'
  },
  'Blueprint Schematic': {
    en: 'Blueprint Schematic',
    es: 'Planos Técnicos del Proyecto',
    pt: 'Esquema Técnico / CAD'
  },
  'Show Framing': {
    en: 'Show Framing',
    es: 'Estructura (Vigamento)',
    pt: 'Mostrar Estrutura (Vigamento)'
  },
  'Show Foundations': {
    en: 'Show Foundations',
    es: 'Cimentación (Pilares)',
    pt: 'Mostrar Estaca / Fundação'
  },
  'Show Dimensions': {
    en: 'Show Dimensions',
    es: 'Cotas e Intervalos',
    pt: 'Mostrar Cotas e Medidas'
  },
  'Sheet': {
    en: 'Sheet',
    es: 'Plano N°',
    pt: 'Prancha N°'
  },
  'Scale': {
    en: 'Scale',
    es: 'Escala',
    pt: 'Escala'
  },
  'Project': {
    en: 'Project',
    es: 'Proyecto',
    pt: 'Projeto'
  },
  'Status': {
    en: 'Status',
    es: 'Estado',
    pt: 'Situação'
  },
  'MA Code Approved': {
    en: 'MA Code Approved',
    es: 'Aprobado según Código MA',
    pt: 'Aprovado pelo Código MA'
  },
  'All': {
    en: 'All Projects',
    es: 'Todos los Proyectos',
    pt: 'Todos os Projetos'
  },
  'Luxury Residential': {
    en: 'Luxury Residential',
    es: 'Residencial de Lujo',
    pt: 'Residencial de Luxo'
  },
  'Commercial Contracting': {
    en: 'Commercial Contracting',
    es: 'Contratacción Comercial',
    pt: 'Contratos Comerciais'
  },
  'Structural Engineering': {
    en: 'Structural Engineering',
    es: 'Ingeniería Estructural',
    pt: 'Engenharia Estrutural'
  },
  'Projects Completed': {
    en: 'Projects Completed',
    es: 'Proyectos Completados',
    pt: 'Projetos Concluídos'
  },
  'Years Combined Experience': {
    en: 'Years Combined Experience',
    es: 'Años de Experiencia Combinada',
    pt: 'Anos de Experiência Combinada'
  },
  'Satisfied Clients': {
    en: 'Satisfied Clients',
    es: 'Clientes Satisfechos',
    pt: 'Clientes Satisfeitos'
  },
  'Tolerance Standard': {
    en: 'Tolerance Standard',
    es: 'Margen de Tolerancia',
    pt: 'Margem de Tolerância'
  },
  'Crafted to Perfection': {
    en: 'Crafted to Perfection',
    es: 'Artesanía Ejecutada con Rigor',
    pt: 'Artesanato de Extrema Rigidez'
  },
  'Verified Premium Projects': {
    en: 'Verified Premium Projects',
    es: 'Proyectos Premium Verificados',
    pt: 'Projetos de Luxo Concluídos'
  },
  'Azek Certified Masters': {
    en: 'Azek Certified Masters',
    es: 'Garantía de Calidad Certificada',
    pt: 'Garantia de Satistação Máxima'
  },
  'Total Precision Guarantee': {
    en: 'Total Precision Guarantee',
    es: 'Garantía de Precisión Absoluta',
    pt: 'Garantia de Alinhamento Absoluto'
  },

  // Languages names
  'English': { en: 'English', es: 'Inglés', pt: 'Inglês' },
  'Spanish': { en: 'Spanish', es: 'Español', pt: 'Espanhol' },
  'Portuguese': { en: 'Portuguese', es: 'Portugués', pt: 'Português' }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('app-language');
      if (stored === 'es' || stored === 'pt') return stored;
    } catch (e) {
      // Ignored
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('app-language', lang);
    } catch (e) {
      // Ignored
    }
  };

  const t = (key: string): string => {
    if (dictionary[key] && dictionary[key][language]) {
      return dictionary[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
