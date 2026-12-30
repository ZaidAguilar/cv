import type { DatosBase } from './tipos'

export const base: DatosBase = {
  nombre: 'Zaid Aguilar',
  nombreCompleto: 'Abraham Zaid Aguilar Reyes',
  contacto: {
    correo: 'azar990210@gmail.com',
    github: 'https://github.com/ZaidAguilar',
    linkedin: 'https://www.linkedin.com/in/zaid-aguilar-reyes10',
  },
  experiencia: [
    {
      id: 'ine',
      empresa: 'INE (Instituto Nacional Electoral)',
      inicio: '2026-04',
      fin: null,
      tecnologias: ['Java', 'Quarkus', 'PostgreSQL', 'Angular', 'Docker', 'JBoss'],
    },
    {
      id: 'salesforce',
      empresa: 'Salesforce',
      inicio: '2026-07',
      fin: null,
      tecnologias: ['Sales Cloud', 'Agentforce'],
    },
    {
      id: 'schneider',
      empresa: 'Schneider',
      inicio: '2026-02',
      fin: '2026-07',
      tecnologias: ['Azure', 'Kubernetes', 'MongoDB'],
    },
    {
      id: 'eviden',
      empresa: 'Atos / Eviden',
      inicio: '2024-10',
      fin: '2026-02',
      tecnologias: ['Java', '.NET', 'Python', 'Linux', 'macOS'],
    },
    {
      id: 'concepto-movil',
      empresa: 'Concepto Móvil',
      inicio: '2025-08',
      fin: '2025-12',
      tecnologias: ['Java', 'WhatsApp Business API'],
    },
    {
      id: 'grupo-salinas',
      empresa: 'Grupo Salinas',
      inicio: '2023-09',
      fin: '2025-07',
      tecnologias: ['Java', 'Spring Boot', 'AWS Lambda', '.NET Core', 'Python', 'SQL Server', 'PostgreSQL', 'Oracle'],
    },
    {
      id: 'neoris',
      empresa: 'Neoris',
      inicio: '2022-01',
      fin: '2023-09',
      tecnologias: ['Java', 'MVC', '.NET', 'Informix', 'PostgreSQL'],
    },
  ],
  educacion: [{ institucion: 'Instituto Politécnico Nacional (IPN)', inicio: 2017, fin: 2022 }],
  certificaciones: [
    { nombre: 'Salesforce Certified Sales Cloud Consultant', fecha: '2026-11' },
    { nombre: 'Salesforce Certified Agentforce Specialist', fecha: '2026-10' },
    { nombre: 'Salesforce Certified Platform Administrator II', fecha: '2026-09' },
    { nombre: 'Salesforce Certified Platform App Builder', fecha: '2026-08' },
    { nombre: 'Salesforce Certified Platform Administrator', fecha: '2026-08' },
  ],
  idiomas: [
    { codigo: 'es', nivel: 'nativo' },
    { codigo: 'en', nivel: 'B2' },
    { codigo: 'pt', nivel: 'B1' },
  ],
  proyectos: [
    {
      id: 'ruta-cero',
      nombre: 'Ruta Cero',
      estado: 'beta',
      stack: ['Java 21', 'Quarkus', 'React', 'TypeScript', 'Vite', 'Tailwind', 'PWA', 'IndexedDB', 'JUnit', 'jqwik'],
    },
    {
      id: 'avanza',
      nombre: 'Avanza',
      estado: 'mvp',
      stack: ['Java 21', 'Quarkus', 'PostgreSQL', 'Flyway', 'GitHub App', 'React', 'TypeScript', 'Tailwind', 'Tauri'],
    },
    {
      id: 'super-ahorro',
      nombre: 'Super Ahorro',
      estado: 'beta',
      stack: ['Java 21', 'Quarkus', 'PostgreSQL', 'pg_trgm', 'Flyway', 'React Native', 'Expo', 'TypeScript', 'Docker'],
    },
    {
      id: 'responde',
      nombre: 'Responde',
      estado: 'mvp',
      stack: ['Java 21', 'Quarkus', 'PostgreSQL', 'Row-Level Security', 'AES-GCM', 'React', 'TypeScript', 'Cloudflare Pages'],
    },
    {
      id: 'servicios-piloto',
      nombre: 'Servicios Piloto',
      estado: 'piloto',
      stack: ['Google Apps Script', 'Google Sheets', 'Java 21', 'Quarkus', 'PostgreSQL', 'Flutter'],
    },
  ],
}
