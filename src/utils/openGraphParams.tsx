import fs from 'fs';
import path from 'path';
import { SITE_NAME } from './alias';
import { getPublicImageSize } from './publicImageSize';
import { DEFAULT_SHARE_IMAGE } from './shareImages';

export { DEFAULT_SHARE_IMAGE, SHARE_IMAGES } from './shareImages';
export type { ShareImage } from './shareImages';

// Server-only: reads image sizes from /public at build time.

/** An image object for Open Graph and the Twitter card. */
export interface OgImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

/**
 * Open Graph image with alt, and width/height only when the file is local and
 * its real size is known. Next.js copies these images to the Twitter card.
 */
export const openGraphImage = (
  imagePath?: string,
  alt?: string,
): { images: OgImage[] } => {
  const url = imagePath || DEFAULT_SHARE_IMAGE.url;
  const size = getPublicImageSize(url);
  const image: OgImage = {
    url,
    // A custom image without its own alt gets the brand, not the default
    // image's description
    alt: alt || (imagePath ? SITE_NAME : DEFAULT_SHARE_IMAGE.alt),
    ...(size && { width: size.width, height: size.height }),
  };
  return { images: [image] };
};

/** Share images are shown at 1.91:1; 1.5 to 2.1 crops acceptably. */
const MIN_SHARE_WIDTH = 1200;
const MIN_SHARE_ASPECT = 1.5;
const MAX_SHARE_ASPECT = 2.1;
const MAX_SHARE_BYTES = 200 * 1024;
const SHARE_FORMATS = /\.(jpe?g|png|webp)$/i;

/**
 * True when a local image works as a share image: a common format, at least
 * 1200px wide, close to 1.91:1 and small enough to load in a link preview.
 */
export const isShareableImage = (src: string | undefined): boolean => {
  if (!src || !SHARE_FORMATS.test(src)) return false;
  const size = getPublicImageSize(src);
  if (!size || size.width < MIN_SHARE_WIDTH) return false;
  const aspect = size.width / size.height;
  if (aspect < MIN_SHARE_ASPECT || aspect > MAX_SHARE_ASPECT) return false;
  try {
    const file = path.join(process.cwd(), 'public', decodeURI(src));
    return fs.statSync(file).size <= MAX_SHARE_BYTES;
  } catch {
    return false;
  }
};
