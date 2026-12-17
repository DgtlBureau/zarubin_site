'use client';

import classNames from 'classnames';
import styles from './BurgerIcon.module.css';

interface Props {
  isOpen: boolean;
  setIsOpen: () => void;
  dark?: boolean;
}

export const BurgerIcon = ({ isOpen, setIsOpen, dark = true }: Props) => {
  return (
    <button
      type='button'
      aria-label={isOpen ? 'Close the menu' : 'Open the menu'}
      aria-expanded={isOpen}
      className={styles.burgerWrapper}
      onClick={setIsOpen}
    >
      <span
        className={classNames(
          styles.burger,
          isOpen && styles.active,
          dark ? styles.burgerLight : styles.burgerDark,
        )}
      />
    </button>
  );
};
