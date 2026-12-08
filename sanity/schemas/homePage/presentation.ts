import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'presentation',
  type: 'object',
  title: 'Presentation',
  fields: [
    defineField({ name: 'eyebrowEn', title: 'Section label EN', type: 'string' }),
    defineField({ name: 'eyebrowFr', title: 'Section label FR', type: 'string' }),
    defineField({ name: 'headlineEn', title: 'What we do — Main headline EN', description: 'Edit the large headline above the three activities. Use a new line for each displayed line.', type: 'text', rows: 3 }),
    defineField({ name: 'headlineFr', title: 'What we do — Main headline FR', description: 'Modifier le grand titre au-dessus des trois activités. Un retour à la ligne par ligne affichée.', type: 'text', rows: 3 }),
    defineField({
      name: 'textEn',
      title: 'Rakonto description EN',
      type: 'text',
      validation: (Rule) =>
        Rule.required()
          .max(600)
          .error('A text of max. 600 characters is required'),
    }),
    defineField({
      name: 'textFr',
      title: 'Rakonto description FR',
      type: 'text',
      validation: (Rule) =>
        Rule.required()
          .max(600)
          .error('A text of max. 600 characters is required'),
    }),
    defineField({
      name: 'contentType',
      title: 'ContentType',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'nameFr',
              title: 'NameFr',
              type: 'string',
            }),
            defineField({
              name: 'nameEn',
              title: 'NameEn',
              type: 'string',
            }),
            defineField({
              name: 'descriptionFr',
              title: 'DescriptionFr',
              type: 'text',
            }),
            defineField({
              name: 'descriptionEn',
              title: 'DescriptionEn',
              type: 'text',
            }),
            defineField({
              name: 'keywordsEn',
              title: 'Floating keywords EN',
              description: 'Words or short phrases floating around the photograph (up to six).',
              type: 'array',
              of: [{ type: 'string' }],
              validation: (Rule) => Rule.max(6),
            }),
            defineField({
              name: 'keywordsFr',
              title: 'Mots-clés flottants FR',
              description: 'Mots ou expressions courtes autour de la photographie (six maximum).',
              type: 'array',
              of: [{ type: 'string' }],
              validation: (Rule) => Rule.max(6),
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              fields: [
                defineField({
                  name: 'alt',
                  type: 'string',
                  title: 'Alternative text',
                }),
              ],
            }),
            defineField({
              name: 'color',
              title: 'Section Color',
              type: 'color',
              options: {
                colorList: ['#91C98C', '#13795F', '#FEBE10', '#DD6D48'],
              },
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
    }),
  ],
});
