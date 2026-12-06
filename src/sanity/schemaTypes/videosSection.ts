import { defineField, defineType } from 'sanity'

export const videosSectionType = defineType({
  name: 'videosSection',
  title: 'Sección de Videos',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Texto pequeño superior',
      type: 'string',
      initialValue: '01 — Videos',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heading',
      title: 'Título',
      type: 'string',
      initialValue: 'Mirá mis videos',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Sección de Videos',
      }
    },
  },
})
