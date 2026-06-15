export type PropertyStatus = 'available' | 'reserved' | 'sold';

export interface Property {
  id: string;
  titleEn: string;
  titleSw: string;
  region: string;
  district: string;
  size: string;
  price: number;
  oldPrice?: number;
  status: PropertyStatus;
  image: string;
  refCode: string;
}

export const properties: Property[] = [
  {
    id: 'bagamoyo-plots',
    titleEn: 'Bagamoyo Plots',
    titleSw: 'Viwanja vya Bagamoyo',
    region: 'Pwani',
    district: 'Bagamoyo',
    size: '400 sqm',
    price: 5800000,
    status: 'available',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
    refCode: 'VRE-BG-014',
  },
  {
    id: 'mkuranga-residential',
    titleEn: 'Mkuranga Residential Land',
    titleSw: 'Kiwanja cha Makazi Mkuranga',
    region: 'Pwani',
    district: 'Mkuranga',
    size: '600 sqm',
    price: 4500000,
    status: 'available',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
    refCode: 'VRE-MK-027',
  },
  {
    id: 'kigamboni-investment',
    titleEn: 'Kigamboni Investment Plot',
    titleSw: 'Kiwanja cha Uwekezaji Kigamboni',
    region: 'Dar es Salaam',
    district: 'Kigamboni',
    size: '933 sqm',
    price: 12000000,
    status: 'reserved',
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop',
    refCode: 'VRE-KG-009',
  },
  {
    id: 'pwani-farm-land',
    titleEn: 'Pwani Farm Land',
    titleSw: 'Shamba la Pwani',
    region: 'Pwani',
    district: 'Chalinze',
    size: '5 Acres',
    price: 3900000,
    status: 'available',
    image:
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop',
    refCode: 'VRE-PW-041',
  },
];

export interface OfferProperty {
  id: string;
  titleEn: string;
  titleSw: string;
  region: string;
  size: string;
  oldPrice: number;
  newPrice: number;
  image: string;
}

export const offerProperties: OfferProperty[] = [
  {
    id: 'kigamboni-offer',
    titleEn: 'Kigamboni Beachside Plot',
    titleSw: 'Kiwanja cha Kigamboni Karibu na Bahari',
    region: 'Kigamboni, Dar es Salaam',
    size: '400 sqm',
    oldPrice: 7000000,
    newPrice: 5800000,
    image:
      'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'bagamoyo-offer',
    titleEn: 'Bagamoyo Road Frontage Plot',
    titleSw: 'Kiwanja cha Bagamoyo Karibu na Barabara',
    region: 'Bagamoyo, Pwani',
    size: '400 sqm',
    oldPrice: 8800000,
    newPrice: 6200000,
    image:
      'https://images.unsplash.com/photo-1605146769289-440113cc3d00?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'mbweni-offer',
    titleEn: 'Mbweni Hospital Road Plot',
    titleSw: 'Kiwanja cha Mbweni Karibu na Hospitali',
    region: 'Mbweni, Dar es Salaam',
    size: '900 sqm',
    oldPrice: 16000000,
    newPrice: 13000000,
    image:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  reviewEn: string;
  reviewSw: string;
  rating: number;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Salma Mkwizu',
    location: 'Dar es Salaam',
    reviewEn:
      'I was buying from London and was nervous about being scammed. The team sent a video of the actual plot, verified the title at the registry, and arranged everything for my brother to sign on my behalf.',
    reviewSw:
      'Nilikuwa ninanunua kutoka London na nilikuwa na wasiwasi wa kuhujumiwa. Timu ilinitumia video ya kiwanja halisi, wakahakiki hati kwa msajili, na kupanga kila kitu kwa kaka yangu kusaini kwa niaba yangu.',
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 't2',
    name: 'Juma Hassan',
    location: 'Mkuranga, Pwani',
    reviewEn:
      'The site visit changed everything for me. I had looked at three other plots online that turned out to have boundary disputes. This one was exactly as described, beacons and all.',
    reviewSw:
      'Ziara ya kiwanja ilinibadilishia mtazamo. Nilikuwa nimeona viwanja vingine vitatu mtandaoni vilivyokuwa na migogoro ya mipaka. Hiki kilikuwa sawa kabisa na maelezo, pamoja na alama za mipaka.',
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 't3',
    name: 'Grace Mwakalinga',
    location: 'Kigamboni, Dar es Salaam',
    reviewEn:
      'Flexible payment plan made this possible for us. We paid in three instalments over four months and the team kept us updated at every stage with no pressure.',
    reviewSw:
      'Mpango wa malipo wa awamu uliwezesha sisi. Tulilipa kwa awamu tatu kwa miezi minne na timu ilitujulisha kila hatua bila kutubana.',
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 't4',
    name: 'Daniel Mushi',
    location: 'Chalinze, Pwani',
    reviewEn:
      'Bought five acres for farming. The survey plan and offer letter were ready before I even finished my final payment. Professional from start to finish.',
    reviewSw:
      'Nilinunua ekari tano kwa kilimo. Ramani ya upimaji na barua ya toleo zilikuwa tayari kabla sijakamilisha malipo yangu ya mwisho. Weledi kutoka mwanzo hadi mwisho.',
    rating: 4,
    image:
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop',
  },
];

export interface RegionPin {
  id: string;
  name: string;
  x: number;
  y: number;
  listings: number;
}

export const regionPins: RegionPin[] = [
  { id: 'dar', name: 'Dar es Salaam', x: 76, y: 62, listings: 18 },
  { id: 'pwani', name: 'Pwani', x: 68, y: 50, listings: 24 },
  { id: 'morogoro', name: 'Morogoro', x: 52, y: 48, listings: 9 },
  { id: 'tanga', name: 'Tanga', x: 70, y: 28, listings: 6 },
  { id: 'arusha', name: 'Arusha', x: 56, y: 12, listings: 4 },
  { id: 'mwanza', name: 'Mwanza', x: 30, y: 18, listings: 5 },
  { id: 'dodoma', name: 'Dodoma', x: 46, y: 40, listings: 3 },
];

export interface GalleryItem {
  id: string;
  category: 'properties' | 'visits' | 'customers' | 'projects';
  image: string;
  captionEn: string;
  captionSw: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    category: 'properties',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
    captionEn: 'Open plot, Bagamoyo',
    captionSw: 'Kiwanja wazi, Bagamoyo',
  },
  {
    id: 'g2',
    category: 'visits',
    image:
      'https://images.unsplash.com/photo-1600880292089-90a7a086ee7d?q=80&w=800&auto=format&fit=crop',
    captionEn: 'Boundary walk with consultant',
    captionSw: 'Kutembea mipaka na mshauri',
  },
  {
    id: 'g3',
    category: 'customers',
    image:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop',
    captionEn: 'Handover day, Mkuranga',
    captionSw: 'Siku ya makabidhiano, Mkuranga',
  },
  {
    id: 'g4',
    category: 'projects',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    captionEn: 'Access road under construction',
    captionSw: 'Barabara ya kufikia ikiwa inajengwa',
  },
  {
    id: 'g5',
    category: 'properties',
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop',
    captionEn: 'Investment plot, Kigamboni',
    captionSw: 'Kiwanja cha uwekezaji, Kigamboni',
  },
  {
    id: 'g6',
    category: 'visits',
    image:
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=800&auto=format&fit=crop',
    captionEn: 'Client transport van on site',
    captionSw: 'Gari la usafiri la wateja kiwanjani',
  },
  {
    id: 'g7',
    category: 'customers',
    image:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop',
    captionEn: 'Family receiving title deed',
    captionSw: 'Familia ikipokea hati miliki',
  },
  {
    id: 'g8',
    category: 'projects',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop',
    captionEn: 'New survey beacons placed',
    captionSw: 'Alama mpya za mipaka zikiwekwa',
  },
];
