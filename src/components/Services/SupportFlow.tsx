import { ServiceFlow } from '@/src/data/services/types';
import { Code2, Headset, LucideIcon, MapPin, Wifi } from 'lucide-react';
import { FlowSceneImage } from './FlowScenes';

// The service as one picture: a request leaves the client's workplace, reaches
// the help desk and ends in one of three ways. The words are real text, so
// search engines and screen readers get the same content as the eye.

const OUTCOMES: {
  key: 'remote' | 'visit' | 'software';
  icon: LucideIcon;
  title: string;
}[] = [
  { key: 'remote', icon: Wifi, title: 'Solved remotely' },
  { key: 'visit', icon: MapPin, title: 'On-site visit' },
  { key: 'software', icon: Code2, title: 'Software projects' },
];

const LINE = {
  fill: 'none',
  stroke: '#013EDF',
  strokeWidth: 2,
  strokeDasharray: '2 7',
  strokeLinecap: 'round',
  vectorEffect: 'non-scaling-stroke',
} as const;

/** Line between two columns on wide screens, a short vertical one on small. */
const Connector = ({ paths }: { paths: string[] }) => (
  <div aria-hidden='true' className='relative flex justify-center laptop:block'>
    <svg viewBox='0 0 2 40' className='h-[40px] w-[2px] laptop:hidden'>
      <path d='M1 2V38' {...LINE} />
    </svg>
    <svg
      viewBox='0 0 100 300'
      preserveAspectRatio='none'
      className='absolute inset-0 hidden h-full w-full laptop:block'
    >
      {paths.map((path) => (
        <path key={path} d={path} {...LINE} />
      ))}
    </svg>
  </div>
);

const NODE_TITLE =
  'font-inter text-[20px] font-semibold leading-[1.3] text-text-dark tablet:text-[22px]';
const NODE_TEXT =
  'mt-[6px] font-inter text-[15px] leading-[1.5] text-text-dark/70 tablet:text-[16px]';

export const SupportFlow = ({ flow }: { flow: ServiceFlow }) => (
  <div className='grid grid-cols-1 gap-y-[12px] rounded-[20px] bg-[#EAF0FF] px-[20px] py-[32px] tablet:px-[40px] laptop:grid-cols-[minmax(0,5fr)_minmax(0,2fr)_minmax(0,4fr)_minmax(0,2fr)_minmax(0,6fr)] laptop:gap-x-[12px] laptop:py-[48px] desktop:px-[56px]'>
    <div className='self-center text-center'>
      <FlowSceneImage scene={flow.scene} />
      <h3 className={`mt-[18px] ${NODE_TITLE}`}>{flow.place}</h3>
      <p className={`mx-auto max-w-[300px] ${NODE_TEXT}`}>{flow.audience}</p>
    </div>

    <Connector paths={['M0 150H100']} />

    <div className='self-center text-center'>
      <span className='mx-auto flex h-[104px] w-[104px] items-center justify-center rounded-full bg-main-blue text-white tablet:h-[124px] tablet:w-[124px]'>
        <Headset
          aria-hidden='true'
          className='h-[48px] w-[48px] tablet:h-[56px] tablet:w-[56px]'
          strokeWidth={1.5}
        />
      </span>
      <h3 className={`mt-[18px] ${NODE_TITLE}`}>Our help desk</h3>
      <p className={`mx-auto max-w-[300px] ${NODE_TEXT}`}>
        Your staff send every IT request here.
      </p>
    </div>

    <Connector
      paths={[
        'M0 150C60 150 40 45 100 45',
        'M0 150H100',
        'M0 150C60 150 40 255 100 255',
      ]}
    />

    <ul className='grid gap-[12px] laptop:auto-rows-fr laptop:gap-[16px]'>
      {OUTCOMES.map(({ key, icon: Icon, title }) => (
        <li
          key={key}
          className='flex items-center gap-[18px] rounded-[14px] bg-white px-[20px] py-[18px] tablet:px-[24px] laptop:min-h-[112px]'
        >
          <Icon
            aria-hidden='true'
            className='h-[30px] w-[30px] shrink-0 text-main-blue'
            strokeWidth={1.75}
          />
          <div>
            <h3 className='font-inter text-[17px] font-semibold leading-[1.3] text-text-dark tablet:text-[18px]'>
              {title}
            </h3>
            <p className='mt-[3px] font-inter text-[15px] leading-[1.45] text-text-dark/70'>
              {flow[key]}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);
