import { defineField, defineType } from 'sanity';

import type { ConditionalPropertyCallback } from 'sanity';

const hideExcept = (positions: number[]): ConditionalPropertyCallback => ({ document, parent }) => {
  if (document?.link !== '/ourHistory') return false;
  const sections = document.pageBuilder;
  if (!Array.isArray(sections)) return false;
  const index = sections.findIndex(section => section?._key === parent?._key);
  return index >= 0 && !positions.includes(index);
};

export default defineType({
  name: 'ourHistoryTextSection',
  type: 'object',
  title: 'Our History Text Section',
  fields: [
    defineField({ name: 'homePlaceTitleEn', hidden: hideExcept([6]), title: 'Our home — place name EN', type: 'string' }),
    defineField({ name: 'homePlaceTitleFr', hidden: hideExcept([6]), title: 'Our home — place name FR', type: 'string' }),
    defineField({ name: 'homePlaceTextEn', hidden: hideExcept([6]), title: 'Our home — description EN', type: 'text', rows: 6, description: 'Separate paragraphs with a blank line.' }),
    defineField({ name: 'homePlaceTextFr', hidden: hideExcept([6]), title: 'Our home — description FR', type: 'text', rows: 6, description: 'Separate paragraphs with a blank line.' }),
    defineField({ name: 'homeHeadingEn', hidden: hideExcept([6]), title: 'Our home — heading EN', type: 'string', description: 'Optional. Full heading; defaults to A place to call home.' }),
    defineField({ name: 'homeHighlightEn', hidden: hideExcept([6]), title: 'Our home — highlighted words EN', type: 'string', description: 'Copy the exact words to highlight from the heading. Leave empty to remove highlighting when using a custom heading.' }),
    defineField({ name: 'homeHeadingFr', hidden: hideExcept([6]), title: 'Our home — heading FR', type: 'string', description: 'Optional. Full heading; defaults to Un lieu où prendre racine.' }),
    defineField({ name: 'homeHighlightFr', hidden: hideExcept([6]), title: 'Our home — highlighted words FR', type: 'string', description: 'Copy the exact words to highlight from the heading.' }),
    defineField({ name: 'communityPhoto', hidden: hideExcept([6]), title: 'Join the community — team photograph', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', title: 'Alternative text', type: 'string' }] }),
    defineField({
      name: 'homePhotos', hidden: hideExcept([6]),
      title: 'Our home — additional photographs (up to 5)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alternative text' }] }],
      validation: Rule => Rule.max(5),
    }),
    defineField({ name: 'keywordsEn', hidden: hideExcept([3, 4, 5]), title: 'Keywords EN (separate with ·)', type: 'string' }),
    defineField({ name: 'keywordsFr', hidden: hideExcept([3, 4, 5]), title: 'Keywords FR (separate with ·)', type: 'string' }),
    defineField({
      name: 'titleEn', hidden: hideExcept([3, 4, 5]),
      title: 'Section Title EN',
      type: 'string',
      
    }),
    defineField({
      name: 'titleFr', hidden: hideExcept([3, 4, 5]),
      title: 'Section Title FR',
      type: 'string',
      
    }),
    defineField({
      name: 'textFr', hidden: hideExcept([2, 3, 4, 5]),
      title: 'Text FR',
      type: 'blockContent',
    }),
    defineField({
      name: 'TextEn', hidden: hideExcept([2, 3, 4, 5]),
      title: 'Content EN',
      type: 'blockContent',
    }),
    defineField({
      name: 'image', hidden: hideExcept([3, 4, 5, 6]),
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
      name: 'callToAction', hidden: hideExcept([]),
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
