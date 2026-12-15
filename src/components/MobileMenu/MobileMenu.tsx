import Arrow from '@/public/assets/images/icons/arrow.svg';
import { MenuItems } from '@/src/utils/enums';
import { menuListLayer } from '@/src/utils/menuListLayer';
import { MenuArticle, MenuSection } from '@/src/utils/types';
import classNames from 'classnames';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ExpertiseSubmenuArticles } from '../Expertise/ExpertiseSubMenu/ExpertiseSubmenuArticles/ExpertiseSubMenuArticles';
import { ExpertiseSubMenuList } from '../Expertise/ExpertiseSubMenu/ExpertiseSubmenuArticles/ExpertiseSubMenuList';
import { ContactWrapper } from './ContactWrapper/ContactWrapper';
import styles from './MobileMenu.module.css';

interface Props {
  isOpen: boolean;
  onClick: () => void;
  expertiseSubMenu: MenuSection[];
  insightsSubMenu: MenuSection[];
  data: MenuArticle[];
}

export const MobileMenu = ({
  isOpen,
  onClick,
  expertiseSubMenu,
  insightsSubMenu,
  data,
}: Props) => {
  const [isOpenExpertiseSubMenu, setIsOpenexpertiseSubmenu] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setIsOpenexpertiseSubmenu(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <div
      className={classNames(
        styles.menuWrapper,
        styles.dark,
        isOpen && styles.active,
      )}
    >
      <div className={`${styles.content}`}>
        <div
          className={`mb-[40px] w-full duration-300 ${isOpenExpertiseSubMenu ? 'opacity-0' : 'opacity-1'}`}
        >
          <ul className={styles.menuList}>
            {menuListLayer.map((item) => (
              <li key={item.id} className='flex flex-col'>
                <div className='w-100 flex items-center justify-between gap-[10px]'>
                  {item.children ? (
                    <div className='flex flex-col gap-[14px]'>
                      <span
                        className={`${styles.menuLink} ${styles.dark} font-inter`}
                      >
                        {item.name}
                      </span>
                      {item.children.map((child) => (
                        <Link
                          key={child.link}
                          prefetch={false}
                          href={child.link}
                          onClick={onClick}
                          className='pl-[16px] font-inter text-[18px] leading-[1.2] text-white/75'
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  ) : item.name.toLowerCase() !==
                    `${MenuItems.PLAYBOOK.toLowerCase()}` ? (
                    item.isExternal ? (
                      <a
                        href={item.link}
                        className={`${styles.menuLink} ${styles.dark} font-inter`}
                        onClick={onClick}
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        prefetch={false}
                        href={item.link}
                        className={`${styles.menuLink} ${styles.dark} font-inter`}
                        onClick={onClick}
                      >
                        {item.name}
                      </Link>
                    )
                  ) : (
                    <button
                      type='button'
                      onClick={() =>
                        setIsOpenexpertiseSubmenu(!isOpenExpertiseSubMenu)
                      }
                      className={`${styles.menuLink} ${styles.dark} font-inter`}
                    >
                      {item.name}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div
          className={`absolute flex w-full flex-col gap-[24px] overflow-auto bg-main-bg pb-[60px] duration-300 tablet:gap-[40px] ${isOpenExpertiseSubMenu ? 'left-0' : 'left-[-100%]'}`}
        >
          <div>
            <button
              type='button'
              onClick={() => setIsOpenexpertiseSubmenu(false)}
              className='flex items-center gap-[12px] font-unbound text-[18px] font-bold uppercase text-white tablet:text-[20px]'
            >
              <Arrow className='h-[26px] w-[26px] rotate-[180deg] fill-white' />
              Playbook
            </button>
            <div className='mt-[24px] flex flex-col gap-[24px]'>
              <ExpertiseSubMenuList
                data={expertiseSubMenu}
                onClick={onClick}
                category='expertise'
              />
              <ExpertiseSubMenuList
                data={insightsSubMenu}
                onClick={onClick}
                category='insights'
              />
            </div>
          </div>
          <ExpertiseSubmenuArticles data={data} onClick={onClick} />
          <div className='mt-[40px]'>
            <ContactWrapper onClick={onClick} />
          </div>
        </div>
        <div className='mt-[auto] pb-[40px]'>
          <ContactWrapper onClick={onClick} />
        </div>
      </div>
    </div>
  );
};
