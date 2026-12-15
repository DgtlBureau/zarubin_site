import { COMPANY } from '../company';
import {
  ServiceCard,
  ServiceFaq,
  ServiceFormContent,
  ServiceHeroContent,
  ServiceMeta,
  ServiceStep,
} from './types';

// Content of /managed-it. Confirmed by the owner (14.12.2026): price from
// $55 per user per month, based in Irvine with offices in Europe, HIPAA and
// PCI DSS experience. The service groups and the split into "included" and
// "billed separately" follow what large and local managed IT providers
// publish; the owner asked to model them that way and has to confirm the
// split. Support hours and response time are not confirmed and are hidden
// (see `managedItSla`).

const cities = COMPANY.serviceCities.join(', ');

// Starting price in USD per user per month, confirmed by the owner.
export const MANAGED_IT_PRICE_FROM = 55;
const price = `$${MANAGED_IT_PRICE_FROM}`;

export const managedItMeta: ServiceMeta = {
  slug: 'managed-it',
  serviceName: 'Managed IT',
  title: 'Managed IT Services Irvine, CA | $55/User | The BrightByte',
  pageName: 'Managed IT Services in Irvine, CA',
  description: `Managed IT services and IT support for businesses in Irvine and Orange County: help desk, Microsoft 365, network and security from ${price} per user per month.`,
  keywords: [
    'managed IT services Irvine',
    'IT support Irvine',
    'managed IT services Orange County',
    'IT support Orange County',
    'managed service provider Irvine',
    'managed service provider Orange County',
    'small business IT support Orange County',
    'co-managed IT Orange County',
    'Microsoft 365 support Irvine',
    'HIPAA IT support Orange County',
    'IT support for dental offices Orange County',
    'The BrightByte',
  ],
};

export const managedItHero: ServiceHeroContent = {
  eyebrow: 'Managed IT services, Irvine, CA',
  h1: 'Managed IT services and IT support in Irvine and Orange County',
  lead: 'We take over the day-to-day IT of your company for a fixed monthly fee: help desk, Microsoft 365 or Google Workspace, computers, network, security and backups. We are based in Irvine and work with small and mid-sized businesses across Orange County.',
  facts: [
    `From ${price} per user per month`,
    'Based in Irvine',
    'Software team since 2018',
  ],
  cta: 'Get a quote',
};

export const managedItAudience: ServiceCard[] = [
  {
    title: 'Companies without an IT department',
    text: 'Nobody on staff is responsible for accounts, updates and backups. We take that responsibility under a monthly contract and work as your managed service provider.',
  },
  {
    title: 'Companies with one IT person',
    text: 'One administrator cannot cover vacations, security and every project at once. We take routine support or the specific areas you hand to us.',
  },
  {
    title: 'Offices that handle patient or card data',
    text: 'Your IT has to meet HIPAA or PCI DSS. We set up the technical controls these standards require and document them.',
  },
];

export const managedItIntegrations = {
  title: 'Integrations and automation from the same team',
  text: [
    'The BrightByte has built custom software since 2018, so the team that supports your computers can also connect your business systems. You do not need a separate contractor for that, and we quote each integration as a fixed-price project.',
    'We link the CRM with accounting, send data from website forms and the phone system to the CRM, and replace manual copying between spreadsheets with scripts and small services.',
  ],
  examples: [
    'CRM and accounting',
    'Website forms, phone system and CRM',
    'Point of sale and reporting',
    'Recurring reports and document workflows',
  ],
  link: {
    href: '/custom-software-development',
    label: 'Custom software development',
  },
  caseLink: {
    href: '/cases/personiway',
    label: 'Case: AI assistant and ticketing for field technicians',
  },
};

export const managedItScope: ServiceCard[] = [
  {
    title: 'Integrations and automation',
    text: 'Our own developers connect your business systems.',
    items: [
      'CRM connected to accounting',
      'Website forms and calls sent to the CRM',
      'Scripts that replace manual copying',
      'Recurring reports',
    ],
  },
  {
    title: 'Help desk and user support',
    text: 'Your staff write or call us when something does not work.',
    items: [
      'Remote help by email and phone',
      'Accounts and password resets',
      'Software installation and settings',
      'Printers and peripherals',
    ],
  },
  {
    title: 'Employee onboarding and offboarding',
    text: 'A new hire starts with working accounts and a laptop that is set up.',
    items: [
      'Accounts, mailboxes and access rights',
      'Laptop and phone setup',
      'Access removed on the last day',
      'Data handed over to the manager',
    ],
  },
  {
    title: 'Microsoft 365 and Google Workspace',
    text: 'We administer the platform your company already uses.',
    items: [
      'Users, groups and licenses',
      'Mailboxes, shared mailboxes and calendars',
      'Teams, SharePoint, OneDrive and Google Drive',
      'Migration from one platform to the other',
    ],
  },
  {
    title: 'Email, domains and DNS',
    text: 'We keep the domain registered in your name and the mail deliverable.',
    items: [
      'Domain registration and renewals',
      'DNS records',
      'SPF, DKIM and DMARC',
      'Spam and phishing filtering',
    ],
  },
  {
    title: 'Computers and mobile devices',
    text: 'We set up and maintain Windows and Mac computers, phones and tablets.',
    items: [
      'New device setup',
      'Operating system and software updates',
      'Mobile device management',
      'Replacement planning',
    ],
  },
  {
    title: 'Network and Wi-Fi',
    text: 'We set up the office network and monitor it.',
    items: [
      'Firewall, switches and access points',
      'VPN for remote staff',
      'Guest Wi-Fi separated from the office network',
      'Network monitoring',
    ],
  },
  {
    title: 'Cloud and servers',
    text: 'We run your servers in the cloud and in the office.',
    items: [
      'Cloud accounts and virtual machines',
      'On-premises servers',
      'File storage and permissions',
      'Capacity planning',
    ],
  },
  {
    title: 'Security',
    text: 'We protect every computer and every account.',
    items: [
      'Endpoint protection',
      'Multi-factor authentication',
      'Email security',
      'Incident response plan',
    ],
  },
  {
    title: 'Backup and recovery',
    text: 'We back up your data and check that it can be restored.',
    items: [
      'Computers and servers',
      'Microsoft 365 and Google Workspace data',
      'Test restores',
      'Recovery plan',
    ],
  },
  {
    title: 'HIPAA and PCI DSS',
    text: 'We set up the technical controls for offices that handle patient or card data.',
    items: [
      'Access control for every user',
      'Encryption of devices and email',
      'Audit logs',
      'Help with documentation',
    ],
  },
  {
    title: 'Vendors, phone system and website',
    text: 'We deal with your technology vendors for you.',
    items: [
      'Internet, phone and software vendors',
      'Hardware and license purchasing',
      'Office phone system (VoIP)',
      'Website hosting, domain and SSL',
    ],
  },
];

// Block for the first niche the owner chose: medical and dental offices.
export const managedItHealthcare = {
  title: 'IT support for medical and dental offices in Orange County',
  text: [
    'A practice that keeps patient records has to meet the HIPAA Security Rule, and most of its requirements are IT work. Our team has worked on HIPAA and PCI DSS projects, and we apply the same controls to office IT.',
    'We also talk to the vendor of your practice management software, so your front desk does not have to.',
  ],
  listTitle: 'What we set up for a practice',
  items: [
    'A separate account and access rights for every employee',
    'Encryption of laptops, phones and email',
    'Audit logs on computers and accounts',
    'Backups with test restores',
    'Help with the documentation an audit asks for',
  ],
};

export const managedItOnboarding: ServiceStep[] = [
  {
    title: 'Call',
    text: 'You describe the company, the number of people and the IT problems you want solved.',
    detail: '30 minutes, free',
  },
  {
    title: 'Audit',
    text: 'We go through accounts, devices, network, backups and security, and write down what we found and what to fix first.',
  },
  {
    title: 'Fixed quote',
    text: 'You get a monthly price per user and a list of what it covers.',
  },
  {
    title: 'Takeover and support',
    text: 'We collect access and documentation, set up monitoring and backups, and tell your staff how to reach support.',
  },
];

// Hidden until the owner gives numbers: the block renders only when both
// `hours` and `response` are filled.
export const managedItSla = {
  title: 'Support hours and response time',
  hours: null as string | null,
  response: null as string | null,
};

export const managedItPricing = {
  title: 'Price',
  price,
  unit: 'per user per month, starting price',
  text: 'The final monthly price depends on the number of users and on your setup. We put it in the quote after the audit and write it into the agreement.',
  includedTitle: 'Included in the monthly price',
  included: [
    'Remote help desk for every user',
    'Microsoft 365 or Google Workspace administration',
    'Employee onboarding and offboarding',
    'Monitoring and updates of computers',
    'Backup monitoring and test restores',
    'Contact with your technology vendors',
  ],
  separateTitle: 'Billed separately',
  separate: [
    'Microsoft 365, Google Workspace and other software licenses',
    'Hardware',
    'Projects such as migrations and office moves',
    'On-site visits',
    'Custom integrations and development',
    'Compliance projects such as HIPAA documentation',
  ],
};

export const managedItDelivery = {
  title: 'Remote and on-site work',
  remote: {
    title: 'Remote',
    text: 'Accounts and email, software updates, monitoring, backups, security and most help requests.',
  },
  onsite: {
    title: 'On site',
    text: `New workstations, network equipment and Wi-Fi, office moves and other work that has to be done in the office. We come out from Irvine to ${COMPANY.serviceCities.slice(1).join(', ')} and other ${COMPANY.county} cities.`,
  },
  team: 'We are based in Irvine. Part of the engineering team works from our offices in Europe.',
};

export const managedItTestimonials = {
  title: 'What clients say about our team',
  note: 'Both reviews come from software projects, where we built AI assistants for field service work.',
  ids: [1, 2],
};

export const managedItFaq: ServiceFaq[] = [
  {
    question: 'Which cities do you serve?',
    answer: `We serve ${cities} and the rest of ${COMPANY.county}. Most support is remote, so distance matters only for on-site visits.`,
  },
  {
    question: 'How much do managed IT services cost?',
    answer: `Managed IT services start at ${price} per user per month. We name the exact monthly price after the audit and write it into the agreement.`,
  },
  {
    question: 'What does the monthly price include?',
    answer:
      'It includes the remote help desk, Microsoft 365 or Google Workspace administration, employee onboarding and offboarding, monitoring and updates of computers, backup monitoring and contact with your vendors. Licenses, hardware, projects, on-site visits and custom integrations are billed separately.',
  },
  {
    question: 'We already have an IT person. Do you offer co-managed IT?',
    answer:
      'Yes. We can take routine support, or specific areas such as security, backups or integrations, and leave the rest with your administrator.',
  },
  {
    question: 'Do you support both Microsoft 365 and Google Workspace?',
    answer:
      'Yes. We administer users, licenses, mailboxes and shared files on either platform and migrate companies from one to the other.',
  },
  {
    question: 'Do you support medical and dental offices under HIPAA?',
    answer:
      'Yes. We set up access control, encryption, logging and backups the way HIPAA requires, and help you prepare the documentation. For offices that take card payments we do the same for PCI DSS.',
  },
  {
    question:
      'What is the difference between managed IT services and a managed service provider (MSP)?',
    answer:
      'They describe the same thing. A managed service provider is a company that runs your IT for a monthly fee, and managed IT services is the name of that work.',
  },
];

export const managedItForm: ServiceFormContent = {
  title: 'Tell us about your IT',
  subtitle:
    'Leave your contacts and a few words about the company. We will call or write back to set up a free 30-minute call.',
  needPlaceholder:
    'What do you need? For example: 20 people, Microsoft 365, no IT person',
  submit: 'Get a quote',
};
