/**
 * Ajustes del sitio. Lo que cambia al publicar vive aquí.
 */
export const sitio = {
  /** Dirección pública final, con / al final. Se usa en canonical, hreflang y Open Graph. */
  urlPublica: 'https://zaidaguilar.github.io/cv/',
  /**
   * false: los buscadores no lo indexan (noindex) y solo lo ve quien tenga el link.
   * true: aparece en buscadores y se genera sitemap.xml.
   */
  indexable: false,
} as const
