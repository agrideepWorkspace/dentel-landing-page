export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  theme: 'light' | 'dark' | 'surgical';
  duration: string;
  anesthesia: string;
  recovery: string;
  description: string;
  indications: string[];
}

export interface ImplantMethod {
  id: string;
  title: string;
  shortDescription: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  timeline: string;
  precision: string;
  fullDescription: string;
  stages: string[];
  advantages: string[];
}

export interface IndicationItem {
  id: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  protocol: string;
  title: string;
  duration: string;
  summary: string;
  outcome: string;
}

export interface PatientReview {
  id: string;
  patient: string;
  procedure: string;
  date: string;
  quote: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  points: string[];
}

export const DOCTOR_PORTRAIT_URL = '/src/assets/images/doctor_hero_cutout.png';
export const JAW_3D_MODEL_URL = '/src/assets/images/jaw_3d_model_1797164954298.jpg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'bone-plastic',
    title: 'Bone Grafting',
    subtitle: 'Restoring jawbone volume prior to implantation',
    image: '/src/assets/images/service_bone_plastic_1797165808482.jpg',
    theme: 'light',
    duration: '60–90 min',
    anesthesia: 'Local or sedation',
    recovery: '5–7 days',
    description:
      'Microsurgical restoration of lost alveolar bone volume to create a dense, stable foundation for long-term dental implant placement.',
    indications: [
      'Long-standing tooth loss accompanied by alveolar ridge resorption',
      'Insufficient bone height or width identified on 3D CBCT scans',
      'Site preparation for staged or immediate dental implant protocols',
    ],
  },
  {
    id: 'gum-recession',
    title: 'Gum Recession Grafting',
    subtitle: 'Microsurgical root coverage & tissue care',
    image: '/src/assets/images/service_gum_recession_1797164950841.jpg',
    theme: 'dark',
    duration: '45–75 min',
    anesthesia: 'Local anesthesia',
    recovery: '7–10 days',
    description:
      'Optical-magnified periodontal microsurgery restores a natural gingival contour, eliminates thermal sensitivity, and protects exposed tooth roots.',
    indications: [
      'Visible crown elongation and exposed cervical root surfaces',
      'Heightened tooth sensitivity to cold or acidic foods',
      'Prevention of wedge-shaped defects and aesthetic smile-line refinement',
    ],
  },
  {
    id: 'tooth-extraction',
    title: 'Tooth Extraction',
    subtitle: 'Atraumatic removal when preservation fails',
    image: '/src/assets/images/service_tooth_extraction_1797164952461.jpg',
    theme: 'surgical',
    duration: '20–50 min',
    anesthesia: 'Local or IV sedation',
    recovery: '3–5 days',
    description:
      'Atraumatic removal of teeth of any complexity—including impacted or malpositioned wisdom teeth—while preserving socket walls for future implants.',
    indications: [
      'Impacted, horizontal, or atypically positioned wisdom teeth',
      'Chronic periapical lesions and vertical root fractures',
      'Planned surgical clearance prior to implant or prosthetic care',
    ],
  },
  {
    id: 'implant-placement',
    title: 'Dental Implants',
    subtitle: '3D-guided protocols of any complexity',
    image: '/src/assets/images/service_implant_3d_1797164953705.jpg',
    theme: 'light',
    duration: '30–90 min',
    anesthesia: 'Local or sedation',
    recovery: '3–7 days',
    description:
      'Placement of Swiss Straumann and Nobel Biocare implant systems using custom 3D surgical templates for sub-millimeter anatomical precision.',
    indications: [
      'Replacement of a single missing tooth or multiple adjacent teeth',
      'Full-arch fixed prosthetic rehabilitation (All-on-4 / All-on-6)',
      'Upgrading failing bridges or unstable removable dentures',
    ],
  },
  {
    id: 'gbr',
    title: 'Guided Bone Regeneration',
    subtitle: 'Targeted bone matrix growth under membrane',
    image: '/src/assets/images/service_bone_regeneration_1797164953155.jpg',
    theme: 'dark',
    duration: '60–110 min',
    anesthesia: 'Local or sedation',
    recovery: '7–10 days',
    description:
      'Biocompatible bone matrices combined with collagen barrier membranes stimulate predictable regeneration of dense, vital host bone.',
    indications: [
      'Pronounced horizontal or vertical bone deficiency at the implant site',
      'Bony defects following traumatic extractions or cyst removal',
      'Building durable circumferential bone support around implants',
    ],
  },
];

export const IMPLANT_METHODS: ImplantMethod[] = [
  {
    id: 'all-on-4',
    title: 'All-on-4®',
    shortDescription:
      'Full-arch restoration on 4 implants. Ideal for complete tooth loss—allowing you to leave removable dentures behind.',
    position: 'top-left',
    timeline: 'Fixed teeth in 1–3 days',
    precision: 'Digital CBCT 3D planning',
    fullDescription:
      'A proven full-arch rehabilitation protocol where two anterior implants are placed vertically and two posterior implants at up to 45° angulation—bypassing sinuses and nerve canals without extensive grafting.',
    stages: [
      '3D CBCT diagnostics, digital photography, and virtual smile design',
      'Atraumatic removal of hopeless teeth and placement of 4 implants in one visit',
      'Delivery of a fixed provisional bridge on surgery day or within 24–72 hours',
      'Transition to a final zirconia or ceramic prosthesis after full osseointegration',
    ],
    advantages: [
      'Complete freedom from loose removable dentures and adhesives',
      'Balanced, physiological distribution of chewing forces across the jaw',
      'Fewer surgical appointments and accelerated return to normal life',
    ],
  },
  {
    id: 'immediate',
    title: 'Immediate Implants',
    shortDescription:
      'The implant is placed directly into the socket after extraction, reducing surgeries and total treatment time.',
    position: 'top-right',
    timeline: 'Single surgical stage',
    precision: 'Preserves gum architecture',
    fullDescription:
      'A tissue-conserving protocol that combines gentle tooth extraction with simultaneous implant placement. In the aesthetic zone, a custom provisional crown can be attached the very same day.',
    stages: [
      '3D CBCT evaluation of surrounding bone walls and soft tissue thickness',
      'Atraumatic extraction preserving intact buccal and lingual socket walls',
      'Primary-stability implant placement and custom healing abutment or temporary crown',
    ],
    advantages: [
      'One anesthesia session and one healing period instead of two',
      'Preservation of the natural scalloped gingival margin and papillae',
      'Shortens overall restoration timeline by 3 to 4 months',
    ],
  },
  {
    id: 'classic',
    title: 'Two-Stage Implants',
    shortDescription:
      'Performed in two predictable phases: implant placement first, followed by the final crown once integrated.',
    position: 'bottom-left',
    timeline: '2–4 months to final crown',
    precision: 'Maximum clinical predictability',
    fullDescription:
      'The time-tested gold standard of implant dentistry, particularly valuable when bone density is reduced or simultaneous bone grafting is required.',
    stages: [
      'Precision implant placement beneath a tension-free protective gingival seal',
      'Undisturbed osseointegration phase lasting 8–16 weeks',
      'Uncovering, soft-tissue sculpting, and delivery of a custom ceramic crown',
    ],
    advantages: [
      'Highest long-term survival rates even in complex anatomical cases',
      'Full protection from premature occlusal forces during healing',
      'Durable functional and aesthetic stability designed to last decades',
    ],
  },
  {
    id: 'guided',
    title: '3D-Guided Surgery',
    shortDescription:
      'A digital 3D model maps every implant position, angle, and depth before the procedure even begins.',
    position: 'bottom-right',
    timeline: '0.1 mm placement precision',
    precision: 'Custom 3D surgical guide',
    fullDescription:
      'Minimally invasive flapless or micro-incision surgery. By merging CBCT bone scans with optical surface impressions, a 3D-printed surgical template guides instrumentation along the exact prosthetic axis.',
    stages: [
      'Cone-beam 3D tomography combined with optical intraoral 3D scanning',
      'Virtual implant positioning aligned to the ideal final crown design',
      '3D printing of a sterilized patient-specific surgical guide',
      'Rapid, atraumatic implant placement through precision guide sleeves',
    ],
    advantages: [
      'Minimal soft-tissue trauma with virtually zero post-op swelling',
      'Chair time reduced by up to 50% compared to freehand surgery',
      'Eliminates angular deviation from the restorative treatment plan',
    ],
  },
];

export const ALL_ON_4_INDICATIONS: IndicationItem[] = [
  {
    id: 'no-denture',
    title: 'Freedom from Dentures',
    description:
      'When removable plates rub, shift, or interfere with comfortable chewing and clear speech every day.',
  },
  {
    id: 'full-edentulism',
    title: 'Complete Tooth Loss',
    description: 'All natural teeth have been lost across the upper arch, lower arch, or both.',
  },
  {
    id: 'most-destroyed',
    title: 'Severely Compromised Teeth',
    description: 'Remaining teeth lack structural support to rebuild a stable, lasting smile.',
  },
  {
    id: 'hopeless-teeth',
    title: 'Non-Restorable Dentition',
    description: 'When extraction and full-arch replacement become the healthiest long-term choice.',
  },
  {
    id: 'short-timeline',
    title: 'Fast Recovery Timeline',
    description: 'In eligible cases, a fixed provisional bridge is placed on the day of surgery.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-1',
    protocol: 'All-on-4® · Upper & Lower Arches',
    title: 'Full-arch rehabilitation in severe bone atrophy without sinus lifting',
    duration: 'Fixed bridge in 48 hours',
    summary:
      'Patient presented with failing fixed bridges and advanced periodontitis. Digital 3D planning enabled angled placement of 4 Straumann implants per arch without invasive sinus grafting.',
    outcome: 'Full restoration of chewing power and natural facial aesthetics in a single surgical stage.',
  },
  {
    id: 'case-2',
    protocol: 'Immediate Implant · Aesthetic Zone',
    title: 'Central incisor replacement with same-day provisional crown',
    duration: '1 visit · 65 minutes',
    summary:
      'Following a vertical root fracture of an upper central incisor, atraumatic extraction, immediate implant placement, connective tissue grafting, and a fixed temporary crown were completed in one session.',
    outcome: '100% preservation of natural gingival papillae with zero social downtime.',
  },
  {
    id: 'case-3',
    protocol: '3D-Guided Surgery + GBR',
    title: 'Posterior molar restoration using a custom 3D surgical template',
    duration: '40-minute procedure',
    summary:
      'Combined horizontal ridge deficiency managed via Guided Bone Regeneration with a collagen membrane alongside template-guided placement of two posterior implants.',
    outcome: 'Minimal post-op swelling, solid osseointegration, and monolithic zirconia crowns.',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    patient: 'Alex K.',
    procedure: 'All-on-4 Full-Arch Restoration',
    date: 'February 2026',
    quote:
      'My biggest fear was surgery and going weeks without teeth. Dr. Bocharov walked me through the 3D plan before we even started. Within 48 hours I walked out with fixed teeth and natural speech.',
  },
  {
    id: 'rev-2',
    patient: 'Elena M.',
    procedure: 'Microsurgical Gum Recession Grafting',
    date: 'January 2026',
    quote:
      'Remarkably delicate, meticulous work. Cold sensitivity vanished completely, and my gumline looks even and completely natural. Recovery was calm and virtually painless.',
  },
  {
    id: 'rev-3',
    patient: 'David S.',
    procedure: 'Impacted Wisdom Tooth & Guided Implant',
    date: 'December 2025',
    quote:
      'Calm confidence and precision at every step. My impacted wisdom tooth was removed in 25 minutes with zero complications, followed later by a seamless 3D-guided implant.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    category: 'Surgical Planning',
    readTime: '4 min read',
    title: 'Why 3D Surgical Guides Outperform Freehand Dental Implant Placement',
    excerpt:
      'Digital modeling calculates implant angle, depth, and proximity to nerve canals before you ever sit in the surgical chair.',
    points: [
      'Minimally invasive approach with faster, calmer recovery',
      'Implant positioning aligned to 0.1 mm prosthetic accuracy',
      'Predictable crown aesthetics verified prior to surgery',
    ],
  },
  {
    id: 'blog-2',
    category: 'All-on-4 & All-on-6',
    readTime: '5 min read',
    title: 'When All-on-4 Is Truly Indicated—and When Natural Teeth Can Be Saved',
    excerpt:
      'Full-arch implantology is never a one-size-fits-all shortcut; it is a strict clinical protocol guided by 3D diagnostics.',
    points: [
      'Every remaining tooth is carefully evaluated via CBCT imaging first',
      'Ideal when teeth are missing or structurally non-restorable',
      'Immediate fixed provisional bridges restore function within days',
    ],
  },
];
