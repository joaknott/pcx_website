
import { defineArrayMember, defineField, defineType } from 'sanity'

// Bloque reutilizable: título + descripción (+ campos extra)
const tituloDescripcion = (extra: ReturnType<typeof defineField>[] = []) =>
  defineArrayMember({
    type: 'object',
    fields: [
      defineField({ name: 'titulo', title: 'Título', type: 'string' }),
      defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 2 }),
      ...extra,
    ],
    preview: { select: { title: 'titulo', subtitle: 'descripcion' } },
  })

export const sistema = defineType({
  name: 'sistema',
  title: 'Software y sistema',
  type: 'document',
  groups: [
    { name: 'card', title: 'Card y resumen', default: true },
    { name: 'venta', title: 'Venta' },
    { name: 'tecnico', title: 'Alcance y técnico' },
    { name: 'comercial', title: 'Demo y precio' },
  ],
  fields: [
    // ---- CARD Y RESUMEN ----
    defineField({ name: 'nombre', title: 'Nombre', type: 'string', group: 'card', validation: (r) => r.required() }),
    defineField({
      name: 'slug', title: 'Slug', type: 'slug', group: 'card',
      options: { source: 'nombre', maxLength: 96 }, validation: (r) => r.required(),
    }),
    defineField({ name: 'badge', title: 'Etiqueta', type: 'string', group: 'card', description: 'Ej: PARA COMERCIOS' }),
    defineField({
      name: 'destacado', title: 'Mostrar como destacado (card grande)', type: 'boolean',
      group: 'card', initialValue: false,
    }),
    defineField({
      name: 'descripcionCorta', title: 'Descripción corta (card)', type: 'string',
      group: 'card', validation: (r) => r.required().max(160),
    }),
    defineField({
      name: 'puntosClave', title: 'Puntos clave (bullets de la card)', type: 'array',
      group: 'card', of: [{ type: 'string' }], validation: (r) => r.max(4),
    }),
    defineField({
      name: 'tags', title: 'Tags', type: 'array', group: 'card',
      of: [{ type: 'string' }], options: { layout: 'tags' },
    }),
    defineField({
      name: 'imagenes',
      title: 'Imágenes (la primera es la principal; se muestran en slider)',
      type: 'array',
      group: 'card',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
          ],
        }),
      ],
      validation: (r) => r.max(6),
    }),
    defineField({ name: 'orden', title: 'Orden (menor aparece primero)', type: 'number', group: 'card' }),

    // ---- VENTA ----
    defineField({
      name: 'tagline', title: 'Propuesta de valor (frase del hero)', type: 'string', group: 'venta',
      description: 'Ej: Ventas, stock y clientes en un mismo lugar.',
    }),
    defineField({ name: 'paraQuien', title: '¿Para quién es?', type: 'text', rows: 2, group: 'venta' }),
    defineField({
      name: 'rubros', title: 'Rubros donde encaja', type: 'array', group: 'venta',
      of: [{ type: 'string' }], options: { layout: 'tags' },
    }),
    defineField({
      name: 'problemas', title: 'El problema (¿Te pasa esto?)', type: 'array',
      group: 'venta', of: [tituloDescripcion()], validation: (r) => r.max(4),
    }),
    defineField({
      name: 'beneficios', title: 'Beneficios (qué cambia)', type: 'array',
      group: 'venta', of: [tituloDescripcion()], validation: (r) => r.max(6),
    }),
    defineField({
      name: 'funcionalidades', title: 'Funcionalidades', type: 'array',
      group: 'venta', of: [tituloDescripcion()],
    }),
    defineField({
      name: 'descripcionDetallada', title: 'Descripción detallada (opcional)', type: 'array',
      group: 'venta', of: [{ type: 'block' }],
    }),

    // ---- ALCANCE Y TÉCNICO ----
    defineField({
      name: 'etapas', title: 'Cómo se implementa (etapas)', type: 'array', group: 'tecnico',
      of: [tituloDescripcion([defineField({ name: 'duracion', title: 'Duración estimada', type: 'string' })])],
    }),
    defineField({
      name: 'incluye', title: 'Qué incluye', type: 'array', group: 'tecnico', of: [{ type: 'string' }],
    }),
    defineField({
      name: 'noIncluye', title: 'Qué no incluye', type: 'array', group: 'tecnico', of: [{ type: 'string' }],
    }),
    defineField({
      name: 'especificaciones', title: 'Especificaciones técnicas', type: 'array', group: 'tecnico',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Característica', type: 'string' }),
            defineField({ name: 'valor', title: 'Valor', type: 'string' }),
          ],
          preview: { select: { title: 'label', subtitle: 'valor' } },
        }),
      ],
      description: 'Ej: Funciona en → PC y celular · Datos → En la nube · Integraciones → WhatsApp',
    }),
    defineField({
      name: 'soporte', title: 'Soporte y capacitación', type: 'text', rows: 3, group: 'tecnico',
    }),

    // ---- DEMO Y PRECIO ----
    defineField({
      name: 'modalidad', title: 'Modalidad comercial', type: 'string', group: 'comercial',
      options: {
        list: [
          { title: 'A convenir', value: 'convenir' },
          { title: 'Pago único', value: 'unico' },
          { title: 'Abono mensual', value: 'abono' },
        ],
      },
      initialValue: 'convenir',
    }),
    defineField({
      name: 'precioDesde', title: 'Precio "desde" (opcional)', type: 'number', group: 'comercial',
    }),
    defineField({
      name: 'notaPrecio', title: 'Nota de precio', type: 'string', group: 'comercial',
      description: 'Ej: Varía según módulos y adaptación a tu actividad',
    }),
    defineField({ name: 'demoUrl', title: 'Link a demo (opcional)', type: 'url', group: 'comercial' }),
    defineField({ name: 'videoUrl', title: 'Video de presentación (opcional)', type: 'url', group: 'comercial' }),
    defineField({
      name: 'mensajeWhatsApp', title: 'Mensaje precargado de WhatsApp', type: 'string', group: 'comercial',
    }),
    defineField({
      name: 'preguntas', title: 'Preguntas frecuentes de este sistema', type: 'array', group: 'comercial',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'pregunta', title: 'Pregunta', type: 'string' }),
            defineField({ name: 'respuesta', title: 'Respuesta', type: 'text', rows: 3 }),
          ],
          preview: { select: { title: 'pregunta' } },
        }),
      ],
    }),
    defineField({
      name: 'relacionados', title: 'Sistemas relacionados', type: 'array', group: 'comercial',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'sistema' }] })],
      validation: (r) => r.max(3),
    }),
  ],
  preview: { select: { title: 'nombre', subtitle: 'badge', media: 'imagenes.0' } },
})