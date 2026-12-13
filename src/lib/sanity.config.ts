/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/studio/[[...index]]/page.tsx` route
 */

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import StudioNavabar from '@/components/studio/StudioNavBar';
import { colorInput } from '@sanity/color-input';
import { apiVersion, dataset, projectId } from '../../sanity/env';
import schema from '../../sanity/schema';
import myTheme from '../../sanity/theme';

export default defineConfig({
  basePath: '/studio',
  name: 'RAKONTO_Content_Studio',
  title: 'Rakonto | Content Studio',
  projectId,
  dataset,
  // Add and edit the content schema in the './sanity/schema' folder
  schema,
  plugins: [
    deskTool({
      structure: S => S.list().title('Website content').items([
        S.listItem().id('website-pages').title('01 · Website pages').child(
          S.list().title('Website pages').items([
            ...[
              ['home', 'Homepage', '/'],
              ['opportunities', 'Opportunities — page content', '/offers'],
              ['legal', 'Legal notices', '/legalNotices'],
            ].map(([id, title, link]) => S.listItem().id(id).title(title).child(
              S.documentList().title(title).schemaType('pages').filter('_type == "pages" && link == $link').params({ link })
            )),
            S.listItem().id('story-editorial').title('Our story').child(
              S.list().title('Our story').items([
                S.listItem().id('story-main').title('Editorial content & impact').child(S.document().schemaType('storyEditorial').documentId('storyEditorial')),
                S.listItem().id('story-original').title('Original content & timeline archive').child(
                  S.documentList().title('Original content & timeline archive').schemaType('pages').filter('_type == "pages" && link == $link').params({ link: '/ourHistory' })
                ),
              ])
            ),
            S.documentTypeListItem('communityPage').title('Community'),
            S.documentTypeListItem('serviceOffer').title('Collaborate — services & page content'),
            S.documentTypeListItem('pages').title('All pages & SEO (advanced)'),
          ])
        ),
        S.listItem().id('project-library').title('02 · Projects').child(
          S.list().title('Projects').items([
            S.documentTypeListItem('projects').title('All projects'),
            S.documentTypeListItem('projectsCategories').title('Artistic fields'),
            S.documentTypeListItem('subjects').title('Themes'),
            S.documentTypeListItem('projectsYear').title('Years'),
          ])
        ),
        S.listItem().id('artworks-library').title('03 · Artworks').child(
          S.list().title('Artworks').items([
            S.documentTypeListItem('artwork').title('Selected artworks'),
          ])
        ),
        S.listItem().id('journal-library').title('04 · Journal').child(
          S.list().title('Journal').items([
            S.documentTypeListItem('articles').title('Articles'),
            S.documentTypeListItem('author').title('Authors'),
          ])
        ),
        S.documentTypeListItem('offers').title('05 · Opportunities'),
        S.listItem().id('people-partners').title('06 · People & partners').child(
          S.list().title('People & partners').items([
            S.documentTypeListItem('team').title('Team members'),
            S.documentTypeListItem('partners').title('Partner organisations'),
          ])
        ),
        S.divider(),
        S.listItem().id('echo-festival').title('EC(H)O Film Festival').child(
          S.list().title('EC(H)O Film Festival').items([
            S.documentTypeListItem('echoFestival').title('Website — page content & identity'),
            S.divider(),
            S.documentTypeListItem('echoEdition').title('Festival editions'),
            S.documentTypeListItem('echoFilm').title('Films'),
            S.documentTypeListItem('echoEvent').title('Events & screenings'),
            S.documentTypeListItem('echoVenue').title('Venues'),
            S.documentTypeListItem('echoGuest').title('Guests & jury'),
            S.documentTypeListItem('echoAward').title('Awards'),
            S.documentTypeListItem('echoCall').title('Open calls'),
            S.documentTypeListItem('echoPartner').title('Partners'),
            S.documentTypeListItem('echoNews').title('News'),
          ])
        ),
        S.divider(),
        S.listItem().id('website-settings').title('Website settings').child(
          S.list().title('Website settings').items([
            S.documentTypeListItem('desktopNavigationLinks').title('Main navigation'),
            S.documentTypeListItem('navigationLinks').title('Mobile navigation (legacy)'),
            S.listItem().id('footer-settings').title('Footer').child(S.document().schemaType('footerSettings').documentId('footerSettings')),
            S.documentTypeListItem('contactInfos').title('Contact details'),
            S.documentTypeListItem('socialMedia').title('Social media'),
            S.documentTypeListItem('externalLinks').title('External links'),
          ])
        ),
        ...S.documentTypeListItems().filter(item => !item.getId()?.startsWith('echo') && !['pages','storyEditorial','communityPage','serviceOffer','projects','projectsCategories','subjects','projectsYear','artwork','articles','author','offers','team','partners','desktopNavigationLinks','navigationLinks','footerSettings','contactInfos','socialMedia','externalLinks'].includes(item.getId() || '')),
      ]),
    }),
    colorInput(),
    // Vision is a tool that lets you query your content with GROQ in the studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({ defaultApiVersion: apiVersion }),
  ],

  studio: {
    components: {
      navbar: StudioNavabar,
    },
  },
  theme: myTheme,
});
