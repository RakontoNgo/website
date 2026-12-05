import { defineField, defineType } from 'sanity';

const bilingual = (name: string, title: string, type: 'string' | 'text' = 'string') => [
  defineField({ name: `${name}Fr`, title: `${title} — FR`, type }),
  defineField({ name: `${name}En`, title: `${title} — EN`, type }),
];
const edition = () => defineField({ name: 'edition', type: 'reference', to: [{ type: 'echoEdition' }], validation: Rule => Rule.required() });
const photo = () => defineField({ name: 'image', type: 'image', options: { hotspot: true } });
const title = () => defineField({ name: 'title', type: 'string', validation: Rule => Rule.required() });
const slug = () => defineField({ name: 'slug', type: 'slug', options: { source: 'title' } });
const ref = (name: string, type: string) => defineField({ name, type: 'reference', to: [{ type }] });
const refs = (name: string, type: string) => defineField({ name, type: 'array', of: [{ type: 'reference', to: [{ type }] }] });

export const echoEdition = defineType({ name: 'echoEdition', title: 'Festival editions', type: 'document', fields: [
  title(), slug(), defineField({ name: 'year', type: 'number', validation: Rule => Rule.required().integer().min(2027) }),
  defineField({ name: 'startDate', type: 'date' }), defineField({ name: 'endDate', type: 'date' }),
  defineField({ name: 'status', type: 'string', options: { list: ['upcoming', 'current', 'archived'] } }),
  ...bilingual('description', 'Description', 'text'), photo(),
] });
export const echoFilm = defineType({ name: 'echoFilm', title: 'Films', type: 'document', fields: [
  title(), slug(), edition(), ...bilingual('synopsis', 'Synopsis', 'text'), photo(),
  defineField({ name: 'director', type: 'string' }), ...bilingual('directorBio', 'Director biography', 'text'),
  defineField({ name: 'country', type: 'string' }), defineField({ name: 'year', type: 'number' }),
  defineField({ name: 'duration', title: 'Duration (minutes)', type: 'number' }),
  defineField({ name: 'language', type: 'string' }), defineField({ name: 'subtitles', type: 'string' }),
  defineField({ name: 'selection', type: 'string', options: { list: ['competition', 'out-of-competition', 'lab'] } }),
  defineField({ name: 'trailer', type: 'url' }),
] });
export const echoVenue = defineType({ name: 'echoVenue', title: 'Venues', type: 'document', fields: [
  title(), photo(), defineField({ name: 'address', type: 'string' }), ...bilingual('description', 'Description', 'text'), ...bilingual('accessibility', 'Accessibility', 'text'), defineField({ name: 'website', type: 'url' }),
] });
export const echoGuest = defineType({ name: 'echoGuest', title: 'Guests and jury', type: 'document', fields: [
  title(), edition(), photo(), defineField({ name: 'role', type: 'string', options: { list: ['filmmaker', 'artist', 'speaker', 'jury', 'other'] } }), ...bilingual('bio', 'Biography', 'text'),
] });
export const echoEvent = defineType({ name: 'echoEvent', title: 'Events and screenings', type: 'document', fields: [
  title(), slug(), edition(), ...bilingual('title', 'Translated title'), ...bilingual('description', 'Description', 'text'), photo(),
  defineField({ name: 'category', type: 'string', options: { list: ['screening', 'workshop', 'talk', 'performance', 'other'] } }),
  defineField({ name: 'startsAt', type: 'datetime', validation: Rule => Rule.required() }), defineField({ name: 'endsAt', type: 'datetime' }),
  ref('venue', 'echoVenue'), refs('films', 'echoFilm'), refs('guests', 'echoGuest'), defineField({ name: 'bookingUrl', type: 'url' }),
] });
export const echoAward = defineType({ name: 'echoAward', title: 'Awards', type: 'document', fields: [title(), edition(), ref('film', 'echoFilm'), ...bilingual('description', 'Jury statement', 'text')] });
export const echoCall = defineType({ name: 'echoCall', title: 'Open calls', type: 'document', fields: [
  title(), edition(), ...bilingual('title', 'Translated title'), ...bilingual('description', 'Description', 'text'), photo(),
  defineField({ name: 'category', type: 'string', options: { list: ['films', 'lab', 'volunteering', 'partners'] } }),
  defineField({ name: 'status', type: 'string', options: { list: ['upcoming', 'open', 'closed'] } }),
  defineField({ name: 'deadline', type: 'datetime' }), defineField({ name: 'applicationUrl', type: 'url' }), defineField({ name: 'rules', type: 'file' }),
] });
export const echoPartner = defineType({ name: 'echoPartner', title: 'Partners', type: 'document', fields: [title(), refs('editions', 'echoEdition'), defineField({ name: 'logo', type: 'image' }), defineField({ name: 'website', type: 'url' }), ...bilingual('description', 'Description', 'text')] });
export const echoNews = defineType({ name: 'echoNews', title: 'News', type: 'document', fields: [title(), slug(), ref('edition', 'echoEdition'), ...bilingual('title', 'Translated title'), ...bilingual('body', 'Article', 'text'), photo(), defineField({ name: 'publishedAt', type: 'datetime' })] });
