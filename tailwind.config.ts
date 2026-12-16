import type { Config } from 'tailwindcss';
import { PluginAPI } from 'tailwindcss/types/config';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx,md}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx,md}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        button: '0px 1px 1px #a6ffdd',
        anchor: '0px 4px 10px rgba(145, 145, 145, 0.25)',
      },
      animation: {
        scroll: 'scroll 10s linear infinite',
        changeAfterBgColor: 'changeAfterBgColor 0.5s ease-in-out forwards',
        sheen: 'sheen 900ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        changeAfterBgColor: {
          '0%': { backgroundColor: 'rgba(255, 255, 255, 0.3)' },
          '50%': { backgroundColor: 'white' },
          '100%': { backgroundColor: 'rgba(255, 255, 255, 0.3)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-70%)' },
          '100%': { transform: 'translateX(70%)' },
        },
      },
      backgroundImage: {
        'linear-shadow':
          'linear-gradient(175deg,rgba(1, 12, 44, 0) -3.51%,#00030c 85.29%)',
        'radial-primary':
          'radial-gradient(circle, rgba(0, 0, 0, 0), var(--primary) 80%)',
        'radial-white':
          'radial-gradient(circle, rgba(250, 250, 250, 0), var(--main-white) 80%)',
        'mobile-banner': "url('/assets/images/banner/mobile_main_banner.png')",
        'tablet-banner': "url('/assets/images/banner/tablet_main_banner.png')",
        'desktop-banner':
          "url('/assets/images/banner/desktop_main_banner.png')",
        radial: 'radial-gradient(var(--tw-gradient-stops))',
      },
      typography: ({ theme }: { theme: PluginAPI['theme'] }) => ({
        DEFAULT: {
          css: {
            h1: {
              color: theme('colors.text-dark'),
            },
            h2: {
              color: theme('colors.text-dark'),
            },
            h3: {
              color: theme('colors.text-dark'),
            },
            h4: {
              color: theme('colors.text-dark'),
            },
            h5: {
              color: theme('colors.text-dark'),
            },
            h6: {
              color: theme('colors.main-gray'),
            },
            strong: {
              color: theme('colors.text-dark'),
            },
          },
        },
      }),
      fontFamily: {
        inter: ['var(--font-inter)', 'Inter', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
        bebas: ['Bebas Neue', 'sans-serif'],
        unbound: ['Unbounded', 'Unbounded Fallback', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        // shadcn/ui CSS variable colors
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Regfo brand colors (compliance checker subproject)
        regfo: {
          primary: '#1e3a5f',
          secondary: '#3b82f6',
          accent: '#06b6d4',
          light: '#f0f9ff',
          dark: '#0f172a',
        },
        // Revanta product pages (/revanta): navy palette of the original product design
        revanta: {
          blue: '#16213E',
          ink: '#011239',
          accent: '#3B5BF6',
        },
        'main-beige': '#F7F7F7',
        'main-bg': '#00030C',
        'main-blue': '#013EDF',
        'main-blue-hover': '#1858FD',
        'dark-blue': '#000A25',
        'main-gray': 'rgba(255, 255, 255, 0.30)',
        'main-silver': 'rgba(239, 240, 246, 1)',
        'main-disabled': '#DCDDEB',
        'main-orange': '#F8AE3C',
        'main-orange-hover': '#FF884D',
        'orange-light': '#FFCC47',
        'main-red': '#D31900',
        'main-purple': '#9747FF',
        dark: '#1B2541',
        'text-gray': 'rgba(1, 12, 44, 0.40)',
        'text-dark': '#010C2C',
        'header-bg': '#010C2C',
        'pink-gr': '#f50c72',
        'indigo-gr': '#4d39d6',
        'accent-color': '#A854FD',
        'purple-light': '#750080',
        'black-bg': '#111111',
        'light-bg': '#1E293B',
        'btn-col': '#ECEFFA',
        'card-bg': '#F5F5F5',
        'card-bg-deep': '#F6F6F6',
        'second-gray': '#494949',
        'light-gray': '#AEAEAE',
        'gray-placeholder': 'A5A5A5',
        'yellow-light-rgb': 'rgba(248, 174, 60, 0.4)',
        'orange-light-rgb': 'rgba(211, 25, 0, 0.4)',
        modal: '#20202099',
        'link-gray': '#DCDCDC',
        'anchor-gray': 'rgba(0, 0, 0, 0.2)',
        'hamburger-anchor': 'rgba(201, 201, 201, 0.25)',
      },
    },
    screens: {
      mobile: '320px',
      'mobile-big': '568px',
      tablet: '768px',
      laptop: '1200px',
      'laptop-big': '1280px',
      desktop: '1440px',
      'desktop-light': '1600px',
      'desktop-big': '1800px',
      'desktop-hard': '1920px',
    },
    keyframes: {
      'slide-in': {
        '0%': { transform: 'translateY(100px)', opacity: '0' },
        '100%': { transform: 'translateY(0)', opacity: '100%' },
      },
      fade: {
        '0%': { opacity: '0' },
        '100%': { opacity: '100%' },
      },
      // Entrance keyframes for above-the-fold content. Only the start state is
      // given, so they end on the element's own styles. Pure CSS: they play
      // from first paint instead of waiting for hydration (was framer-motion).
      'enter-fade': { from: { opacity: '0' } },
      'enter-up-10': { from: { opacity: '0', transform: 'translateY(10px)' } },
      'enter-up-18': { from: { opacity: '0', transform: 'translateY(18px)' } },
      'enter-up-40': { from: { opacity: '0', transform: 'translateY(40px)' } },
      'enter-emblem': {
        from: { opacity: '0', transform: 'scale(0.94) rotate(-2deg)' },
      },
      'enter-clip-x': {
        from: { clipPath: 'inset(0 100% 0 0)' },
        to: { clipPath: 'inset(0 0% 0 0)' },
      },
      'enter-slide-x': { from: { transform: 'translateX(-12px)' } },
      // Орбита возможностей на продуктовых страницах: кольцо едет по кругу,
      // каждая карточка крутится в обратную сторону и остаётся читаемой.
      'orbit-spin': {
        from: { transform: 'rotate(0deg)' },
        to: { transform: 'rotate(360deg)' },
      },
      'orbit-spin-reverse': {
        from: { transform: 'rotate(0deg)' },
        to: { transform: 'rotate(-360deg)' },
      },
    },
    animation: {
      // theme.animation is replaced, not extended: keep `animate-none` (used by motion-reduce:)
      none: 'none',
      'slide-in': 'slide-in 1s ease-in-out',
      'fade-in': 'fade 1s ease-in-out',
      'fade-out': 'fade 1s ease-in-out reverse',
      // Revanta hub hero (RevantaHeroSplit); easing = framer [0.16, 1, 0.3, 1]
      'hero-fade': 'enter-fade 1s cubic-bezier(0.16,1,0.3,1) both',
      'hero-emblem': 'enter-emblem 1.15s cubic-bezier(0.16,1,0.3,1) both',
      'hero-wordmark-clip':
        'enter-clip-x 1.35s cubic-bezier(0.16,1,0.3,1) 0.18s both',
      'hero-wordmark-slide':
        'enter-slide-x 1.35s cubic-bezier(0.16,1,0.3,1) 0.18s both',
      'hero-rise-sm-300':
        'enter-up-10 1.1s cubic-bezier(0.16,1,0.3,1) 0.3s both',
      'hero-rise-sm-400':
        'enter-up-10 1.1s cubic-bezier(0.16,1,0.3,1) 0.4s both',
      'hero-rise-lg-500':
        'enter-up-18 1.3s cubic-bezier(0.16,1,0.3,1) 0.5s both',
      'hero-rise-lg-680':
        'enter-up-18 1.3s cubic-bezier(0.16,1,0.3,1) 0.68s both',
      // Reveal onLoad; easing = framer [0.4, 0, 0.2, 1]
      'reveal-fade': 'enter-fade 0.8s cubic-bezier(0.4,0,0.2,1) both',
      // ScrollAnimationWrapper showOnLoad; framer 'easeOut' = cubic-bezier(0, 0, 0.58, 1)
      'fade-up-onload': 'enter-up-40 0.6s cubic-bezier(0,0,0.58,1) both',
      'orbit-ring': 'orbit-spin 64s linear infinite',
      'orbit-item': 'orbit-spin-reverse 64s linear infinite',
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
export default config;
