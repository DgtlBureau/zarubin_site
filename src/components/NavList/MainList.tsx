import Arrow from '@/public/assets/images/icons/arrow.svg';
import { MenuItems } from '@/src/utils/enums';
import classNames from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import type { SubmenuKind } from '../Header/Header';

export const SERVICES_BUTTON_ID = 'services-menu-button';
export const SERVICES_PANEL_ID = 'services-submenu';

interface Props {
  list: List[];
  dark?: boolean;
  activeSubmenu: boolean;
  onMenuItemHover: (isActive: boolean, kind?: SubmenuKind) => void;
  /** True while the Services dropdown is the open panel. */
  servicesOpen?: boolean;
  /** Opens or closes Services from a click, tap or key press. */
  onServicesToggle?: (open: boolean, byKeyboard: boolean) => void;
}

interface List {
  id: number;
  name: string;
  link: string;
  isHighlighted?: boolean;
  isExternal?: boolean;
  children?: { name: string; link: string }[];
}

export const MainList = ({
  list,
  dark = true,
  activeSubmenu,
  onMenuItemHover,
  servicesOpen = false,
  onServicesToggle,
}: Props) => {
  const pathname = usePathname();
  // Pointer type of the press that precedes a click; empty for the keyboard
  const pointerRef = useRef('');

  return (
    <ul className='hidden justify-center gap-[44px] laptop-big:flex'>
      {list.map((item) => (
        <li
          onMouseEnter={
            item.name === MenuItems.REVANTA_SPORTS
              ? () => onMenuItemHover(true, 'revanta')
              : item.children
                ? undefined
                : item.name.toLowerCase() ===
                    `${MenuItems.PLAYBOOK.toLowerCase()}`
                  ? () => onMenuItemHover(true, 'expertise')
                  : () => onMenuItemHover(false)
          }
          // Hover opens Services for the mouse only: a tap also fires
          // mouseenter and would open the panel right before the click
          // toggles it closed.
          onPointerEnter={
            item.children
              ? (e) => {
                  if (e.pointerType === 'mouse')
                    onMenuItemHover(true, 'services');
                }
              : undefined
          }
          key={item.id}
          className='flex items-center justify-center gap-[10px]'
        >
          {item.name === MenuItems.REVANTA_SPORTS ? (
            // Revanta is shown as its wordmark, not a button; hovering opens the product menu
            <Link
              href={item.link}
              className='group relative block h-[14px] w-[96px]'
            >
              {/* Hover crossfades to the blue wordmark instead of swapping src — no blank frame on first hover */}
              <Image
                src='/assets/images/revanta/wordmark-white.webp'
                alt='Revanta'
                fill
                sizes='96px'
                className='object-contain transition-opacity duration-200 group-hover:opacity-0'
              />
              <Image
                src='/assets/images/brand/revanta-wordmark-blue.webp'
                alt=''
                fill
                sizes='96px'
                className='object-contain opacity-0 drop-shadow-[0_0_10px_rgba(59,91,246,0.6)] transition-opacity duration-200 group-hover:opacity-100'
              />
            </Link>
          ) : item.children ? (
            // A label that opens the dropdown; the pages are its children
            <button
              id={SERVICES_BUTTON_ID}
              type='button'
              aria-expanded={servicesOpen}
              aria-controls={SERVICES_PANEL_ID}
              onPointerDown={(e) => {
                pointerRef.current = e.pointerType;
              }}
              onClick={() => {
                const pointer = pointerRef.current;
                pointerRef.current = '';
                // The mouse has already opened the panel by hover, so a click
                // keeps it open; a tap or a key press toggles it.
                onServicesToggle?.(
                  pointer === 'mouse' ? true : !servicesOpen,
                  pointer === '',
                );
              }}
              className={classNames(
                `group relative border-b-[2px] border-transparent font-inter leading-[1.87]`,
                dark ? 'text-[18px] text-white' : 'text-[16px] text-[black]',
                {
                  '!border-main-blue': item.children.some((child) =>
                    pathname.startsWith(child.link),
                  ),
                },
              )}
            >
              {item.name}
              <div className='absolute h-[2px] w-0 bg-main-blue transition-all duration-200 group-hover:w-full' />
            </button>
          ) : item.isHighlighted ? (
            item.isExternal ? (
              <a
                href={item.link}
                className='rounded-lg bg-gradient-to-r from-regfo-secondary to-regfo-accent px-4 py-2 font-inter text-[14px] font-medium text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:shadow-regfo-secondary/25'
              >
                {item.name}
              </a>
            ) : (
              <Link
                href={item.link}
                className='rounded-lg bg-gradient-to-r from-regfo-secondary to-regfo-accent px-4 py-2 font-inter text-[14px] font-medium text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:shadow-regfo-secondary/25'
              >
                {item.name}
              </Link>
            )
          ) : (
            <Link
              href={item.link}
              className={classNames(
                `group relative border-b-[2px] border-transparent font-inter leading-[1.87]`,
                dark ? 'text-[18px] text-white' : 'text-[16px] text-[black]',
                {
                  'border-b-[2px] !border-main-blue': pathname.startsWith(
                    item.link,
                  ),
                },
              )}
            >
              {item.name}
              <div className='absolute h-[2px] w-0 bg-main-blue transition-all duration-200 group-hover:w-full' />
            </Link>
          )}

          {item.name.toLowerCase() === 'expertise' && (
            <div className='h-fit w-fit'>
              <Arrow
                className={`h-[auto] w-[25px]  transition-transform duration-300 ease-in-out hover:fill-main-blue ${dark ? 'fill-white' : 'fill-main-bg'} ${activeSubmenu ? '-rotate-[-90deg]' : '-rotate-30'}`}
              />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};
