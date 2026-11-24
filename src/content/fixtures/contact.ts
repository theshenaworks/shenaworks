import type { ContactViewProps } from '@/components/pages/ContactView'

export const CONTACT_FIXTURE_META = {
  title: 'Contact Shena Works | Request a Quote in Meru, Kenya',
  description:
    'Request a quote or get in touch with Shena Works for roads, buildings and equipment hire in Meru County and the Mount Kenya region. Call +254 718 971 896.',
  ogTitle: 'Contact Shena Works | Request a Quote in Meru, Kenya',
  ogDescription:
    'Request a quote or get in touch with Shena Works for roads, buildings and equipment hire in Meru County and the Mount Kenya region. Call +254 718 971 896.',
  ogType: 'website' as const,
  canonical: 'https://www.shenaworksltd.com/contact',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: 'https://www.shenaworksltd.com/contact',
    mainEntity: {
      '@type': 'Organization',
      name: 'Shena Works Limited',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+254718971896',
        contactType: 'sales',
        areaServed: 'KE',
        availableLanguage: ['en', 'sw'],
      },
    },
  },
}

export const CONTACT_FIXTURE_PROPS: ContactViewProps = {
  overline: 'Contact',
  heading: 'Request a quote or get in touch',
  lead: 'Tell us about the site and what you need. The more detail you give, the more useful our first reply will be.',
  services: [
    { value: 'road-construction-and-earthworks', label: 'Road construction and earthworks' },
    { value: 'cabro-paving', label: 'Cabro paving' },
    { value: 'general-construction', label: 'General construction' },
    { value: 'interior-design', label: 'Interior design' },
    { value: 'project-management', label: 'Project management' },
    { value: 'not-sure', label: 'Not sure yet' },
  ],
  equipmentOptions: [
    { value: 'any-excavator', label: 'Any excavator' },
    { value: 'any-grader', label: 'Any motor grader' },
    { value: 'any-roller', label: 'Any roller' },
    { value: 'any-bulldozer', label: 'Any bulldozer' },
    { value: 'crawler-excavator', label: 'Crawler Excavator' },
    { value: 'motor-grader', label: 'Motor Grader' },
    { value: 'vibratory-roller', label: 'Single-Drum Vibratory Roller' },
    { value: 'crawler-bulldozer', label: 'Crawler Bulldozer' },
  ],
  phoneDisplay: '+254 718 971 896',
  phoneHref: 'tel:+254718971896',
  whatsappHref:
    'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20talk%20about%20a%20project.',
  email: 'shenaworksltd@gmail.com',
  offices: [{ name: 'Meru', description: 'Headquarters and plant yard' }],
}
