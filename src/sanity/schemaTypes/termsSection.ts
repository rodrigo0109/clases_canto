import { defineField, defineType } from 'sanity'

export const termsSectionType = defineType({
  name: 'termsSection',
  title: 'Términos y Condiciones',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Título de la sección',
      type: 'string',
      initialValue: 'Términos y condiciones',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'terms',
      title: 'Términos',
      description: 'Cada ítem se muestra como una tarjeta en la sección "Clases".',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'term',
          fields: [
            defineField({
              name: 'title',
              title: 'Título',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'paragraphs',
              title: 'Párrafos',
              type: 'array',
              of: [{ type: 'text', rows: 3 }],
              validation: (Rule) => Rule.required().min(1),
            }),
            defineField({
              name: 'fullWidth',
              title: 'Ocupar todo el ancho',
              description: 'Activalo para que esta tarjeta ocupe toda la fila (útil para textos más largos).',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: 'title', paragraphs: 'paragraphs' },
            prepare({ title, paragraphs }) {
              return {
                title,
                subtitle: paragraphs?.[0]?.slice(0, 60),
              }
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Términos y Condiciones',
      }
    },
  },
})
