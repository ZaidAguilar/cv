export const IDIOMAS = ['es', 'en', 'pt'] as const
export type Idioma = (typeof IDIOMAS)[number]

/** Año y mes en formato AAAA-MM. */
export type Mes = `${number}-${number}`

export type IdPuesto = 'eviden' | 'grupo-salinas' | 'neoris'
export type IdProyecto = 'ruta-cero' | 'avanza' | 'super-ahorro' | 'servicios-piloto' | 'responde'
export type EstadoProyecto = 'beta' | 'mvp' | 'piloto'
export type NivelIdioma = 'nativo' | 'B2' | 'B1'

/** Datos que no cambian entre idiomas: fechas, nombres propios y tecnologías. */
export interface DatosBase {
  nombre: string
  nombreCompleto: string
  contacto: {
    /** Se muestra solo si no es null. */
    correo: string | null
    github: string
    linkedin: string | null
  }
  experiencia: readonly {
    id: IdPuesto
    empresa: string
    inicio: Mes
    fin: Mes | null
    tecnologias: readonly string[]
  }[]
  educacion: readonly {
    institucion: string
    inicio: Mes
    fin: Mes
  }[]
  frameworks: readonly { grupo: string; items: readonly string[] }[]
  idiomas: readonly { codigo: Idioma; nivel: NivelIdioma }[]
  proyectos: readonly {
    id: IdProyecto
    nombre: string
    estado: EstadoProyecto
    stack: readonly string[]
  }[]
}

/** Todo el texto que se traduce. TypeScript obliga a que cada idioma tenga las mismas llaves. */
export interface Textos {
  meta: { titulo: string; descripcion: string }
  ui: {
    saltarAlContenido: string
    navegacion: string
    idioma: string
    nombresIdioma: Record<Idioma, string>
    temaClaro: string
    temaOscuro: string
    descargarPdf: string
    actual: string
    tecnologias: string
    stack: string
    contacto: string
    correo: string
    estados: Record<EstadoProyecto, string>
    niveles: Record<NivelIdioma, string>
    secciones: {
      perfil: string
      experiencia: string
      educacion: string
      habilidades: string
      frameworks: string
      idiomas: string
      proyectos: string
    }
    notaProyectos: string
    pie: string
  }
  puesto: string
  ubicacion: string
  perfil: string
  experiencia: Record<IdPuesto, { rol: string; lugar: string; modalidad: string; logros: readonly string[] }>
  educacion: readonly { titulo: string; lugar: string }[]
  habilidades: readonly string[]
  /** Nombre de cada grupo de frameworks, en el mismo orden que en los datos base. */
  gruposFrameworks: readonly string[]
  proyectos: Record<IdProyecto, { resumen: string; destacado: string }>
}
