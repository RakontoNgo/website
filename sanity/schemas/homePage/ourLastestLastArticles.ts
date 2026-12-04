import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'ourLastestArticles',
  type: 'object',
  title: 'Our Lastest Articles',
  fields: [
    defineField({ name: 'featuredArticles', title: 'Featured articles (display order)', description: 'Leave empty to show the latest articles automatically.', type: 'array', of: [{ type: 'reference', to: [{ type: 'articles' }] }], validation: Rule => Rule.max(4).unique() }),
    defineField({
      name: 'titleEn',
      title: 'Section Title EN',
      type: 'string',
    }),
    defineField({
      name: 'titleFr',
      title: 'Section Title FR',
      type: 'string',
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
