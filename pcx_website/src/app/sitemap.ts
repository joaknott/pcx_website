import type { MetadataRoute } from 'next'

const base = 'https://www.pcxcomputacion.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ['', '/reparacion', '/nosotros'] // solo las que ya existen online

  return rutas.map((ruta) => ({
    url: `${base}${ruta}`,
  }))
}