import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'artwork', title: 'Artworks — Collection', type: 'document',
  fields: [
    defineField({name:'title',type:'string',validation: Rule=>Rule.required()}),
    defineField({name:'titleFr',type:'string',title:'Title FR (optional)'}),
    defineField({name:'slug',type:'slug',options:{source:'title'},validation:Rule=>Rule.required()}),
    defineField({name:'medium',type:'string',options:{list:['Moving image','Photography','Visual arts','Publications','Sound art','Interactive art','Other']},validation:Rule=>Rule.required()}),
    defineField({name:'year',type:'number'}),
    defineField({name:'artists',type:'string',title:'Artist credits'}),
    defineField({name:'cover',type:'image',options:{hotspot:true},fields:[{name:'alt',type:'string',title:'Alternative text'}],validation:Rule=>Rule.required()}),
    defineField({name:'featured',type:'boolean',initialValue:false}),
    defineField({name:'descriptionEn',type:'text'}),
    defineField({name:'descriptionFr',type:'text'}),
    defineField({name:'images',type:'array',of:[{type:'image',fields:[{name:'alt',type:'string'}]}]}),
    defineField({name:'mediaUrl',type:'url',title:'Film / audio / interactive work URL'}),
    defineField({name:'publication',type:'file',options:{accept:'application/pdf'}}),
    defineField({name:'rights',type:'string',title:'Copyright / licence'}),
    defineField({name:'projects',type:'array',of:[{type:'reference',to:[{type:'projects'}]}]}),
  ],
  preview:{select:{title:'title',subtitle:'medium',media:'cover'}},
});
