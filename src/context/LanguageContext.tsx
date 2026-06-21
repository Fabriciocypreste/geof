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
  'Portuguese': { en: 'Portuguese', es: 'Portugués', pt: 'Português' },

  // Stats labels
  'Years Experience': {
    en: 'Years Experience',
    es: 'Años de Experiencia',
    pt: 'Anos de Experiência'
  },
  'Insured & Licensed': {
    en: 'Insured & Licensed',
    es: 'Seguro y Licencia en MA',
    pt: 'Licenciado e Segurado'
  },
  'Precision Guarantee': {
    en: 'Precision Guarantee',
    es: 'Garantía de Precisión',
    pt: 'Garantia de Precisão'
  },

  'Founder & Director of Operations, G-Giant': {
    en: 'Founder & Director of Operations, G-Giant',
    es: 'Fundador y Director de Operaciones, G-Giant',
    pt: 'Fundador & Diretor de Operações, G-Giant'
  },
  'Lead Director': {
    en: 'Lead Director',
    es: 'Director Líder',
    pt: 'Diretor Líder'
  },
  'Active Field Superintendent': {
    en: 'Active Field Superintendent',
    es: 'Superintendente Activo de Campo',
    pt: 'Superintendente Ativo de Campo'
  },

  // About and Spotlight section translations
  'Built on Quality': {
    en: 'Built on Quality',
    es: 'Construido con Calidad',
    pt: 'Construído com Qualidade'
  },
  'Highest standard timber, fasteners, framing, and masonry compounds.': {
    en: 'Highest standard timber, fasteners, framing, and masonry compounds.',
    es: 'Madera, sujetadores, estructuras y compuestos de mampostería del más alto nivel.',
    pt: 'Madeiras, fixadores, estruturas e compostos de alvenaria do mais alto padrão.'
  },
  'Finished with Pride': {
    en: 'Finished with Pride',
    es: 'Terminado con Orgullo',
    pt: 'Acabado com Orgulho'
  },
  'Premium trim integration, clean bevels, flawless wood sands, and protective coatings.': {
    en: 'Premium trim integration, clean bevels, flawless wood sands, and protective coatings.',
    es: 'Integración de molduras premium, biseles limpios, lijado de madera impecable y revestimientos de protección.',
    pt: 'Integração de molduras premium, chanfros limpos, lixamento de madeira impecável e revestimentos protetores.'
  },
  'General liability policies, comprehensive workman’s compensation, and bonds.': {
    en: 'General liability policies, comprehensive workman’s compensation, and bonds.',
    es: 'Pólizas de responsabilidad general, compensación laboral integral y fianzas.',
    pt: 'Apólices de responsabilidade civil geral, seguro de acidentes de trabalho abrangente e fianças.'
  },
  'Clear Communication': {
    en: 'Clear Communication',
    es: 'Comunicación Clara',
    pt: 'Comunicação Clara'
  },
  'Active planning schedules, milestone updates, and immediate contact channels.': {
    en: 'Active planning schedules, milestone updates, and immediate contact channels.',
    es: 'Cronogramas de planificación activos, actualizaciones de hitos e informes continuos.',
    pt: 'Cronogramas ativos de planejamento, updates de marcos e canais imediatos de contato.'
  },
  'Reliable Project Execution': {
    en: 'Reliable Project Execution',
    es: 'Ejecución Confiable del Proyecto',
    pt: 'Execução Confiável de Projetos'
  },
  'Prompt daily work presence, professional crew supervisors, and zero waste.': {
    en: 'Prompt daily work presence, professional crew supervisors, and zero waste.',
    es: 'Presencia diaria puntual, supervisores de cuadrilla profesionales y cero desperdicios.',
    pt: 'Presença diária pontual, supervisores profissionais de equipe e desperdício zero.'
  },
  'Sophisticated structures, custom patios, decks, flooring, trim packages, and retail interiors.': {
    en: 'Sophisticated structures, custom patios, decks, flooring, trim packages, and retail interiors.',
    es: 'Estructuras sofisticadas, patios personalizados, terrazas, pisos, paquetes de molduras e interiores comerciales.',
    pt: 'Estruturas sofisticadas, pátios sob medida, decks, pisos, acabamentos e interiores comerciais.'
  },
  'A Partnership Built on Trust.': {
    en: 'A Partnership Built on Trust.',
    es: 'Una Alianza Construida sobre la Confianza.',
    pt: 'Uma Parceria Construída sobre a Confiança.'
  },
  'Finished with Pride.': {
    en: 'Finished with Pride.',
    es: 'Terminada con Orgullo.',
    pt: 'Acabada com Orgulho.'
  },
  'Our partnership brings together G-Giant Construction Inc. and Arqevon Builders Contracting. We combine extensive field engineering, structured regulatory compliance management, and hands-on finishing mastery to serve residential and commercial property owners. Every stage—from heavy foundation loads, framing setups, custom cedar decks, to elegant trim wainscoting—is scheduled and executed with professional precision.': {
    en: 'Our partnership brings together G-Giant Construction Inc. and Arqevon Builders Contracting. We combine extensive field engineering, structured regulatory compliance management, and hands-on finishing mastery to serve residential and commercial property owners. Every stage—from heavy foundation loads, framing setups, custom cedar decks, to elegant trim wainscoting—is scheduled and executed with professional precision.',
    es: 'Nuestra alianza une a G-Giant Construction Inc. y Arqevon Builders Contracting. Combinamos una amplia ingeniería de campo, gestión estructurada del cumplimiento normativo y maestría práctica en acabados para servir a propietarios residenciales y comerciales. Cada etapa —desde las cargas de cimentación, estructuras, terrazas de cedro a medida, hasta elegantes revestimientos de madera— se programa y ejecuta con precisión profesional.',
    pt: 'Nossa parceria une a G-Giant Construction Inc. e a Arqevon Builders Contracting. Combinamos ampla engenharia de campo, gestão estruturada de conformidade regulatória e maestria em acabamentos manuais para atender proprietários residenciais e comerciais. Cada etapa —desde cargas pesadas de fundação, instalação de estruturas, decks personalizados de cedro até elegantes acabamentos de lambris— é planejada e executada com precisão profissional.'
  },
  'OFFICIAL REGISTRATION FOR STATE OF MASSACHUSETTS': {
    en: 'OFFICIAL REGISTRATION FOR STATE OF MASSACHUSETTS',
    es: 'REGISTRO OFICIAL PARA EL ESTADO DE MASSACHUSETTS',
    pt: 'REGISTRO OFICIAL PARA O ESTADO DE MASSACHUSETTS'
  },
  'Certificate of Insurance & Contracting Qualification': {
    en: 'Certificate of Insurance & Contracting Qualification',
    es: 'Certificado de Seguro y Calificación de Contratista',
    pt: 'Certificado de Seguro & Qualificação de Empreiteiro'
  },
  'REGISTRATION LICENSES': {
    en: 'REGISTRATION LICENSES',
    es: 'LICENCIAS DE REGISTRO',
    pt: 'LICENÇAS DE REGISTRO'
  },
  'CS-113295 (Construction Supervisor)': {
    en: 'CS-113295 (Construction Supervisor)',
    es: 'CS-113295 (Supervisor de Construcción)',
    pt: 'CS-113295 (Supervisor de Construção)'
  },
  'HIC 204918 (Home Improvement Contractor)': {
    en: 'HIC 204918 (Home Improvement Contractor)',
    es: 'HIC 204918 (Contratista de Mejoras del Hogar)',
    pt: 'HIC 204918 (Contratante de Melhorias Residenciais)'
  },
  'INSURANCE COVERAGES': {
    en: 'INSURANCE COVERAGES',
    es: 'COBERTURAS DE SEGURO',
    pt: 'COBERTURAS DE SEGURO'
  },
  '● General Liability: $2,000,000 Aggregate': {
    en: '● General Liability: $2,000,000 Aggregate',
    es: '● Responsabilidad General: $2,000,000 Agregado',
    pt: '● Responsabilidade Civil Geral: $2.000.000 Agregado'
  },
  '● Workman’s Comp & Property Damage Bonded': {
    en: '● Workman’s Comp & Property Damage Bonded',
    es: '● Seguro de Accidentes de Trabajo y Daños a la Propiedad de Fianza',
    pt: '● Seguro contra Acidentes de Trabalho & Danos à Propriedade Fiados'
  },
  'PRIMARY SERVICE AREA': {
    en: 'PRIMARY SERVICE AREA',
    es: 'ÁREA DE SERVICIO PRINCIPAL',
    pt: 'ÁREA DE SERVIÇO PRINCIPAL'
  },
  'Massachusetts North Shore, Beverly, Salem, Marblehead, Andover, Greater Boston Metro Zone.': {
    en: 'Massachusetts North Shore, Beverly, Salem, Marblehead, Andover, Greater Boston Metro Zone.',
    es: 'Massachusetts North Shore, Beverly, Salem, Marblehead, Andover, Zona Metropolitana de Greater Boston.',
    pt: 'Massachusetts North Shore, Beverly, Salem, Marblehead, Andover, Zona Metropolitana de Greater Boston.'
  },
  'REGID: G-GIANT_LEAD_FIELD': {
    en: 'REGID: G-GIANT_LEAD_FIELD',
    es: 'IDREG: G-GIANT_LIDER_CAMPO',
    pt: 'REGID: G-GIANT_LIDER_CAMPO'
  },
  'AUDIT KEY: GA-BUILD-VERIFIED': {
    en: 'AUDIT KEY: GA-BUILD-VERIFIED',
    es: 'CLAVE DE AUDITORÍA: GA-BUILD-VERIFIED',
    pt: 'CHAVE DE AUDITORIA: GA-BUILD-VERIFIED'
  },
  'ISSUE DATE: ACTIVE CONTINUUM': {
    en: 'ISSUE DATE: ACTIVE CONTINUUM',
    es: 'FECHA DE EMISIÓN: CONTINUO ACTIVO',
    pt: 'DATA DE EMISSÃO: CONTÍNUO ATIVO'
  },
  'VERIFIED CO.': {
    en: 'VERIFIED CO.',
    es: 'CÍA. VERIFICADA',
    pt: 'CIA. VERIFICADA'
  },
  'Geoffeson Luiz Passos - Founder & Lead Superintendent, G-Giant': {
    en: 'Geoffeson Luiz Passos - Founder & Lead Superintendent, G-Giant',
    es: 'Geoffeson Luiz Passos - Fundador y Superintendente Líder, G-Giant',
    pt: 'Geoffeson Luiz Passos - Fundador & Superintendente Líder, G-Giant'
  },

  'Connect & Follow': {
    en: 'Connect & Follow',
    es: 'Conectar y Seguir',
    pt: 'Conectar & Seguir'
  },

  // Testimonials section translations
  'Corporate Integrity & Social Proof': {
    en: 'Corporate Integrity & Social Proof',
    es: 'Integridad Corporativa y Prueba Social',
    pt: 'Integridade Corporativa & Prova Social'
  },
  'Certified Client Testimonials': {
    en: 'Certified Client Testimonials',
    es: 'Testimonios de Clientes Certificados',
    pt: 'Depoimentos Certificados de Clientes'
  },
  'Read direct reports and letters of appreciation from high-spec residential estate owners and commercial property developers. Our dedication to premium construction and strict budget alignment is detailed below.': {
    en: 'Read direct reports and letters of appreciation from high-spec residential estate owners and commercial property developers. Our dedication to premium construction and strict budget alignment is detailed below.',
    es: 'Lea testimonios reales y cartas de recomendación de propietarios de fincas residenciales de alto nivel y desarrolladores comerciales. Nuestra dedicación a la construcción de calidad y el cumplimiento de presupuestos se detalla abajo.',
    pt: 'Leia depoimentos e cartas de recomendação de proprietários de mansões de alto padrão e incorporadores comerciais. Nossa dedicação à construção premium e conformidade orçamentária rígida é detalhada abaixo.'
  },
  'VERIFIED SOCIAL REPORT // T5_REF': {
    en: 'VERIFIED SOCIAL REPORT // T5_REF',
    es: 'REPORTE SOCIAL VERIFICADO // REF_T5',
    pt: 'RELATÓRIO SOCIAL VERIFICADO // REF_T5'
  },
  'TRANSPARENT FIDELITY SCORE: 100%': {
    en: 'TRANSPARENT FIDELITY SCORE: 100%',
    es: 'ÍNDICE DE FIDELIDAD TRANSPARENTE: 100%',
    pt: 'ÍNDICE DE FIDELIDADE TRANSPARENTE: 100%'
  },
  'PROJECT COMMISSION': {
    en: 'PROJECT COMMISSION',
    es: 'PROYECTO CONTRATADO',
    pt: 'PROJETO CONTRATADO'
  },
  'ACTIVE MONITOR DESK: INTERACTIVE_SLIDE_v1.0': {
    en: 'ACTIVE MONITOR DESK: INTERACTIVE_SLIDE_v1.0',
    es: 'MONITOR DE EJECUCIÓN: DIAPOSITIVA_INTERACTIVA_v1.0',
    pt: 'MONITOR DE EXECUÇÃO: SLIDE_INTERATIVO_v1.0'
  },
  'High-Spec Quality Guarantee': {
    en: 'High-Spec Quality Guarantee',
    es: 'Garantía de Calidad de Alta Especificidad',
    pt: 'Garantia de Qualidade de Alta Especificação'
  },
  'Budget Compliance': {
    en: 'Budget Compliance',
    es: 'Cumplimiento del Presupuesto',
    pt: 'Conformidade Orçamentária'
  },
  'North Shore Decks Built': {
    en: 'North Shore Decks Built',
    es: 'Decks Construidos en North Shore',
    pt: 'Decks Construídos no North Shore'
  },
  'Construction Incidents': {
    en: 'Construction Incidents',
    es: 'Incidentes de Construcción',
    pt: 'Incidentes de Construção'
  },
  'Years Combined Lead Ex': {
    en: 'Years Combined Lead Ex',
    es: 'Años de Experiencia Liderando',
    pt: 'Anos de Experiência dos Líderes'
  },

  // Testimonial 1 - James Elliott
  'The 71 Conant St custom deck and outdoor expansion exceeded all my standards of luxury. G-Giant & Arqevon managed the timeline with precision, coordinating the structural steel supports and Azek composite materials cleanly. Absolute masterwork.': {
    en: 'The 71 Conant St custom deck and outdoor expansion exceeded all my standards of luxury. G-Giant & Arqevon managed the timeline with precision, coordinating the structural steel supports and Azek composite materials cleanly. Absolute masterwork.',
    es: 'La terraza a medida y la expansión exterior en 71 Conant St superaron todos mis estándares de lujo. G-Giant & Arqevon gestionaron el cronograma con precisión, coordinando a la perfección los soportes de acero estructural y los materiales de compuesto Azek. Obra maestra absoluta.',
    pt: 'O deck customizado e a expansão externa na 71 Conant St superaram todos os meus padrões de luxo. A G-Giant & Arqevon gerenciaram o cronograma com precisão, coordenando perfeitamente os suportes de aço estrutural e os materiais de composto Azek. Obra de mestre absoluta.'
  },
  'Private Estate Owner': {
    en: 'Private Estate Owner',
    es: 'Propietario de Finca Privada',
    pt: 'Proprietário de Mansão Privada'
  },
  'Multi-Tier Azek Composite Deck': {
    en: 'Multi-Tier Azek Composite Deck',
    es: 'Deck de Compuesto Azek Multi-Nivel',
    pt: 'Deck Composto Azek de Múltiplos Níveis'
  },

  // Testimonial 2 - Eleanor Vance
  'We contracted this partnership for custom White Oak chevron flooring throughout the halls of our Andover project. Their millwork accuracy and dust-free sanding system was flawless. Highly structured communication was a breath of fresh air.': {
    en: 'We contracted this partnership for custom White Oak chevron flooring throughout the halls of our Andover project. Their millwork accuracy and dust-free sanding system was flawless. Highly structured communication was a breath of fresh air.',
    es: 'Contratamos esta alianza para la instalación de piso chevron a medida de Roble Blanco en todos los pasillos de nuestro desarrollo en Andover. La precisión de su carpintería fina y el sistema de lijado libre de polvo fueron impecables. La comunicación altamente estructurada fue un verdadero alivio.',
    pt: 'Contratamos esta parceria para a instalação de piso chevron personalizado de Carvalho Branco em todos os corredores do nosso projeto em Andover. A precisão do trabalho de acabamento e o sistema de lixamento sem poeira foram impecáveis. A comunicação altamente estruturada foi um grande diferencial.'
  },
  'Real Estate Developer': {
    en: 'Real Estate Developer',
    es: 'Desarrollador Inmobiliario',
    pt: 'Incorporadora Imobiliária'
  },
  'Bespoke Chevron Flooring': {
    en: 'Bespoke Chevron Flooring',
    es: 'Piso Chevron a Medida',
    pt: 'Piso Chevron Sob Medida'
  },

  // Testimonial 3 - Marcus Henderson
  'Our Marblehead kitchen transformation required removing two load-bearing walls and installing custom walnut cabinetry. This partnership calculated the structural spans perfectly and gave us a spectacular open-plan gourmet kitchen.': {
    en: 'Our Marblehead kitchen transformation required removing two load-bearing walls and installing custom walnut cabinetry. This partnership calculated the structural spans perfectly and gave us a spectacular open-plan gourmet kitchen.',
    es: 'La transformación de nuestra cocina en Marblehead requirió retirar dos muros de carga e instalar gabinetes de nogal a medida. Esta alianza calculó los vanos estructurales a la perfección y nos brindó una cocina gourmet espetacular de concepto abierto.',
    pt: 'A transformação de nossa cozinha em Marblehead exigiu a remoção de duas paredes de sustentação e a instalação de armários de nogueira sob medida. Esta parceria calculou os vãos estruturais perfeitamente e nos entregou uma cozinha gourmet espetacular em conceito aberto.'
  },
  'Residential Property Owner': {
    en: 'Residential Property Owner',
    es: 'Propietario Residencial',
    pt: 'Proprietário Residencial'
  },
  'High-End Kitchen Remodel': {
    en: 'High-End Kitchen Remodel',
    es: 'Remodelación de Cocina de Gama Alta',
    pt: 'Reforma de Cozinha de Alto Padrão'
  },

  // Testimonial 4 - Patricia Miller
  'Working near the salt spray of Gloucester requires true weatherproofing expertise. The fiber-cement HardiePlank wrapping has held up perfectly. Precision flashing was installed without a single visual interruption. Truly premium work.': {
    en: 'Working near the salt spray of Gloucester requires true weatherproofing expertise. The fiber-cement HardiePlank wrapping has held up perfectly. Precision flashing was installed without a single visual interruption. Truly premium work.',
    es: 'Trabajar cerca del viento salino de Gloucester requiere verdadera experiencia en impermeabilización. El revestimento de fibrocemento HardiePlank ha resistido a la perfección. La hojalatería e impermeabilización de precisión se instaló sin una sola interrupción visual. Trabajo verdaderamente premium.',
    pt: 'Trabalhar perto da névoa salina de Gloucester exige expertise real em impermeabilização. O revestimento de fibrocimento HardiePlank tem resistido perfeitamente. O rufo de precisão foi instalado sem nenhuma interrupção visual. Trabalho verdadeiramente premium.'
  },
  'Coastal Estate Resident': {
    en: 'Coastal Estate Resident',
    es: 'Residente de Finca Costera',
    pt: 'Residente de Mansão Costeira'
  },
  'Structural Coastal Retrofit': {
    en: 'Structural Coastal Retrofit',
    es: 'Modernización Estructural Costera',
    pt: 'Retrofit Estrutural Costeiro'
  },

  // Testimonial 5 - Robert Grayson
  'From permitting support through structural framing adjustments, they proved to be a fully qualified commercial contractor. They honored our tight schedules and kept budget deviations at exactly zero percent.': {
    en: 'From permitting support through structural framing adjustments, they proved to be a fully qualified commercial contractor. They honored our tight schedules and kept budget deviations at exactly zero percent.',
    es: 'Desde el soporte en la obtención de permisos hasta los ajustes del marco estructural, demostraron ser contratistas comerciales completamente calificados. Respetaron nuestros cronogramas ajustados y mantuvieron las desviaciones de presupuesto en exactamente cero por ciento.',
    pt: 'Desde o suporte na obtenção de licenças até os ajustes na estrutura de madeira, eles provaram ser empreiteiros comerciais totalmente qualificados. Eles honraram nossos cronogramas rigorosos e mantiveram os desvios orçamentários em exatamente zero por cento.'
  },
  'Managing Partner, Grayson & Co': {
    en: 'Managing Partner, Grayson & Co',
    es: 'Socio Gerente, Grayson & Co',
    pt: 'Sócio-Gerente, Grayson & Co'
  },
  'Historic Salem Timber Framing': {
    en: 'Historic Salem Timber Framing',
    es: 'Estructura de Madera en Salem Histórico',
    pt: 'Estruturação de Madeira em Salem Histórica'
  }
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
