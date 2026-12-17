'use client';

import { BurgerIcon } from '@/src/ui-kit/BurgerIcon/BurgerIcon';
import { Logo } from '@/src/ui-kit/LogoIcon/Logo';
import { menuListLayer } from '@/src/utils/menuListLayer';
import { HeaderMenuData } from '@/src/utils/types';
import { useAfterLoadIdle } from '@/src/utils/useAfterLoadIdle';
import useMediaQuery from '@/src/utils/useMediaQuery';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  MainList,
  SERVICES_BUTTON_ID,
  SERVICES_PANEL_ID,
} from '../NavList/MainList';
import { PhoneLink } from '../Services/PhoneLink';
import { ServicesSubMenu } from '../Services/ServicesSubMenu';
import { Container } from '../shared/Container/Container';

enum Hide {
  BONUSES = '/bonuses',
}

const loadRevantaMenu = () =>
  import('../Revanta/RevantaSubMenu/RevantaSubMenu');
const loadExpertiseMenu = () =>
  import('../Expertise/ExpertiseSubMenu/ExpertiseSubMenu');

const DynamicRevantaMenu = dynamic(() =>
  loadRevantaMenu().then((mod) => mod.RevantaSubMenu),
);

const loadMobileMenu = () => import('../MobileMenu/MobileMenu');

const DynamicMobileMenu = dynamic(() =>
  loadMobileMenu().then((mod) => mod.MobileMenu),
);

export type SubmenuKind = 'expertise' | 'revanta' | 'services';

const DynamicExpertiseMenu = dynamic(() =>
  loadExpertiseMenu().then((mod) => mod.ExpertiseSubMenu),
);

/**
 * Downloads the menu JS once the page is idle so the first hover or tap
 * renders without waiting for the chunk. Only code is fetched; the menu (and its
 * images) is not mounted until the visitor reaches for it.
 */
const warmMenuChunks = (isMobile: boolean) => {
  if (isMobile) {
    void loadMobileMenu();
    return;
  }
  void loadExpertiseMenu();
  void loadRevantaMenu();
};

type Props = Partial<HeaderMenuData>;

export const Header = ({
  expertiseSubmenu = [],
  insightsSubmenu = [],
  latestArticles = [],
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(false);
  const [submenuKind, setSubmenuKind] = useState<SubmenuKind>('expertise');
  // The mega menu stays unmounted (no DOM, no image requests) until the first
  // hover or keyboard focus in the header; after that it stays mounted so the
  // open/close transition works exactly as before.
  const [megaMenuMounted, setMegaMenuMounted] = useState(false);
  // Same for the mobile menu: mounted on the first tap, then kept
  const [mobileMenuMounted, setMobileMenuMounted] = useState(false);
  const pathname = usePathname();

  const isBonusePage = pathname === Hide.BONUSES;
  const showPhone = pathname === '/' || pathname.startsWith('/managed-it');

  const handleChangeActiveMenu = (isActive: boolean, kind?: SubmenuKind) => {
    if (kind) setSubmenuKind(kind);
    if (isActive) setMegaMenuMounted(true);
    setActiveSubmenu(isActive);
  };

  const servicesOpen = activeSubmenu && submenuKind === 'services';
  const servicesPanelRef = useRef<HTMLDivElement>(null);
  // Set when Services was opened from the keyboard: focus then moves into the
  // panel, which follows the rest of the header in DOM order.
  const focusServicesPanel = useRef(false);

  const handleServicesToggle = (open: boolean, byKeyboard: boolean) => {
    focusServicesPanel.current = open && byKeyboard;
    handleChangeActiveMenu(open, 'services');
  };

  useEffect(() => {
    if (!servicesOpen || !focusServicesPanel.current) return;
    focusServicesPanel.current = false;
    servicesPanelRef.current?.querySelector('a')?.focus();
  }, [servicesOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Escape' || !activeSubmenu) return;
    handleChangeActiveMenu(false);
    if (servicesOpen) document.getElementById(SERVICES_BUTTON_ID)?.focus();
  };

  // Keyboard focus that leaves the header closes the open panel
  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    handleChangeActiveMenu(false);
  };

  const isMobile = useMediaQuery('<laptop-big');
  useAfterLoadIdle(() => warmMenuChunks(isMobile));

  // Header is transparent over the home hero, solid once scrolled or a menu is open
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const transparent =
    pathname === '/' && !scrolled && !activeSubmenu && !isOpen;

  const handleOpen = () => {
    setMobileMenuMounted(true);
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (isMobile) return;
    setIsOpen(false);
  }, [isMobile]);

  return (
    <>
      <header
        onMouseLeave={() => handleChangeActiveMenu(false)}
        onFocus={() => setMegaMenuMounted(true)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`${isBonusePage ? 'absolute' : 'sticky'} top-0 z-50 mx-auto h-[100px] w-full border-b transition-colors duration-300 ${
          isBonusePage || transparent
            ? 'border-transparent bg-transparent'
            : 'border-white/10 bg-main-bg/95 backdrop-blur-md'
        }`}
      >
        <Container className='relative z-50 flex h-full items-center overflow-hidden'>
          <Logo />
          {!isBonusePage && (
            <>
              <nav className='mx-[auto] w-fit'>
                <MainList
                  list={menuListLayer}
                  activeSubmenu={activeSubmenu}
                  onMenuItemHover={handleChangeActiveMenu}
                  servicesOpen={servicesOpen}
                  onServicesToggle={handleServicesToggle}
                />
              </nav>
              {/* Local IT buyers call first: 8 of 9 managed IT providers in
                Orange County keep the phone in the header. Shown on the
                home page and the managed IT pages. */}
              {showPhone && (
                <PhoneLink
                  place='header'
                  className='mr-[14px] font-inter text-[14px] font-semibold text-white underline-offset-4 hover:underline laptop-big:mr-0 desktop:text-[16px]'
                />
              )}
              {isMobile && (
                <BurgerIcon isOpen={isOpen} setIsOpen={handleOpen} />
              )}
            </>
          )}
        </Container>

        {!isBonusePage && (
          <div
            onMouseEnter={() => handleChangeActiveMenu(true)}
            className={`scrollbar-thin fixed left-0 right-0 top-[100px] z-40 flex max-h-[600px] justify-center overflow-y-auto border-b border-white/10 bg-main-bg px-[20px] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)] transition-all duration-300 ease-in-out ${
              activeSubmenu
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-4 opacity-0'
            } ${isMobile ? 'hidden' : 'visible'}`}
          >
            {/* Always in the HTML, so crawlers and visitors without JS get the
              links; hidden from sight and from the tab order while closed. */}
            <div
              id={SERVICES_PANEL_ID}
              ref={servicesPanelRef}
              className={
                submenuKind === 'services'
                  ? // The delay applies to closing only: on opening the links must
                    // be focusable at once
                    servicesOpen
                    ? 'visible'
                    : 'invisible transition-[visibility] duration-300'
                  : 'hidden'
              }
            >
              <ServicesSubMenu onClick={() => handleChangeActiveMenu(false)} />
            </div>
            {megaMenuMounted &&
              submenuKind !== 'services' &&
              (submenuKind === 'revanta' ? (
                <DynamicRevantaMenu
                  onClick={() => handleChangeActiveMenu(false)}
                />
              ) : (
                <DynamicExpertiseMenu
                  onClick={() => handleChangeActiveMenu(false)}
                  expertiseSubMenu={expertiseSubmenu}
                  insightsSubMenu={insightsSubmenu}
                  latestArticles={latestArticles}
                />
              ))}
          </div>
        )}
      </header>
      {/* Outside the header: its backdrop blur would make the fixed menu take
          the size of the header instead of the screen */}
      {isMobile && !isBonusePage && mobileMenuMounted && (
        <DynamicMobileMenu
          isOpen={isOpen}
          onClick={() => setIsOpen(false)}
          expertiseSubMenu={expertiseSubmenu}
          insightsSubMenu={insightsSubmenu}
          data={latestArticles}
        />
      )}
    </>
  );
};
