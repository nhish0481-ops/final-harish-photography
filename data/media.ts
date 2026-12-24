/** Central business configuration and gallery catalog for HARISH PHOTO STUDIOS. */

import discoveredMedia from 'virtual:gallery-media'

export const publicAssetUrl = (path: string): string => {
  const sitePath = window.location.pathname
    .replace(/\/gallery\/?$/, '/')
    .replace(/\/index\.html$/, '/')
  const siteBasePath = sitePath.endsWith('/') ? sitePath : `${sitePath}/`
  return `${siteBasePath}${path.replace(/^\/+/, '')}`
}

export const BUSINESS_INFO = {
  name: 'HARISH PHOTO STUDIOS',
  shortName: 'HARISH',
  location: 'Thirukkadaiyur, Tamil Nadu, India',
  city: 'THIRUKKADAIYUR',
  phoneDisplay: '9626366891',
  phoneHref: 'tel:+919626366891',
  email: 'anharish238@gmail.com',
  emailHref: 'mailto:anharish238@gmail.com',
  whatsappNumber: '919626366891',
  instagramHandle: '@harish_photography._',
  instagramUrl: 'https://www.instagram.com/harish_photography._/',
  defaultWhatsappMessage:
    'Hello Harish Photo Studios! I would like to enquire about your photography services.',
  copyright: '© 2026 Harish Photo Studios. All Rights Reserved.',
} as const;

export const pexelsUrl = (id: string, _width = 1200): string =>
  publicAssetUrl(`images/${id}.jpg`);

export const FALLBACK_IMAGE = pexelsUrl('34079355', 1200);

export interface MediaAsset {
  id: string;
  src: string;
  srcLarge: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
}

export const HERO_MEDIA: MediaAsset = {
  id: '20775588',
  src: pexelsUrl('20775588', 1600),
  srcLarge: pexelsUrl('20775588', 2000),
  alt: 'South Indian newlyweds in traditional silk wedding attire and floral garlands during a ceremonial celebration',
  orientation: 'landscape',
};

export const ABOUT_MEDIA: MediaAsset = {
  id: '9418856',
  src: pexelsUrl('9418856', 1000),
  srcLarge: pexelsUrl('9418856', 1400),
  alt: 'South Indian bride and groom portrait in traditional Kanjeevaram silk and gold temple jewelry',
  orientation: 'portrait',
};

export const INTERLUDE_MEDIA: MediaAsset = {
  id: '34079355',
  src: pexelsUrl('34079355', 1800),
  srcLarge: pexelsUrl('34079355', 2200),
  alt: 'Ornate South Indian wedding mandapam adorned with fresh jasmine and marigold garlands under warm golden chandeliers',
  orientation: 'landscape',
};

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string;
  image: string;
  alt: string;
}

export type GalleryCategory =
  | 'All'
  | 'Weddings'
  | 'Bridal Portraits'
  | 'Groom Portraits'
  | 'Candid Moments'
  | 'Wedding Ceremonies'
  | 'Pre-Wedding'
  | 'Birthday'
  | 'Housewarming'
  | 'Milestones'
  | 'Family Photography'
  | 'Baby Shower'
  | 'Studio Portfolio';

export const SERVICES: ServiceItem[] = [
  {
    id: 'wedding-photography',
    number: '01',
    title: 'Wedding Photography',
    subtitle: 'Timeless Wedding Stories',
    description:
      'Full wedding-day coverage of sacred rituals, candid emotions, family portraits, and every moment worth remembering.',
    details:
      'Coverage can include wedding rituals, candid moments, couple portraits, and family photographs. Share your venue and ceremony schedule so we can discuss suitable coverage, availability, pricing, and deliverables.',
    image: publicAssetUrl('images/wedding-couple-portrait.jpg'),
    alt: 'South Indian wedding couple adorned with floral garlands in traditional attire',
  },
  {
    id: 'housewarming-photography',
    number: '02',
    title: 'Housewarming Photography',
    subtitle: 'A Beautiful New Beginning',
    description:
      'Warm coverage of your griha pravesham, family blessings, and the first celebration in your new home.',
    details:
      'Coverage can include the house-entry rituals, puja, family blessings, and group photographs. Share your event date, location, and ceremony timings to discuss coverage options, availability, pricing, and deliverables.',
    image: publicAssetUrl('images/housewarming-ceremony.jpg'),
    alt: 'Traditional housewarming puja ceremony with a sacred fire, offerings, and flower garlands',
  },
  {
    id: 'birthday-photography',
    number: '03',
    title: 'Birthday Photography',
    subtitle: 'Joyful Moments Together',
    description:
      'Candid photographs of the celebration, the guests, and the special moments shared with family and friends.',
    details:
      'Coverage can include venue details, cake-cutting, family portraits, guest photographs, and candid moments. Share the event date, location, and schedule to discuss coverage options, availability, pricing, and deliverables.',
    image: publicAssetUrl('images/birthday-cake-cutting.png'),
    alt: 'Child cutting a birthday cake surrounded by balloons and golden birthday decorations',
  },
  {
    id: 'pre-wedding-photography',
    number: '04',
    title: 'Pre-Wedding Photography',
    subtitle: 'A Story Before the Wedding',
    description:
      'Celebrate your story together with relaxed couple portraits and candid moments before your wedding day.',
    details:
      'Pre-wedding sessions can include couple portraits and candid photographs. Share your preferred date, location, and style so we can discuss availability and coverage options.',
    image: publicAssetUrl('images/pre-wedding-evening-walk.jpg'),
    alt: 'Couple walking together in a scenic evening pre-wedding photoshoot',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  src: string;
  srcLarge: string;
  alt: string;
  aspectClass: string;
  mediaType?: 'image' | 'video';
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Weddings',
  'Candid Moments',
  'Wedding Ceremonies',
  'Pre-Wedding',
  'Birthday',
  'Housewarming',
  'Milestones',
  'Family Photography',
  'Baby Shower',
  'Studio Portfolio',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Tamil Wedding',
    category: 'Weddings',
    location: 'Thirukkadaiyur',
    src: publicAssetUrl('images/wedding-couple-portrait.jpg'),
    srcLarge: publicAssetUrl('images/wedding-couple-portrait.jpg'),
    alt: 'South Indian bride and groom smiling together in traditional wedding attire',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'g-3',
    title: 'Wedding Candid',
    category: 'Candid Moments',
    location: 'Wedding Morning',
    src: pexelsUrl('20507025', 900),
    srcLarge: pexelsUrl('20507025', 1600),
    alt: 'Candid portrait of a joyful Indian bride wearing gold necklaces and silk saree',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g-8',
    title: 'Temple Photography',
    category: 'Pre-Wedding',
    location: 'Tamil Nadu Heritage',
    src: pexelsUrl('34621854', 900),
    srcLarge: pexelsUrl('34621854', 1600),
    alt: 'Woman in traditional green silk saree at an ancient South Indian temple',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'g-9',
    title: 'Wedding Portrait',
    category: 'Wedding Ceremonies',
    location: 'Pre-Wedding Ritual',
    src: pexelsUrl('16239658', 900),
    srcLarge: pexelsUrl('16239658', 1600),
    alt: 'Detail of traditional mehndi henna hands, gold jewelry, and silk attire',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g-10',
    title: 'Shashti Poorthi',
    category: 'Weddings',
    location: 'Ceremony Hall',
    src: pexelsUrl('22820942', 900),
    srcLarge: pexelsUrl('22820942', 1600),
    alt: 'Newlywed couple sharing a joyful moment in traditional wedding garlands',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g-12',
    title: 'Baby Shower',
    category: 'Candid Moments',
    location: 'Ceremony Ritual',
    src: pexelsUrl('29226150', 900),
    srcLarge: pexelsUrl('29226150', 1600),
    alt: 'Candid moment of a South Asian bride immersed in traditional pre-wedding rituals',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g-13',
    title: 'Pre Wedding',
    category: 'Pre-Wedding',
    location: 'Outdoor Session',
    src: publicAssetUrl('images/pre-wedding-evening-walk.jpg'),
    srcLarge: publicAssetUrl('images/pre-wedding-evening-walk.jpg'),
    alt: 'Indian couple walking hand in hand during an outdoor evening pre-wedding photoshoot',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g-15',
    title: 'Events',
    category: 'Wedding Ceremonies',
    location: 'Thirukkadaiyur',
    src: pexelsUrl('35102530', 900),
    srcLarge: pexelsUrl('35102530', 1600),
    alt: 'Vibrant South Indian wedding flower garlands arranged for morning rituals',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g-16',
    title: 'Birthday Cake Celebration',
    category: 'Birthday',
    location: 'Birthday Photography',
    src: publicAssetUrl('images/birthday-cake-cutting.png'),
    srcLarge: publicAssetUrl('images/birthday-cake-cutting.png'),
    alt: 'Birthday child celebrating with cake, balloons, and golden decorations',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g-17',
    title: 'House Warming',
    category: 'Housewarming',
    location: 'Housewarming Ceremony',
    src: publicAssetUrl('images/housewarming-ceremony.jpg'),
    srcLarge: publicAssetUrl('images/housewarming-ceremony.jpg'),
    alt: 'Traditional housewarming puja ceremony with a sacred fire, offerings, and flower garlands',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g-18',
    title: 'Temple Milestone Blessings',
    category: 'Milestones',
    location: 'Tamil Nadu Temple Celebration',
    src: publicAssetUrl('images/milestone-temple-events.jpeg'),
    srcLarge: publicAssetUrl('images/milestone-temple-events.jpeg'),
    alt: 'Family milestone celebration beside a traditional South Indian temple',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g-19',
    title: 'Family Photography',
    category: 'Family Photography',
    location: 'Family Celebration',
    src: publicAssetUrl('images/family-photography.jpg'),
    srcLarge: publicAssetUrl('images/family-photography.jpg'),
    alt: 'Three generations of a South Indian family gathered for a portrait at home',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g-20',
    title: 'Baby Shower Photography',
    category: 'Baby Shower',
    location: 'Traditional Baby Shower Ceremony',
    src: publicAssetUrl('images/baby-shower-photography.jpg'),
    srcLarge: publicAssetUrl('images/baby-shower-photography.jpg'),
    alt: 'Family celebrating a traditional baby shower ceremony with blessings and bangles',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g-21',
    title: 'Bhimaratha',
    category: 'Milestones',
    location: 'Temple Milestone Celebration',
    src: publicAssetUrl('images/bhimaratha-ceremony.jpg'),
    srcLarge: publicAssetUrl('images/bhimaratha-ceremony.jpg'),
    alt: 'Family celebrating an elder couple’s Bhimaratha milestone ceremony at a temple',
    aspectClass: 'aspect-square',
  },
  {
    id: 'g-22',
    title: 'Sadabishegam',
    category: 'Milestones',
    location: 'Temple Milestone Celebration',
    src: publicAssetUrl('images/sadabishegam-ceremony.jpg'),
    srcLarge: publicAssetUrl('images/sadabishegam-ceremony.jpg'),
    alt: 'Family pouring ceremonial water over an elder couple during a temple milestone celebration',
    aspectClass: 'aspect-square',
  },
];

const existingGalleryPaths = new Set(
  GALLERY_ITEMS.map((item) => new URL(item.src, window.location.href).pathname)
);

const titleFromPath = (path: string): string => {
  const filename = path.slice(path.lastIndexOf('/') + 1)
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

export const AUTO_GALLERY_ITEMS: GalleryItem[] = discoveredMedia
  .map(({ path, mediaType, src }) => {
    const mediaUrl = src || publicAssetUrl(path)
    return {
      id: `repo-${mediaType}-${path}`,
      title: titleFromPath(path),
      category: 'Studio Portfolio' as const,
      location: 'Harish Photo Studios',
      src: mediaUrl,
      srcLarge: mediaUrl,
      alt: titleFromPath(path),
      aspectClass: mediaType === 'video' ? 'aspect-video' : 'aspect-[4/3]',
      mediaType,
    }
  })
  .filter(
    (item) =>
      item.mediaType === 'video' ||
      !existingGalleryPaths.has(new URL(item.src, window.location.href).pathname)
  );

export interface TestimonialItem {
  id: string;
  label: string;
  quote: string;
  author: string;
  occasion: string;
}

/**
 * Sample placeholder testimonials clearly identified as placeholders
 * until genuine client reviews are provided by Harish Photo Studios.
 */
export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    label: 'Sample Placeholder • Client Review Format',
    quote:
      'Sample review placeholder: Every sacred ritual and candid family smile from our morning celebration was captured with remarkable warmth, patience, and timeless elegance.',
    author: 'Sample Client Name (Placeholder)',
    occasion: 'Traditional Tamil Wedding — Thirukkadaiyur',
  },
  {
    id: 't-2',
    label: 'Sample Placeholder • Client Review Format',
    quote:
      'Sample review placeholder: From our parents’ 60th wedding prayers at the temple to the family portraits afterward, every frame feels deeply personal and thoughtfully composed.',
    author: 'Sample Family Name (Placeholder)',
    occasion: '60th Wedding Celebration — Shashtiabdapoorthi',
  },
];
