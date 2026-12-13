import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'ourHistoryTextSection',
  type: 'object',
  title: 'Our History Text Section',
  fields: [
    defineField({ name: 'homePlaceTitleEn', hidden: ({ document, parent }) => {
      const sections = document?.pageBuilder;
      return !Array.isArray(sections) || !parent?._key || sections[6]?._key !== parent._key || document?.link !== '/ourHistory';
    }, title: 'Our home — place name EN', type: 'string' }),
    defineField({ name: 'homePlaceTitleFr', hidden: ({ document, parent }) => {
      const sections = document?.pageBuilder;
      return !Array.isArray(sections) || !parent?._key || sections[6]?._key !== parent._key || document?.link !== '/ourHistory';
    }, title: 'Our home — place name FR', type: 'string' }),
    defineField({ name: 'homePlaceTextEn', hidden: ({ document, parent }) => {
      const sections = document?.pageBuilder;
      return !Array.isArray(sections) || !parent?._key || sections[6]?._key !== parent._key || document?.link !== '/ourHistory';
    }, title: 'Our home — description EN', type: 'text', rows: 6, description: 'Separate paragraphs with a blank line.' }),
    defineField({ name: 'homePlaceTextFr', hidden: ({ document, parent }) => {
      const sections = document?.pageBuilder;
      return !Array.isArray(sections) || !parent?._key || sections[6]?._key !== parent._key || document?.link !== '/ourHistory';
    }, title: 'Our home — description FR', type: 'text', rows: 6, description: 'Separate paragraphs with a blank line.' }),
    defineField({ name: 'homeHeadingEn', hidden: ({ document, parent }) => {
      const sections = document?.pageBuilder;
      return !Array.isArray(sections) || !parent?._key || sections[6]?._key !== parent._key || document?.link !== '/ourHistory';
    }, title: 'Our home — heading EN', type: 'string', description: 'Optional. Full heading; defaults to A place to call home.' }),
    defineField({ name: 'homeHighlightEn', hidden: ({ document, parent }) => {
      const sections = document?.pageBuilder;
      return !Array.isArray(sections) || !parent?._key || sections[6]?._key !== parent._key || document?.link !== '/ourHistory';
    }, title: 'Our home — highlighted words EN', type: 'string', description: 'Copy the exact words to highlight from the heading. Leave empty to remove highlighting when using a custom heading.' }),
    defineField({ name: 'homeHeadingFr', hidden: ({ document, parent }) => {
      const sections = document?.pageBuilder;
      return !Array.isArray(sections) || !parent?._key || sections[6]?._key !== parent._key || document?.link !== '/ourHistory';
    }, title: 'Our home — heading FR', type: 'string', description: 'Optional. Full heading; defaults to Un lieu où prendre racine.' }),
    defineField({ name: 'homeHighlightFr', hidden: ({ document, parent }) => {
      const sections = document?.pageBuilder;
      return !Array.isArray(sections) || !parent?._key || sections[6]?._key !== parent._key || document?.link !== '/ourHistory';
    }, title: 'Our home — highlighted words FR', type: 'string', description: 'Copy the exact words to highlight from the heading.' }),
    defineField({ name: 'communityPhoto', title: 'Join the community — team photograph', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', title: 'Alternative text', type: 'string' }] }),
    defineField({
      name: 'homePhotos',
      title: 'Our home — additional photographs (up to 5)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alternative text' }] }],
      validation: Rule => Rule.max(5),
    }),
    defineField({ name: 'keywordsEn', title: 'Keywords EN (separate with ·)', type: 'string' }),
    defineField({ name: 'keywordsFr', title: 'Keywords FR (separate with ·)', type: 'string' }),
    defineField({
      name: 'titleEn',
      title: 'Section Title EN',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleFr',
      title: 'Section Title FR',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'textFr',
      title: 'Text FR',
      type: 'blockContent',
    }),
    defineField({
      name: 'TextEn',
      title: 'Content EN',
      type: 'blockContent',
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
