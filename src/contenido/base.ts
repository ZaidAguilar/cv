import type { DatosBase } from './tipos'

export const base: DatosBase = {
  nombre: 'Zaid Aguilar',
  nombreCompleto: 'Abraham Zaid Aguilar Reyes',
  contacto: {
    correo: 'azar990210@gmail.com',
    github: 'https://github.com/ZaidAguilar',
    linkedin: null,
  },
  experiencia: [
    {
      id: 'eviden',
      empresa: 'Atos / Eviden',
      inicio: '2024-10',
      fin: null,
      tecnologias: ['Java', '.NET', 'Python', 'Linux', 'macOS'],
    },
    {
      id: 'grupo-salinas',
      empresa: 'Grupo Salinas',
      inicio: '2023-09',
      fin: '2025-07',
      tecnologias: ['Java', 'Spring Boot', '.NET Core', 'Python', 'SQL Server', 'PostgreSQL', 'Oracle', 'Scrum'],
    },
    {
      id: 'neoris',
      empresa: 'Neoris',
      inicio: '2022-01',
      fin: '2023-09',
      tecnologias: ['Java', 'Spring Boot', '.NET', 'Informix'],
    },
  ],
  educacion: [{ institucion: 'Instituto Politécnico Nacional', inicio: '2017-08', fin: '2022-07' }],
  frameworks: [
    { grupo: 'Java', items: ['Spring', 'Spring Boot', 'Spring Web', 'Spring Data JPA', 'Spring Security', 'Quarkus'] },
    { grupo: 'C#', items: ['.NET Framework', 'ASP.NET Core', 'Entity Framework'] },
    { grupo: 'Python', items: ['FastAPI', 'Starlette', 'asyncio', 'Uvicorn', 'aiohttp', 'Redis async'] },
    { grupo: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Angular', 'Laravel'] },
    { grupo: 'otros', items: ['Sonar', 'Checkmarx', 'RabbitMQ', 'Kafka', 'Docker', 'GitHub Actions'] },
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
