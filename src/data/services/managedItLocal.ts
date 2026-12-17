import {
  Building2,
  Cable,
  ClipboardPen,
  DraftingCompass,
  Factory,
  FileQuestion,
  FolderOpen,
  HardHat,
  KeyRound,
  Keyboard,
  MailWarning,
  MonitorCog,
  ShieldCheck,
  RadioTower,
  TabletSmartphone,
  Warehouse,
  WifiOff,
} from 'lucide-react';
import { PRICE_ID } from './anchors';
import {
  MANAGED_IT_PRICE as price,
  MANAGED_IT_PRICE_FROM,
  managedItMeta,
} from './managedIt';
import { LocalSlug } from './managedItLocalSlugs';
import {
  CityPage,
  IndustryPage,
  ManagedItLocalPage,
  PageLink,
  ServiceFormContent,
} from './types';

// City and industry pages under /managed-it. Rules (instructions/SEO.md,
// section 9): the hub /managed-it is about Orange County, Irvine has its own
// page; one page per city and one per industry, no industry-by-city
// pages; every page has its own lead, blocks and questions; nothing here
// claims an office outside Irvine, clients, response times or certificates.
//
// Sources of the local facts (checked 14.12.2026): road distances from
// Irvine come from the OpenStreetMap router, district names from the city
// articles on Wikipedia, the mix of employers with 10 to 99 people from
// Census ZIP Code Business Patterns 2022. The named software is what
// competitors' industry pages list; the owner has not confirmed that the team
// has worked with each product.

export const MANAGED_IT_HUB = {
  href: `/${managedItMeta.slug}`,
  label: 'Managed IT services',
};

export const localPagePath = (slug: LocalSlug) =>
  `${MANAGED_IT_HUB.href}/${slug}`;

const perUser = `${price} per user per month`;
/** Starting monthly price for a company of the given size. */
const monthly = (people: number) =>
  `$${(people * MANAGED_IT_PRICE_FROM).toLocaleString('en-US')}`;

const PRICE_LINK = {
  href: `#${PRICE_ID}`,
  label: 'See what the price includes',
};

const QUOTE_CTA = 'Get an exact price';
const QUOTE_NOTE = 'The first step is a free 30-minute call.';

const localHero = (
  content: Pick<
    ManagedItLocalPage['hero'],
    'eyebrow' | 'h1' | 'lead' | 'facts' | 'photo'
  >,
): ManagedItLocalPage['hero'] => ({
  ...content,
  cta: QUOTE_CTA,
  ctaNote: QUOTE_NOTE,
  secondary: PRICE_LINK,
});

const localForm = (needPlaceholder: string): ServiceFormContent => ({
  title: QUOTE_CTA,
  subtitle:
    'We will contact you to arrange a free 30-minute call. After we review your setup, we send a fixed monthly price.',
  needPlaceholder,
  submit: 'Send the request',
});

const ASK = {
  title: 'Ask us anything else by phone or through the form.',
};

const link = (slug: LocalSlug, label: string) => ({
  href: localPagePath(slug),
  label,
});

export const managedItCityPages: CityPage[] = [
  {
    kind: 'city',
    slug: 'irvine',
    name: 'Irvine',
    city: 'Irvine',
    teaser:
      'Professional firms, finance offices and wholesalers in the city where we are based.',
    title: 'IT Support in Irvine, CA | The BrightByte',
    pageName: 'IT Support in Irvine, CA',
    description: `The BrightByte looks after computers, email and backups for Irvine companies. One help desk for your staff and a fixed monthly fee from ${price} per user.`,
    keywords: [
      'managed IT services Irvine',
      'IT support Irvine',
      'IT support Irvine CA',
      'IT services Irvine',
      'managed service provider Irvine',
      'outsourced IT Irvine',
      'Microsoft 365 support Irvine',
    ],
    hero: localHero({
      eyebrow: 'Irvine, CA',
      h1: 'IT support for Irvine companies',
      lead: `We look after computers, email and backups for companies with 10 to 99 people. Your staff get one help desk, and you pay a fixed monthly fee from ${price} per user.`,
      facts: [`From ${perUser}`, 'Based in Irvine', 'Software team since 2018'],
      photo: {
        src: '/assets/images/cities/irvine-spectrum.webp',
        alt: 'Two glass office towers at Irvine Spectrum under a cloudy blue sky',
        place: 'Irvine Spectrum',
        author: 'Sewageboy',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Irvine_Spectrum_towers.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        position: '60% 65%',
      },
    }),
    flow: {
      scene: 'office',
      place: 'Your office in Irvine',
      audience:
        'Professional firms, finance offices and wholesalers with 10 to 99 people',
      remote: 'Accounts, email, updates and everyday questions.',
      visit: 'A new network, new workstations or an office move.',
      software:
        'Integrations and tools that standard programs lack. Quoted separately.',
    },
    priceNote:
      'Support hours and response times are written into your contract as a service level agreement (SLA).',
    audience: {
      title: 'Who the service is for',
      intro:
        'Many mid-sized companies in Irvine are professional firms, finance offices and wholesalers.',
      cards: [
        {
          title: 'Law, engineering and consulting firms',
          text: 'We manage accounts and access to client folders, protect email and test that files can be restored from a backup.',
        },
        {
          title: 'Finance and insurance offices',
          text: 'When a bank, an insurer or a large client sends a cybersecurity questionnaire, we help you fill in the technical part and quote any work it calls for.',
        },
        {
          title: 'Wholesalers and distributors',
          text: 'We support the office and the warehouse. Our developers can connect incoming orders with your ERP.',
          link: link(
            'wholesale-logistics',
            'IT support for distributors and logistics',
          ),
        },
      ],
    },
    coverage: {
      title: 'Work at your office',
      text: [
        'We come to your office to install a network, set up new workstations or help with a move. We agree on the date in advance.',
      ],
      listTitle: 'Parts of Irvine we cover',
      items: [
        'Irvine Business Complex, next to John Wayne Airport',
        'Irvine Spectrum',
        'The rest of the city',
      ],
    },
    faq: [
      {
        question: 'Is The BrightByte located in Irvine?',
        answer:
          'Yes. The BrightByte is based in Irvine and works with companies across Orange County. Part of the engineering team works from our offices in Europe.',
      },
      {
        question: 'How much do managed IT services cost in Irvine?',
        answer: `The price starts at ${perUser}, so a company with 25 people starts at ${monthly(25)} a month before software licenses. We name the exact price after we review your setup.`,
      },
      {
        question: 'How do we switch from our current IT provider?',
        answer:
          'We start with a free 30-minute call and review your accounts, devices, network and backups. After you accept the quote, we collect access and documentation from your current provider and tell your staff how to reach us.',
      },
      {
        question: 'Can you handle IT for new hires?',
        answer:
          'Yes, this is part of the monthly price. We create the accounts a new person needs and close them when someone leaves.',
      },
      {
        question: 'Can one company support our IT and build software?',
        answer:
          'Yes. IT support is paid monthly, and each software project gets its own fixed price before the work starts. The BrightByte has built custom software since 2018.',
      },
    ],
    related: [
      'santa-ana',
      'orange',
      'anaheim',
      'fullerton',
      'wholesale-logistics',
    ],
    relatedTitle: 'Nearby cities and industries',
    faqTitle: 'Questions about IT support in Irvine',
    ask: ASK,
    form: localForm('For example: 25 people, Microsoft 365, two new hires'),
  },
  {
    kind: 'city',
    slug: 'anaheim',
    name: 'Anaheim',
    city: 'Anaheim',
    teaser: 'Manufacturers in Anaheim Canyon, contractors and distributors.',
    title: 'IT Services in Anaheim, CA | The BrightByte',
    pageName: 'IT Services in Anaheim, CA',
    description: `Help desk, email, computer updates and backups for Anaheim companies with 10 to 99 people. The fixed monthly fee starts at ${price} per user.`,
    keywords: [
      'managed IT services Anaheim',
      'IT support Anaheim',
      'IT support Anaheim CA',
      'IT services Anaheim',
      'IT company Anaheim',
      'outsourced IT Anaheim',
    ],
    hero: localHero({
      eyebrow: 'Anaheim, CA',
      h1: 'IT services for Anaheim companies',
      lead: 'We run the help desk, email, computer updates and backups for companies with 10 to 99 people, for a fixed monthly fee. We are based in Irvine, about 15 miles away, and come to you when the work has to be done on site.',
      facts: [`From ${perUser}`, 'Remote and on-site support'],
      photo: {
        src: '/assets/images/cities/anaheim-convention-center.webp',
        alt: 'Glass front of the Anaheim Convention Center with palm trees and a fountain',
        place: 'Anaheim Convention Center',
        author: 'Troutfarm27',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Anaheim_convention_center_2021.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        position: '50% 45%',
      },
    }),
    flow: {
      scene: 'office',
      place: 'Your office in Anaheim',
      audience:
        'Manufacturers, contractors and distributors with 10 to 99 people',
      remote: 'Passwords, mailboxes, updates and backup alerts.',
      visit: 'Warehouse Wi-Fi, network equipment and new workstations.',
      software: 'Incoming orders connected with your ERP. Quoted separately.',
    },
    priceNote:
      'New network equipment for a plant or a warehouse is quoted as a separate project. The service level agreement (SLA) in your contract sets a response time for each priority of request.',
    audience: {
      title: 'Who the service is for',
      intro:
        'Many mid-sized companies in Anaheim are contractors, manufacturers and wholesalers.',
      cards: [
        {
          title: 'Manufacturers and machine shops',
          text: 'We support the office and the computers on the shop floor, and keep the two on separate networks.',
          link: link('manufacturing', 'IT support for manufacturers'),
        },
        {
          title: 'Contractors',
          text: 'We set up accounts, laptops, phones and tablets for the office and the crews, and remove access when someone leaves.',
          link: link('construction', 'IT support for construction companies'),
        },
        {
          title: 'Wholesalers and distributors',
          text: 'We keep warehouse Wi-Fi, scanners and label printers working. Our developers can connect incoming orders with your ERP.',
          link: link(
            'wholesale-logistics',
            'IT support for distributors and logistics',
          ),
        },
      ],
    },
    coverage: {
      title: 'Work at your office',
      text: [
        'We come to you for new workstations, network equipment, warehouse Wi-Fi and office moves. Each visit is scheduled with you.',
        'If your office is in one building and production in another, one team looks after both and keeps one list of devices and accounts.',
      ],
      listTitle: 'Parts of Anaheim we cover',
      items: [
        'Anaheim Canyon',
        'Platinum Triangle',
        'Anaheim Resort area',
        'Anaheim Hills',
        'The rest of the city',
      ],
    },
    faq: [
      {
        question: 'Do you have an office in Anaheim?',
        answer:
          'No. The BrightByte is based in Irvine, about 15 miles by road. We work remotely and come to you when a job has to be done on site.',
      },
      {
        question: 'How much does IT support cost for a company in Anaheim?',
        answer: `The price starts at ${perUser}, so a company with 30 people starts at ${monthly(30)} a month before software licenses. We review your setup first and write the exact price into the agreement.`,
      },
      {
        question: 'Do you support the shop floor as well as the office?',
        answer:
          'Yes. Before we change anything on the floor, we list the devices and agree with you which ones stay as they are.',
      },
    ],
    related: ['irvine', 'orange', 'fullerton', 'santa-ana', 'manufacturing'],
    relatedTitle: 'Nearby cities and industries',
    faqTitle: 'Questions about IT support in Anaheim',
    ask: ASK,
    form: localForm(
      'For example: 25 people, Microsoft 365, our IT person left',
    ),
  },
  {
    kind: 'city',
    slug: 'santa-ana',
    name: 'Santa Ana',
    city: 'Santa Ana',
    teaser:
      'Manufacturers and professional offices in the city next to Irvine.',
    title: 'IT Services in Santa Ana, CA | The BrightByte',
    pageName: 'IT Services in Santa Ana, CA',
    description: `The BrightByte takes care of computers, email and backups for Santa Ana companies with 10 to 99 people. Based in Irvine, from ${price} per user per month.`,
    keywords: [
      'IT support Santa Ana',
      'managed IT services Santa Ana',
      'IT services Santa Ana CA',
      'IT company Santa Ana',
      'outsourced IT Santa Ana',
      'computer support Santa Ana',
    ],
    hero: localHero({
      eyebrow: 'Santa Ana, CA',
      h1: 'IT services for Santa Ana companies',
      lead: 'We take care of computers, email and backups and run a help desk for your staff, for a fixed monthly fee. We are based in Irvine, about 7 miles from the Santa Ana Civic Center.',
      facts: [`From ${perUser}`, 'For companies with 10 to 99 people'],
      photo: {
        src: '/assets/images/cities/santa-ana-downtown.webp',
        alt: 'Historic corner building with a clock tower in downtown Santa Ana',
        place: 'Downtown Santa Ana',
        author: 'Uzbekman24',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Downtown_Santa_Ana.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        position: '35% 12%',
      },
    }),
    flow: {
      scene: 'office',
      place: 'Your office in Santa Ana',
      audience:
        'Manufacturers, professional offices and distributors with 10 to 99 people',
      remote: 'Mailboxes, access to folders, updates and backups.',
      visit: 'A network installation, a server replacement or a move.',
      software:
        'Accounting, ERP and other systems connected. Quoted separately.',
    },
    priceNote:
      'We agree on support hours with you before you sign, and they become part of the contract as a service level agreement (SLA).',
    audience: {
      title: 'Who the service is for',
      intro:
        'Santa Ana has manufacturers, distributors and many professional offices.',
      cards: [
        {
          title: 'Manufacturers',
          text: 'We look after the office, the production computers and the network between them.',
          link: link('manufacturing', 'IT support for manufacturers'),
        },
        {
          title: 'Law, accounting and insurance offices',
          text: 'We protect email, set up two-step sign-in, control who can open client folders and test the backups.',
        },
        {
          title: 'Wholesalers and distributors',
          text: 'We support the office and the warehouse. Our developers can connect orders, shipping and accounting.',
          link: link(
            'wholesale-logistics',
            'IT support for distributors and logistics',
          ),
        },
      ],
    },
    coverage: {
      title: 'Work at your office',
      text: [
        'We come to you to install a network, replace a server or help with a move.',
        'If you already have an IT person, we can take the routine requests or one area, such as security or backups, and leave the rest to them.',
      ],
      listTitle: 'Parts of Santa Ana we cover',
      items: [
        'Downtown Santa Ana and the Civic Center',
        'Midtown',
        'Metro East',
        'South Coast Metro',
        'The rest of the city',
      ],
    },
    faq: [
      {
        question: 'Where is your team located?',
        answer:
          'The BrightByte is based in Irvine, the city next to Santa Ana. Part of the engineering team works from our offices in Europe.',
      },
      {
        question:
          'What does IT support cost for a 20-person office in Santa Ana?',
        answer: `At ${perUser} a 20-person office starts at ${monthly(20)} a month before software licenses. The exact price depends on your setup, and we write it into the agreement.`,
      },
      {
        question: 'Can you connect our accounting or ERP with other systems?',
        answer:
          'Yes. Our developers build these connections, and we quote each one as a fixed-price project before the work starts.',
      },
      {
        question: 'Can you support a law or accounting office?',
        answer:
          'Yes. For an office that keeps client files we set up protected email, two-step sign-in, access rights to folders and backups with test restores.',
      },
    ],
    related: ['irvine', 'orange', 'anaheim', 'fullerton', 'manufacturing'],
    relatedTitle: 'Nearby cities and industries',
    faqTitle: 'Questions about IT support in Santa Ana',
    ask: ASK,
    form: localForm('For example: 20 people, Google Workspace, no backups'),
  },
  {
    kind: 'city',
    slug: 'orange',
    name: 'Orange',
    city: 'Orange',
    teaser:
      'Contractors, professional offices and manufacturers in the city of Orange.',
    title: 'Managed IT Services in Orange, CA | The BrightByte',
    pageName: 'Managed IT Services in Orange, CA',
    description: `Managed IT for companies in the city of Orange, California: accounts, email, computers and backups for a fixed monthly fee from ${price} per user.`,
    keywords: [
      'managed IT services Orange CA',
      'IT support Orange CA',
      'IT services city of Orange',
      'IT company Orange California',
      'IT support Orange California',
    ],
    hero: localHero({
      eyebrow: 'Orange, CA',
      h1: 'Managed IT for companies in Orange, California',
      lead: 'We manage accounts, email, computers and backups for companies in the city of Orange, for a fixed monthly fee. We are based in Irvine, about 10 miles away, and visit by appointment.',
      facts: [`From ${perUser}`, 'For companies with 10 to 99 people'],
      photo: {
        src: '/assets/images/cities/orange-old-towne.webp',
        alt: 'Historic corner building with blue awnings on the plaza in Old Towne Orange',
        place: 'Old Towne Orange',
        author: 'Jerrye & Roy Klotz, M.D.',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:THE_PLAZA_HISTORIC_DISTRICT,_ORANGE_ORANGE_COUNTY_CA.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        position: '40% 45%',
      },
    }),
    flow: {
      scene: 'office',
      place: 'Your office in Orange',
      audience:
        'Contractors, professional offices and manufacturers with 10 to 99 people',
      remote: 'Accounts, email, and the phones and tablets of your crews.',
      visit: 'Work in your office, by appointment.',
      software:
        'Estimating, project and accounting programs connected. Quoted separately.',
    },
    priceNote:
      'Response times are set in the service level agreement (SLA), which is part of your contract.',
    audience: {
      title: 'Who the service is for',
      intro:
        'Many mid-sized companies in the city are contractors, professional offices and manufacturers.',
      cards: [
        {
          title: 'Contractors with crews in the field',
          text: 'We keep accounts, phones and tablets working for the office and for crews on job sites.',
          link: link('construction', 'IT support for construction companies'),
        },
        {
          title: 'Professional offices',
          text: 'We answer requests from your staff and keep a list of who has access to each system.',
        },
        {
          title: 'Manufacturers',
          text: 'We support office and production computers and plan when to replace old equipment.',
          link: link('manufacturing', 'IT support for manufacturers'),
        },
      ],
    },
    coverage: {
      title: 'Work at your office',
      text: [
        'Your staff send requests by email or phone, and we handle accounts, email and updates remotely. For work in your office, we agree on a time and come out from Irvine.',
        'Our developers can also connect estimating, project and accounting software, so that job data is entered once.',
      ],
      listTitle: 'Parts of Orange we cover',
      items: [
        'Old Towne Orange',
        'The area around Chapman University',
        'The City Drive',
        'The industrial area along Batavia Street and Katella Avenue',
        'The rest of the city',
      ],
    },
    faq: [
      {
        question: 'Is this page about the city of Orange or Orange County?',
        answer:
          'It is about the city of Orange, California. The BrightByte serves the rest of Orange County as well, and our main managed IT services page describes the service for the whole county.',
      },
      {
        question:
          'How much would IT support cost a 15-person company in Orange?',
        answer: `The price starts at ${perUser}, which is ${monthly(15)} a month for 15 people before software licenses. We confirm the exact price after we review your setup.`,
      },
      {
        question: 'Do you provide on-site IT support in Orange?',
        answer:
          'Yes. We come out from Irvine for work that has to be done in your office. On-site visits are billed separately from the monthly price.',
      },
      {
        question: 'Do you support crews that work on job sites?',
        answer:
          'Yes. We set up and manage their phones, tablets and accounts remotely.',
      },
    ],
    related: ['irvine', 'anaheim', 'santa-ana', 'fullerton', 'construction'],
    relatedTitle: 'Nearby cities and industries',
    faqTitle: 'Questions about IT support in Orange',
    ask: ASK,
    form: localForm('For example: 15 people, problems with a shared mailbox'),
  },
  {
    kind: 'city',
    slug: 'fullerton',
    name: 'Fullerton',
    city: 'Fullerton',
    teaser:
      'Distributors, contractors and manufacturers in north Orange County.',
    title: 'IT Support in Fullerton, CA | The BrightByte',
    pageName: 'IT Support in Fullerton, CA',
    description:
      'Help desk, email, computers and backups for Fullerton companies with 10 to 99 people. Remote support, planned visits and a fixed monthly fee.',
    keywords: [
      'IT support Fullerton',
      'managed IT services Fullerton',
      'IT services Fullerton CA',
      'IT company Fullerton',
      'computer support Fullerton',
      'IT support north Orange County',
    ],
    hero: localHero({
      eyebrow: 'Fullerton, CA',
      h1: 'IT support for Fullerton companies',
      lead: 'We run your help desk and look after email, computers and backups for a fixed monthly fee. We are based in Irvine, about 18 miles away by road, so we plan the visits to your office in advance.',
      facts: [`From ${perUser}`, 'Support for the office and the warehouse'],
      photo: {
        src: '/assets/images/cities/fullerton-station.webp',
        alt: 'White Spanish-style train station in Fullerton with red tile roofs and arches',
        place: 'Fullerton station',
        author: 'Loco Steve',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:The_Fullerton_Transportation_Center_is_a_passenger_rail_and_bus_station_located_in_Fullerton,_California,_United_States._It_is_served_by_Amtrak%27s_Pacific_Surfliner_and_Southwest_Chief_trains,_and_Metrolink%27s_91_Line_plus_-_panoramio_(2).jpg',
        license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
        position: '60% 40%',
      },
    }),
    flow: {
      scene: 'office',
      place: 'Your office in Fullerton',
      audience:
        'Distributors, contractors and manufacturers with 10 to 99 people',
      remote: 'Email, accounts and alerts about full disks or failed backups.',
      visit: 'On-site tasks collected and done in one visit.',
      software: 'Orders, shipping and accounting connected. Quoted separately.',
    },
    priceNote:
      'Visits from Irvine are billed separately. Support hours and response times are in the service level agreement (SLA), which is part of your contract.',
    audience: {
      title: 'Who the service is for',
      intro:
        'Many mid-sized companies in Fullerton are wholesalers, contractors and manufacturers.',
      cards: [
        {
          title: 'Wholesalers and distributors',
          text: 'We look after the warehouse network, scanners and label printers, and keep a record of their settings.',
          link: link(
            'wholesale-logistics',
            'IT support for distributors and logistics',
          ),
        },
        {
          title: 'Contractors',
          text: 'We set up accounts and devices for new hires and close access when someone leaves.',
          link: link('construction', 'IT support for construction companies'),
        },
        {
          title: 'Manufacturers',
          text: 'We keep an up-to-date list of the computers in the office and on the shop floor, and support them all.',
          link: link('manufacturing', 'IT support for manufacturers'),
        },
      ],
    },
    coverage: {
      title: 'Work at your office',
      text: [
        'We monitor computers and backups remotely and get an alert when a disk is full or a backup fails.',
        'On the first visit we list your devices, network equipment and accounts, and you get a copy of that list.',
      ],
      listTitle: 'Parts of Fullerton we cover',
      items: [
        'Downtown Fullerton',
        'Amerige Heights',
        'Sunny Hills',
        'The area around Fullerton Municipal Airport',
        'The rest of the city',
      ],
    },
    faq: [
      {
        question: 'How much does IT support cost for a company in Fullerton?',
        answer: `The price starts at ${perUser}, so a company with 40 people starts at ${monthly(40)} a month before software licenses. We name the exact price after we review your setup.`,
      },
      {
        question: 'Will we be charged for an on-site visit?',
        answer:
          'Yes. On-site visits are billed separately from the monthly price.',
      },
      {
        question: 'Do you support warehouses as well as offices?',
        answer:
          'Yes. We look after warehouse Wi-Fi, handheld scanners, label printers and the computers at the shipping desk, together with the office.',
      },
      {
        question: 'Can you take over IT that nobody has documented?',
        answer:
          'Yes. We start with a list of your accounts, devices, network equipment, backups and licenses, and you get a copy.',
      },
      {
        question: 'Do you serve other cities in north Orange County?',
        answer:
          'Yes. Besides Fullerton, The BrightByte serves Anaheim, Orange and the rest of Orange County.',
      },
    ],
    related: [
      'irvine',
      'anaheim',
      'orange',
      'santa-ana',
      'wholesale-logistics',
    ],
    relatedTitle: 'Nearby cities and industries',
    faqTitle: 'Questions about IT support in Fullerton',
    ask: ASK,
    form: localForm('For example: 40 people, an office and a warehouse'),
  },
];

export const managedItIndustryPages: IndustryPage[] = [
  {
    kind: 'industry',
    slug: 'construction',
    name: 'Construction',
    audienceName: 'Construction companies and contractors',
    teaser: 'The office, the job-site trailer and the crews of a contractor.',
    title: 'IT Support for Contractors in Orange County',
    pageName: 'IT Support for Construction Companies in Orange County',
    description:
      'IT support for Orange County contractors: office computers, job-site trailers, crew phones and tablets, and connections between your programs.',
    keywords: [
      'IT support for construction companies Orange County',
      'construction IT services Orange County',
      'managed IT services for contractors',
      'IT support for contractors Orange County',
      'construction IT support Irvine',
    ],
    hero: localHero({
      eyebrow: 'Construction',
      h1: 'IT support for Orange County contractors',
      lead: `The BrightByte looks after the computers, email and backups in your office and the phones and tablets of your crews. The fixed monthly fee starts at ${price} per user. Our developers can also connect your estimating, project and accounting software.`,
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'Based in Irvine',
      ],
      photo: {
        src: '/assets/images/industries/tower-crane.webp',
        alt: 'Yellow tower crane between two concrete frames against a blue sky',
        place: 'Building site in Portland, Oregon',
        author: 'PortlandAppraisalBlog',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Tower_crane_rising_at_hollywoodHUB_construction_site,_Portland,_Oregon.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        position: '50% 30%',
      },
    }),
    flow: {
      scene: 'construction',
      place: 'Your office and job sites',
      audience: 'General and specialty contractors with 10 to 99 people',
      remote:
        'Locked accounts, plan files that do not open, lost phones and tablets.',
      visit: 'The network and the printer in a new job-site trailer.',
      software:
        'Job data entered once, from the estimate to payroll. Quoted separately.',
    },
    priceNote:
      'We agree on the work for a new job site with you before the site opens. Support hours and response times are in the service level agreement (SLA), which is part of your contract.',
    problems: {
      title: 'Where IT breaks in a construction company',
      intro:
        'Part of the team works on job sites, where the usual office support does not reach.',
      cards: [
        {
          icon: RadioTower,
          title: 'The job site has no reliable connection',
          text: 'With weak internet in the trailer the crew cannot open the current plans or send the daily report. We set up the trailer network with a backup connection over the mobile network.',
        },
        {
          icon: TabletSmartphone,
          title: 'Nobody manages the phones and tablets',
          text: 'A lost tablet holds plans, email and passwords. We enroll every device, so it can be locked or wiped remotely, and we close the access of a person when they leave.',
        },
        {
          icon: MailWarning,
          title: 'Payment fraud arrives by email',
          text: "A message from a subcontractor's real mailbox asks to change the bank details. We protect your domain against spoofing, turn on sign-in with a second factor and mark outside senders.",
        },
      ],
    },
    scope: {
      title: 'What we manage for a contractor',
      cards: [
        {
          icon: Building2,
          title: 'Office',
          text: 'Estimators, project managers and accounting work on computers that are set up and backed up.',
          items: [
            'Accounts in Microsoft 365 or Google Workspace',
            'Workstations for estimating and design software',
            'Plotters and printers',
            'Backups with test restores',
          ],
        },
        {
          icon: HardHat,
          title: 'Field',
          text: 'Superintendents and crews get help without driving to the office.',
          items: [
            'Phones and tablets, set up and managed',
            'Network and printer in the trailer',
            'Remote help by phone',
            'Lock and wipe of a lost device',
          ],
        },
        {
          icon: FolderOpen,
          title: 'Project files and software',
          text: 'Plans and documents are stored in one place with clear access rights.',
          items: [
            'Storage for large plan files',
            'Access for subcontractors with an end date',
            'Installation, updates and licenses',
            'Contact with the software vendor',
          ],
        },
      ],
    },
    integrations: {
      title:
        'Our developers connect estimating, project and accounting software',
      text: [
        'A contractor often enters the same job data several times: from the estimate into project management, then into accounting and payroll. We have built custom software since 2018 and can connect these programs.',
        'We look at what each program can export and import, and quote the connection as a fixed-price project before the work starts.',
      ],
      links: [
        { from: ['Estimates'], to: 'Project management' },
        { from: ['Field time sheets'], to: 'Payroll' },
        { from: ['Job costs'], to: 'Accounting' },
        {
          from: ['Daily reports and photos from the site'],
          to: 'Project files',
        },
      ],
    },
    caseLink: {
      href: '/cases/personiway',
      label: 'Case: AI assistant and ticketing for field technicians',
    },
    special: {
      photo: {
        src: '/assets/images/industries/steel-framing.webp',
        alt: 'Steel wall framing inside a building under construction, lit by the evening sun',
        place: 'Steel framing',
        author: 'Rennett Stowe',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Steel_construction_(2855425128).jpg',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        position: '35% 55%',
      },
      title: 'What we do when you open a new job site',
      text: [
        'Every new site repeats the same IT work: a connection in the trailer, a printer, and access for the superintendent and the subcontractors. We work from a checklist and agree on the date with you before the site opens.',
        'When the job closes, we remove the access of subcontractors, collect the devices and archive the project files where the office can find them.',
      ],
      listTitle: 'Checklist for a new site',
      items: [
        'Internet in the trailer with a backup line',
        'Printer and plotter',
        'Accounts and tablets for the site team',
        'Subcontractor access with an end date',
        'Archive and access removal at closeout',
      ],
    },
    faqTitle: 'Questions and answers',
    ask: {
      title: 'Tell us which programs your office and crews use',
      text: 'On a free 30-minute call we go through your IT and your software and tell you what we can take over and what we can connect.',
    },
    faq: [
      {
        question: 'How much does IT support cost for a construction company?',
        answer: `IT support from The BrightByte starts at ${perUser}, so a contractor with 30 people starts at ${monthly(30)} a month before software licenses. We name the exact price after we review your setup.`,
      },
      {
        question: 'Do you support Procore, Bluebeam and Sage 300?',
        answer:
          "We install and update them, manage licenses and user access, and deal with the vendor's support when something breaks. Job cost structures inside the accounting software stay with your accountant or the vendor. Connections between the programs are built by our developers as separate projects.",
      },
      {
        question: 'Can you lock or wipe a lost phone or tablet?',
        answer:
          'Yes. During onboarding we enroll every company device in device management. After that we can lock it or wipe it remotely and sign the user out of email and files.',
      },
      {
        question: 'How do you get internet to a job-site trailer?',
        answer:
          'When a provider can bring a line to the address, we order it and add a router with a mobile connection as a backup. For a short job the mobile connection can be the main line.',
      },
      {
        question: 'How do we protect payments from email fraud?',
        answer:
          'We set up SPF, DKIM and DMARC for your domain, turn on sign-in with a second factor and mark messages from outside the company. We also advise one rule for the office: bank details change only after a call to a known phone number.',
      },
      {
        question: 'Are you a local company?',
        answer:
          'We are based in Irvine and serve contractors across Orange County. Part of our engineering team works from our offices in Europe.',
      },
    ],
    related: ['anaheim', 'orange', 'fullerton', 'manufacturing'],
    relatedTitle: 'Cities we serve and related industries',
    form: localForm('For example: 30 people, 12 of them on job sites'),
  },
  {
    kind: 'industry',
    slug: 'wholesale-logistics',
    name: 'Wholesale and logistics',
    audienceName: 'Wholesale distributors and logistics companies',
    teaser: 'The office and the warehouse, with orders connected to your ERP.',
    title: 'IT Support for Distributors in Orange County',
    pageName: 'IT Support for Distributors and Logistics in Orange County',
    description:
      'IT support for Orange County distributors and logistics companies: office computers, warehouse Wi-Fi, scanners and connections to your ERP.',
    keywords: [
      'IT support for wholesale distributors Orange County',
      'IT services for distribution companies',
      'warehouse IT support Orange County',
      'managed IT for logistics company Orange County',
      'ERP integration for distributors',
    ],
    hero: localHero({
      eyebrow: 'Wholesale and logistics',
      h1: 'IT support for Orange County distributors and logistics companies',
      lead: `The BrightByte looks after the computers, email and backups in your office and the Wi-Fi, scanners and label printers in your warehouse. The fixed monthly fee for everyday support starts at ${price} per user. Our developers can also connect your ERP with orders, shipping and accounting.`,
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'Based in Irvine',
      ],
      photo: {
        src: '/assets/images/industries/pallet-warehouse.webp',
        alt: 'Large warehouse with pallet racks, rows of boxed goods and a forklift',
        place: 'Pallet rack warehouse',
        author: 'Axisadman',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Modern_warehouse_with_pallet_rack_storage_system.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        position: '50% 60%',
      },
    }),
    flow: {
      scene: 'warehouse',
      place: 'Your office and warehouse',
      audience:
        'Distributors, importers and freight companies with 10 to 99 people',
      remote: 'Email, accounts, ERP access and label printer faults.',
      visit: 'Wi-Fi along the racks, scanners and shipping stations.',
      software:
        'Orders entered into the ERP without retyping. Quoted separately.',
    },
    priceNote:
      'Tell us when your warehouse works, and we will say which shifts we can cover. The hours are written into the service level agreement (SLA). Support around the clock is not included by default.',
    problems: {
      title: 'Where IT breaks in a distribution company',
      intro:
        'In a warehouse an IT fault shows at once, because orders stop leaving the building.',
      cards: [
        {
          icon: WifiOff,
          title: 'Scanners lose the connection between the racks',
          text: 'Metal racks and stacked pallets block the signal, and a scanner drops its session while the picker walks. We check where the signal drops and adjust the access points.',
        },
        {
          icon: Keyboard,
          title: 'Orders are typed in by hand',
          text: 'Orders arrive by email, as PDF files or through a customer portal, and someone copies them into the ERP. A typing mistake shows up later as a wrong shipment.',
        },
        {
          icon: KeyRound,
          title: 'Nobody knows how the systems are set up',
          text: 'The person who installed the ERP or built the network has left, and nobody else has the passwords. We find out what is running, write it down and take over the access.',
        },
      ],
    },
    scope: {
      title: 'What we manage for a distributor',
      cards: [
        {
          icon: Building2,
          title: 'Office',
          text: 'Sales, purchasing and accounting work without waiting for IT.',
          items: [
            'Accounts, email and shared files',
            'Computers and printers',
            'User access to the ERP',
            'Backups of the ERP database with test restores',
          ],
        },
        {
          icon: Warehouse,
          title: 'Warehouse',
          text: 'We look after the devices that picking and shipping depend on.',
          items: [
            'Wi-Fi along the racks and at the docks',
            'Handheld scanners',
            'Label printers',
            'Shipping stations and scales',
          ],
        },
        {
          icon: Cable,
          title: 'Connections and vendors',
          text: 'One team talks to every technology vendor you have.',
          items: [
            'Internet line with a backup line',
            'ERP and warehouse software vendors',
            'Carrier shipping software',
            'Phone system',
          ],
        },
      ],
    },
    integrations: {
      title:
        'Our developers connect the ERP with orders, shipping and accounting',
      text: [
        'Many distributors run NetSuite, SAP Business One, Acumatica, Fishbowl or QuickBooks, and each of these programs can exchange data with other systems. We have built custom software since 2018 and can connect yours.',
        'We look at what your ERP can export and import and quote the connection as a fixed-price project before the work starts. An older ERP can be connected too, if it exports and imports files.',
      ],
      links: [
        {
          from: [
            'Orders from email, PDF files and portals',
            'Warehouse software',
            'Shipping labels and tracking numbers',
          ],
          to: 'ERP',
        },
        { from: ['Inventory and sales'], to: 'Reports' },
      ],
    },
    special: {
      photo: {
        src: '/assets/images/industries/warehouse-racks.webp',
        alt: 'Worker in a hard hat next to tall warehouse racks with boxes',
        place: 'Warehouse in Kentucky',
        author: 'PEO ACWA',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Blue_Grass_Chemical_Agent-Destruction_Pilot_Plant_Maintenance_Building_(12816657014).jpg',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        position: '25% 60%',
      },
      title: 'What we check in a warehouse first',
      text: [
        'On the first visit to a warehouse we walk the aisles with a scanner. We note where the signal drops, which access points carry the load and how the scanners move from one to the next.',
        'Then we look at what happens when one piece fails: the internet line, the label printer at the shipping desk, the server with the ERP. For each of them we write down the spare and the way to switch to it.',
      ],
      listTitle: 'The first check covers',
      items: [
        'Wi-Fi signal along the racks and at the docks',
        'Settings of scanners and label printers',
        'The internet line and a backup line',
        'Backup of the ERP database and a test restore',
        'Who has administrator access',
      ],
    },
    faqTitle: 'Questions and answers',
    ask: {
      title: 'Tell us where orders get stuck',
      text: 'On a free 30-minute call you describe the warehouse, the ERP and the manual steps. We tell you what we can take over and what our developers can connect.',
    },
    faq: [
      {
        question: 'Why do our scanners keep losing Wi-Fi in the warehouse?',
        answer:
          'The usual causes are access points placed for an empty building, metal racks that block the signal and scanners that hold on to a distant access point. We check the coverage with the racks full and then move or adjust the access points.',
      },
      {
        question:
          'Can you connect our ERP with the warehouse system and the carriers?',
        answer:
          'Yes. Our developers build these connections, and we quote each one as a fixed-price project after we see what your ERP can export and import.',
      },
      {
        question: 'Can you cover our warehouse shifts?',
        answer:
          'Tell us when your warehouse works, and on the first call we will say what we can cover. Support hours and response times are then written into the service level agreement (SLA), and hours around the clock are not included by default.',
      },
      {
        question: 'Do you support EDI?',
        answer:
          'The EDI service itself stays with your EDI provider. We keep the computers and connections it depends on working, and our developers can build the exchange between that provider and the ERP.',
      },
      {
        question: 'Our ERP is old. Can you still work with it?',
        answer:
          'If it can export and import files, yes. We keep its server backed up and its users working, and for integrations we use the exports and imports the program already has.',
      },
      {
        question: 'How much does IT support cost for a distributor?',
        answer: `The price starts at ${perUser}, so a company with 40 people starts at ${monthly(40)} a month before software licenses. We name the exact price after we review your setup.`,
      },
    ],
    related: ['irvine', 'fullerton', 'anaheim', 'manufacturing'],
    relatedTitle: 'Cities we serve and related industries',
    form: localForm('For example: 40 people, scanners lose Wi-Fi'),
  },
  {
    kind: 'industry',
    slug: 'manufacturing',
    name: 'Manufacturing',
    audienceName: 'Manufacturers',
    teaser:
      'The office and the shop floor of machine shops, electronics and medical device makers.',
    title: 'IT Support for Manufacturers in Orange County',
    pageName: 'IT Support for Manufacturers in Orange County',
    description:
      'IT support for Orange County manufacturers: office and shop floor computers, a separate network for production equipment, and ERP connections.',
    keywords: [
      'manufacturing IT support Orange County',
      'IT services for manufacturers Orange County',
      'managed IT services for manufacturing',
      'IT support for machine shop',
      'IT support for electronics manufacturer',
    ],
    hero: localHero({
      eyebrow: 'Manufacturing',
      h1: 'IT support for Orange County manufacturers',
      lead: `The BrightByte runs the help desk, email and backups for your office and supports the computers on the shop floor. The fixed monthly fee starts at ${price} per user. Our developers can also connect production data with your ERP.`,
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'Based in Irvine',
      ],
      photo: {
        src: '/assets/images/industries/milling-machines.webp',
        alt: 'Row of large CNC milling machines in a clean factory hall',
        place: 'Milling machines in a factory hall',
        author: 'Ana 2016',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Milling_machines_in_the_Xcentric_Ripper_Int._factory.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        position: '35% 60%',
      },
    }),
    flow: {
      scene: 'factory',
      place: 'Your office and shop floor',
      audience:
        'Machine shops, metal fabricators, electronics and medical device makers',
      remote: 'Email, accounts, access to drawings and slow workstations.',
      visit: 'A separate network for machines and a list of every device.',
      software: 'Job status from the floor in your ERP. Quoted separately.',
    },
    priceNote:
      'We agree with you in the quote how shared stations on the shop floor are counted. Support hours and response times are in the service level agreement (SLA), which is part of your contract.',
    problems: {
      title: 'Where IT breaks in a manufacturing company',
      intro:
        'A plant has two kinds of computers, and the ones on the floor cannot be treated like the ones in the office.',
      cards: [
        {
          icon: MonitorCog,
          title: 'Machine computers cannot be updated',
          text: 'A CNC controller often runs an old version of Windows because the machine depends on it. We leave it as it is, move it to a separate network and limit what can reach it.',
        },
        {
          icon: ClipboardPen,
          title: 'Production data is written on paper',
          text: 'Operators write quantities and times on travelers, and the office enters them into the ERP at the end of the day. Until then nobody sees where a job stands.',
        },
        {
          icon: FileQuestion,
          title: 'A customer sends a security questionnaire',
          text: 'Large customers ask their suppliers how drawings and data are protected. We fill in the technical part with you and quote any work it calls for.',
        },
      ],
    },
    scope: {
      title: 'What we manage for a manufacturer',
      cards: [
        {
          icon: DraftingCompass,
          title: 'Office and engineering',
          text: 'Engineers and the front office work on machines that are fast enough and backed up.',
          items: [
            'Accounts, email and shared files',
            'Workstations for SolidWorks, AutoCAD and Mastercam',
            'Storage for drawings with access rights',
            'User access to the ERP',
          ],
        },
        {
          icon: Factory,
          title: 'Shop floor',
          text: 'We know every computer on the floor and what depends on it.',
          items: [
            'A list of machine computers and their software',
            'A separate network for production equipment',
            'Shared folders between engineering and the floor',
            'Shared stations, scanners and label printers',
          ],
        },
        {
          icon: ShieldCheck,
          title: 'Security and backups',
          text: 'We back up the drawings and the ERP database and test that they can be restored.',
          items: [
            'Sign-in with a second factor',
            'Protection of computers against malware',
            'Backups of the ERP and drawings with test restores',
            'A record of who has remote access to the machines',
          ],
        },
      ],
    },
    integrations: {
      title: 'Our developers connect the shop floor with the ERP',
      text: [
        'Shops of this size commonly run Epicor, JobBOSS, E2 Shop, Sage 100 or QuickBooks Enterprise. The business logic inside the ERP stays with your ERP consultant or the vendor. Our developers build data entry at the machine, exchange with other programs and reports around it.',
        'We have built custom software since 2018. We quote each connection as a fixed-price project before the work starts.',
      ],
      links: [
        {
          from: [
            'Job status on the floor',
            'Time and quantity from a tablet at the machine',
            'Quality records and certificates',
          ],
          to: 'ERP',
        },
        { from: ['Shipping and inventory'], to: 'Reports' },
      ],
    },
    special: {
      photo: {
        src: '/assets/images/industries/machine-shop.webp',
        alt: 'Machine shop with a workbench, tool holders and lathes',
        place: 'Machine shop in Tucson, Arizona',
        author: 'NOIRLab/NSF/AURA/T. Slovinský',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:NOIRLab_HQ_Machine_Shop_(6V6A0724-CC).jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        position: '50% 50%',
      },
      title: 'Who the service fits and who it does not',
      text: [
        'Some manufacturing work requires CMMC or ITAR compliance. We do not offer that work.',
        'Our service is for commercial shops: metal fabrication, machining, electronics assembly and medical device production. Quality system requirements such as ISO 9001 stay with your quality manager, and we give them the IT records they ask for.',
      ],
      listTitle: 'What a customer questionnaire usually asks',
      items: [
        'Who has access to drawings and customer files',
        'Sign-in with a second factor',
        'Encryption of laptops',
        'Backups and test restores',
        'What happens after a security incident',
      ],
    },
    faqTitle: 'Questions and answers',
    ask: {
      title: 'Tell us about your plant and the systems you run',
      text: 'On a free 30-minute call you describe the office, the floor and the ERP. We tell you what we can take over and which machines we would leave alone.',
    },
    faq: [
      {
        question: 'Can you support our ERP?',
        answer:
          'The BrightByte supports its server or cloud access, user accounts, backups and the contact with the vendor. The business logic inside the ERP stays with your ERP consultant or the vendor. Integrations and reports around it are built by our developers as fixed-price projects.',
      },
      {
        question:
          'What do you do with a CNC machine that runs Windows XP or Windows 7?',
        answer:
          'We leave it on its current version, put it on a separate network, allow only the connections it needs and keep a copy of its disk.',
      },
      {
        question: 'Do you handle CMMC or ITAR compliance?',
        answer:
          'No. We work with commercial manufacturers. If your contracts require CMMC or ITAR, you need a provider that specializes in defense work.',
      },
      {
        question: 'Can you help us answer a customer security questionnaire?',
        answer:
          'Yes. We fill in the questions about access, encryption, backups and incident handling with you. If something is missing, we quote the work, so that every answer you send is true.',
      },
      {
        question: 'Will you change anything on the machines without asking?',
        answer:
          'No. We start with a list of every device and how it is connected, and we agree with you in writing which machines stay as they are.',
      },
      {
        question: 'How is the price counted for shop floor staff?',
        answer: `The price starts at ${perUser}. How shared stations on the shop floor are counted is agreed in the quote, before you sign.`,
      },
    ],
    related: ['anaheim', 'santa-ana', 'orange', 'wholesale-logistics'],
    relatedTitle: 'Cities we serve and related industries',
    form: localForm('For example: 60 people, old Windows PCs on the machines'),
  },
];

export const managedItLocalPages: ManagedItLocalPage[] = [
  ...managedItIndustryPages,
  ...managedItCityPages,
];

export const findLocalPage = (slug: string) =>
  managedItLocalPages.find((page) => page.slug === slug);

/** Link cards for all pages of one kind, or for the given slugs in order. */
export const localPageLinks = (
  pick: ManagedItLocalPage['kind'] | LocalSlug[],
): PageLink[] =>
  (typeof pick === 'string'
    ? managedItLocalPages.filter((page) => page.kind === pick)
    : pick
        .map(findLocalPage)
        .filter((page): page is ManagedItLocalPage => page !== undefined)
  ).map((page) => ({
    href: localPagePath(page.slug),
    name: page.pageName,
    teaser: page.teaser,
  }));
