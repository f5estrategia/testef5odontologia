import { Poppins } from 'next/font/google';
import localFont from 'next/font/local';

/**
 * Texto: Poppins — humanizada, redonda, calorosa.
 */
export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-text',
  display: 'swap',
});

/**
 * Display: Ibrand (fonte custom da marca).
 * Arquivo em public/fonts/ibrand.otf.
 */
export const display = localFont({
  src: '../public/fonts/ibrand.otf',
  variable: '--font-display',
  display: 'swap',
  weight: '400',
  style: 'normal',
});
