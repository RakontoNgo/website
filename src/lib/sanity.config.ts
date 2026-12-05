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
      structure: S => S.list().title('Content').items([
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
        ...S.documentTypeListItems().filter(item => !item.getId()?.startsWith('echo')),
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
