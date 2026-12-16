// Share images and their alt texts. No Node imports here: client code and
// schema helpers use these paths too.

export interface ShareImage {
  url: string;
  alt: string;
}

/** Branded 1200x630 share images (public/assets/images/share). */
export const SHARE_IMAGES = {
  general: {
    url: '/assets/images/share/brightbyte-general.jpg',
    alt: 'The BrightByte: IT support and custom software for businesses in Irvine and Orange County, CA',
  },
  managedIt: {
    url: '/assets/images/share/brightbyte-managed-it.jpg',
    alt: 'The BrightByte: managed IT services and IT support for Orange County businesses',
  },
  customSoftware: {
    url: '/assets/images/share/brightbyte-custom-software.jpg',
    alt: 'The BrightByte: custom software development in Irvine, CA',
  },
} as const satisfies Record<string, ShareImage>;

export const DEFAULT_SHARE_IMAGE: ShareImage = SHARE_IMAGES.general;
