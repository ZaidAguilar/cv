export const IDIOMAS = ['es', 'en', 'pt'] as const
export type Idioma = (typeof IDIOMAS)[number]

/** Año y mes en formato AAAA-MM. */
export type Mes = `${number}-${number}`

export type IdPuesto = 'ine' | 'salesforce' | 'schneider' | 'eviden' | 'concepto-movil' | 'grupo-salinas' | 'neoris'
export type IdProyecto = 'ruta-cero' | 'avanza' | 'super-ahorro' | 'servicios-piloto' | 'responde'
export type EstadoProyecto = 'beta' | 'mvp' | 'piloto'
export type NivelIdioma = 'nativo' | 'B2' | 'B1'

/** Datos que no cambian entre idiomas: fechas, nombres propios y tecnologías. */
export interface DatosBase {
  nombre: string
  nombreCompleto: string
  contacto: {
    /** Cada dato se muestra solo si no es null. */
    correo: string | null
    github: string
    linkedin: string | null
  }
  /** En el orden en que se muestran: primero los actuales, luego por fecha de salida. */
  experiencia: readonly {
    id: IdPuesto
    empresa: string
    inicio: Mes
    fin: Mes | null
    tecnologias: readonly string[]
  }[]
  educacion: readonly { institucion: string; inicio: number; fin: number }[]
  certificaciones: readonly { nombre: string; fecha: Mes }[]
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
      certificaciones: string
      idiomas: string
      proyectos: string
    }
    trailhead: string
    notaProyectos: string
    destacados: string
    accesibilidad: {
      boton: string
      tamanoTexto: string
      tamanos: { normal: string; grande: string; 'muy-grande': string }
      altoContraste: string
    }
    cierre: { titulo: string; texto: string }
    pie: string
  }
  /** Rol en pocas palabras; va grande bajo el nombre. */
  puesto: string
  /** Tecnologías principales, en una línea. */
  enfoque: string
  /** Credencial que distingue el perfil; se muestra como insignia. */
  credencial: string
  /** Tres o cuatro cifras para leer en segundos (Ley de Miller: pocas y en bloques). */
  destacados: readonly { valor: string; etiqueta: string }[]
  ubicacion: string
  perfil: string
  experiencia: Record<
    IdPuesto,
    {
      rol: string
      lugar: string
      /** Modalidad o área, si aplica: "Honorarios", "Área de biometría (Lebentech)". */
      detalle: string | null
      logros: readonly string[]
    }
  >
  educacion: readonly { titulo: string; lugar: string }[]
  habilidades: readonly { grupo: string; items: readonly string[] }[]
  proyectos: Record<IdProyecto, { resumen: string; destacado: string }>
}
