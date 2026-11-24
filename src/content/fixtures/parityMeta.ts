import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/seo/jsonld'

export interface ParityPageMeta {
  title: string
  description: string | null
  canonical: string | null
  ogTitle: string | null
  ogDescription: string | null
  ogType: string | null
  robots: string | null
  jsonLd: Record<string, unknown>[]
}

export const PARITY_META: Record<string, ParityPageMeta> = {
  "home": {
    "title": "Road & Building Contractors in Meru, Kenya | Shena Works",
    "description": "Shena Works builds roads, cabro paving, drainage and buildings across Meru County and the Mount Kenya region, with its own excavators, graders and rollers. Request a quote.",
    "canonical": "https://www.shenaworksltd.com/",
    "ogTitle": "Road & Building Contractors in Meru, Kenya | Shena Works",
    "ogDescription": "Roads, cabro paving, drainage and buildings across Meru County and the Mount Kenya region, with our own plant.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": [
              "Organization",
              "GeneralContractor"
            ],
            "name": "Shena Works Limited",
            "url": "https://www.shenaworksltd.com/",
            "telephone": "+254718971896",
            "email": "shenaworksltd@gmail.com",
            "areaServed": [
              "Meru County",
              "Mount Kenya",
              "Kenya"
            ]
          },
          {
            "@type": "WebSite",
            "name": "Shena Works",
            "url": "https://www.shenaworksltd.com/"
          }
        ]
      }
    ]
  },
  "contact": {
    "title": "Contact Shena Works | Request a Quote in Meru, Kenya",
    "description": "Request a quote or get in touch with Shena Works for roads, buildings and equipment hire in Meru County and the Mount Kenya region. Call +254 718 971 896.",
    "canonical": "https://www.shenaworksltd.com/contact",
    "ogTitle": "Contact Shena Works | Request a Quote in Meru, Kenya",
    "ogDescription": "Request a quote or get in touch with Shena Works for roads, buildings and equipment hire in Meru County and the Mount Kenya region. Call +254 718 971 896.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "url": "https://www.shenaworksltd.com/contact",
        "mainEntity": {
          "@type": "Organization",
          "name": "Shena Works Limited",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+254718971896",
            "contactType": "sales",
            "areaServed": "KE",
            "availableLanguage": [
              "en",
              "sw"
            ]
          }
        }
      }
    ]
  },
  "about": {
    "title": "About Shena Works | Meru Roads and Building Contractor",
    "description": "Shena Works Limited is a Meru-based roads and building contractor with its own earthmoving plant, serving Meru County, the Mount Kenya region and Kenya by arrangement.",
    "canonical": "https://www.shenaworksltd.com/about",
    "ogTitle": "About Shena Works | Meru Roads and Building Contractor",
    "ogDescription": "Shena Works Limited is a Meru-based roads and building contractor with its own earthmoving plant.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "url": "https://www.shenaworksltd.com/about",
        "mainEntity": {
          "@type": [
            "Organization",
            "GeneralContractor"
          ],
          "name": "Shena Works Limited",
          "url": "https://www.shenaworksltd.com/"
        }
      }
    ]
  },
  "leadership": {
    "title": "Newton Muthee, Managing Director | Shena Works",
    "description": "Newton Muthee leads Shena Works Limited, with experience in county road works, urban roads inspection and hospitality site management in Meru.",
    "canonical": "https://www.shenaworksltd.com/about/leadership",
    "ogTitle": "Newton Muthee, Managing Director | Shena Works",
    "ogDescription": "Newton Muthee leads Shena Works Limited, with experience in county road works, urban roads inspection and hospitality site management in Meru.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "mainEntity": {
          "@type": "Person",
          "name": "Newton Muthee",
          "jobTitle": "Managing Director",
          "worksFor": {
            "@type": "Organization",
            "name": "Shena Works Limited",
            "url": "https://www.shenaworksltd.com/"
          }
        }
      }
    ]
  },
  "credentials": {
    "title": "Credentials and Safety | Shena Works",
    "description": "Registrations, certificates and site safety for procurement teams. Shena Works Limited, Meru roads and building contractor.",
    "canonical": "https://www.shenaworksltd.com/about/credentials-and-safety",
    "ogTitle": "Credentials and Safety | Shena Works",
    "ogDescription": "Registrations, certificates and site safety for procurement teams. Shena Works Limited, Meru roads and building contractor.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Credentials and safety",
        "url": "https://www.shenaworksltd.com/about/credentials-and-safety",
        "about": {
          "@type": "Organization",
          "name": "Shena Works Limited",
          "url": "https://www.shenaworksltd.com/"
        }
      }
    ]
  },
  "services": {
    "title": "Construction Services in Meru, Kenya | Shena Works",
    "description": "Road construction, earthworks, cabro paving, building construction, interior design and project management from one Meru-based contractor.",
    "canonical": "https://www.shenaworksltd.com/services",
    "ogTitle": "Construction Services in Meru, Kenya | Shena Works",
    "ogDescription": "Road construction, earthworks, cabro paving, buildings, interiors and project management from one Meru-based contractor.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": [
              "Organization",
              "GeneralContractor"
            ],
            "name": "Shena Works Limited",
            "url": "https://www.shenaworksltd.com/",
            "telephone": "+254718971896",
            "email": "shenaworksltd@gmail.com",
            "areaServed": [
              "Meru County",
              "Mount Kenya",
              "Kenya"
            ]
          },
          {
            "@type": "WebSite",
            "name": "Shena Works",
            "url": "https://www.shenaworksltd.com/"
          }
        ]
      }
    ]
  },
  "service": {
    "title": "Road Construction & Earthworks in Meru & Kenya | Shena Works",
    "description": "Access roads, grading, murram gravelling, cabro paving, culverts, storm drains and tarmac works in Meru and across Kenya, built with our own plant.",
    "canonical": "https://www.shenaworksltd.com/services/road-construction-and-earthworks",
    "ogTitle": "Road Construction & Earthworks in Meru & Kenya | Shena Works",
    "ogDescription": "Access roads, grading, murram gravelling, cabro paving, culverts, storm drains and tarmac works in Meru and across Kenya, built with our own plant.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "name": "Road construction and earthworks",
            "serviceType": "Road construction",
            "provider": {
              "@type": "Organization",
              "name": "Shena Works Limited",
              "url": "https://www.shenaworksltd.com/"
            },
            "areaServed": [
              "Meru County",
              "Mount Kenya",
              "Kenya"
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Should I choose murram, cabro or tarmac for my access road?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "It depends on gradient, traffic and budget. Well-compacted murram with proper side drains and culverts works well for farm and rural access roads on moderate slopes. Steep sections, commercial yards, lounges and estate roads carry less maintenance over time when paved with 60 mm or 80 mm cabro blocks or tarmac. We inspect the site first and price both options if you want to compare."
                }
              },
              {
                "@type": "Question",
                "name": "Why do you price drainage alongside the road surface?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Water is what destroys roads in Meru and central Kenya. Without side drains, mitre drains and culverts sized for heavy rain, runoff cuts channels through murram and washes out the bedding under cabro or tarmac. We always check where storm water enters and leaves the road."
                }
              },
              {
                "@type": "Question",
                "name": "What thickness of cabro blocks do I need?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Use 60 mm blocks for domestic driveways, footpaths and car parking. Use 80 mm heavy-duty interlocking blocks over a compacted crusher-run or stabilized sub-base where delivery trucks, tankers or buses will turn and park."
                }
              },
              {
                "@type": "Question",
                "name": "How do you price a road or paving job?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "After visiting the site or reviewing your drawings/BoQ, we measure the area in square metres (m²) for paving and earthworks, and linear metres (m) for kerbs and drains, then quote per item including plant, materials and labour."
                }
              },
              {
                "@type": "Question",
                "name": "Can you work outside Meru County?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Our yard and plant are based in Meru, and we mobilise our machines by low-loader across the Mount Kenya region and anywhere in Kenya by arrangement."
                }
              }
            ]
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.shenaworksltd.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://www.shenaworksltd.com/services"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Road construction and earthworks"
              }
            ]
          }
        ]
      }
    ]
  },
  "projects": {
    "title": "Projects: Roads, Paving and Buildings | Shena Works",
    "description": "Lounges, cottages, villas, cabro-paved compounds and roads built in Meru County and beyond, with Shena Works’ role stated on every project.",
    "canonical": "https://www.shenaworksltd.com/projects",
    "ogTitle": "Projects: Roads, Paving and Buildings | Shena Works",
    "ogDescription": "Lounges, cottages, villas, cabro-paved compounds and roads built in Meru County and beyond, with Shena Works’ role stated on every project.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Projects",
        "url": "https://www.shenaworksltd.com/projects"
      }
    ]
  },
  "project": {
    "title": "The Black Perch Lounge, Meru | Shena Works Projects",
    "description": "Construction, interior fit-out, wellness facilities, carwash bays and cabro parking for The Black Perch Lounge in Meru County by Shena Works.",
    "canonical": "https://www.shenaworksltd.com/projects/the-black-perch-lounge",
    "ogTitle": "The Black Perch Lounge, Meru | Shena Works Projects",
    "ogDescription": "Construction, interior fit-out, wellness facilities, carwash bays and cabro parking for The Black Perch Lounge in Meru County by Shena Works.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "The Black Perch Lounge",
        "url": "https://www.shenaworksltd.com/projects/the-black-perch-lounge",
        "description": "Construction, interior fit-out, wellness facilities, carwash bays and cabro parking for The Black Perch Lounge in Meru County by Shena Works.",
        "about": {
          "@type": "Organization",
          "name": "Shena Works Limited",
          "url": "https://www.shenaworksltd.com/"
        }
      }
    ]
  },
  "equipment": {
    "title": "Excavator, Grader and Roller Hire in Meru | Shena Works",
    "description": "Hire excavators, motor graders, rollers and bulldozers with trained operators in Meru and across Kenya. Check availability and get a quote.",
    "canonical": "https://www.shenaworksltd.com/equipment",
    "ogTitle": "Excavator, Grader and Roller Hire in Meru | Shena Works",
    "ogDescription": "Hire excavators, motor graders, rollers and bulldozers with trained operators in Meru and across Kenya. Check availability and get a quote.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Do your machines come with an operator?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Every excavator, grader, roller and bulldozer is hired with our own trained, experienced operator who knows the machine and conducts daily pre-shift checks. We do not hire out bare machines without our operators."
            }
          },
          {
            "@type": "Question",
            "name": "Is fuel included in the hire rate (wet vs dry rate)?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We can quote either a dry rate (machine and operator, where you supply clean diesel on site) or a wet rate (inclusive of fuel) depending on how your project is set up. Our quotation states clearly which basis is priced."
            }
          },
          {
            "@type": "Question",
            "name": "How does the machine get to my site?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We arrange low-loader transport from our yard to your site and back. Mobilisation and demobilisation are itemised separately on your quote based on the distance and road access."
            }
          },
          {
            "@type": "Question",
            "name": "What is the minimum hire period?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We confirm the minimum hire period on your quote. For multi-week road or site works we offer discounted weekly or monthly terms."
            }
          },
          {
            "@type": "Question",
            "name": "What happens if a machine has a mechanical issue during hire?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our mechanics maintain our fleet directly. Logged working hours exclude any mechanical downtime on our side, and we dispatch our service team promptly to keep your job moving."
            }
          }
        ]
      }
    ]
  },
  "excavators": {
    "title": "Excavator Hire in Meru and Across Kenya | Shena Works",
    "description": "Crawler and wheeled excavators with experienced operators for bulk excavation, foundation trenching, culvert installation, quarry loading, dam desilting and demolition.",
    "canonical": "https://www.shenaworksltd.com/equipment/excavators",
    "ogTitle": "Excavator Hire in Meru and Across Kenya | Shena Works",
    "ogDescription": "Crawler and wheeled excavators with experienced operators for bulk excavation, foundation trenching, culvert installation, quarry loading, dam desilting and demolition.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": "https://www.shenaworksltd.com/#organization",
            "name": "Shena Works Limited",
            "url": "https://www.shenaworksltd.com/",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Excavator hire",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Product",
                    "name": "Crawler Excavator"
                  }
                }
              ]
            }
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Do your machines come with an operator?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Every excavator, grader, roller and bulldozer is hired with our own trained, experienced operator who knows the machine and conducts daily pre-shift checks. We do not hire out bare machines without our operators."
                }
              },
              {
                "@type": "Question",
                "name": "Is fuel included in the hire rate (wet vs dry rate)?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "We can quote either a dry rate (machine and operator, where you supply clean diesel on site) or a wet rate (inclusive of fuel) depending on how your project is set up. Our quotation states clearly which basis is priced."
                }
              },
              {
                "@type": "Question",
                "name": "How does the machine get to my site?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "We arrange low-loader transport from our yard to your site and back. Mobilisation and demobilisation are itemised separately on your quote based on the distance and road access."
                }
              },
              {
                "@type": "Question",
                "name": "What is the minimum hire period?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "We confirm the minimum hire period on your quote. For multi-week road or site works we offer discounted weekly or monthly terms."
                }
              },
              {
                "@type": "Question",
                "name": "What happens if a machine has a mechanical issue during hire?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Our mechanics maintain our fleet directly. Logged working hours exclude any mechanical downtime on our side, and we dispatch our service team promptly to keep your job moving."
                }
              }
            ]
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.shenaworksltd.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Equipment",
                "item": "https://www.shenaworksltd.com/equipment"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Excavators"
              }
            ]
          }
        ]
      }
    ]
  },
  "machine": {
    "title": "Crawler Excavator Hire in Meru | Shena Works",
    "description": "Hire a crawler excavator with a trained operator for bulk excavation, culvert trenches, dam digging and quarry loading in Meru and across Kenya.",
    "canonical": "https://www.shenaworksltd.com/equipment/excavators/crawler-excavator",
    "ogTitle": "Crawler Excavator Hire in Meru | Shena Works",
    "ogDescription": "Hire a crawler excavator with a trained operator for bulk excavation, culvert trenches, dam digging and quarry loading in Meru and across Kenya.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Product",
            "name": "Crawler Excavator",
            "category": "Excavator",
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "businessFunction": "http://purl.org/goodrelations/v1#LeaseOut",
              "seller": {
                "@type": "Organization",
                "@id": "https://www.shenaworksltd.com/#organization",
                "name": "Shena Works Limited"
              }
            }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.shenaworksltd.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Equipment",
                "item": "https://www.shenaworksltd.com/equipment"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Excavators",
                "item": "https://www.shenaworksltd.com/equipment/excavators"
              },
              {
                "@type": "ListItem",
                "position": 4,
                "name": "Crawler Excavator"
              }
            ]
          }
        ]
      }
    ]
  },
  "location": {
    "title": "Road & Building Contractors in Meru | Shena Works",
    "description": "Shena Works Limited’s Meru headquarters and plant yard. Road construction, cabro paving, building construction and excavator/grader hire across Meru County.",
    "canonical": "https://www.shenaworksltd.com/locations/meru",
    "ogTitle": "Road & Building Contractors in Meru | Shena Works",
    "ogDescription": "Shena Works Limited’s Meru headquarters and plant yard. Road construction, cabro paving, building construction and excavator/grader hire across Meru County.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "GeneralContractor",
            "@id": "https://www.shenaworksltd.com/locations/meru#branch",
            "name": "Shena Works Limited, Meru",
            "url": "https://www.shenaworksltd.com/locations/meru",
            "telephone": "+254718971896",
            "email": "shenaworksltd@gmail.com",
            "areaServed": [
              "Meru County",
              "Tharaka-Nithi",
              "Isiolo",
              "Laikipia",
              "Nyeri",
              "Embu"
            ],
            "parentOrganization": {
              "@type": "Organization",
              "name": "Shena Works Limited",
              "url": "https://www.shenaworksltd.com/"
            }
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How quickly can you visit a site in Meru County for a quote?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "For sites within Meru town, Makutano, Nkubu, Maua, Timau and surrounding areas, we can usually arrange a site visit within two to three working days of your call."
                }
              },
              {
                "@type": "Question",
                "name": "Do you keep your excavators, graders and rollers in Meru?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Our primary plant yard is in Meru, which keeps low-loader mobilisation costs down for road, earthworks and plant-hire jobs in the region."
                }
              },
              {
                "@type": "Question",
                "name": "Can we visit your Meru office or see completed projects nearby?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Call or WhatsApp us on +254 718 971 896 to book a time at our office or arrange a visit to a completed reference site in Meru such as The Black Perch Lounge or The Pin Hideout."
                }
              }
            ]
          }
        ]
      }
    ]
  },
  "insights": {
    "title": "Insights: Notes from Site | Shena Works",
    "description": "Practical articles on roads, paving, plant hire and building, written from jobs we’ve done.",
    "canonical": "https://www.shenaworksltd.com/insights",
    "ogTitle": "Insights: Notes from Site | Shena Works",
    "ogDescription": "Practical articles on roads, paving, plant hire and building, written from jobs we’ve done.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Insights: Notes from site",
        "url": "https://www.shenaworksltd.com/insights"
      }
    ]
  },
  "article": {
    "title": "Murram, cabro or tarmac: choosing the right surface for an access road | Shena Works",
    "description": "How slope, traffic and rainfall decide between graded murram, cabro and tarmac for an access road, and why drainage matters most.",
    "canonical": "https://www.shenaworksltd.com/insights/murram-gravel-cabro-or-tarmac-access-road",
    "ogTitle": "Murram, cabro or tarmac: choosing the right surface for an access road | Shena Works",
    "ogDescription": "How slope, traffic and rainfall decide between graded murram, cabro and tarmac for an access road, and why drainage matters most.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "Murram, cabro or tarmac: choosing the right surface for an access road",
            "image": "https://images.pexels.com/photos/12267902/pexels-photo-12267902.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "author": {
              "@type": "Person",
              "name": "Newton Muthee"
            },
            "publisher": {
              "@type": "Organization",
              "@id": "https://www.shenaworksltd.com/#organization",
              "name": "Shena Works Limited"
            },
            "mainEntityOfPage": "https://www.shenaworksltd.com/insights/murram-gravel-cabro-or-tarmac-access-road"
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.shenaworksltd.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Insights",
                "item": "https://www.shenaworksltd.com/insights"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Murram, cabro or tarmac: choosing the right surface for an access road"
              }
            ]
          }
        ]
      }
    ]
  },
  "privacy": {
    "title": "Privacy notice | Shena Works",
    "description": "How Shena Works Limited collects, uses and protects personal data under Kenya’s Data Protection Act, 2019.",
    "canonical": "https://www.shenaworksltd.com/privacy",
    "ogTitle": "Privacy notice | Shena Works",
    "ogDescription": "How Shena Works Limited collects, uses and protects personal data under Kenya’s Data Protection Act, 2019.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Privacy notice",
        "url": "https://www.shenaworksltd.com/privacy",
        "dateModified": "2026-11-10"
      }
    ]
  },
  "cookies": {
    "title": "Cookie notice | Shena Works",
    "description": "The cookies Shena Works uses, what each one is for, and how to change or withdraw your analytics consent.",
    "canonical": "https://www.shenaworksltd.com/cookies",
    "ogTitle": "Cookie notice | Shena Works",
    "ogDescription": "The cookies Shena Works uses, what each one is for, and how to change your choice.",
    "ogType": "website",
    "robots": null,
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Cookie notice",
        "url": "https://www.shenaworksltd.com/cookies",
        "dateModified": "2026-11-10"
      }
    ]
  },
  "thank-you": {
    "title": "Thank you | Shena Works",
    "description": null,
    "canonical": null,
    "ogTitle": null,
    "ogDescription": null,
    "ogType": null,
    "robots": "noindex",
    "jsonLd": []
  },
  "not-found": {
    "title": "Page not found | Shena Works",
    "description": null,
    "canonical": null,
    "ogTitle": null,
    "ogDescription": null,
    "ogType": null,
    "robots": "noindex",
    "jsonLd": []
  }
}

export function toNextMetadata(meta: ParityPageMeta): Metadata {
  const out: Metadata = { title: meta.title }
  if (meta.robots === 'noindex') {
    out.robots = { index: false }
    return out
  }
  if (meta.description) out.description = meta.description

  let canonicalUrl: string | undefined
  if (meta.canonical) {
    try {
      const pathname = new URL(meta.canonical).pathname
      canonicalUrl = `${SITE_URL.replace(/\/$/, '')}${pathname}`
    } catch {
      canonicalUrl = meta.canonical
    }
    out.alternates = { canonical: canonicalUrl }
  }

  const cleanTitle = (meta.ogTitle || meta.title).replace(/\s*\|\s*Shena Works.*$/i, '')
  const ogImageUrl = `${SITE_URL.replace(/\/$/, '')}/api/og?title=${encodeURIComponent(cleanTitle)}&subtitle=${encodeURIComponent('Meru, Kenya')}`

  if (meta.ogTitle || meta.ogDescription || meta.ogType) {
    out.openGraph = {
      ...(meta.ogTitle ? { title: meta.ogTitle } : {}),
      ...(meta.ogDescription ? { description: meta.ogDescription } : {}),
      ...(meta.ogType ? { type: meta.ogType as 'website' | 'article' } : {}),
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      siteName: 'Shena Works Limited',
      locale: 'en_KE',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: meta.ogTitle || meta.title,
        },
      ],
    }
    out.twitter = {
      card: 'summary_large_image',
      title: meta.ogTitle || meta.title,
      description: meta.ogDescription || meta.description || undefined,
      images: [ogImageUrl],
    }
  }
  return out
}
