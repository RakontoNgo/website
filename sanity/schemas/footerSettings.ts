import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'footerSettings', title: 'Footer', type: 'document',
  fields: [
    defineField({"name":"exploreEn","title":"Explore heading EN","type":"string","initialValue":"Explore"}),
    defineField({"name":"exploreFr","title":"Explore heading FR","type":"string","initialValue":"Explorer"}),
    defineField({"name":"involvedEn","title":"Get involved heading EN","type":"string","initialValue":"Get involved"}),
    defineField({"name":"involvedFr","title":"Get involved heading FR","type":"string","initialValue":"Participer"}),
    defineField({"name":"findEn","title":"Find us heading EN","type":"string","initialValue":"Find us"}),
    defineField({"name":"findFr","title":"Find us heading FR","type":"string","initialValue":"Nous trouver"}),
    defineField({"name":"addressEn","title":"Address EN","type":"text","initialValue":"La Ferme Guilhembaqué\nLaroin, France"}),
    defineField({"name":"addressFr","title":"Address FR","type":"text","initialValue":"La Ferme Guilhembaqué\nLaroin, France"}),
    defineField({"name":"copyright","title":"Copyright name","type":"string","initialValue":"Rakonto"}),
    defineField({"name":"legalEn","title":"Legal notices EN","type":"string","initialValue":"Legal notices"}),
    defineField({"name":"legalFr","title":"Legal notices FR","type":"string","initialValue":"Mentions légales"}),
    defineField({"name":"topEn","title":"Back to top EN","type":"string","initialValue":"Back to top"}),
    defineField({"name":"topFr","title":"Back to top FR","type":"string","initialValue":"Retour en haut"}),
    defineField({"name":"exploreLinks","title":"Explore links","type":"array","of":[{"type":"object","fields":[{"name":"href","title":"Destination","type":"string"},{"name":"en","title":"Label EN","type":"string"},{"name":"fr","title":"Label FR","type":"string"}]}],"initialValue":[{"_key":"link0","href":"/ourhistory","en":"Our story","fr":"Notre histoire"},{"_key":"link1","href":"/projects","en":"Projects","fr":"Projets"},{"_key":"gallery","href":"/gallery","en":"Selected artworks","fr":"Œuvres sélectionnées"},{"_key":"exhibitions","href":"/exhibitions","en":"Online exhibitions","fr":"Expositions en ligne"},{"_key":"link2","href":"/festivals/echo","en":"Ec(h)o Film Festival","fr":"Festival Ec(h)o"},{"_key":"link3","href":"/festivals/our-little-secret","en":"Shhhh","fr":"Shhhh"},{"_key":"link4","href":"/offers","en":"Opportunities","fr":"Opportunités"},{"_key":"link5","href":"/articles","en":"Journal","fr":"Le journal"}]}),
    defineField({"name":"involvedLinks","title":"Get involved links","type":"array","of":[{"type":"object","fields":[{"name":"href","title":"Destination","type":"string"},{"name":"en","title":"Label EN","type":"string"},{"name":"fr","title":"Label FR","type":"string"}]}],"initialValue":[{"_key":"link0","href":"/community","en":"Community","fr":"Communauté"},{"_key":"link1","href":"/services","en":"Collaborate","fr":"Collaborer"},{"_key":"membership","href":"https://www.helloasso.com/associations/rakonto/adhesions/2026-rakonto-s-membership","en":"Become a member","fr":"Devenir adhérent"},{"_key":"donation","href":"/make-a-donation","en":"Make a donation","fr":"Faire un don"},{"_key":"link2","href":"/contact","en":"Contact","fr":"Contact"}]}),
  ],
  preview: { prepare: () => ({ title: 'Footer' }) },
});
