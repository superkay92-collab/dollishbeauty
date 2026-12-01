import {defineArrayMember, defineField, defineType} from 'sanity'

const initialContent = {
  brand: 'Dollish Beauty',
  tagline: 'Every Look, Every Moment — Perfectly Dollish.',
  heroEyebrow: 'BEAUTY, REDEFINED',
  heroTitle: 'Beauty for your moments, styled for you.',
  heroDescription:
    'From beautifully blended makeup to hair styled with intention, we create looks that feel like you — only elevated.',
  serviceArea: 'Accra, Ghana',
  whatsapp: '233535889669',
  instagram: 'dollish_beauty',
  tiktok: 'dollish_gh',
  snapchat: 'Dollishbyjustyn',
  introTitle: 'Every Look, Every Moment, Perfectly Dollish.',
  introDescription:
    'Your special moments deserve a look that feels personal. Whether you are getting ready for an event, refreshing your hair or planning your bridal glam, we bring care, creativity and attention to every detail.',
  shopTitle: 'Good hair days, the Dollish way.',
  shopDescription:
    'Explore our hair collection, including frontal laces and blended ponytails. Message us for current styles, lengths, availability and prices.',
  aboutTitle: 'About Dollish Beauty',
  aboutDescription:
    'Every Look, Every Moment — Perfectly Dollish. Based in Accra, Ghana, Dollish Beauty creates beautifully tailored makeup, hairstyling, bridal glam and premium hair looks with care and attention to detail. Whether it is your wedding, a special occasion or simply a moment for yourself, we want you to feel confident, elegant and completely beautiful.',
  heroImage: 'assets/ama.jpg',
  services: [
    {
      title: 'Makeup Artistry',
      description:
        'Soft glam, full glam and occasion makeup tailored to your style and the moment.',
      image: 'assets/IMG_0043.jpg',
      price: 'Makeup packages from GH₵500',
      label: '01 / ARTISTRY',
    },
    {
      title: 'Hair Styling',
      description:
        'Professional styling, revamping and finishing to create a polished, confident look.',
      image: 'assets/IMG_0182.jpg',
      price: 'Hair services from GH₵400',
      label: '02 / HAIR',
    },
    {
      title: 'Ponytail Bundles & Frontal Laces',
      description:
        'Explore premium ponytail bundles and frontal laces, available by enquiry and appointment.',
      image: 'assets/IMG_6377.png',
      price: 'Ask for current styles and prices',
      label: '03 / HAIR COLLECTION',
    },
    {
      title: 'Bridal Styling',
      description:
        'Complete bridal beauty planning for brides who want to feel polished, confident and completely themselves.',
      image: 'assets/bridal-6971.png',
      price: 'Bridal packages from GH₵3,000',
      label: '04 / THE BIG DAY',
    },
  ],
  gallery: [
    {caption: 'SOFT GLAM', image: 'assets/IMG_0182.jpg'},
    {caption: 'THE FINISHING TOUCH', image: 'assets/IMG_0043.jpg'},
    {caption: 'YOUR MOMENT', image: 'assets/IMG_0182.jpg'},
  ],
  products: [
    {
      title: 'Frontal Lace',
      description: 'Explore available lace options',
      price: 'Enquire for price',
      image: 'assets/IMG_0043.jpg',
    },
    {
      title: 'Blended Ponytail',
      description: 'Find a style for your next look',
      price: 'Enquire for price',
      image: 'assets/IMG_0182.jpg',
    },
    {
      title: 'Hair Styling Essentials',
      description: 'Ask about current availability',
      price: 'Enquire for price',
      image: 'assets/IMG_0043.jpg',
    },
  ],
}

const imageUrlField = (name: string, title: string, group?: string) =>
  defineField({
    name,
    title,
    type: 'string',
    description: 'Use a website path such as assets/photo.jpg or a full image URL.',
    ...(group ? {group} : {}),
  })

export default defineType({
  name: 'siteSettings',
  title: 'Website content',
  type: 'document',
  initialValue: initialContent,
  groups: [
    {name: 'brand', title: 'Brand & contact', default: true},
    {name: 'homepage', title: 'Homepage copy'},
    {name: 'services', title: 'Services'},
    {name: 'gallery', title: 'Portfolio'},
    {name: 'products', title: 'Hair products'},
  ],
  fields: [
    defineField({name: 'brand', title: 'Brand name', type: 'string', group: 'brand'}),
    defineField({name: 'tagline', title: 'Tagline', type: 'string', group: 'brand'}),
    defineField({name: 'serviceArea', title: 'Service area', type: 'string', group: 'brand'}),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp number (international digits only)',
      type: 'string',
      group: 'brand',
    }),
    defineField({name: 'instagram', title: 'Instagram username', type: 'string', group: 'brand'}),
    defineField({name: 'tiktok', title: 'TikTok username', type: 'string', group: 'brand'}),
    defineField({name: 'snapchat', title: 'Snapchat username', type: 'string', group: 'brand'}),
    defineField({name: 'heroEyebrow', title: 'Hero eyebrow', type: 'string', group: 'homepage'}),
    defineField({name: 'heroTitle', title: 'Hero headline', type: 'string', group: 'homepage'}),
    defineField({
      name: 'heroDescription',
      title: 'Hero description',
      type: 'text',
      rows: 3,
      group: 'homepage',
    }),
    imageUrlField('heroImage', 'Hero image', 'homepage'),
    defineField({name: 'introTitle', title: 'Intro heading', type: 'string', group: 'homepage'}),
    defineField({
      name: 'introDescription',
      title: 'Intro description',
      type: 'text',
      rows: 4,
      group: 'homepage',
    }),
    defineField({name: 'shopTitle', title: 'Shop heading', type: 'string', group: 'homepage'}),
    defineField({
      name: 'shopDescription',
      title: 'Shop description',
      type: 'text',
      rows: 3,
      group: 'homepage',
    }),
    defineField({name: 'aboutTitle', title: 'About heading', type: 'string', group: 'homepage'}),
    defineField({
      name: 'aboutDescription',
      title: 'About story',
      type: 'text',
      rows: 5,
      group: 'homepage',
    }),
    defineField({
      name: 'services',
      title: 'Services',
      type: 'array',
      group: 'services',
      of: [
        defineArrayMember({
          name: 'service',
          title: 'Service',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Service name', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
            defineField({name: 'price', title: 'Display price', type: 'string'}),
            defineField({name: 'label', title: 'Small label', type: 'string'}),
            imageUrlField('image', 'Image path or URL'),
          ],
          preview: {select: {title: 'title', subtitle: 'price'}},
        }),
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Portfolio images',
      type: 'array',
      group: 'gallery',
      of: [
        defineArrayMember({
          name: 'galleryImage',
          title: 'Gallery image',
          type: 'object',
          fields: [
            defineField({name: 'caption', title: 'Caption', type: 'string'}),
            defineField({name: 'category', title: 'Category', type: 'string'}),
            imageUrlField('image', 'Image path or URL'),
          ],
          preview: {select: {title: 'caption', media: 'image'}},
        }),
      ],
    }),
    defineField({
      name: 'products',
      title: 'Hair products',
      type: 'array',
      group: 'products',
      of: [
        defineArrayMember({
          name: 'product',
          title: 'Product',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Product name', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
            defineField({name: 'price', title: 'Display price', type: 'string'}),
            imageUrlField('image', 'Image path or URL'),
          ],
          preview: {select: {title: 'title', subtitle: 'price', media: 'image'}},
        }),
      ],
    }),
  ],
})
