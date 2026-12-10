import { defineField, defineType } from 'sanity'

export const configuracionSitio = defineType({
  name: 'configuracionSitio',
  title: 'Configuración del sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp (solo números, con código de país)',
      type: 'string',
      description: 'Ej: 5491112345678',
      validation: (r) => r.required().regex(/^\d{10,15}$/, { name: 'solo números' }),
    }),
    defineField({ name: 'direccion', title: 'Dirección', type: 'string' }),
    defineField({ name: 'horarios', title: 'Horarios', type: 'text', rows: 3 }),
    defineField({ name: 'instagram', title: 'Instagram (URL)', type: 'url' }),
    defineField({ name: 'facebook', title: 'Facebook (URL)', type: 'url' }),
    defineField({ name: 'heroTitulo', title: 'Título del hero', type: 'string' }),
    defineField({ name: 'heroSubtitulo', title: 'Subtítulo del hero', type: 'text', rows: 2 }),
    defineField({
      name: 'heroImagen',
      title: 'Hero: imagen',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroVideo',
      title: 'Hero: video (opcional)',
      type: 'file',
      options: { accept: 'video/mp4,video/webm' },
    }),

    defineField({
      name: 'seccionSistemas',
      title: 'Sección Software y sistemas',
      type: 'object',
      fields: [
        defineField({ name: 'heroEtiqueta', title: 'Etiqueta del hero', type: 'string', description: 'Ej: SOFTWARE PARA NEGOCIOS' }),
        defineField({ name: 'heroTitulo', title: 'Título', type: 'text', rows: 2 }),
        defineField({ name: 'heroBajada', title: 'Bajada', type: 'text', rows: 2 }),
        defineField({
          name: 'heroNotas',
          title: 'Notas bajo el hero',
          type: 'array',
          of: [{ type: 'string' }],
          validation: (r) => r.max(3),
        }),
        defineField({
          name: 'pasos',
          title: 'De la idea a la puesta en marcha',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'titulo', title: 'Título', type: 'string' }),
                defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 2 }),
              ],
              preview: { select: { title: 'titulo', subtitle: 'descripcion' } },
            },
          ],
          validation: (r) => r.max(4),
        }),
        defineField({
          name: 'preguntasGenerales',
          title: 'Antes de elegir un sistema (FAQs)',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'pregunta', title: 'Pregunta', type: 'string' }),
                defineField({ name: 'respuesta', title: 'Respuesta', type: 'text', rows: 3 }),
              ],
              preview: { select: { title: 'pregunta' } },
            },
          ],
        }),
        defineField({ name: 'ctaTitulo', title: 'CTA: título', type: 'string' }),
        defineField({ name: 'ctaBajada', title: 'CTA: bajada', type: 'string' }),
        defineField({ name: 'ctaBoton', title: 'CTA: texto del botón', type: 'string' }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Configuración del sitio' }) },
})