// All page copy and project data live here, so text can change without touching layout.

export const studio = {
  name: "KARW Studio Pvt. Ltd.",
  email: "Team@karwstudio.com",
  phones: [
    { label: "+91 96200 70071", href: "tel:+919620070071" },
    { label: "+91 63604 48860", href: "tel:+916360448860" },
  ],
  map: "https://www.google.com/maps/search/?api=1&query=12.919531,77.64824",
  handbook: "https://heyzine.com/flip-book/62cfcf138a.html",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/karw_studio" },
    { label: "YouTube", href: "https://www.youtube.com/@KARWStudio24" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/karw" },
  ],
};

export const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Studio", href: "/#studio" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
];

export type Shot = { src: string; caption: string; w: number; h: number };
export type Project = {
  id: string;
  slug: string;
  name: string;
  meta: string;
  text: string;
  kind: "photos" | "3D views";
  shots: Shot[];
  story: { lead: string; sections: { title: string; text: string }[] };
  video?: { id: string; title: string };
};

const s = (src: string, caption: string, w: number, h: number): Shot => ({
  src: `/img/${src}.webp`,
  caption,
  w,
  h,
});

export const projects = {
  nvt: {
    id: "nvt",
    slug: "nvt-symphony-of-orchards",
    name: "NVT Symphony of Orchards",
    meta: "Modern Kashmiri villa",
    text: "Scandinavian minimalism meets Kashmiri craftsmanship. Slatted timber ceilings, a carved walnut bed and a TV wall that curves into the pooja unit, all held together by one quiet, neutral palette.",
    kind: "photos",
    shots: [
      s("nvt-living", "Living area", 2000, 1333),
      s("nvt-dining-front", "Dining area", 1865, 1365),
      s("nvt-dining", "Dining area, towards the kitchen", 1849, 1365),
      s("nvt-ceiling", "Slatted timber ceiling", 2000, 1333),
      s("nvt-console", "Console and mirror", 1365, 1893),
      s("nvt-stair", "Staircase light", 1333, 2000),
      s("nvt-kitchen", "Kitchen", 1931, 1365),
      s("nvt-lounge", "Lounge with coffered ceiling", 2000, 1333),
      s("nvt-master", "Master bedroom", 2000, 1333),
      s("nvt-parents", "Parents’ bedroom, carved walnut bed", 2000, 1333),
      s("nvt-relief", "Relief wall and console", 2000, 1357),
      s("nvt-living-2", "Living area, towards the dining space", 2000, 1333),
      s("nvt-dining-detail", "Crockery cabinets and leaf-shaped light", 1314, 2000),
      s("nvt-kitchen-2", "Kitchen, by the window", 2000, 1239),
      s("nvt-passage", "Passage to the kitchen", 1365, 1870),
      s("nvt-understair", "Storage under the stairs", 2000, 1333),
      s("nvt-kids", "Kids’ bedroom with a LEGO-inspired wall", 1040, 1207),
      s("nvt-parents-2", "Parents’ bedroom, wardrobe and TV unit", 2000, 1333),
      s("nvt-parents-3", "Parents’ bedroom", 2000, 1333),
      s("nvt-guest", "Guest bedroom", 2000, 1357),
      s("nvt-guest-detail", "Bedside detail", 1365, 1918),
      s("nvt-master-2", "Master bedroom, towards the mirror", 2000, 1333),
      s("nvt-master-3", "Master bedroom with cove ceiling", 2000, 1333),
      s("nvt-wardrobe", "Wardrobe with printed panels", 1365, 1893),
    ],
    story: {
      lead: "A residence that celebrates the harmony of Scandinavian minimalism and Kashmiri craftsmanship: contemporary elegance with cultural depth.",
      sections: [
        { title: "Foyer and living area", text: "The common space brings a sleek TV console and the pooja unit together in a single curved installation, blending spirituality and entertainment with visual continuity. A neutral material palette and sculptural lighting add warmth and calm." },
        { title: "Dining area", text: "The lightness of Scandinavian design meets traditional Kashmiri detailing. Slatted wooden ceilings, soft beige tones and natural textures form a serene yet rooted dining experience." },
        { title: "Kitchen", text: "A functional, refined layout that continues the home’s design language of simplicity, material balance and spatial flow." },
        { title: "Kids’ bedroom", text: "Designed for a boy and a girl, this LEGO-inspired room uses soft pastel blues and pinks. Smart storage, two study stations and warm lighting make it both practical and fun." },
        { title: "Parents’ bedroom", text: "Traditional woodwork with modern function: a solid carved walnut bed, textured beige walls, floral art and soft ambient lighting. A floating TV unit and a wardrobe with damask fabric panels complete the classic yet contemporary mood." },
        { title: "Guest bedroom", text: "Echoing the calm of the parents’ suite, this room combines neutral tones and handcrafted details for a comfortable, timeless stay." },
        { title: "Master bedroom", text: "Designed for a working couple, with understated luxury. The wardrobes feature ikat-inspired printed panels, and beige with pastel blue creates a restful retreat. Cove lighting softens the room further." },
      ],
    },
    video: { id: "k-rRVeCqR8w", title: "Interior project walkthrough: NVT Symphony of Orchards" },
  },
  marpalli: {
    id: "marpalli",
    slug: "marpalli-builders-office-space-kalaburagi",
    name: "Marpalli Builders",
    meta: "Upcoming office, Kalaburagi",
    text: "An office that greets you like a hotel. A textured-glass desk stands against dramatic green marble, arched screens filter the view, and the waiting area is set out for conversation.",
    kind: "3D views",
    shots: [
      s("marpalli-arches", "Waiting area with arched screens", 1617, 1152),
      s("marpalli-reception", "Reception", 1604, 1142),
      s("marpalli-lobby", "Arrival", 2000, 1134),
      s("marpalli-waiting", "Waiting area", 1632, 1152),
      s("marpalli-sofa", "Waiting area, towards reception", 1492, 1063),
    ],
    story: {
      lead: "A contemporary luxury workspace inspired by Italian design, Neo-Deco geometry and biomorphic forms.",
      sections: [
        { title: "The idea", text: "The design moves beyond the conventional corporate interior. It is a workplace that feels professional and purposeful, with the warmth, comfort and sense of arrival more commonly found in hospitality." },
        { title: "Materials", text: "Rich timber veneers, natural stone, textured surfaces, translucent elements and muted metallic accents are layered to create depth without visual excess. Warm wood, ivory stone, deep green, bronze and tactile neutrals let texture, proportion and craftsmanship take precedence over ornament." },
        { title: "Geometry and movement", text: "Subtle Neo-Deco influences appear in rhythmic framing, radiused edges, sculptural arches and repeated geometric motifs. Organically contoured furniture, sculptural tables and curved ceiling elements soften them, so the geometry never becomes rigid." },
        { title: "Indian architectural vocabulary", text: "Arches, screens and layered thresholds are reinterpreted through a contemporary lens. They filter views, mark transitions and create depth between spaces, rooting the office in its cultural context." },
        { title: "Arrival", text: "The reception desk is a sculptural element, backed by dramatic green marble and a translucent feature screen that gives a focal point without a visual barrier. Waiting spaces are arranged as comfortable social settings that encourage conversation." },
        { title: "Function and identity", text: "Natural materials bring durability to high-use areas, layered screens define space while keeping it open, and integrated geometric detailing connects individual rooms into one cohesive environment." },
      ],
    },
  },
  stepping: {
    id: "stepping",
    slug: "stepping-stones-academy",
    name: "Stepping Stones Academy",
    meta: "Learning spaces, inside and out",
    text: "A reading den, a jungle-walled dining room, a splash pool and an open-air art class, all planned around small children.",
    kind: "3D views",
    shots: [
      s("stepping-library", "Library and reading area", 1455, 1024),
      s("stepping-dining", "Toddlers’ dining area", 1531, 1024),
      s("stepping-reception", "Reception", 1536, 1016),
      s("stepping-art", "Outdoor art class", 1527, 1024),
      s("stepping-court", "Entrance courtyard", 1536, 850),
      s("stepping-garden", "Garden", 1536, 1024),
      s("stepping-pool", "Swimming pool area", 1384, 923),
      s("stepping-street", "Street front", 1536, 1024),
      s("stepping-street-2", "Street front, side view", 1536, 1024),
      s("stepping-court-gate", "Courtyard, towards the gate", 1536, 849),
      s("stepping-court-dusk", "Courtyard at dusk", 1536, 1024),
      s("stepping-play", "Outdoor play area", 1536, 1024),
      s("stepping-waiting", "Reception waiting area", 1536, 1021),
      s("stepping-dining-2", "Toddlers’ dining area, long view", 1536, 1014),
      s("stepping-indoor-art", "Indoor art class", 1536, 975),
      s("stepping-indoor-art-2", "Indoor art class, storage wall", 1536, 890),
      s("stepping-stage", "Activity and stage area", 1483, 1024),
      s("stepping-stage-2", "Activity area, window side", 1531, 1024),
      s("stepping-climb", "Indoor play and climbing", 1128, 1024),
      s("stepping-library-2", "Library shelves", 1174, 826),
      s("stepping-library-3", "Reading steps", 1456, 1024),
      s("stepping-stairs", "Lockers under the stairs", 1345, 1024),
      s("stepping-lockers", "Locker room", 773, 1024),
      s("stepping-lockers-2", "Locker room, world map wall", 860, 834),
      s("stepping-pool-2", "Swimming pool area, towards the lockers", 1536, 1024),
      s("stepping-md", "MD’s cabin", 1536, 878),
      s("stepping-manager", "Branch manager’s cabin", 989, 1024),
    ],
    story: {
      lead: "Learning spaces designed inside and out, from the street front to the reading steps.",
      sections: [
        { title: "Arrival", text: "A timber gate and patterned boundary wall open to a planted courtyard with planets on its walls. Inside, the reception desk and waiting area share one warm, open room." },
        { title: "Learning and play", text: "Indoor and outdoor art classes, an activity hall with a stage, a climbing and play room, and a library with cushioned reading steps." },
        { title: "Everyday care", text: "A toddlers’ dining area, locker rooms with a cubby for every child, and a shallow swimming pool area." },
        { title: "Behind the scenes", text: "Cabins for the managing director and the branch manager, in the same calm palette as the rest of the academy." },
      ],
    },
  },
  prestige: {
    id: "prestige",
    slug: "prestige-lakeside-habitat",
    name: "Prestige Lakeside Habitat",
    meta: "Home, work in progress",
    text: "Soft curves from the foyer cabinet to the bedroom ceiling.",
    kind: "3D views",
    shots: [
      s("prestige-foyer", "Foyer", 1907, 1080),
      s("prestige-living", "Living area", 1920, 1080),
      s("prestige-dining", "Dining area", 1920, 1080),
      s("prestige-bedroom", "Bedroom", 2000, 1125),
      s("prestige-kids", "Children’s bedroom", 1920, 1080),
      s("prestige-bedroom-2", "Bedroom, TV and study wall", 2000, 1125),
      s("prestige-bedroom-3", "Bedroom, towards the mirror", 2000, 1125),
      s("prestige-bedroom-4", "Second bedroom", 2000, 1125),
      s("prestige-kids-2", "Children’s bedroom, wardrobe and desk", 1920, 1080),
      s("prestige-community", "The Lakeside Habitat community", 1738, 962),
    ],
    story: {
      lead: "A home at Prestige Lakeside Habitat, currently in progress, drawn in soft curves and pale tones.",
      sections: [
        { title: "Foyer and living", text: "A curved foyer unit combines shoe storage, a display niche and a bench. The living and dining areas continue in cream and light timber." },
        { title: "Bedrooms", text: "Curved cove ceilings, an organic mirror and a floating study and TV wall in one room. The children’s room has two beds, a shared desk and scalloped headboards in muted blue." },
      ],
    },
  },
  modern: {
    id: "modern",
    slug: "modern-minimal-apartment",
    name: "Modern Minimal Apartment",
    meta: "Apartment, Salem",
    text: "Beige marble, textured walls and room for every element to breathe.",
    kind: "3D views",
    shots: [
      s("modern-dining", "Dining space", 1620, 1080),
      s("modern-living", "Living area", 1620, 1080),
      s("modern-mandir", "TV and mandir zone", 1624, 1080),
      s("modern-balcony", "Balcony seating", 1920, 1080),
      s("modern-kitchen", "Kitchen", 1624, 1080),
      s("modern-bedroom", "Bedroom", 1624, 1080),
      s("modern-living-2", "Living area, towards the balcony", 1624, 1080),
      s("modern-kitchen-2", "Kitchen, window side", 1620, 1080),
      s("modern-bedroom-2", "Second bedroom", 1624, 1080),
      s("modern-bedroom-3", "Second bedroom, panelled wall", 1620, 1080),
      s("modern-bedroom-4", "Bedroom wardrobe and desk", 1620, 1080),
      s("modern-kids", "Kids’ wardrobe", 1033, 1059),
      s("modern-kids-2", "Kids’ bunk bed", 1053, 1080),
      s("modern-kids-3", "Kids’ study corner", 1052, 1080),
      s("modern-office", "Home office", 1920, 1080),
    ],
    story: {
      lead: "Simplicity isn’t about lack, it’s about focus. Every corner of this home tells a story of restraint, elegance and purposeful design.",
      sections: [
        { title: "Design philosophy", text: "The design follows the principle of “less is more”. Clean lines, neutral tones and organic materials let every element breathe, so furniture, finishes and decor coexist without visual noise." },
        { title: "Material palette", text: "Creamy beige marble and off-white textured walls reflect natural light. Neutral sofas, dining chairs and wooden accents add warmth, while matte black and brushed gold details in the partition grill and lighting bring visual rhythm. Muted beige drapes and patterned cushions add quiet layers of comfort." },
        { title: "Living area", text: "Neutral upholstery, a soft rug and botanical greens, set against a decor wall with damask detailing." },
        { title: "Dining space", text: "Defined by a sculptural ceiling and wall panels with floral motifs. The custom dining bench adds comfort while keeping the symmetry." },
        { title: "TV and mandir zone", text: "A sleek floating console keeps clutter down, while the wooden pooja unit adds tradition with modern detailing: spiritual calm within a contemporary shell." },
        { title: "Lighting and mood", text: "Warm recessed lighting and modern pendants give the space a cosy glow. The result is tranquil, warm and timeless, a reflection of modern Indian minimalism." },
      ],
    },
  },
} satisfies Record<string, Project>;

export const projectList: Project[] = [projects.nvt, projects.marpalli, projects.stepping, projects.prestige, projects.modern];

export const materials = [
  { name: "Warm wood", tone: "#6d4023" },
  { name: "Ivory stone", tone: "#e4d6bf" },
  { name: "Deep green", tone: "#33463a" },
  { name: "Bronze", tone: "#a97d4b" },
];

export const services = [
  {
    name: "Turnkey interiors",
    text: "One team from concept to final styling: design, procurement, site work and supervision. You don’t have to coordinate vendors or contractors, and you get a home that is ready to move into.",
    img: "/img/nvt-kitchen.webp",
    alt: "Finished kitchen with oak cabinets and reeded glass at NVT Symphony of Orchards",
    shape: "arch",
  },
  {
    name: "Space planning",
    text: "Layouts worked out around how you move, store and gather, before anything gets built.",
    img: "/img/prestige-foyer.webp",
    alt: "Foyer unit with curved storage and a bench at Prestige Lakeside Habitat",
    shape: "pill",
  },
  {
    name: "Facade design",
    text: "Gates, screens, walls and lighting that shape the first impression from the street.",
    img: "/img/stepping-street.webp",
    alt: "Street front with timber gate and patterned wall at Stepping Stones Academy",
    shape: "arch",
  },
  {
    name: "Landscaping",
    text: "Courtyards, play lawns and planted edges, designed together with the building.",
    img: "/img/stepping-garden.webp",
    alt: "Lawn and planted edges beside the building at Stepping Stones Academy",
    shape: "round",
  },
] as const;

export const steps = [
  {
    name: "Consultation and discovery",
    text: "We get to know your lifestyle, your preferences and what the space has to do.",
  },
  {
    name: "Concept design",
    text: "Mood boards, layouts and a visual direction, along with your initial estimate.",
  },
  {
    name: "Detailed design",
    text: "2D and 3D designs for every space, developed with you in weekly meetings.",
  },
  {
    name: "Sign-off and costing",
    text: "Materials, finishes and budget are finalised against the 3D designs.",
  },
  {
    name: "Execution and handover",
    text: "Site work, supervision and final styling, until every detail is complete.",
  },
];

// Quoted word for word from the studio's Google reviews.
export const reviews = {
  rating: "5.0",
  lead: {
    text: "Their site management was very organised, and I could see consistent progress without having to follow up constantly. They were transparent about costs and timelines, which built a lot of trust.",
    by: "Saad Khan",
  },
  more: [
    {
      text: "Karw studio did excellent end to end execution of my villa. They did full customised design based on our requirements.",
      by: "Sonia Kakkar",
    },
    {
      text: "From concept to execution, everything was handled smoothly. Would highly recommend Karw Studio for anyone looking for quality work for their home interiors in bangalore.",
      by: "Mantiillness",
    },
  ],
};

export const team = [
  { name: "Aayushi Sarin", role: "Co-founder, head designer" },
  { name: "Waseem Marpalli", role: "Co-founder, site execution" },
  { name: "Tanveer Ahmed", role: "Outreach manager" },
  { name: "Syed", role: "Studio manager" },
];

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "We specialise in turnkey residential interiors, handling everything from design to execution. Whether it’s a compact apartment or a luxury villa, our goal is a space that feels uniquely yours: functional, refined and deeply personal.",
  },
  {
    q: "What does “turnkey” mean?",
    a: "We manage the entire process for you, from concept and design detailing to procurement, site execution and final styling. You receive your home ready to move in, without having to coordinate between vendors or contractors.",
  },
  {
    q: "How is your design process structured?",
    a: "In five clear stages: consultation and discovery, concept design with an initial estimate, detailed 2D and 3D design with weekly meetings, sign-off and costing, then execution and handover.",
  },
  {
    q: "Do you take design-only projects?",
    a: "Mostly we work on end-to-end turnkey interiors, because that lets us make sure the finished space meets our standards. We do occasionally take design-only projects, depending on your needs and the scope.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on size and scope. Apartments usually take 3 to 4 months, and independent homes and villas 4 to 6 months. You get a detailed timeline during the design phase.",
  },
  {
    q: "What makes your approach different?",
    a: "We don’t believe in cookie-cutter interiors. Every home we design begins with you: your story, habits and lifestyle. We aim for spaces that feel authentic and timeless.",
  },
  {
    q: "Can you work to a specific budget?",
    a: "Yes. We talk through your budget and your design priorities in the first consultation, then plan a project that balances style and practicality.",
  },
  {
    q: "How involved do I need to be?",
    a: "As much or as little as you like. Some clients choose every finish, others prefer to be hands-off. Either way we keep you informed throughout.",
  },
  {
    q: "Do you work outside Bengaluru?",
    a: "Yes. The studio is based in Bengaluru, and we take up select projects across India depending on their scale and feasibility.",
  },
  {
    q: "How do I get started?",
    a: "Send us an enquiry or an email. We’ll set up a meeting to understand what you need, walk you through the process and agree the next steps.",
  },
];
