import { COMPANY } from '../company';
import {
  ServiceCard,
  ServiceFaq,
  SplitContent,
  ServiceFormContent,
  ServiceHeroContent,
  ServiceMeta,
  ServiceStep,
} from './types';

// Content of /custom-software-development. Facts come from the site itself:
// cases PersoniWay, JediPay, Regfo, OAZIS and Grid Capital, the process and durations of the
// "How We Work" block on the home page, and client reviews. Budgets are not
// published by the owner's decision (14.12.2026).

export const customSoftwareMeta: ServiceMeta = {
  slug: 'custom-software-development',
  serviceName: 'Custom software development',
  title: 'Custom Software Development in Irvine, CA | The BrightByte',
  pageName: 'Custom Software Development in Irvine, CA',
  description:
    'Custom software development in Irvine and Orange County: web and mobile apps, integrations, tools that replace spreadsheets and AI features, since 2018.',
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
  lead: 'The BrightByte is a custom software development company based in Irvine, CA, working for companies in Orange County and in other states. We design and build web and mobile applications, integrations and AI features for companies whose work no longer fits off-the-shelf tools. Our team has built software since 2018, and you see a working prototype about two weeks after the technical scope.',
  facts: [
    'Prototype about 2 weeks after the scope',
    'Based in Irvine',
    'Building software since 2018',
  ],
  cta: 'Discuss a project',
};

export const customSoftwareTasks: ServiceCard[] = [
  {
    title: 'Internal tools',
    text: 'Dashboards, admin panels and workflow tools that replace spreadsheets and manual steps between departments.',
    link: { href: '#spreadsheets', label: 'Replacing spreadsheets' },
  },
  {
    title: 'Web and mobile apps for customers',
    text: 'Customer portals, booking and payment flows, and mobile apps for iOS and Android.',
  },
  {
    title: 'Integrations',
    text: 'We connect CRM, accounting, payment and ticketing systems through their APIs so that data is entered once.',
    link: { href: '#integrations', label: 'How we build integrations' },
  },
  {
    title: 'AI assistants and document search',
    text: 'Assistants that answer from your own documentation and cite the source, as in our PersoniWay and Regfo projects.',
  },
  {
    title: 'Taking over a project',
    text: 'We pick up a product that another team left unfinished: review the code, fix what blocks the release and continue development.',
    link: { href: '#takeover', label: 'How a takeover starts' },
  },
  {
    title: 'Software under industry rules',
    text: 'A payment gateway designed for PCI DSS requirements and Regfo, which checks study packages against FDA and ICH guidance. We plan audit logs and access control from the start.',
  },
];

/** One service the buyers search for by name, shown as its own section. */
export interface SoftwareFocus extends SplitContent {
  /** Anchor of the section, linked from the "What we build" cards. */
  id: string;
  tinted: boolean;
  caseLink: { href: string; label: string };
}

// Facts: the cards above, the integrations list of /managed-it, the cases
// OAZIS, JediPay and Grid Capital, and the reviews of Grid Capital and
// 21sports (src/utils/DataLayers/FeedbackData.ts, ids 3 and 5).
export const customSoftwareFocus: SoftwareFocus[] = [
  {
    id: 'spreadsheets',
    tinted: true,
    title: 'Replacing spreadsheets with an internal tool',
    text: [
      'When orders, requests or job data are kept in spreadsheets that several departments edit, people copy the same rows by hand and nobody sees the current status of the work. The BrightByte builds internal tools for this: dashboards, admin panels and approval steps that take the place of the shared files.',
      'In the technical scope we map the spreadsheets and the steps your team follows today. The prototype then runs on your real data in a separate environment, so your team can try it and give feedback before we bring it to production.',
    ],
    listTitle: 'What we build instead of shared spreadsheets',
    items: [
      'Dashboards with the current status of the work',
      'Admin panels for records that several departments edit',
      'Approval steps between departments',
      'Recurring reports built from the same data',
    ],
    caseLink: {
      href: '/cases/oazis',
      label: 'Case: admin panel and mobile app for rotational crews',
    },
  },
  {
    id: 'integrations',
    tinted: false,
    title: 'Integrations between your business systems',
    text: [
      'When the CRM, accounting, payments and the website do not exchange data, staff type the same order or customer into each of them. The BrightByte connects these systems through their APIs so that data is entered once. If an older program has no API but can export and import files, we build the exchange on those files.',
      'We quote each integration as a fixed-price project after the technical scope. The same company also runs managed IT services, so one team can look after the connection and the computers it depends on.',
    ],
    listTitle: 'What we connect',
    items: [
      'CRM and accounting',
      'Website forms, phone system and CRM',
      'Payment gateways and online stores',
      'Point of sale and reporting',
    ],
    caseLink: {
      href: '/cases/jedipay',
      label: 'Case: payment gateway API with webhooks',
    },
  },
  {
    id: 'takeover',
    tinted: true,
    title: 'Taking over a project another team left unfinished',
    text: [
      'Sometimes the previous developers leave, or keep delivering a product that does not work. The BrightByte takes over such projects: we review the code and the backlog, restore the latest working version, fix what blocks the release and continue development.',
      'For Grid Capital, a US investment startup, we audited the project, restored the repositories with the latest working version, found the company a technical director and assembled a small team to finish the product within the budget. The founder of 21sports, whose review is on this page, came to us after previous developers kept delivering an incomplete product.',
    ],
    listTitle: 'What we do first',
    items: [
      'Review the code, the repositories and the backlog',
      'Restore the latest working version',
      'Fix what blocks the release',
      'Write the task list to finish the product',
    ],
    caseLink: {
      href: '/cases/grid_capital',
      label: 'Case: audit and restart of a stalled fintech build',
    },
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
  text: 'Two client projects, in field service and in payments, and Regfo, our own product for biotech teams.',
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
      text: 'JediPay: a payment gateway with virtual cards and fraud detection, designed for PCI DSS requirements.',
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
      'No. The BrightByte is based in Irvine, where we meet local clients in person, and we work remotely with companies in other states.',
  },
  {
    question: 'How much does custom software cost?',
    answer:
      'The BrightByte names the price of a custom software project after the technical scope, which takes about a week. A project with a defined scope has a fixed price, and ongoing development is paid as a monthly retainer. The first 30-minute call is free.',
  },
  {
    question: 'How long does a custom software project take?',
    answer:
      'The BrightByte takes about one week to prepare the technical scope and about two more weeks to build a working prototype on your real data. The time to production depends on the scope, and we name it after the scope stage.',
  },
  {
    question:
      'Can you take over a project that another developer left unfinished?',
    answer:
      'Yes, The BrightByte takes over software projects that another team left unfinished. We review the code, fix what blocks the release and continue development. One client whose review is on this page came to us after previous developers kept delivering an incomplete product.',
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
