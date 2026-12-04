import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'homeHeader',
  type: 'object',
  title: 'Home Header',
  fields: [
    defineField({ name: 'eyebrowEn', title: 'Small heading EN', type: 'string' }),
    defineField({ name: 'eyebrowFr', title: 'Small heading FR', type: 'string' }),
    defineField({ name: 'headlineEn', title: 'Headline (one line per row) EN', type: 'text' }),
    defineField({ name: 'headlineFr', title: 'Headline (one line per row) FR', type: 'text' }),
    defineField({ name: 'subtitleEn', title: 'Subtitle EN', type: 'string' }),
    defineField({ name: 'subtitleFr', title: 'Subtitle FR', type: 'string' }),
    defineField({ name: 'heroImage', title: 'Hero illustration', type: 'image', fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string' })] }),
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
      name: 'callToAction',
      title: 'Call to action',
      type: 'object',
      fields: [
        defineField({
          name: 'nameFr',
          title: 'Name FR',
          type: 'string',
        }),
        defineField({
          name: 'nameEn',
          title: 'Name EN',
          type: 'string',
        }),
        defineField({
          name: 'link',
          title: 'Link',
          type: 'string',
        }),
      ],
    }),
  ],
});
