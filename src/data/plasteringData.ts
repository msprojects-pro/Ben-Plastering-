import heroVenetianImg from '../assets/images/hero_venetian_plaster_1796502048339.jpg';
import aboutCraftsmanImg from '../assets/images/about_craftsman_trowel_1796502049233.jpg';
import serviceLiquidMetalImg from '../assets/images/service_liquid_metal_1796502049215.jpg';
import serviceSeamlessMicrocementImg from '../assets/images/service_seamless_microcement_1796502049807.jpg';
import serviceDecorativeFinishesImg from '../assets/images/service_decorative_finishes_1796502050344.jpg';
import serviceTilingPlasteringImg from '../assets/images/service_tiling_plastering_1796502050615.jpg';

export const IMAGES = {
  heroVenetian: heroVenetianImg,
  aboutCraftsman: aboutCraftsmanImg,
  liquidMetal: serviceLiquidMetalImg,
  seamlessMicrocement: serviceSeamlessMicrocementImg,
  decorativeFinishes: serviceDecorativeFinishesImg,
  tilingPlastering: serviceTilingPlasteringImg,
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  imagePosition?: string;
}

export type GalleryFilter =
  | 'all'
  | 'venetian-decorative'
  | 'liquid-seamless'
  | 'plastering-tiling';

export interface GalleryItem {
  id: string;
  title: string;
  discipline: string;
  location: string;
  filterGroup: Exclude<GalleryFilter, 'all'>;
  image: string;
  alt: string;
  aspectClass: string;
  objectPosition?: string;
}

export const BUSINESS_INFO = {
  name: 'Ben Platt Plastering',
  phoneDisplay: '07956 639677',
  phoneHref: 'tel:07956639677',
  instagramHandle: '@CCASSPLASTERING',
  instagramHref: 'https://www.instagram.com/ccassplastering/',
  location: 'North Yorkshire, UK',
  experienceYears: '26+',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'traditional-plastering',
    number: '01',
    title: 'Traditional Plastering',
    category: 'Foundational Craft',
    description:
      'Impeccably flat skimming, lime-based backing coats, and crisp architectural lines engineered as the enduring foundation for fine interiors.',
    image: IMAGES.aboutCraftsman,
    alt: 'Master plasterer hand-trowelling a smooth mineral lime plaster wall with stainless steel trowel',
    imagePosition: 'object-[center_30%]',
  },
  {
    id: 'venetian-plaster',
    number: '02',
    title: 'Venetian Plaster',
    category: 'Polished Mineral Stone',
    description:
      'Authentic multi-layer marble dust and slaked lime plaster burnished by hand to achieve deep tonal movement and a stone-like lustre.',
    image: IMAGES.heroVenetian,
    alt: 'Double-height charcoal Venetian plaster feature wall in a contemporary residence',
    imagePosition: 'object-center',
  },
  {
    id: 'decorative-finishes',
    number: '03',
    title: 'Decorative Finishes',
    category: 'Bespoke Textures',
    description:
      'Tailored textured limewashes, sculpted travertine impressions, and mineral coatings composed to respond gracefully to natural daylight.',
    image: IMAGES.decorativeFinishes,
    alt: 'Contemporary hallway and staircase finished in layered grey decorative lime plaster',
    imagePosition: 'object-center',
  },
  {
    id: 'liquid-metal-finishes',
    number: '04',
    title: 'Liquid Metal Finishes',
    category: 'Cold-Cast Metallurgy',
    description:
      'Real metal-infused architectural coatings in brushed pewter, gunmetal, and oxidised tones with tactile depth and subtle metallic sheen.',
    image: IMAGES.liquidMetal,
    alt: 'Brushed gunmetal liquid metal infused plaster wall under warm gallery lighting',
    imagePosition: 'object-center',
  },
  {
    id: 'seamless-surface-designs',
    number: '05',
    title: 'Seamless Surface Designs',
    category: 'Monolithic Microcement',
    description:
      'Waterproof, grout-free microcement walls, wetrooms, and continuous floors crafted for calm, uninterrupted architectural proportions.',
    image: IMAGES.seamlessMicrocement,
    alt: 'Minimalist seamless microcement wetroom with slate-grey walls and monolithic stone basin',
    imagePosition: 'object-center',
  },
  {
    id: 'tiling',
    number: '06',
    title: 'Tiling',
    category: 'Precision Stone & Porcelain',
    description:
      'Meticulous installation of large-format porcelain, natural limestone, and architectural ceramics with laser-true sightlines and mitred edges.',
    image: IMAGES.tilingPlastering,
    alt: 'Large-format slate grey porcelain floor tiling meeting skimmed plaster walls in North Yorkshire',
    imagePosition: 'object-center',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-venetian-monolith',
    title: 'Double-Height Charcoal Marmorino',
    discipline: 'Venetian Plaster',
    location: 'North Yorkshire',
    filterGroup: 'venetian-decorative',
    image: IMAGES.heroVenetian,
    alt: 'Full-height charcoal Venetian plaster chimney breast and living room wall',
    aspectClass: 'aspect-[16/11]',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-liquid-metal',
    title: 'Brushed Pewter Feature Wall',
    discipline: 'Liquid Metal Finish',
    location: 'Harrogate',
    filterGroup: 'liquid-seamless',
    image: IMAGES.liquidMetal,
    alt: 'Hand-trowelled brushed pewter liquid metal plaster feature wall',
    aspectClass: 'aspect-[4/5]',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-trowel-craft',
    title: 'Hand-Burnished Lime Coat',
    discipline: 'Traditional & Lime Plastering',
    location: 'Yorkshire Dales',
    filterGroup: 'plastering-tiling',
    image: IMAGES.aboutCraftsman,
    alt: 'Close-up of stainless steel trowel burnishing silky lime plaster',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 'gallery-microcement-wetroom',
    title: 'Monolithic Slate Wetroom',
    discipline: 'Seamless Surface Design',
    location: 'Ilkley',
    filterGroup: 'liquid-seamless',
    image: IMAGES.seamlessMicrocement,
    alt: 'Grout-free seamless microcement bathroom suite with recessed shadow lighting',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-staircase-lime',
    title: 'Sculpted Stairwell Mineral Wash',
    discipline: 'Decorative Finishes',
    location: 'Northallerton',
    filterGroup: 'venetian-decorative',
    image: IMAGES.decorativeFinishes,
    alt: 'Curved architectural staircase clad in cool grey textured decorative plaster',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'gallery-kitchen-porcelain',
    title: 'Large-Format Slate Porcelain & Cove',
    discipline: 'Tiling & Skimming',
    location: 'Malton',
    filterGroup: 'plastering-tiling',
    image: IMAGES.tilingPlastering,
    alt: 'Open-plan kitchen with dark slate floor tiles and precision plastered ceiling cove',
    aspectClass: 'aspect-[16/11]',
    objectPosition: 'object-center',
  },
];
