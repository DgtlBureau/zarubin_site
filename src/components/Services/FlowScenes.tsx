import { FlowScene } from '@/src/data/services/types';
import { JSX } from 'react';

// Small drawings of the client's workplace for the service diagram. One
// palette and one ground line, so the pages look like one series.

const DARK = '#12296b';
const INK = '#0c1f5a';
const BLUE = '#3D63D9';
const PALE = '#8FB0F5';
const PANE = '#7E9BEE';
const LIT = '#F8AE3C';

const Ground = () => (
  <path d='M8 182H232' stroke={INK} strokeWidth='3' strokeLinecap='round' />
);

// Windows of a building; the lit ones are where somebody is at work
const Windows = ({
  x,
  y,
  cols,
  rows,
  off,
}: {
  x: number;
  y: number;
  cols: number;
  rows: number;
  off: string;
}) => (
  <>
    {Array.from({ length: cols * rows }, (_, idx) => (
      <rect
        key={idx}
        x={x + (idx % cols) * 16}
        y={y + Math.floor(idx / cols) * 18}
        width='10'
        height='11'
        rx='1.5'
        fill={(idx * 7 + cols) % 5 < 2 ? LIT : off}
      />
    ))}
  </>
);

const Office = () => (
  <>
    <Ground />
    <rect x='40' y='76' width='66' height='106' rx='4' fill={BLUE} />
    <path d='M112 30l76-18v170h-76z' fill={DARK} />
    <Windows x={50} y={88} cols={3} rows={5} off={PANE} />
    <Windows x={122} y={44} cols={4} rows={7} off='#3A539F' />
    <path d='M22 182v-22M208 182v-24' stroke={INK} strokeWidth='3' />
    <circle cx='22' cy='152' r='13' fill={PALE} />
    <circle cx='208' cy='148' r='15' fill={PALE} />
  </>
);

/** Finished floors below, an open frame above, a tower crane and a trailer. */
const Construction = () => (
  <>
    <Ground />
    {/* Crane */}
    <path
      d='M178 182V22M190 182V22M178 22h12M178 182l12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20'
      stroke={LIT}
      strokeWidth='3'
      strokeLinejoin='round'
      fill='none'
    />
    <path
      d='M62 22H222M62 22l122-14 38 14'
      stroke={LIT}
      strokeWidth='3'
      strokeLinejoin='round'
      fill='none'
    />
    <rect x='206' y='22' width='16' height='16' rx='2' fill={INK} />
    <path d='M84 22v28' stroke={INK} strokeWidth='2' />
    <rect x='66' y='50' width='36' height='7' rx='1.5' fill={INK} />
    {/* Building */}
    <path
      d='M44 112V74M80 112V74M116 112V74M152 112V74M40 74H156M40 93H156'
      stroke={BLUE}
      strokeWidth='4'
      fill='none'
    />
    <rect x='40' y='110' width='116' height='72' rx='3' fill={DARK} />
    <Windows x={51} y={120} cols={6} rows={3} off='#3A539F' />
    {/* Trailer */}
    <rect x='196' y='152' width='36' height='24' rx='3' fill={BLUE} />
    <rect x='202' y='158' width='10' height='9' rx='1.5' fill={LIT} />
    <rect x='217' y='158' width='9' height='18' rx='1.5' fill={PANE} />
    <path d='M200 179h28' stroke={INK} strokeWidth='4' />
  </>
);

/** Warehouse with two dock doors, an office wing and a truck. */
const Warehouse = () => (
  <>
    <Ground />
    <path d='M16 78L86 48l70 30v104H16z' fill={DARK} />
    <rect x='28' y='88' width='116' height='7' rx='2' fill='#3A539F' />
    {[30, 92].map((x) => (
      <g key={x}>
        <rect x={x} y='112' width='50' height='70' rx='3' fill={PANE} />
        <path
          d={`M${x} 126h50M${x} 140h50`}
          stroke={DARK}
          strokeWidth='2'
          opacity='0.35'
        />
      </g>
    ))}
    {/* Boxes in the open door */}
    <rect x='36' y='160' width='20' height='22' rx='2' fill={LIT} />
    <rect x='58' y='166' width='16' height='16' rx='2' fill={BLUE} />
    <rect x='40' y='144' width='14' height='14' rx='2' fill={BLUE} />
    {/* Truck */}
    <rect x='112' y='120' width='76' height='50' rx='3' fill={BLUE} />
    <path d='M192 136h20l14 18v16h-34z' fill={LIT} />
    <path d='M200 142h10l8 12h-18z' fill='#EAF0FF' />
    {[130, 150, 210].map((x) => (
      <g key={x}>
        <circle cx={x} cy='173' r='9' fill={INK} />
        <circle cx={x} cy='173' r='3.5' fill={PALE} />
      </g>
    ))}
  </>
);

/** Saw-tooth factory hall with a machine behind the glass. */
const Factory = () => (
  <>
    <Ground />
    <rect x='178' y='34' width='18' height='80' rx='2' fill={BLUE} />
    <rect x='178' y='44' width='18' height='7' fill={LIT} />
    <path d='M16 182V92l48-30v30l48-30v30l48-30v30h56v90z' fill={DARK} />
    {[64, 112, 160].map((x) => (
      <path key={x} d={`M${x - 38} 94l32-20v20z`} fill={PANE} />
    ))}
    {/* Machine: a spindle over a part, and its screen */}
    <rect x='30' y='112' width='104' height='58' rx='3' fill='#EAF0FF' />
    <rect x='42' y='120' width='34' height='44' rx='2' fill={BLUE} />
    <rect x='48' y='127' width='22' height='18' rx='2' fill='#EAF0FF' />
    <path d='M59 127v9' stroke={INK} strokeWidth='5' />
    <rect x='53' y='140' width='12' height='5' fill={LIT} />
    <path d='M96 164v-18' stroke={INK} strokeWidth='3' />
    <rect x='86' y='126' width='36' height='22' rx='2' fill={INK} />
    <path
      d='M91 142l6-7 6 4 10-9'
      stroke={LIT}
      strokeWidth='2.5'
      fill='none'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <Windows x={150} y={112} cols={4} rows={1} off='#3A539F' />
    <rect x='164' y='142' width='32' height='40' rx='2' fill={PANE} />
  </>
);

const SCENES: Record<FlowScene, () => JSX.Element> = {
  office: Office,
  construction: Construction,
  warehouse: Warehouse,
  factory: Factory,
};

export const FlowSceneImage = ({ scene }: { scene: FlowScene }) => {
  const Scene = SCENES[scene];
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 240 190'
      className='mx-auto h-[150px] w-auto tablet:h-[180px]'
    >
      <Scene />
    </svg>
  );
};
