import { COMPANY } from '../company';
import {
  ServiceCard,
  ServiceFaq,
  ServiceFormContent,
  ServiceHeroContent,
  ServiceMeta,
  ServiceStep,
} from './types';

// Content of /custom-software-development. Facts come from the site itself:
// cases PersoniWay, JediPay and Regfo, the process and durations of the
// "How We Work" block on the home page, and client reviews. Budgets are not
// published by the owner's decision (14.12.2026).

export const customSoftwareMeta: ServiceMeta = {
  slug: 'custom-software-development',
  serviceName: 'Custom software development',
  title: 'Custom Software Development in Irvine, CA | The BrightByte',
  pageName: 'Custom Software Development in Irvine, CA',
  description:
    'Custom software development company in Irvine, Orange County. We build web and mobile apps, integrations and AI features, with a prototype in two weeks.',
  keywords: [
    'custom software development Irvine',
    'custom software development Orange County',
    'software development company Irvine',
    'software developers Orange County',
    'web application development Irvine',
    'mobile app development Orange County',
    'AI software development Irvine',
    'The BrightByte',
  ],
};

export const customSoftwareHero: ServiceHeroContent = {
  eyebrow: 'Custom software development, Irvine, CA',
  h1: 'Custom software development company in Irvine and Orange County',
  lead: 'We design and build web and mobile applications, integrations and AI features for companies whose work no longer fits off-the-shelf tools. The team has shipped software since 2018 and is based in Irvine.',
  facts: [
    'Working prototype in about 2 weeks',
    'Based in Irvine',
    'Building software since 2018',
  ],
  cta: 'Discuss a project',
};

export const customSoftwareTasks: ServiceCard[] = [
  {
    title: 'Internal tools',
    text: 'Dashboards, admin panels and workflow tools that replace spreadsheets and manual steps between departments.',
  },
  {
    title: 'Web and mobile apps for customers',
    text: 'Customer portals, booking and payment flows, and mobile apps for iOS and Android.',
  },
  {
    title: 'Integrations',
    text: 'We connect CRM, accounting, payment and ticketing systems through their APIs so that data is entered once.',
  },
  {
    title: 'AI assistants and document search',
    text: 'Assistants that answer from your own documentation and cite the source, as in our PersoniWay and Regfo projects.',
  },
  {
    title: 'Taking over a project',
    text: 'We pick up a product that another team left unfinished: review the code, fix what blocks the release and continue development.',
  },
  {
    title: 'Software under compliance rules',
    text: 'Products that must meet PCI DSS, HIPAA or FDA requirements, with audit logs and access control planned from the start.',
  },
];

export const customSoftwareProcess: ServiceStep[] = [
  {
    title: 'Discovery call',
    text: 'You describe the business, the problem and the systems already in place. We tell you if we can solve it.',
    detail: '30 minutes, free',
  },
  {
    title: 'Technical scope',
    text: 'We map the systems involved, choose the architecture and define the integrations before writing code.',
    detail: 'about 1 week',
  },
  {
    title: 'Working prototype',
    text: 'A working system on your real data in a separate environment, with a fixed scope. Your team tries it and gives feedback.',
    detail: 'about 2 weeks',
  },
  {
    title: 'Production and support',
    text: 'We bring the product to production and hand over the code and documentation, or stay on a monthly retainer.',
    detail: 'Ongoing',
  },
];

export const customSoftwareCases = {
  title: 'Our projects',
  text: 'Three products we built for companies in field service, fintech and biotech.',
};

// Industries come from the cases and the home page of the site; the stack
// from the `instruments` of the same cases.
export const customSoftwareIndustries = {
  title: 'Industries we have built for',
  cards: [
    {
      title: 'Field service',
      text: 'PersoniWay: an AI assistant and ticketing for HVAC technicians who work at the customer site.',
    },
    {
      title: 'Fintech and payments',
      text: 'JediPay: a payment gateway with virtual cards and fraud detection, built under PCI DSS.',
    },
    {
      title: 'Biotech and pharma',
      text: 'Regfo: a workspace that reads FDA and ICH guidance and checks study packages for gaps.',
    },
    {
      title: 'Sports and entertainment',
      text: 'Fan loyalty programs, ticketing, mobile apps and CRM for clubs, leagues and venues.',
    },
  ] as ServiceCard[],
  stackTitle: 'Technologies',
  stack: [
    'Python',
    'FastAPI',
    'React',
    'Next.js',
    'Flutter',
    'Claude API',
    'Machine learning',
  ],
};

export const customSoftwarePayment = {
  title: 'How you pay',
  models: [
    {
      title: 'Fixed price',
      text: 'For a project with a defined scope. We agree on the scope, the price and the dates before the start.',
    },
    {
      title: 'Monthly retainer',
      text: 'For ongoing development and support after launch. You pay a fixed monthly amount for an agreed volume of work.',
    },
  ] as ServiceCard[],
  note: 'We name the price after the technical scope, when both sides know what will be built.',
};

export const customSoftwareLocal = {
  title: 'A team you can meet in Orange County',
  text: `We are based in Irvine and meet clients in person in ${COMPANY.serviceCities.slice(1).join(', ')} and other ${COMPANY.county} cities. Part of the engineering team works from our offices in Europe.`,
  link: {
    href: '/managed-it',
    label: 'We also run managed IT services for Orange County businesses',
  },
};

export const customSoftwareTestimonials = {
  title: 'What clients say about working with us',
  note: '',
  ids: [1, 2, 3],
};

export const customSoftwareFaq: ServiceFaq[] = [
  {
    question: 'Do you work only with companies in Orange County?',
    answer:
      'No. We are based in Irvine, where we meet local clients in person, and we work remotely with companies in other states.',
  },
  {
    question: 'How long does a custom software project take?',
    answer:
      'The technical scope takes about a week and a working prototype about two more. The time to production depends on the scope, and we name it after the scope stage.',
  },
  {
    question: 'Which technologies do you use?',
    answer:
      'We work mainly with Python, React and Next.js, and build AI features on the Claude API. We choose the stack for the task and for the systems you already have.',
  },
  {
    question: 'Do you support the product after launch?',
    answer:
      'Yes. On a monthly retainer we maintain the product, connect new integrations and add features.',
  },
];

export const customSoftwareForm: ServiceFormContent = {
  title: 'Tell us what you want to build',
  subtitle:
    'Leave your contact details and a short description of the task. We will call or write back to set up a free 30-minute discovery call.',
  needPlaceholder:
    'What do you need? For example: a customer portal connected to our CRM',
  submit: 'Discuss a project',
};
