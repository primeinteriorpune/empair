export const CONTACT_INFO = {
  brand: 'Empire Interior',
  tagline: 'Crafting Royal Living Spaces',
  phoneDisplay: '+91 8585852398',
  phoneHref: 'tel:+918585852398',
  whatsappHref: 'https://wa.me/918585852398',
  email: 'empireinterior85@gmail.com',
  emailHref: 'mailto:empireinterior85@gmail.com',
  instagramHandle: '@empire__interior',
  instagramHref:
    'https://www.instagram.com/empire__interior?knvt=MW43bXkwbzRnb3M3Nw%3D%3D&utm_source=qr',
  serviceAreas: 'Delhi, NCR, Gurugram, Noida',
  hours: 'Mon–Sat, 9 AM – 8 PM',
};

export const LOGO_IMAGE = '/assets/empire-logo.png';

export const HERO_IMAGE =
  '/src/assets/images/hero_luxury_living_1798265600045.jpg';

export const ABOUT_IMAGE =
  '/src/assets/images/about_bespoke_craft_1798265600962.jpg';

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export const STATS: StatItem[] = [
  {
    value: 100,
    suffix: '+',
    label: 'Projects Completed',
    context: 'Residences & workspaces delivered',
  },
  {
    value: 99,
    suffix: '+',
    label: 'Happy Clients',
    context: 'Homeowners & commercial brands',
  },
  {
    value: 8,
    suffix: ' Years',
    label: 'Experience',
    context: 'Dedicated interior craftsmanship',
  },
];

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  icon: 'truck' | 'sofa' | 'wrench';
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'delivery',
    title: 'Free Delivery',
    description: 'Straight to your doorstep!',
    detail: 'Careful blanket-wrapped logistics and scheduled room-by-room placement across every commission.',
    icon: 'truck',
  },
  {
    id: 'custom',
    title: 'Customised Furniture',
    description: 'Tailored to your style!',
    detail: 'Made-to-measure sofas, beds, wardrobes, and walnut millwork finished in fabrics and veneers you select.',
    icon: 'sofa',
  },
  {
    id: 'installation',
    title: 'Free Installation',
    description: 'Hassle-free setup!',
    detail: 'Our in-house carpenters and site supervisors handle assembly, alignment, lighting checks, and final polish.',
    icon: 'wrench',
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  timeline: string;
  icon: 'home' | 'building' | 'chefHat' | 'layers' | 'briefcase' | 'key';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    index: '01',
    title: 'Residential Interior Design',
    shortDesc:
      'Complete luxury living rooms, master suites, dining lounges, and villas designed around how you live.',
    fullDesc:
      'From spatial layouts and false ceilings to marble finishes, ambient lighting, and bespoke upholstery, we craft cohesive residences that feel timeless, calm, and unmistakably yours.',
    deliverables: [
      '3D concept renders & floor planning',
      'Custom seating, beds & dining pieces',
      'Lighting, wallpaper & drapery curation',
      'Full on-site execution & styling',
    ],
    timeline: '6–10 weeks',
    icon: 'home',
  },
  {
    id: 'commercial',
    index: '02',
    title: 'Commercial Interior Design',
    shortDesc:
      'Showrooms, boutiques, hospitality lounges, and retail spaces built to leave a lasting impression.',
    fullDesc:
      'We translate your brand identity into architectural interiors with durable luxury finishes, thoughtful customer circulation, and signature display millwork.',
    deliverables: [
      'Brand-aligned spatial zoning',
      'Custom reception & display counters',
      'Acoustic & architectural lighting design',
      'Fast-track commercial fit-outs',
    ],
    timeline: '6–12 weeks',
    icon: 'building',
  },
  {
    id: 'kitchen',
    index: '03',
    title: 'Modular Kitchen Design',
    shortDesc:
      'Precision-built handleless kitchens with stone waterfall islands, smart corner units, and soft-close hardware.',
    fullDesc:
      'Engineered for daily cooking comfort and showroom beauty, our modular kitchens combine moisture-resistant boards, quartz or marble counters, and precision European hardware.',
    deliverables: [
      'Ergonomic L, U, parallel, or island layouts',
      'Water-resistant carcasses & PU/acrylic shutters',
      'Soft-close tandems, tall units & pantry pull-outs',
      'Integrated appliance & under-cabinet lighting',
    ],
    timeline: '3–5 weeks',
    icon: 'chefHat',
  },
  {
    id: 'wardrobes',
    index: '04',
    title: 'Customised Wardrobes & Storage',
    shortDesc:
      'Floor-to-ceiling sliding, hinged, and walk-in wardrobes tailored to every garment, watch, and accessory.',
    fullDesc:
      'Maximise bedroom and dressing space with smoked glass shutters, fluted timber panels, velvet-lined drawers, sensor LED strips, and custom internal organisers.',
    deliverables: [
      'Walk-in, sliding & hinged wardrobe systems',
      'Velvet jewellery trays & trouser pull-outs',
      'Warm internal motion-sensor LED lighting',
      'Matching vanity, dresser & TV console units',
    ],
    timeline: '2–4 weeks',
    icon: 'layers',
  },
  {
    id: 'office',
    index: '05',
    title: 'Office Interiors',
    shortDesc:
      'Executive cabins, boardrooms, and modern studios engineered for focus, acoustics, and authority.',
    fullDesc:
      'Whether designing a private home study or a full corporate floor, we pair solid wood desks, ergonomic seating, acoustic panelling, and backlit shelving for productive luxury.',
    deliverables: [
      'Executive desks & custom credenzas',
      'Conference tables with concealed cable management',
      'Acoustic wall slats & sound-dampening panels',
      'Task & indirect ambient lighting plans',
    ],
    timeline: '4–8 weeks',
    icon: 'briefcase',
  },
  {
    id: 'turnkey',
    index: '06',
    title: 'Turnkey Project Solutions',
    shortDesc:
      'Single-point accountability from bare shell to move-in handover, including civil, electrical, and furniture.',
    fullDesc:
      'Skip juggling multiple contractors. Our dedicated project managers coordinate design approvals, factory fabrication, civil work, electricals, painting, free delivery, and final installation.',
    deliverables: [
      'One dedicated project manager & timeline',
      'Civil, plumbing, false ceiling & electrical works',
      'Factory-finished furniture & on-site carpentry',
      'Deep-cleaned, move-in-ready handover',
    ],
    timeline: '8–14 weeks',
    icon: 'key',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Living Room'
  | 'Dining'
  | 'Mandir'
  | 'Bedroom'
  | 'Kitchen'
  | 'Office';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Living Room',
  'Dining',
  'Mandir',
  'Bedroom',
  'Kitchen',
  'Office',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  area: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
  orientation?: 'portrait' | 'landscape';
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'concept-shiva-lounge-mandir',
    title: 'Shiva-Parvati Lounge & Pichwai Mandir Concept',
    category: 'Living Room',
    location: 'Delhi NCR',
    area: '3D Design Render',
    year: '2026',
    description:
      'Bespoke living room concept pairing the illuminated Shiva-Parvati wall relief, espresso leather sofa, nesting marble-and-gold coffee tables, sculptural wave chandelier, and a custom Pichwai-motif pooja cabinet with cane shutters.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.30.24_PM_fc7176a6.jpeg',
    imageAlt:
      '3D interior design render of a living room featuring a Shiva-Parvati feature wall, brown leather sofa, nesting gold coffee tables, and Pichwai-art mandir unit',
    orientation: 'landscape',
  },
  {
    id: 'concept-marble-fireplace-tv',
    title: 'Marble Fireplace Media Wall Concept',
    category: 'Living Room',
    location: 'Delhi NCR',
    area: '3D Design Render',
    year: '2026',
    description:
      'Gold-veined white marble TV wall with curved edges, recessed linear fireplace, floating taupe storage console, warm backlit vertical display shelves, and seamless sightline into the dining suite.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.30.24_PM_e7217d7e.jpeg',
    imageAlt:
      '3D interior design render of a gold-veined marble TV wall with recessed fireplace, backlit shelving, and view into the dining room',
    orientation: 'landscape',
  },
  {
    id: 'concept-mirror-dining-suite',
    title: 'Sculpted Ceiling & Mirror Dining Concept',
    category: 'Dining',
    location: 'Delhi NCR',
    area: '3D Design Render',
    year: '2026',
    description:
      'Contemporary dining concept showcasing a diamond mirror and wood-grain accent wall, sculptural organic ceiling relief, dark marble dining table with curved cream chairs, and tinted glass crockery storage.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_5.30.24_PM_ec748131.jpeg',
    imageAlt:
      '3D interior design render of a luxury dining area with geometric mirror wall, sculpted circular ceiling, curved cream chairs, and glass crockery unit',
    orientation: 'landscape',
  },
  {
    id: 'champagne-display-bedroom',
    title: 'Glossy Champagne Bedroom & Display Wardrobe',
    category: 'Bedroom',
    location: 'Client Residence',
    area: 'Master Bedroom',
    year: '2026',
    description:
      'High-gloss champagne laminate wardrobes with arched recessed pulls and a central tinted glass display niche with warm LEDs, paired with a tufted headboard, full-height mirror, sculptural wall art, and cove ceiling.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.36_AM__2__ef8dc588.jpeg',
    imageAlt:
      'Modern champagne-beige bedroom with glossy wardrobes, backlit glass display niche, tufted camel headboard, and warm cove ceiling',
    orientation: 'portrait',
  },
  {
    id: 'parallel-modular-kitchen',
    title: 'Linear Profile Parallel Modular Kitchen',
    category: 'Kitchen',
    location: 'Client Residence',
    area: 'Parallel Kitchen',
    year: '2026',
    description:
      'Sleek parallel modular kitchen with dual linear ceiling profile LEDs, handleless beige acrylic base cabinets with black Gola profiles, crisp white countertops, tinted glass lift-up shutters, and warm under-cabinet task lighting.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.36_AM_06f59fc8.jpeg',
    imageAlt:
      'Modern parallel modular kitchen with dual linear LED ceiling lights, beige handleless cabinets, black profile trims, and white countertops',
    orientation: 'portrait',
  },
  {
    id: 'grand-living-art-lounge',
    title: 'Grand Living Lounge & Illuminated Art Wall',
    category: 'Living Room',
    location: 'Client Residence',
    area: 'Wide Living View',
    year: '2026',
    description:
      'Wide perspective of the completed living hall showcasing the softly backlit Shiva-Parvati 3D relief wall, tan leather recliner and sofa ensemble, tiered crystal chandelier, directional track lights, and fluted walnut TV console.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.38_AM__1__fbf9ac5d.jpeg',
    imageAlt:
      'Wide view of luxury completed living room featuring backlit Shiva-Parvati mural, tan leather recliner set, crystal chandelier, and marble TV unit',
    orientation: 'portrait',
  },
  {
    id: 'living-hall-handover',
    title: 'Contemporary Family Living Hall',
    category: 'Living Room',
    location: 'Client Residence',
    area: 'Recent Project',
    year: '2026',
    description:
      'Completed living room featuring a custom walnut fluted TV wall with marble back panel, tan leather seating with recliner, crystal chandelier, track lighting, and layered curtains.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.37_AM__1__5aee3b01.jpeg',
    imageAlt:
      'Completed luxury living room by Empire Interior with tan leather sofa, fluted walnut TV unit, crystal chandelier, and custom mural wall',
    orientation: 'portrait',
  },
  {
    id: 'shiva-parvati-wall',
    title: 'Sculptural Shiva-Parvati Feature Wall',
    category: 'Living Room',
    location: 'Client Residence',
    area: 'Custom Art Wall',
    year: '2026',
    description:
      'Hand-finished monochrome 3D Ardhanarishvara relief mural accented with metallic gold detailing, framed by sleek matte paneling and directional ceiling track lighting.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.43_AM_e5205373.jpeg',
    imageAlt:
      'Custom 3D black and white Shiva-Parvati wall relief artwork with gold accents behind a tan leather sofa',
    orientation: 'portrait',
  },
  {
    id: 'krishna-mandir-unit',
    title: 'Backlit Krishna Pooja Mandir Unit',
    category: 'Mandir',
    location: 'Client Residence',
    area: 'Custom Temple',
    year: '2026',
    description:
      'Custom-built home mandir with a warmly backlit Lord Krishna panel, fluted glass bi-fold doors, hanging brass bells, pull-out diya tray, and matte drawers with floral brass knobs.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.40_AM__2__546c8494.jpeg',
    imageAlt:
      'Custom backlit Krishna pooja mandir cabinet with fluted glass doors, brass bells, and storage drawers',
    orientation: 'portrait',
  },
  {
    id: 'geometric-dining-wall',
    title: 'Geometric Mirror Dining Suite',
    category: 'Dining',
    location: 'Client Residence',
    area: 'Dining Area',
    year: '2026',
    description:
      'Bespoke diamond-pattern mirror and wood-grain wall panelling paired with a marble-top dining table, cream upholstered chairs, smoked glass crockery unit, and circular backlit chandelier fan.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.42_AM_dc2f2bec.jpeg',
    imageAlt:
      'Modern dining space featuring geometric mirror wall, marble dining table, cream chairs, and smoked glass cabinet',
    orientation: 'portrait',
  },
  {
    id: 'cove-bedroom-wardrobe',
    title: 'Warm Cove Bedroom & Glass Wardrobe',
    category: 'Bedroom',
    location: 'Client Residence',
    area: 'Master Suite',
    year: '2026',
    description:
      'Curved false ceiling with warm perimeter cove LEDs, floating walnut bed frame with under-bed ambient glow, vertical tufted beige headboard, and tinted smoked-glass sliding wardrobe.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.36_AM__1__01163a3a.jpeg',
    imageAlt:
      'Custom bedroom with curved warm LED cove ceiling, floating wooden bed, tufted headboard, and smoked glass sliding wardrobe',
    orientation: 'portrait',
  },
  {
    id: 'open-dining-lounge',
    title: 'Open-Plan Dining & Crockery Lounge',
    category: 'Dining',
    location: 'Client Residence',
    area: 'Dining & Kitchen',
    year: '2026',
    description:
      'Six-seater marble dining ensemble with ribbed cream chairs and gold-tipped legs, framed by smoked glass display storage with seamless flow to the modular kitchen and pooja room.',
    image:
      '/assets/aistudio/WhatsApp_Image_2026-12-26_at_11.13.42_AM__2__7cd6d054.jpeg',
    imageAlt:
      'Open-plan luxury dining room with gold-tipped cream velvet chairs, marble table, smoked glass crockery cabinet, and view of mandir',
    orientation: 'portrait',
  },
  {
    id: 'crown-penthouse',
    title: 'The Crown Double-Height Lounge',
    category: 'Living Room',
    location: 'South Delhi',
    area: '2,400 sq ft',
    year: '2025',
    description:
      'Fluted American walnut wall panelling, brushed brass inlays, a custom curved charcoal velvet sofa, and Nero Marquina marble centre table.',
    image: HERO_IMAGE,
    imageAlt:
      'Luxury double-height living room with walnut fluted wall paneling, dark velvet curved sofa, and sculptural gold chandelier',
    orientation: 'landscape',
  },
  {
    id: 'imperial-dining',
    title: 'Smoked Oak Dining Sanctuary',
    category: 'Dining',
    location: 'Gurugram',
    area: '1,150 sq ft',
    year: '2025',
    description:
      'Custom dark marble dining table with inlaid brass geometry, tailored cognac leather chairs, and backlit architectural display cabinetry.',
    image: ABOUT_IMAGE,
    imageAlt:
      'Bespoke luxury dining lounge featuring dark marble table with brass inlay and cognac leather chairs',
    orientation: 'landscape',
  },
  {
    id: 'hearth-suite',
    title: 'Travertine Hearth Living Room',
    category: 'Living Room',
    location: 'Noida Extension',
    area: '1,680 sq ft',
    year: '2024',
    description:
      'Custom matte-lacquer media cabinetry paired with warm walnut slats, a recessed fireplace in travertine stone, and champagne silk flooring.',
    image: '/src/assets/images/portfolio_living_royal_1798265601082.jpg',
    imageAlt:
      'Custom living room entertainment wall with walnut slats, travertine fireplace, and brass side tables',
    orientation: 'landscape',
  },
  {
    id: 'velvet-master',
    title: 'Noir & Gold Master Bedroom',
    category: 'Bedroom',
    location: 'Mumbai',
    area: '640 sq ft',
    year: '2025',
    description:
      'Floor-to-ceiling tufted charcoal suede headboard framed with brushed brandy gold channels, floating walnut nightstands, and fluted glass pendants.',
    image: '/src/assets/images/portfolio_bedroom_suite_1798265601305.jpg',
    imageAlt:
      'Luxury master bedroom with tufted charcoal suede headboard, brandy gold trim, and warm pendant lamps',
    orientation: 'landscape',
  },
  {
    id: 'obsidian-kitchen',
    title: 'Obsidian Marble Island Kitchen',
    category: 'Kitchen',
    location: 'Bengaluru',
    area: '420 sq ft',
    year: '2025',
    description:
      'Handleless matte obsidian modular cabinetry with fluted walnut overhead units, bookmatched black-and-gold marble island, and brass fixtures.',
    image: '/src/assets/images/portfolio_modular_kitchen_1798265602328.jpg',
    imageAlt:
      'Ultra-luxury modular kitchen with matte black cabinets, fluted walnut accents, and veined marble waterfall island',
    orientation: 'landscape',
  },
  {
    id: 'sovereign-study',
    title: 'Sovereign Executive Suite',
    category: 'Office',
    location: 'Pune',
    area: '880 sq ft',
    year: '2024',
    description:
      'Solid dark walnut and brushed brass executive desk backed by floor-to-ceiling illuminated bookshelves and acoustic charcoal wall panels.',
    image: '/src/assets/images/portfolio_executive_office_1798265602642.jpg',
    imageAlt:
      'Luxury executive office with solid walnut desk, leather chair, and backlit custom bookshelves',
    orientation: 'landscape',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Free Consultation',
    description:
      'We visit your space or meet online to understand your vision, lifestyle, measurements, and budget.',
  },
  {
    step: '02',
    title: 'Design & Planning',
    description:
      'Our designers deliver tailored floor layouts, 3D visualisations, lighting plans, and transparent quotations.',
  },
  {
    step: '03',
    title: 'Material Selection',
    description:
      'Touch and choose curated Italian marbles, solid woods, veneers, hardware, fabrics, and matte finishes.',
  },
  {
    step: '04',
    title: 'Manufacturing',
    description:
      'Every piece of furniture and modular unit is precision-crafted in our workshop with strict quality checks.',
  },
  {
    step: '05',
    title: 'Delivery & Installation',
    description:
      'Enjoy free doorstep delivery, hassle-free installation by our experts, and a spotless final handover.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  project: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'r-sharma',
    name: 'Rajesh Sharma',
    location: 'New Delhi',
    project: '4BHK Penthouse Turnkey',
    rating: 5,
    quote:
      'Empire Interior transformed our bare 4BHK into a calm, hotel-grade residence. From the walnut living wall to the modular kitchen, delivery was right on schedule and installation cost us nothing extra.',
  },
  {
    id: 'p-patel',
    name: 'Priya Patel',
    location: 'Gurugram',
    project: 'Modular Kitchen & Wardrobes',
    rating: 5,
    quote:
      'The marble island kitchen and walk-in wardrobe exceeded every 3D render they showed us. Every soft-close drawer feels solid, and the finishing quality gave our family real confidence to invest.',
  },
  {
    id: 'a-deshmukh',
    name: 'Amit Deshmukh',
    location: 'Pune',
    project: 'Executive Office Suite',
    rating: 5,
    quote:
      'Our leadership floor needed authority without feeling cold. Their solid walnut desks, acoustic panelling, and warm gallery lighting completely changed how clients experience our studio.',
  },
  {
    id: 's-verma',
    name: 'Sunita Verma',
    location: 'Noida',
    project: 'Customised Living & Master Bedroom',
    rating: 5,
    quote:
      'We wanted bespoke sofa dimensions and a tufted master headboard with subtle gold trim. Their team brought material swatches home, delivered free, and left the rooms spotless after setup.',
  },
];
