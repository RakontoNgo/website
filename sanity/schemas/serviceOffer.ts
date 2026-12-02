import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'serviceOffer',
  title: 'Services & Expertise',
  type: 'document',
  fields: [
    defineField({ name: 'titleFr', title: 'Titre français', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'titleEn', title: 'English title', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'descriptionFr', title: 'Description française', type: 'text', rows: 4, validation: (Rule) => Rule.required() }),
    defineField({ name: 'descriptionEn', title: 'English description', type: 'text', rows: 4, validation: (Rule) => Rule.required() }),
    defineField({
      name: 'image',
      title: 'Photographie',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Texte alternatif', type: 'string' })],
    }),
    defineField({ name: 'orderPlace', title: 'Ordre d’affichage', type: 'number' }),
  ],
  preview: { select: { title: 'titleFr', media: 'image' } },
});
