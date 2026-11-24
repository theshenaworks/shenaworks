import type { HomeViewProps } from '@/components/pages/HomeView'

export const HOME_FIXTURE_META = {
  title: 'Road & Building Contractors in Meru and Nairobi | Shena Works',
  description:
    'Shena Works builds roads, cabro paving, drainage and buildings across Meru, Nairobi and Kenya, with its own excavators, graders and rollers. Request a quote.',
  ogTitle: 'Road & Building Contractors in Meru and Nairobi | Shena Works',
  ogDescription:
    'Roads, cabro paving, drainage and buildings across Meru, Nairobi and Kenya, with our own plant.',
  ogType: 'website' as const,
  canonical: 'https://www.shenaworksltd.com/',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'GeneralContractor'],
        name: 'Shena Works Limited',
        url: 'https://www.shenaworksltd.com/',
        telephone: '+254718971896',
        email: 'shenaworksltd@gmail.com',
        areaServed: ['Meru', 'Nairobi', 'Kenya'],
      },
      {
        '@type': 'WebSite',
        name: 'Shena Works',
        url: 'https://www.shenaworksltd.com/',
      },
    ],
  },
}

export const HOME_FIXTURE_PROPS: HomeViewProps = {
  hero: {
    imageSrc: '/parity/img/37333412.jpg',
    imageAlt: 'Road construction crew and equipment working on a road',
    srPrefix: 'Road and building contractors in Meru and Nairobi: ',
    headlineLead: 'Roads, earthworks and buildings, ',
    headlineStrong: 'built with our own machines.',
    primaryCtaLabel: 'Request a quote',
    primaryCtaHref: '/contact?type=project',
    secondaryCtaLabel: 'Hire equipment',
    secondaryCtaHref: '/equipment',
  },
  intents: [
    {
      number: '01',
      title: 'Build a project',
      body: 'Roads, paving, homes and commercial buildings.',
      href: '/services',
    },
    {
      number: '02',
      title: 'Hire equipment',
      body: 'Excavators, graders, rollers and bulldozers with operators.',
      href: '/equipment',
    },
    {
      number: '03',
      title: 'Design and interiors',
      body: 'Interior fit-outs for homes, lounges and hotels.',
      href: '/services/interior-design',
    },
    {
      number: '04',
      title: 'Work with us',
      body: 'Suppliers, subcontractors and people looking for work.',
      href: '/contact?type=other',
    },
  ],
  statement: {
    layer1ImageSrc: '/parity/img/8809466.jpg',
    layer1ImageAlt: 'Crew standing beside a road roller on a murram road',
    layer1Lead: 'Show us the site. ',
    layer1Strong: 'We’ll bring the machines.',
    layer2ImageSrc: '/parity/img/34188582.jpg',
    layer2ImageAlt: 'A finished modern building handed over to the client',
    layer2Lead: 'Give us the drawings. ',
    layer2Strong: 'We’ll hand over the keys.',
  },
  servicesSection: {
    overline: 'Services',
    heading: 'What we build',
    lead: 'One contractor for the road in, the ground it sits on and the building at the end of it.',
    allLabel: 'All services',
    allHref: '/services',
    items: [
      {
        category: 'Roads and earthworks',
        title: 'Road construction and earthworks',
        href: '/services/road-construction-and-earthworks',
        summary:
          'Grading, murram gravelling, cabro block paving, concrete drains, culverts and tarmac surfacing for access roads and commercial compounds.',
        imageSrc: '/parity/img/12267902.jpg',
        imageAlt: 'A grader levelling a murram road',
      },
      {
        category: 'Buildings and interiors',
        title: 'General construction',
        href: '/services/general-construction',
        summary:
          'Turnkey building construction for hospitality venues, commercial premises, cottages, villas and residential homes, from foundations to handover.',
        imageSrc: '/parity/img/33719014.jpg',
        imageAlt: 'A building under construction with scaffolding',
      },
      {
        category: 'Roads and earthworks',
        title: 'Cabro paving',
        href: '/services/road-construction-and-earthworks/cabro-paving',
        summary:
          '60 mm and 80 mm interlocking cabro paving with machine-compacted sub-base, concrete kerbs and storm drainage for commercial and residential compounds.',
        imageSrc: '/parity/img/33566707.jpg',
        imageAlt: 'Interlocking cabro paving blocks in warm sunlight',
      },
      {
        category: 'Buildings and interiors',
        title: 'Interior design',
        href: '/services/interior-design',
        summary:
          'Space planning, lighting, custom joinery, flooring and full interior fit-outs for hospitality venues, commercial spaces and homes.',
        imageSrc: '/parity/img/7851904.jpg',
        imageAlt: 'A finished interior fit-out with modern furnishings',
      },
      {
        category: 'Planning and delivery',
        title: 'Project management',
        href: '/services/project-management',
        summary:
          'End-to-end site supervision, scheduling, subcontractor coordination, quality inspections and cost tracking for private and commercial builds.',
        imageSrc: '/parity/img/8961070.jpg',
        imageAlt: 'Site engineers reviewing project plans',
      },
    ],
  },
  projectsSection: {
    overline: 'Projects',
    heading: 'Recent work',
    lead: 'Lounges, cottages, villas, paved compounds and roads in Meru County and beyond. Each project page says what we did and who delivered it.',
    chips: [
      { filter: 'all', label: 'All' },
      { filter: 'roads', label: 'Roads and paving' },
      { filter: 'build', label: 'Buildings' },
      { filter: 'hosp', label: 'Hospitality' },
      { filter: 'int', label: 'Interiors' },
    ],
    items: [
      {
        tags: 'build hosp int roads',
        category: 'General construction, Interior design',
        title: 'The Black Perch Lounge',
        href: '/projects/the-black-perch-lounge',
        location: 'Meru, KE',
        imageSrc: '/parity/img/16120138.jpg',
        imageAlt: 'The Black Perch Lounge interior with sofas and ambient lighting',
      },
      {
        tags: 'roads hosp',
        category: 'Road construction, Cabro paving',
        title: 'The Pin Hideout',
        href: '/projects/the-pin-hideout',
        location: 'Meru County, KE',
        imageSrc: '/parity/img/29989994.jpg',
        imageAlt: 'Outdoor seating on a paved courtyard',
      },
      {
        tags: 'build hosp',
        category: 'General construction, Project management',
        title: 'Dukes Cottages, Restaurant & Garden',
        href: '/projects/dukes-cottages-restaurant-and-garden',
        location: 'Meru, KE',
        imageSrc: '/parity/img/35612209.jpg',
        imageAlt: 'Cottages and gardens at the Dukes restaurant',
      },
    ],
    allLabel: 'All projects',
    allHref: '/projects',
  },
  equipmentSection: {
    overline: 'Equipment hire',
    heading: 'Our machines, with our operators',
    lead: 'Hire an excavator, grader, roller or bulldozer for your site. We quote for the machine, operator and transport, and confirm dates before we move.',
    ctaLabel: 'See the fleet',
    ctaHref: '/equipment',
    items: [
      {
        category: 'Excavators',
        title: 'Crawler excavator',
        href: '/equipment/excavators/crawler-excavator',
        summary: 'Bulk excavation, culvert trenches, dams and tipper loading',
        imageSrc: '/parity/img/25559747.jpg',
        imageAlt: 'Crawler excavator digging on site',
      },
      {
        category: 'Motor graders',
        title: 'Motor grader',
        href: '/equipment/graders/motor-grader',
        summary: 'Road grading, camber shaping, murram spreading and drain cutting',
        imageSrc: '/parity/img/8809464.jpg',
        imageAlt: 'Motor grader levelling a dirt road',
      },
      {
        category: 'Rollers and compactors',
        title: 'Single-drum vibratory roller',
        href: '/equipment/rollers/vibratory-roller',
        summary: 'Subgrade, murram road and cabro sub-base compaction',
        imageSrc: '/parity/img/27390316.jpg',
        imageAlt: 'Single-drum vibratory roller compacting a road',
      },
    ],
  },
  whySection: {
    imageSrc: '/parity/img/5298215.jpg',
    imageAlt: 'Crew members in safety gear working on a Shena site',
    overline: 'Why Shena Works',
    heading: 'We own the plant and we run the site',
    items: [
      {
        number: '01',
        title: 'Our own machines',
        body: 'Our excavators, graders and rollers are on your job when the programme says, not when a hire yard can spare them.',
      },
      {
        number: '02',
        title: 'Roads and buildings, one contractor',
        body: 'Earthworks, drainage, paving and the building itself are planned and supervised by one team.',
      },
      {
        number: '03',
        title: 'Led from the site',
        body: 'Our managing director has supervised county road works and inspected urban roads, and still visits every site.',
      },
    ],
    ctaLabel: 'Meet our managing director',
    ctaHref: '/about/leadership',
  },
  insightsSection: {
    heading: 'Recent Insights',
    allLabel: 'All Insights',
    allHref: '/insights',
    cards: [
      {
        kind: 'article',
        category: 'Roads and paving',
        title: 'Cabro paving in Kenya: what actually drives the cost per square metre',
        href: '/insights/cabro-paving-cost-kenya',
        excerpt:
          'Why two quotes per square metre can differ by 40%: excavation, sub-base, compaction, blocks and drainage.',
        imageSrc: '/parity/img/33566707.jpg',
        imageAlt: '',
      },
      {
        kind: 'article',
        category: 'Roads and paving',
        title: 'Murram, cabro or tarmac: choosing the right surface for an access road',
        href: '/insights/murram-gravel-cabro-or-tarmac-access-road',
        excerpt:
          'How slope, traffic and rainfall decide between graded murram, cabro and tarmac, and why drainage matters most.',
        imageSrc: '/parity/img/12267902.jpg',
        imageAlt: '',
      },
      {
        kind: 'promo',
        heading: 'Planning a road or building job?',
        body: 'Tell us the location and what you need. We’ll tell you what we would build and what it involves.',
        ctaLabel: 'Request a quote',
        ctaHref: '/contact?type=project',
      },
      {
        kind: 'article',
        category: 'Equipment',
        title: 'Hiring an excavator in Meru: 7 questions to ask before the machine leaves the yard',
        href: '/insights/hiring-an-excavator-in-meru-what-to-ask',
        excerpt:
          'What to ask about machine size, fuel rates, transport, operators, logged hours and breakdowns before you hire.',
        imageSrc: '/parity/img/25559747.jpg',
        imageAlt: '',
      },
      {
        kind: 'article',
        category: 'Equipment',
        title: 'What a motor grader actually does on a road job (and why a tractor blade isn’t the same)',
        href: '/insights/what-a-motor-grader-does-on-a-road-job',
        excerpt:
          'Blade articulation, formation, cross-fall and V-drains: what a grader does that a tractor blade cannot.',
        imageSrc: '/parity/img/8809464.jpg',
        imageAlt: '',
      },
      {
        kind: 'article',
        category: 'Roads and paving',
        title: 'Why Kenyan roads fail without drainage: side drains, mitre drains and culverts explained',
        href: '/insights/why-roads-fail-without-drainage',
        excerpt:
          'How water weakens the subgrade, and how camber, side drains, mitre drains and culverts keep a road standing.',
        imageSrc: '/parity/img/8809466.jpg',
        imageAlt: '',
      },
    ],
  },
  locationsSection: {
    heading: 'Where to find us',
    items: [
      {
        overline: 'Headquarters and plant yard',
        title: 'Meru',
        body: 'Our yard, team and heavy plant are based here, so we can visit your plot quickly and keep mobilisation costs down across Meru County and Mount Kenya East.',
        linkLabel: 'Meru contractors',
        href: '/locations/meru',
      },
      {
        overline: 'Branch office',
        title: 'Nairobi',
        body: 'We handle building, paving and interior fit-outs across Nairobi, Kiambu, Machakos and Kajiado, and meet clients who are building in Meru.',
        linkLabel: 'Nairobi contractors',
        href: '/locations/nairobi',
      },
    ],
  },
  ctaSection: {
    imageSrc: '/parity/img/40736607.jpg',
    imageAlt: 'People and machines on a Shena road site',
    headingLead: 'Let’s talk about ',
    headingStrong: 'your site',
    ctaLabel: 'Request a quote',
    ctaHref: '/contact?type=project',
    cardOverline: 'Talk to us',
    cardHeading: 'Call or WhatsApp',
    phoneDisplay: '+254 718 971 896',
    phoneHref: 'tel:+254718971896',
    whatsappHref:
      'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20talk%20about%20a%20project.',
  },
}
