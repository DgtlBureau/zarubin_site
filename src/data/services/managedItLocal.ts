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
  ServiceHeroContent,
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

const CITY_CTA = 'Get your monthly IT price';
const CITY_NOTE =
  'A free 30-minute call comes first. After we review your setup, we send a fixed monthly price.';

const INDUSTRY_CTA = 'Book a free 30-minute call';
const INDUSTRY_NOTE =
  'We talk about your IT and the systems you use. After we review your setup, we send a fixed monthly price.';

const cityHero = (
  content: Pick<ServiceHeroContent, 'eyebrow' | 'h1' | 'lead' | 'facts'>,
): ServiceHeroContent => ({
  ...content,
  cta: CITY_CTA,
  ctaNote: CITY_NOTE,
  secondary: PRICE_LINK,
});

const industryHero = (
  content: Pick<ServiceHeroContent, 'eyebrow' | 'h1' | 'lead' | 'facts'>,
): ServiceHeroContent => ({
  ...content,
  cta: INDUSTRY_CTA,
  ctaNote: INDUSTRY_NOTE,
  secondary: PRICE_LINK,
});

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
      'IT support for professional firms, finance offices and wholesalers in the city where we are based.',
    title: `Managed IT Services Irvine, CA | ${price}/User | The BrightByte`,
    pageName: 'Managed IT Services in Irvine, CA',
    description: `Managed IT services and IT support in Irvine, CA from ${perUser}: help desk, Microsoft 365 and backups from The BrightByte, based in Irvine.`,
    keywords: [
      'managed IT services Irvine',
      'IT support Irvine',
      'IT support Irvine CA',
      'IT services Irvine',
      'managed service provider Irvine',
      'outsourced IT Irvine',
      'Microsoft 365 support Irvine',
    ],
    hero: cityHero({
      eyebrow: 'Irvine, CA',
      h1: 'Managed IT services and IT support in Irvine, CA',
      lead: 'The BrightByte provides managed IT services and IT support in Irvine, CA, the city where the company is based. For a fixed monthly fee we run the help desk, Microsoft 365 or Google Workspace, employee onboarding and offboarding, computer updates and backup monitoring for companies with 10 to 99 people. We also set up office networks and security, and our own developers connect your business systems and build the software you cannot buy ready-made.',
      facts: [`From ${perUser}`, 'Based in Irvine', 'Software team since 2018'],
    }),
    glanceTitle: 'IT support in Irvine in short',
    glance: [
      {
        label: 'Service',
        value: 'Managed IT services under a monthly contract',
      },
      {
        label: 'Who it is for',
        value:
          'Professional firms, finance offices and wholesalers in Irvine with 10 to 99 people',
      },
      { label: 'Price', value: `From ${perUser}` },
      { label: 'Where we are', value: 'Irvine, California' },
      {
        label: 'How we work',
        value: 'Remote help desk, and planned visits for work on site',
      },
      {
        label: 'What else we do',
        value: 'Custom software and integrations, built by our own team',
      },
    ],
    audience: {
      title: 'Who the service is for in Irvine',
      intro:
        'Professional firms such as law, engineering and consulting offices are the largest group of mid-sized employers in Irvine. Wholesalers and finance companies are the next largest after restaurants.',
      cards: [
        {
          title: 'Law, engineering and consulting firms',
          text: 'The work of these firms is in email and shared files. We manage accounts and access rights to client folders, protect email and test that the files can be restored from a backup.',
        },
        {
          title: 'Finance and insurance offices',
          text: 'When a bank, a carrier or a large client sends a security questionnaire, we fill in the technical part with you and fix the gaps it reveals.',
        },
        {
          title: 'Wholesalers and distributors',
          text: 'We support the office in Irvine and the warehouse wherever it is in Orange County, and our developers connect incoming orders with your ERP.',
          link: link(
            'wholesale-logistics',
            'IT support for distributors and logistics',
          ),
        },
      ],
    },
    coverage: {
      title: 'How we work with companies in Irvine',
      text: [
        'Irvine has two large business districts, the Irvine Business Complex next to John Wayne Airport and the Irvine Spectrum in the south of the city. We serve companies in both and in the rest of Irvine.',
        'Your staff send requests to a remote help desk. We come to you for a network installation, a set of new workstations or a move to another building, and we agree the date in advance.',
        'We also build custom software. If two of your systems do not exchange data, our developers connect them as a separate project with a fixed price.',
      ],
      listTitle: 'Parts of Irvine we cover',
      items: [
        'Irvine Business Complex, next to John Wayne Airport',
        'Irvine Spectrum',
        'The rest of the city',
      ],
    },
    cta: {
      title: 'Get a monthly IT price for your company in Irvine',
      text: 'Tell us how many people work at your company and which systems they use. We talk for 30 minutes free of charge, review your setup and send a fixed monthly price.',
      button: CITY_CTA,
    },
    faq: [
      {
        question: 'Is The BrightByte located in Irvine?',
        answer:
          'Yes. The BrightByte is based in Irvine, California, and offers managed IT services to companies in Irvine and the rest of Orange County. Part of the engineering team works from our offices in Europe.',
      },
      {
        question: 'How much do managed IT services cost in Irvine?',
        answer: `The BrightByte charges from ${perUser}, so a company with 25 people starts at ${monthly(25)} a month before software licenses. We name the exact price after we review your setup.`,
      },
      {
        question: 'Do you come to the Irvine Spectrum and the airport area?',
        answer:
          'Yes. We plan on-site visits to the Irvine Spectrum, the Irvine Business Complex near John Wayne Airport and other parts of the city. Visits are billed separately from the monthly price.',
      },
      {
        question: 'Can you handle IT for new hires?',
        answer:
          'Yes. Employee onboarding and offboarding are part of the monthly price. We create the accounts and access a new person needs and remove them when someone leaves.',
      },
      {
        question: 'Can the same company support our IT and build software?',
        answer:
          'Yes. The BrightByte has built custom software since 2018. IT support is paid monthly, and each development project gets its own fixed price before the work starts.',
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
    form: {
      title: CITY_CTA,
      subtitle:
        'Tell us how many people work at your company and which systems they use every day. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price.',
      needPlaceholder:
        'For example: 25 people in Irvine, Microsoft 365, two new hires a month',
      submit: CITY_CTA,
    },
  },
  {
    kind: 'city',
    slug: 'anaheim',
    name: 'Anaheim',
    city: 'Anaheim',
    teaser:
      'IT support for manufacturers in Anaheim Canyon, contractors and distributors.',
    title: `Managed IT Services Anaheim, CA | ${price}/User | The BrightByte`,
    pageName: 'Managed IT Services in Anaheim, CA',
    description: `Managed IT services and IT support for Anaheim companies with 10 to 99 people from ${perUser}: help desk, Microsoft 365 and backups.`,
    keywords: [
      'managed IT services Anaheim',
      'IT support Anaheim',
      'IT support Anaheim CA',
      'IT services Anaheim',
      'IT company Anaheim',
      'outsourced IT Anaheim',
    ],
    hero: cityHero({
      eyebrow: 'Anaheim, CA',
      h1: 'Managed IT services and IT support in Anaheim, CA',
      lead: 'The BrightByte provides managed IT services and IT support to Anaheim companies with 10 to 99 people. For a fixed monthly fee we run the help desk and Microsoft 365 or Google Workspace, keep computers updated and monitor backups, and we also set up networks and security. We are based in Irvine, handle most requests remotely and come out to you when the work has to be done on site.',
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'Based in Irvine, 15 miles from Anaheim',
      ],
    }),
    glanceTitle: 'IT support in Anaheim in short',
    glance: [
      {
        label: 'Service',
        value: 'Managed IT services and IT support for a fixed monthly fee',
      },
      {
        label: 'Who it is for',
        value:
          'Anaheim companies with 10 to 99 people, with or without an IT person on staff',
      },
      { label: 'Price', value: `From ${perUser}` },
      {
        label: 'Where we are',
        value: 'Irvine, about 15 miles by road from Anaheim',
      },
      {
        label: 'How we work',
        value: 'Remote help for most requests and on-site visits from Irvine',
      },
      {
        label: 'What else we do',
        value:
          'Our own developers connect your business systems as fixed-price projects',
      },
    ],
    audience: {
      title: 'Who the service is for in Anaheim',
      intro:
        'Contractors and manufacturers are the largest groups of mid-sized employers in Anaheim after restaurants and hotels, and wholesalers are close behind.',
      cards: [
        {
          title: 'Manufacturers and machine shops',
          text: "Most of the city's industrial space is in Anaheim Canyon. We support the office and the computers on the shop floor and keep the two on separate networks.",
          link: link('manufacturing', 'IT support for manufacturers'),
        },
        {
          title: 'Contractors',
          text: 'We set up accounts, laptops, phones and tablets for the office and the crews, and remove access when someone leaves.',
          link: link('construction', 'IT support for construction companies'),
        },
        {
          title: 'Wholesalers and distributors',
          text: 'We keep warehouse Wi-Fi, scanners and label printers working, and our developers connect incoming orders with your ERP.',
          link: link(
            'wholesale-logistics',
            'IT support for distributors and logistics',
          ),
        },
      ],
    },
    coverage: {
      title: 'How we work with companies in Anaheim',
      text: [
        'We are based in Irvine and support companies in Anaheim. Accounts, email, software updates, backups and security are handled remotely, so most requests do not need a visit.',
        'New workstations, network equipment, Wi-Fi in a warehouse or a plant and office moves are done on site. We schedule these visits with you and come out from Irvine.',
        'A company with an office in one building and production in another gets one team for both, and one list of every device and account.',
      ],
      listTitle: 'Parts of Anaheim we cover',
      items: [
        'Anaheim Canyon',
        'Platinum Triangle',
        'Anaheim Resort area',
        'Anaheim Hills',
      ],
    },
    cta: {
      title: 'Find out what IT support would cost your company in Anaheim',
      text: 'Tell us how many people you have and what is not working. A free 30-minute call comes first, and the fixed monthly price follows after we review your setup.',
      button: CITY_CTA,
    },
    faq: [
      {
        question: 'Do you have an office in Anaheim?',
        answer:
          'No. The BrightByte is based in Irvine, about 15 miles by road from Anaheim. Most support is remote, and we come to you for work that has to be done on site.',
      },
      {
        question: 'How much does IT support cost for a company in Anaheim?',
        answer: `The price starts at ${perUser}, so a company with 30 people starts at ${monthly(30)} a month before software licenses. We name the exact price after we review your setup and write it into the agreement.`,
      },
      {
        question: 'Do you support the shop floor as well as the office?',
        answer:
          'Yes. We support office computers and the computers used in production or in the warehouse. Before we change anything on the floor, we list the devices and agree with you which ones stay as they are.',
      },
      {
        question: 'Which parts of Anaheim do you cover?',
        answer:
          'We cover the whole city, including Anaheim Canyon, the Platinum Triangle, the Anaheim Resort area and Anaheim Hills.',
      },
    ],
    related: ['irvine', 'orange', 'fullerton', 'santa-ana', 'manufacturing'],
    relatedTitle: 'Nearby cities and industries',
    form: {
      title: CITY_CTA,
      subtitle:
        'Tell us how many people work at your company and what is not working. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price.',
      needPlaceholder:
        'For example: 25 people in Anaheim, Microsoft 365, our IT person left',
      submit: CITY_CTA,
    },
  },
  {
    kind: 'city',
    slug: 'santa-ana',
    name: 'Santa Ana',
    city: 'Santa Ana',
    teaser:
      'IT support for manufacturers and professional offices in the city next to Irvine.',
    title: `IT Support Santa Ana, CA | From ${price}/User | The BrightByte`,
    pageName: 'IT Support in Santa Ana, CA',
    description: `IT support and managed IT services in Santa Ana from ${perUser}. We are based in neighboring Irvine and work with companies of 10 to 99 people.`,
    keywords: [
      'IT support Santa Ana',
      'managed IT services Santa Ana',
      'IT services Santa Ana CA',
      'IT company Santa Ana',
      'outsourced IT Santa Ana',
      'computer support Santa Ana',
    ],
    hero: cityHero({
      eyebrow: 'Santa Ana, CA',
      h1: 'IT support and managed IT services in Santa Ana, CA',
      lead: 'The BrightByte provides IT support and managed IT services to Santa Ana companies with 10 to 99 people from neighboring Irvine, where we are based. The fixed monthly fee covers the help desk, Microsoft 365 or Google Workspace, computer updates and backup monitoring. We also set up networks and security, and our developers connect the business systems you already use.',
      facts: [
        `From ${perUser}`,
        'Based in neighboring Irvine',
        'Our own developers for integrations',
      ],
    }),
    glanceTitle: 'IT support in Santa Ana in short',
    glance: [
      {
        label: 'Service',
        value: 'IT support under a monthly contract with a fixed fee',
      },
      {
        label: 'Who it is for',
        value:
          'Manufacturers, distributors and professional offices in Santa Ana with 10 to 99 people',
      },
      { label: 'Price', value: `From ${perUser}` },
      {
        label: 'Where we are',
        value: 'Irvine, about 7 miles by road from the Santa Ana Civic Center',
      },
      {
        label: 'How we work',
        value: 'Remotely for most requests, in your office when it is needed',
      },
      {
        label: 'What else we do',
        value:
          'Integrations between accounting, ERP and other systems, built by our developers',
      },
    ],
    audience: {
      title: 'Who the service is for in Santa Ana',
      intro:
        'Santa Ana is the county seat and has both plants and a large number of professional offices.',
      cards: [
        {
          title: 'Manufacturers',
          text: 'Manufacturing is one of the largest groups of mid-sized employers in Santa Ana. We look after the office, the production computers and the network between them.',
          link: link('manufacturing', 'IT support for manufacturers'),
        },
        {
          title: 'Law, accounting and insurance offices',
          text: 'An office that keeps client files needs protected email, sign-in with a second factor, controlled access to folders and backups that are tested.',
        },
        {
          title: 'Wholesalers and distributors',
          text: 'We support the office and the warehouse, and connect orders, shipping and accounting so that staff stop retyping them.',
          link: link(
            'wholesale-logistics',
            'IT support for distributors and logistics',
          ),
        },
      ],
    },
    coverage: {
      title: 'How we work with companies in Santa Ana',
      text: [
        'Santa Ana is about 7 miles by road from Irvine. We still handle most requests remotely, because resetting a password or fixing a mailbox is faster that way.',
        'For a new office network, a server that has to be replaced or a move to another address, we come to Santa Ana from Irvine and do the work on site.',
        'If you already have an IT person, we can take the routine requests or one area such as security or backups, and leave the rest with them.',
      ],
      listTitle: 'Parts of Santa Ana we cover',
      items: [
        'Downtown Santa Ana and the Civic Center',
        'Midtown',
        'Metro East',
        'South Coast Metro',
      ],
    },
    cta: {
      title: 'Ask what IT support would cost your company in Santa Ana',
      text: 'Send us the number of people and a few words about your setup. We start with a free 30-minute call and send a fixed monthly price after we review what you have.',
      button: CITY_CTA,
    },
    faq: [
      {
        question: 'Where is your team located?',
        answer:
          'The BrightByte is based in Irvine, the city next to Santa Ana. The road distance between the two civic centers is about 7 miles.',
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
        question: 'Do you work with law and accounting offices?',
        answer:
          'Yes. For an office that keeps client files we set up protected email, sign-in with a second factor, access rights to folders and backups with test restores.',
      },
    ],
    related: ['irvine', 'orange', 'anaheim', 'fullerton', 'manufacturing'],
    relatedTitle: 'Nearby cities and industries',
    form: {
      title: CITY_CTA,
      subtitle:
        'Tell us whether you already have an IT person and what you want to hand over. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price.',
      needPlaceholder:
        'For example: 20 people in Santa Ana, Google Workspace, no backups',
      submit: CITY_CTA,
    },
  },
  {
    kind: 'city',
    slug: 'orange',
    name: 'Orange',
    city: 'Orange',
    teaser:
      'IT support for contractors, professional offices and manufacturers in the city of Orange.',
    title: 'Managed IT Services City of Orange, CA | The BrightByte',
    pageName: 'Managed IT Services in Orange, CA',
    description: `Managed IT services and IT support in the city of Orange, California, from ${perUser}. We are based in Irvine, about 10 miles away by road.`,
    keywords: [
      'managed IT services Orange CA',
      'IT support Orange CA',
      'IT services city of Orange',
      'IT company Orange California',
      'IT support Orange California',
    ],
    hero: cityHero({
      eyebrow: 'Orange, CA',
      h1: 'Managed IT services and IT support in Orange, California',
      lead: 'The BrightByte provides managed IT services and IT support to companies in the city of Orange, California. For a fixed monthly fee we look after accounts and email, keep computers updated and monitor backups, and we also set up office networks. Orange is next to Santa Ana and Anaheim, about 10 miles by road from Irvine, where we are based. Our developers also connect estimating, project and accounting software.',
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'Based in Irvine',
      ],
    }),
    glanceTitle: 'IT support in the city of Orange in short',
    glance: [
      {
        label: 'Service',
        value: 'Managed IT services: we run your IT for a fixed monthly fee',
      },
      {
        label: 'Who it is for',
        value:
          'Contractors, professional offices and manufacturers in Orange with 10 to 99 people',
      },
      { label: 'Price', value: `From ${perUser}` },
      {
        label: 'Where we are',
        value: 'Irvine, about 10 miles by road from Orange',
      },
      {
        label: 'How we work',
        value: 'Most requests remotely, on-site work by appointment',
      },
      {
        label: 'What else we do',
        value:
          'Our developers connect estimating, project and accounting software',
      },
    ],
    audience: {
      title: 'Who the service is for in Orange',
      intro:
        'Contractors are one of the largest groups of mid-sized employers in the city, next to professional offices and manufacturers.',
      cards: [
        {
          title: 'Contractors with crews in the field',
          text: 'People in the office and people on job sites use the same plans, schedules and email. We keep their accounts, phones and tablets working.',
          link: link('construction', 'IT support for construction companies'),
        },
        {
          title: 'Professional offices',
          text: 'Engineering, accounting and law offices get one place to send every IT request, and a named list of who has access to what.',
        },
        {
          title: 'Manufacturers',
          text: 'We support the office and the production computers and plan the replacement of old equipment before it stops the work.',
          link: link('manufacturing', 'IT support for manufacturers'),
        },
      ],
    },
    coverage: {
      title: 'How we work with companies in Orange',
      text: [
        'Orange, the city, is one of the Orange County cities we serve from Irvine. A request from your staff comes to us by email or phone, and most of them are closed remotely.',
        'For work that has to be done in your office, we agree on a time and come out from Irvine. On-site visits are billed separately from the monthly price.',
        'Requests from Orange go to the same team in Irvine that answers the phone number on this page.',
      ],
      listTitle: 'Parts of Orange we cover',
      items: [
        'Old Towne Orange',
        'The area around Chapman University',
        'The City Drive',
        'The industrial area along Batavia Street and Katella Avenue',
      ],
    },
    cta: {
      title: 'Get a monthly price for IT support in Orange',
      text: 'Tell us the size of the company and what bothers you most. We set up a free 30-minute call, review your setup and send a fixed monthly price.',
      button: CITY_CTA,
    },
    faq: [
      {
        question: 'Is this page about the city of Orange or Orange County?',
        answer:
          'It is about the city of Orange, California. The BrightByte serves the rest of Orange County as well, and our main managed IT services page describes the service for the whole county.',
      },
      {
        question: 'Do you provide on-site IT support in Orange?',
        answer:
          'Yes. We come out from Irvine, about 10 miles by road, for work that has to be done in your office. On-site visits are billed separately from the monthly price.',
      },
      {
        question:
          'How much would IT support cost a 15-person company in Orange?',
        answer: `The price starts at ${perUser}, which is ${monthly(15)} a month for 15 people before software licenses. We confirm the exact price after we review your setup.`,
      },
      {
        question: 'Do you support crews that work on job sites?',
        answer:
          'Yes. We set up and manage their phones, tablets and accounts remotely, so a foreman does not have to drive to the office to get something fixed.',
      },
    ],
    related: ['irvine', 'anaheim', 'santa-ana', 'fullerton', 'construction'],
    relatedTitle: 'Nearby cities and industries',
    form: {
      title: CITY_CTA,
      subtitle:
        'Tell us how many people work in the office and on job sites and what bothers you most. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price.',
      needPlaceholder:
        'For example: 15 people in Orange, 6 of them on job sites, shared mailbox problems',
      submit: CITY_CTA,
    },
  },
  {
    kind: 'city',
    slug: 'fullerton',
    name: 'Fullerton',
    city: 'Fullerton',
    teaser:
      'IT support for distributors, contractors and manufacturers in north Orange County.',
    title: `IT Support Fullerton, CA | From ${price}/User | The BrightByte`,
    pageName: 'IT Support in Fullerton, CA',
    description: `IT support and managed IT services in Fullerton, CA from ${perUser}. We handle most requests remotely and plan on-site visits from Irvine.`,
    keywords: [
      'IT support Fullerton',
      'managed IT services Fullerton',
      'IT services Fullerton CA',
      'IT company Fullerton',
      'computer support Fullerton',
      'IT support north Orange County',
    ],
    hero: cityHero({
      eyebrow: 'Fullerton, CA',
      h1: 'IT support and managed IT services in Fullerton, CA',
      lead: 'The BrightByte provides IT support and managed IT services to Fullerton companies with 10 to 99 people. For a fixed monthly fee we run the help desk and email, keep computers updated and monitor backups, and we also set up networks and security. We are based in Irvine, about 18 miles by road. Most requests are handled remotely, and we group on-site work into planned visits.',
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'On-site visits from Irvine',
      ],
    }),
    glanceTitle: 'IT support in Fullerton in short',
    glance: [
      {
        label: 'Service',
        value: 'Managed IT services and IT support with a fixed monthly fee',
      },
      {
        label: 'Who it is for',
        value:
          'Distributors, contractors and manufacturers in Fullerton with 10 to 99 people',
      },
      { label: 'Price', value: `From ${perUser}` },
      {
        label: 'Where we are',
        value: 'Irvine, about 18 miles by road from Fullerton',
      },
      {
        label: 'How we work',
        value:
          'Remote help for most requests, with on-site visits planned in advance',
      },
      {
        label: 'What else we do',
        value:
          'Our developers connect the ERP with orders, shipping and accounting',
      },
    ],
    audience: {
      title: 'Who the service is for in Fullerton',
      intro:
        'Wholesalers, contractors and manufacturers are among the largest groups of mid-sized employers in Fullerton.',
      cards: [
        {
          title: 'Wholesalers and distributors',
          text: 'A stopped scanner or label printer holds up shipping, so we monitor the warehouse network and keep the settings of every device on file.',
          link: link(
            'wholesale-logistics',
            'IT support for distributors and logistics',
          ),
        },
        {
          title: 'Contractors',
          text: 'We give every new hire working accounts and a device that is set up, and we close the access of people who have left.',
          link: link('construction', 'IT support for construction companies'),
        },
        {
          title: 'Manufacturers',
          text: 'We write down every computer on the floor and in the office, who uses it and what it depends on, and then keep that list current.',
          link: link('manufacturing', 'IT support for manufacturers'),
        },
      ],
    },
    coverage: {
      title: 'How we work with companies in Fullerton',
      text: [
        'Fullerton is the farthest from Irvine of the cities we serve, so we build the service around remote work. Monitoring alerts us to a full disk or a failed backup.',
        'Work in your office is planned: we collect the tasks that need hands on site, agree on a day and do them in one visit from Irvine.',
        'The first visit is the inventory. We list the devices, the network equipment and the accounts, and you get a copy of that list.',
      ],
      listTitle: 'Parts of Fullerton we cover',
      items: [
        'Downtown Fullerton',
        'Amerige Heights',
        'Sunny Hills',
        'The area around Fullerton Municipal Airport',
      ],
    },
    cta: {
      title: 'See what IT support would cost your company in Fullerton',
      text: 'Write how many people and locations you have. After a free 30-minute call and a review of your setup, we send a fixed monthly price.',
      button: CITY_CTA,
    },
    faq: [
      {
        question:
          'You are based in Irvine. How do you support a company in Fullerton?',
        answer:
          'The BrightByte handles most requests remotely: accounts, email, updates, security and backups. For work in your office we plan a visit from Irvine, about 18 miles by road.',
      },
      {
        question: 'Will we be charged for an on-site visit?',
        answer:
          'Yes. On-site visits are billed separately from the monthly price.',
      },
      {
        question: 'Do you serve other cities in north Orange County?',
        answer:
          'Yes. Besides Fullerton, The BrightByte serves Anaheim, Orange and the rest of Orange County from Irvine.',
      },
      {
        question: 'Do you support warehouses as well as offices?',
        answer:
          'Yes. We look after warehouse Wi-Fi, handheld scanners, label printers and the computers at the shipping desk, together with the office.',
      },
      {
        question: 'Can you take over IT that nobody has documented?',
        answer:
          'Yes. We start with an inventory of accounts, devices, network equipment, backups and licenses, write it down and give you a copy.',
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
    form: {
      title: CITY_CTA,
      subtitle:
        'Tell us how many people and locations you have and what you want fixed. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price.',
      needPlaceholder:
        'For example: 40 people in Fullerton, office and warehouse, scanners lose Wi-Fi',
      submit: CITY_CTA,
    },
  },
];

// Counts of establishments: Bureau of Labor Statistics, Quarterly Census of
// Employment and Wages, Orange County, private sector, annual averages 2025
// (construction 8,628, of them specialty trades 5,318; manufacturing 5,160,
// machine shops 416, computer and electronic products 590, medical equipment
// 344; wholesale trade 7,065; transportation and warehousing 2,089).
const BLS = 'Bureau of Labor Statistics, 2025';

const BASED = {
  label: 'Where we are',
  value:
    'Irvine, with remote help for most requests and on-site visits across Orange County',
};

export const managedItIndustryPages: IndustryPage[] = [
  {
    kind: 'industry',
    slug: 'construction',
    name: 'Construction',
    audienceName: 'Construction companies and contractors',
    teaser:
      'IT support for the office, the job-site trailer and the crews of a contractor.',
    title: 'Construction IT Support Orange County | The BrightByte',
    pageName: 'IT Support for Construction Companies in Orange County',
    description: `IT support for Orange County contractors from ${perUser}. We also set up job-site trailers and crew tablets and connect your software.`,
    keywords: [
      'IT support for construction companies Orange County',
      'construction IT services Orange County',
      'managed IT services for contractors',
      'IT support for contractors Orange County',
      'construction IT support Irvine',
    ],
    hero: industryHero({
      eyebrow: 'Construction',
      h1: 'IT support for construction companies and contractors in Orange County',
      lead: `The BrightByte provides IT support to construction companies and contractors in Orange County. For a fixed monthly fee starting at ${price} per user we run the help desk, email and accounts, keep office computers updated and monitor backups. We also set up and manage the phones and tablets of your crews, and our own developers connect your estimating, project and accounting software, so your team stops typing the same job data twice.`,
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'Based in Irvine',
      ],
    }),
    glanceTitle: 'IT support for contractors in short',
    glance: [
      {
        label: 'Service',
        value:
          'IT support for the office and the field under one monthly contract',
      },
      {
        label: 'Who it is for',
        value:
          'General and specialty contractors in Orange County with 10 to 99 people',
      },
      { label: 'Price', value: `From ${perUser}` },
      BASED,
      {
        label: 'Software you run',
        value:
          'We support the computers and accounts around Procore, Bluebeam, Autodesk, Sage 300 and QuickBooks',
      },
      {
        label: 'The market',
        value: `Orange County has about 8,600 construction businesses, and most of them are specialty trade contractors (${BLS})`,
      },
    ],
    problems: {
      title: 'Where IT breaks in a construction company',
      intro:
        'Half of the team works away from the office, and office IT support does not cover them.',
      cards: [
        {
          title: 'The job site has no reliable connection',
          text: 'With weak internet in the trailer the crew cannot open the current plans or send the daily report. We set up the trailer network with a backup connection over the mobile network.',
        },
        {
          title: 'Nobody manages the phones and tablets',
          text: 'A lost tablet holds plans, email and passwords. We enroll every device, so it can be locked or wiped remotely, and we close the access of a person when they leave.',
        },
        {
          title: 'Payment fraud arrives by email',
          text: "A message from a subcontractor's real mailbox asks to change the bank details. We protect your domain against spoofing, turn on sign-in with a second factor and mark outside senders.",
        },
      ],
    },
    scope: {
      title: 'What we manage for a contractor',
      cards: [
        {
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
        'A contractor often enters the same job data several times: from the estimate into project management, then into accounting and payroll. The BrightByte has built custom software since 2018, so the team that supports your computers can connect these programs.',
        'We look at what each program can export and import, and quote the connection as a fixed-price project before the work starts. Two of our software projects were AI assistants for field service technicians, so work split between an office and crews is familiar to us.',
      ],
      listTitle: 'What we connect',
      items: [
        'Estimates and project management',
        'Field time sheets and payroll',
        'Job costs and accounting',
        'Daily reports and photos from the site',
      ],
    },
    caseLink: {
      href: '/cases/personiway',
      label: 'Case: AI assistant and ticketing for field technicians',
    },
    special: {
      title: 'What we do when you open a new job site',
      text: [
        'Every new site repeats the same IT work: a connection in the trailer, a printer, and access for the superintendent and the subcontractors. We work from a checklist and agree the date with you before the site opens.',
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
    cta: {
      title: 'Tell us which programs your office and crews use',
      text: 'On a free 30-minute call we go through your IT and your software and tell you what we can take over and what we can connect.',
      button: INDUSTRY_CTA,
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
    form: {
      title: 'Tell us about your office and your crews',
      subtitle:
        'Tell us how many people work in the office and in the field, and which software you use for estimating, projects and accounting. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price.',
      needPlaceholder:
        'For example: 30 people, 12 in the field, Microsoft 365, job costs typed into accounting by hand',
      submit: INDUSTRY_CTA,
    },
  },
  {
    kind: 'industry',
    slug: 'wholesale-logistics',
    name: 'Wholesale and logistics',
    audienceName: 'Wholesale distributors and logistics companies',
    teaser:
      'IT support for the office and the warehouse, with orders connected to your ERP.',
    title: 'Distribution IT Support Orange County | The BrightByte',
    pageName: 'IT Support for Distributors and Logistics in Orange County',
    description: `IT support for Orange County distributors and logistics firms from ${perUser}. We also handle warehouse Wi-Fi, scanners and ERP integrations.`,
    keywords: [
      'IT support for wholesale distributors Orange County',
      'IT services for distribution companies',
      'warehouse IT support Orange County',
      'managed IT for logistics company Orange County',
      'ERP integration for distributors',
    ],
    hero: industryHero({
      eyebrow: 'Wholesale and logistics',
      h1: 'IT support for wholesale distributors and logistics companies in Orange County',
      lead: `The BrightByte provides IT support to wholesale distributors and logistics companies in Orange County. For a fixed monthly fee starting at ${price} per user we run the help desk and email, keep office and warehouse computers updated and monitor backups. We also look after warehouse Wi-Fi and scanners, and our own developers connect your ERP with orders, shipping and accounting, so your staff stop copying orders by hand.`,
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'Based in Irvine',
      ],
    }),
    glanceTitle: 'IT support for distributors in short',
    glance: [
      {
        label: 'Service',
        value:
          'IT support for the office and the warehouse under a monthly contract',
      },
      {
        label: 'Who it is for',
        value:
          'Wholesale distributors, importers, warehouses and freight companies with 10 to 99 people',
      },
      { label: 'Price', value: `From ${perUser}` },
      BASED,
      {
        label: 'Equipment',
        value:
          'Warehouse Wi-Fi, handheld scanners, label printers and shipping stations',
      },
      {
        label: 'The market',
        value: `Orange County has about 7,000 wholesale trade businesses and about 2,100 in transportation and warehousing (${BLS})`,
      },
    ],
    problems: {
      title: 'Where IT breaks in a distribution company',
      intro:
        'In a warehouse an IT fault shows at once, because orders stop leaving the building.',
      cards: [
        {
          title: 'Scanners lose the connection between the racks',
          text: 'Metal racks and stacked pallets block the signal, and a scanner drops its session while the picker walks. We check where the signal drops and adjust the access points.',
        },
        {
          title: 'Orders are typed in by hand',
          text: 'Orders arrive by email, as PDF files or through a customer portal, and someone copies them into the ERP. A typing mistake shows up later as a wrong shipment.',
        },
        {
          title: 'Nobody knows how the systems are set up',
          text: 'The person who installed the ERP or built the network has left, and nobody else has the passwords. We find out what is running, write it down and take over the access.',
        },
      ],
    },
    scope: {
      title: 'What we manage for a distributor',
      cards: [
        {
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
        'Many distributors run NetSuite, SAP Business One, Acumatica, Fishbowl or QuickBooks, and each of these programs can exchange data with other systems. The BrightByte has built custom software since 2018, and the same team supports your computers.',
        'We look at what your ERP can export and import and quote the connection as a fixed-price project, so you know the cost before anything changes. We can connect an older ERP if it can export and import files.',
      ],
      listTitle: 'What we connect',
      items: [
        'Orders from email, PDF files and portals into the ERP',
        'ERP and warehouse software',
        'Shipping labels and tracking numbers',
        'Inventory and sales reports',
      ],
    },
    special: {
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
    cta: {
      title: 'Tell us where orders get stuck',
      text: 'On a free 30-minute call you describe the warehouse, the ERP and the manual steps. We tell you what we can take over and what our developers can connect.',
      button: INDUSTRY_CTA,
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
    form: {
      title: 'Tell us about your warehouse and your systems',
      subtitle:
        'Tell us how many people and locations you have, and where orders get stuck. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price.',
      needPlaceholder:
        'For example: 40 people, one warehouse, scanners lose Wi-Fi, orders copied from email into the ERP',
      submit: INDUSTRY_CTA,
    },
  },
  {
    kind: 'industry',
    slug: 'manufacturing',
    name: 'Manufacturing',
    audienceName: 'Manufacturers',
    teaser:
      'IT support for the office and the shop floor of machine shops, electronics and medical device makers.',
    title: 'Manufacturing IT Support Orange County | The BrightByte',
    pageName: 'IT Support for Manufacturers in Orange County',
    description: `IT support for Orange County manufacturers from ${perUser}. We also support shop floor computers and production networks and connect the ERP.`,
    keywords: [
      'manufacturing IT support Orange County',
      'IT services for manufacturers Orange County',
      'managed IT services for manufacturing',
      'IT support for machine shop',
      'IT support for electronics manufacturer',
    ],
    hero: industryHero({
      eyebrow: 'Manufacturing',
      h1: 'IT support for manufacturers in Orange County',
      lead: `The BrightByte provides IT support to manufacturers in Orange County. For a fixed monthly fee starting at ${price} per user we run the help desk and email, keep office computers updated and monitor backups. We also support the computers on the shop floor and put production equipment on a separate network, and our own developers connect production data with your ERP, so you can see where each job stands.`,
      facts: [
        `From ${perUser}`,
        'For companies with 10 to 99 people',
        'Based in Irvine',
      ],
    }),
    glanceTitle: 'IT support for manufacturers in short',
    glance: [
      {
        label: 'Service',
        value:
          'IT support for the office and the shop floor under a monthly contract',
      },
      {
        label: 'Who it is for',
        value:
          'Machine shops, metal fabricators, electronics and medical device makers with 10 to 99 people',
      },
      { label: 'Price', value: `From ${perUser}` },
      BASED,
      {
        label: 'What we do not offer',
        value: 'CMMC and ITAR compliance for defense contracts',
      },
      {
        label: 'The market',
        value: `Orange County has about 5,200 manufacturing businesses, among them more than 400 machine shops and about 590 makers of computer and electronic products (${BLS})`,
      },
    ],
    problems: {
      title: 'Where IT breaks in a manufacturing company',
      intro:
        'A plant has two kinds of computers, and the ones on the floor cannot be treated like the ones in the office.',
      cards: [
        {
          title: 'Machine computers cannot be updated',
          text: 'A CNC controller often runs an old version of Windows because the machine depends on it. We leave it as it is, move it to a separate network and limit what can reach it.',
        },
        {
          title: 'Production data is written on paper',
          text: 'Operators write quantities and times on travelers, and the office enters them into the ERP at the end of the day. Until then nobody sees where a job stands.',
        },
        {
          title: 'A customer sends a security questionnaire',
          text: 'Large customers ask their suppliers how drawings and data are protected. We fill in the technical part with you and fix the gaps the questions reveal.',
        },
      ],
    },
    scope: {
      title: 'What we manage for a manufacturer',
      cards: [
        {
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
        'The BrightByte has built custom software since 2018. Each connection is quoted as a fixed-price project before the work starts.',
      ],
      listTitle: 'What we connect',
      items: [
        'Job status from the floor into the ERP',
        'Time and quantity entered on a tablet at the machine',
        'Quality records and certificates',
        'Shipping and inventory reports',
      ],
    },
    special: {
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
    cta: {
      title: 'Tell us about your plant and the systems you run',
      text: 'On a free 30-minute call you describe the office, the floor and the ERP. We tell you what we can take over and which machines we would leave alone.',
      button: INDUSTRY_CTA,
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
          'Yes. We fill in the questions about access, encryption, backups and incident handling with you, and we fix what is missing so that the answers are true.',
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
    form: {
      title: 'Tell us about your plant and your systems',
      subtitle:
        'Tell us how many people work in the office and on the floor, and what your customers ask about security. We will call or write back to set up a free 30-minute call, and after we review your setup you get a fixed monthly price.',
      needPlaceholder:
        'For example: 60 people, old Windows PCs on the machines, a customer sent a security questionnaire',
      submit: INDUSTRY_CTA,
    },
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
