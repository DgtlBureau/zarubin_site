import { COMPANY } from './company';
import { customSoftwareMeta } from './services/customSoftware';
import {
  MANAGED_IT_PRICE,
  managedItIntegrations,
  managedItMeta,
} from './services/managedIt';
import {
  PageLink,
  ServiceCard,
  ServiceChoice,
  ServiceFaq,
  ServiceFormContent,
} from './services/types';

// Content of the home page. It presents two services on equal footing,
// managed IT and custom software; sports is one of the industries and links
// to /revanta. Exact service phrases ("managed IT services Irvine", "custom
// software development Irvine") belong to the service pages, see
// instructions/SEO.md, section 9.

const serviceCities = COMPANY.serviceCities.slice(1).join(', ');

export interface HomeServiceCard {
  service: ServiceChoice['slug'];
  title: string;
  text: string;
  fact: string;
  cta: string;
  link: { href: string; label: string };
}

export const homeHero = {
  eyebrow: 'IT and software company in Irvine, CA',
  h1: 'IT support and custom software for Orange County businesses',
  lead: 'The BrightByte is an IT and software company based in Irvine, CA. We provide managed IT services and IT support to small and mid-sized businesses in Orange County and build custom software for work that standard tools do not cover. You can hire us for one service or for both.',
  cards: [
    {
      service: managedItMeta.slug,
      title: 'Managed IT services',
      text: 'For a fixed monthly fee we run the help desk and Microsoft 365 or Google Workspace, keep computers updated and monitor backups. We also set up office networks and security.',
      fact: `From ${MANAGED_IT_PRICE} per user per month`,
      cta: 'Get an IT quote',
      link: { href: `/${managedItMeta.slug}`, label: 'What is included' },
    },
    {
      service: customSoftwareMeta.slug,
      title: 'Custom software development',
      text: 'We build internal tools, customer portals, mobile apps and integrations, and take over projects that another team left unfinished.',
      fact: 'Working prototype about 2 weeks after the technical scope',
      cta: 'Discuss a project',
      link: { href: `/${customSoftwareMeta.slug}`, label: 'What we build' },
    },
  ] satisfies HomeServiceCard[],
};

export const homeOneCompany = {
  title: 'One company for your IT and your software',
  text: [
    'When one vendor runs your computers and another builds your software, a problem between the two can be left without an owner. Website requests stop reaching the CRM, for example, and each vendor sends you to the other.',
    'At The BrightByte, the people who manage your accounts, network and backups work in the same company as the developers who connect your systems, so one team finds the cause and fixes it. We quote each integration as a fixed-price project, separately from the monthly IT fee.',
  ],
  listTitle: managedItIntegrations.listTitle,
  items: managedItIntegrations.items,
};

export const homeManagedIt = {
  title: 'What our IT support covers',
  intro:
    'We take care of the systems an office depends on every day. The managed IT page lists what the monthly fee includes and what is billed separately.',
  cards: [
    {
      title: 'Help desk for your staff',
      text: 'Your staff email or call us when something does not work, and we solve most requests remotely.',
    },
    {
      title: 'Accounts and email',
      text: 'We run Microsoft 365 or Google Workspace, set up accounts for new hires and remove access on an employee’s last day.',
    },
    {
      title: 'Computers, network and Wi-Fi',
      text: 'We set up and update computers and phones and monitor the office network. When work has to be done in your office, we come out from Irvine, and the visit is billed separately.',
    },
    {
      title: 'Security and backups',
      text: 'We protect accounts and computers, monitor the backups and test that your data can be restored.',
    },
  ] as ServiceCard[],
  links: [
    { href: '/managed-it', label: 'Managed IT services and price' },
    { href: '/managed-it/irvine', label: 'IT support in Irvine' },
  ],
};

export const homeSoftware = {
  title: 'What software we build',
  intro:
    'We take on work that no longer fits spreadsheets and off-the-shelf tools.',
  cards: [
    {
      title: 'Internal tools',
      text: 'Dashboards, admin panels and approval steps for work that several departments share.',
    },
    {
      title: 'Customer portals and mobile apps',
      text: 'Booking, orders, payments and account pages for your customers on the web and on phones.',
    },
    {
      title: 'Integrations',
      text: 'CRM, accounting, payments and other systems exchange data, so nobody types it in twice.',
    },
    {
      title: 'Unfinished projects',
      text: 'We review the code another team left, fix what blocks the release and continue the work.',
    },
  ] as ServiceCard[],
  casesTitle: 'Products we have built for field service, fintech and biotech',
  links: [
    {
      href: '/custom-software-development',
      label: 'Custom software development',
    },
    { href: '/cases', label: 'All cases' },
  ],
};

export const homeStart = {
  title: 'How we start working together',
  intro: 'Both services begin with a free 30-minute call.',
  managedIt: 'Managed IT',
  software: 'Custom software',
};

export const homeIndustries = {
  title: 'Industries we serve',
  intro:
    'We offer IT support to contractors, distributors, manufacturers and professional offices. We have built software for field service, payments and sports.',
  links: [
    {
      href: '/managed-it/construction',
      name: 'Construction',
      teaser: 'IT for the office, job-site trailers and crew tablets.',
    },
    {
      href: '/managed-it/wholesale-logistics',
      name: 'Wholesale and logistics',
      teaser:
        'Warehouse Wi-Fi, handheld scanners, label printers and access to the ERP.',
    },
    {
      href: '/managed-it/manufacturing',
      name: 'Manufacturing',
      teaser:
        'Office and shop floor computers, with a separate network for production equipment.',
    },
    {
      href: '/cases/personiway',
      name: 'Field service',
      teaser:
        'An AI assistant and ticketing for HVAC technicians who work at the customer site.',
    },
    {
      href: '/cases/jedipay',
      name: 'Fintech and payments',
      teaser:
        'A payment gateway with virtual cards and fraud detection, designed for PCI DSS requirements.',
    },
    {
      href: '/revanta',
      name: 'Sports clubs and venues',
      teaser:
        'Revanta, our own software for registration, ticketing, fan loyalty and facility booking.',
    },
  ] as PageLink[],
};

export const homeTestimonials = {
  title: 'Reviews from our software clients',
  note: 'These reviews come from software projects.',
  ids: [1, 2, 4],
};

export const homeFaq: ServiceFaq[] = [
  {
    question: 'What does The BrightByte do?',
    answer:
      'The BrightByte is an IT and software company based in Irvine, California. It provides managed IT services to small and mid-sized businesses in Orange County and builds custom software for companies in Orange County and in other states. It also makes Revanta, software for sports clubs.',
  },
  {
    question: 'Can we hire you for only one of the two services?',
    answer:
      'Yes. Managed IT is a monthly contract, and a software project has its own scope and price. If you use both, one company is responsible for how your systems work together.',
  },
  {
    question: 'How much do IT support and software development cost?',
    answer: `Managed IT starts at ${MANAGED_IT_PRICE} per user per month, and we give you the exact price after we review your setup. Licenses, hardware, projects and on-site visits are billed separately. We quote a software project after the technical scope, which takes about a week.`,
  },
  {
    question: 'How quickly do you respond when something breaks?',
    answer:
      'The response time depends on the priority of the request. We agree on response times and support hours with you and write them into a service level agreement (SLA) before you sign.',
  },
  {
    question: 'Where do you work?',
    answer: `We are based in Irvine and come on site in Irvine, ${serviceCities} and other ${COMPANY.county} cities. We also run software projects remotely for companies in other states. Part of the engineering team works from our offices in Europe.`,
  },
];

export const homeForm: ServiceFormContent = {
  title: 'Tell us what you need',
  subtitle:
    'Choose the service and leave your contact details. We will call or write back to set up a free 30-minute call.',
  needPlaceholder: 'A few words about your company or the task',
  submit: 'Send a request',
};

export const homeFormChoices: ServiceChoice[] = [
  {
    slug: managedItMeta.slug,
    serviceName: managedItMeta.serviceName,
    label: 'IT support',
  },
  {
    slug: customSoftwareMeta.slug,
    serviceName: customSoftwareMeta.serviceName,
    label: 'Custom software',
  },
  { slug: 'other', serviceName: 'Other', label: 'Something else' },
];
