const CheckIcon = () => (
  <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500/20'>
    <svg
      className='h-3.5 w-3.5 text-green-400'
      fill='none'
      stroke='currentColor'
      viewBox='0 0 24 24'
    >
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={3}
        d='M5 13l4 4L19 7'
      />
    </svg>
  </span>
);

const CrossIcon = () => (
  <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20'>
    <svg
      className='h-3.5 w-3.5 text-red-400'
      fill='none'
      stroke='currentColor'
      viewBox='0 0 24 24'
    >
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={3}
        d='M6 18L18 6M6 6l12 12'
      />
    </svg>
  </span>
);

const NeutralIcon = () => (
  <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow-500/20'>
    <svg
      className='h-3.5 w-3.5 text-yellow-400'
      fill='none'
      stroke='currentColor'
      viewBox='0 0 24 24'
    >
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={3}
        d='M20 12H4'
      />
    </svg>
  </span>
);

type RowData = {
  task: string;
  inhouse: { text: string; type: 'negative' | 'neutral' | 'positive' };
  brightbyte: { text: string; type: 'negative' | 'neutral' | 'positive' };
  bigfour: { text: string; type: 'negative' | 'neutral' | 'positive' };
};

type SectionData = {
  title: string;
  rows: RowData[];
};

// Rows for The BrightByte use only facts published on the service pages
// (/custom-software-development, /managed-it). The other two columns describe
// the usual way each option works; they are not measured figures.
const comparisonData: SectionData[] = [
  {
    title: 'Start and first result',
    rows: [
      {
        task: 'First step',
        inhouse: { text: 'Hire the team before work starts', type: 'negative' },
        brightbyte: {
          text: 'Free 30-minute call, then a technical scope in about a week',
          type: 'positive',
        },
        bigfour: {
          text: 'A discovery phase under its own contract',
          type: 'neutral',
        },
      },
      {
        task: 'Working prototype',
        inhouse: { text: 'After hiring and onboarding', type: 'neutral' },
        brightbyte: {
          text: 'About 2 weeks after the technical scope, on your real data',
          type: 'positive',
        },
        bigfour: { text: 'After the discovery phase', type: 'neutral' },
      },
      {
        task: 'Experience',
        inhouse: { text: 'Depends on the people you hire', type: 'neutral' },
        brightbyte: {
          text: 'Software since 2018 for field service, payments, biotech and sports',
          type: 'positive',
        },
        bigfour: {
          text: 'Large teams across many industries',
          type: 'positive',
        },
      },
    ],
  },
  {
    title: 'Price and payment',
    rows: [
      {
        task: 'How you pay',
        inhouse: { text: 'Salaries and benefits every month', type: 'neutral' },
        brightbyte: {
          text: 'Fixed price for a defined scope, or a monthly retainer',
          type: 'positive',
        },
        bigfour: { text: 'Rates of a large firm', type: 'neutral' },
      },
      {
        task: 'When you know the price',
        inhouse: { text: 'When the hires are made', type: 'neutral' },
        brightbyte: {
          text: 'After the technical scope, before development starts',
          type: 'positive',
        },
        bigfour: { text: 'In the proposal after discovery', type: 'neutral' },
      },
    ],
  },
  {
    title: 'Engineering',
    rows: [
      {
        task: 'Technologies',
        inhouse: { text: 'What the team already knows', type: 'neutral' },
        brightbyte: {
          text: 'Python, FastAPI, React, Next.js, Flutter, Claude API',
          type: 'positive',
        },
        bigfour: {
          text: 'Their preferred enterprise platforms',
          type: 'neutral',
        },
      },
      {
        task: 'Integrations',
        inhouse: { text: 'Built by the same team', type: 'neutral' },
        brightbyte: {
          text: 'CRM, accounting, payments and ticketing connected through their APIs',
          type: 'positive',
        },
        bigfour: { text: 'Often a separate workstream', type: 'neutral' },
      },
      {
        task: 'Unfinished project from another team',
        inhouse: {
          text: "The team has to learn someone else's code",
          type: 'neutral',
        },
        brightbyte: {
          text: 'We review the code, fix what blocks the release and continue',
          type: 'positive',
        },
        bigfour: {
          text: 'Usually starts with a new assessment',
          type: 'neutral',
        },
      },
    ],
  },
  {
    title: 'After launch',
    rows: [
      {
        task: 'Support',
        inhouse: { text: 'The team stays with you', type: 'positive' },
        brightbyte: {
          text: 'Code and documentation handed over, or a monthly retainer',
          type: 'positive',
        },
        bigfour: { text: 'A separate support contract', type: 'neutral' },
      },
      {
        task: 'IT support for your office',
        inhouse: { text: 'A separate hire or vendor', type: 'neutral' },
        brightbyte: {
          text: 'Managed IT services from the same company in Orange County',
          type: 'positive',
        },
        bigfour: { text: 'Usually a separate vendor', type: 'neutral' },
      },
    ],
  },
];

const getIcon = (type: 'negative' | 'neutral' | 'positive') => {
  switch (type) {
    case 'positive':
      return <CheckIcon />;
    case 'negative':
      return <CrossIcon />;
    case 'neutral':
      return <NeutralIcon />;
  }
};

const TableHeader = () => (
  <thead>
    <tr>
      <th className='w-[25%] px-4 py-5 text-left font-unbound text-[14px] font-bold leading-[1.2] text-white/60 tablet:px-5 tablet:text-[16px] desktop:text-[18px]'>
        Criteria
      </th>
      <th className='w-[25%] px-4 py-5 text-left font-inter text-[14px] font-semibold leading-[1.2] text-white/60 tablet:px-5 tablet:text-[16px] desktop:text-[18px]'>
        In-House Team
      </th>
      <th className='w-[25%] bg-main-blue/10 px-4 pb-5 pt-3 text-center tablet:px-5'>
        <div className='flex flex-col items-center gap-2'>
          <span className='font-inter text-[14px] font-bold leading-[1.2] text-main-blue tablet:text-[16px] desktop:text-[18px]'>
            The BrightByte
          </span>
        </div>
      </th>
      <th className='w-[25%] px-4 py-5 text-left font-inter text-[14px] font-semibold leading-[1.2] text-white/60 tablet:px-5 tablet:text-[16px] desktop:text-[18px]'>
        Large Consultancy
      </th>
    </tr>
  </thead>
);

const TableRow = ({ row, isEven }: { row: RowData; isEven: boolean }) => (
  <tr className={isEven ? 'bg-white/[0.03]' : ''}>
    <td className='w-[25%] px-4 py-4 font-inter text-[12px] font-semibold leading-[1.3] text-white tablet:px-5 tablet:text-[14px] desktop:text-[16px]'>
      {row.task}
    </td>
    <td className='w-[25%] px-4 py-4 tablet:px-5'>
      <div className='flex items-center gap-2'>
        {getIcon(row.inhouse.type)}
        <span className='font-inter text-[12px] leading-[1.3] text-white/50 tablet:text-[14px] desktop:text-[16px]'>
          {row.inhouse.text}
        </span>
      </div>
    </td>
    <td className='w-[25%] bg-main-blue/10 px-4 py-4 tablet:px-5'>
      <div className='flex items-center justify-center gap-2'>
        {getIcon(row.brightbyte.type)}
        <span className='font-inter text-[12px] font-medium leading-[1.3] text-white tablet:text-[14px] desktop:text-[16px]'>
          {row.brightbyte.text}
        </span>
      </div>
    </td>
    <td className='w-[25%] px-4 py-4 tablet:px-5'>
      <div className='flex items-center gap-2'>
        {getIcon(row.bigfour.type)}
        <span className='font-inter text-[12px] leading-[1.3] text-white/50 tablet:text-[14px] desktop:text-[16px]'>
          {row.bigfour.text}
        </span>
      </div>
    </td>
  </tr>
);

const SectionTable = ({ section }: { section: SectionData }) => (
  <div className='mb-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm'>
    <div className='border-b border-white/10 bg-white/[0.03] px-4 py-4 tablet:px-5'>
      <h2 className='font-unbound text-[16px] font-bold text-white tablet:text-[18px] desktop:text-[20px]'>
        {section.title}
      </h2>
    </div>
    <table className='w-full'>
      <tbody>
        {section.rows.map((row, idx) => (
          <TableRow key={row.task} row={row} isEven={idx % 2 === 1} />
        ))}
      </tbody>
    </table>
  </div>
);

export default function Table() {
  return (
    // One scroll area, so the header and the rows move together on a phone
    <div className='w-full overflow-x-auto py-8'>
      <div className='min-w-[700px]'>
        {/* Main Header */}
        <div className='mb-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]'>
          <table className='w-full'>
            <TableHeader />
          </table>
        </div>

        {/* Comparison Sections */}
        {comparisonData.map((section) => (
          <SectionTable key={section.title} section={section} />
        ))}
      </div>
    </div>
  );
}
