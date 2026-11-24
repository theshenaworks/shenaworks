import type { ProjectDetailViewProps } from '@/components/pages/ProjectDetailView'

export const PROJECT_FIXTURE_PROPS: ProjectDetailViewProps = {
  title: 'The Black Perch Lounge',
  locationLabel: 'Meru, KE',
  heroImage: {
    src: '/parity/img/16120138.jpg',
    alt: 'Wide exterior view of The Black Perch Lounge and its cabro forecourt at dusk',
  },
  clientType: 'Commercial & Hospitality',
  status: 'Completed',
  role: 'General Contractor & Project Manager',
  deliveringCompany: 'Shena Works Limited',
  servicesTop: [
    { href: '/services/road-construction-and-earthworks', label: 'Road construction and earthworks' },
    { href: '/services/cabro-paving', label: 'Cabro paving' },
    { href: '/services/general-construction', label: 'General construction' },
    { href: '/services/interior-design', label: 'Interior design' },
    { href: '/services/project-management', label: 'Project management' },
  ],
  brief:
    'The client wanted to turn a Meru site into a multi-service hospitality and lifestyle destination, combining modern indoor and outdoor lounge pavilions, a restaurant, sauna, steam and massage rooms, commercial carwash bays and customer parking on a single plot. Every zone needed its own plumbing, drainage and atmosphere while sharing one coherent layout and entrance.',
  work:
    'We handled both the building construction and the site civil works. Our earthmoving team cleared and graded the plot, installed storm-water drainage and petrol and oil interceptors for the carwash bays, compacted the sub-base and laid heavy-duty cabro paving across the drive-in and parking areas. On the buildings and interiors, we built the lounge pavilions and wellness rooms, installed moisture-resistant plumbing and finishes for the sauna, steam and massage suites, laid custom grass-tile and porcelain flooring in the social areas, and fitted warm architectural and mood lighting for evening service.',
  result:
    'The Black Perch Lounge opened as a complete day-to-night venue where guests can use the carwash, wellness rooms, restaurant and lounges without congestion or drainage issues during heavy Meru rains.',
  contact: {
    name: 'Newton Muthee',
    role: 'Managing Director',
    address: 'Shena Works Limited, Meru, KE',
    phoneHref: 'tel:+254718971896',
    phoneAriaLabel: 'Call +254 718 971 896',
    whatsappHref:
      'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20saw%20The%20Black%20Perch%20Lounge%20project%20and%20would%20like%20to%20talk%20about%20something%20similar.',
    whatsappAriaLabel: 'WhatsApp Newton',
    emailHref: 'mailto:shenaworksltd@gmail.com',
  },
  stats: [
    { value: '5', label: 'zones on one plot' },
    { value: '5', label: 'services from one contractor' },
  ],
  gallery: [
    {
      src: '/parity/img/16120138.jpg',
      alt: 'The Black Perch Lounge interior with sofas and ambient lighting',
      caption: 'Wide exterior view of the lounge pavilions and cabro forecourt at dusk',
    },
    {
      src: '/parity/img/29989994.jpg',
      alt: 'Outdoor seating on a paved courtyard',
      caption: 'Lounge interior with custom grass-tile flooring, seating and ambient ceiling lighting',
    },
    {
      src: '/parity/img/33566707.jpg',
      alt: 'Interlocking cabro paving blocks in warm sunlight',
      caption: 'Cabro-paved parking and drive-through circulation, with kerbs and surface drainage',
    },
    {
      src: '/parity/img/7851904.jpg',
      alt: 'A finished interior fit-out with modern furnishings',
      caption: 'Commercial carwash bays and drainage channels',
    },
    {
      src: '/parity/img/8809466.jpg',
      alt: 'Crew standing beside a road roller on a murram road',
      caption: 'Wellness area: sauna, steam or massage room finishes',
    },
    {
      src: '/parity/img/33719014.jpg',
      alt: 'A building under construction with scaffolding',
      caption: 'Earthworks progress: grading and cabro sub-base compaction',
    },
  ],
  equipmentUsed: [
    { href: '/equipment/excavators/crawler-excavator', label: 'Excavator' },
    { href: '/equipment/graders/motor-grader', label: 'Motor grader' },
    { href: '/equipment/rollers/vibratory-roller', label: 'Vibratory roller' },
  ],
  relatedServices: [
    { href: '/services/road-construction-and-earthworks', label: 'Road construction and earthworks' },
    { href: '/services/road-construction-and-earthworks/cabro-paving', label: 'Cabro paving' },
    { href: '/services/general-construction', label: 'General construction' },
    { href: '/services/interior-design', label: 'Interior design' },
    { href: '/services/project-management', label: 'Project management' },
  ],
  relatedProjects: [
    {
      href: '/projects/the-pin-hideout',
      imageSrc: '/parity/img/29989994.jpg',
      category: 'Commercial & Hospitality',
      title: 'The Pin Hideout',
      location: 'Meru County, KE',
    },
    {
      href: '/projects/dukes-cottages-restaurant-and-garden',
      imageSrc: '/parity/img/35612209.jpg',
      category: 'Hospitality',
      title: 'Dukes Cottages, Restaurant & Garden',
      location: 'Meru, KE',
    },
    {
      href: '/projects/stone-lounge-and-villas',
      imageSrc: '/parity/img/34188582.jpg',
      category: 'Hospitality & Residential',
      title: 'Stone Lounge & Villas',
      location: 'Meru County, KE',
    },
    {
      href: '/projects/meru-access-road-grading-and-drainage',
      imageSrc: '/parity/img/8809466.jpg',
      category: 'Road construction',
      title: 'Access road grading, culverts and drainage',
      location: 'Meru County, KE',
    },
  ],
  cta: {
    imageSrc: '/parity/img/40736607.jpg',
    imageAlt: 'People and machines on a Shena road site',
    quoteHref: '/contact?type=project&service=general-construction',
    phoneDisplay: '+254 718 971 896',
    phoneHref: 'tel:+254718971896',
    whatsappHref:
      'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20talk%20about%20a%20project.',
  },
}
