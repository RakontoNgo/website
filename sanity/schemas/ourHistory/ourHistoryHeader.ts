import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'ourHistoryTextHeader',
  type: 'object',
  title: 'Our History Header',
  fields: [
    defineField({
      name: 'titleEn',
      hidden: ({ document }) => document?.link === '/ourHistory',
      title: 'Section Title EN',
      type: 'string',
      
    }),
    defineField({
      name: 'titleFr',
      hidden: ({ document }) => document?.link === '/ourHistory',
      title: 'Section Title FR',
      type: 'string',
      
    }),
    defineField({
      name: 'introImage',
      title: 'Intro image',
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
      name: 'introImageEn',
      hidden: ({ document }) => document?.link === '/ourHistory',
      title: 'Intro image En',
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
  ],
});
