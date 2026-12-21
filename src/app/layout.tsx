import type { Metadata } from 'next';
import { Montserrat, Raleway, Playfair_Display, Cormorant_Garamond, Cormorant_Infant } from 'next/font/google';
import localFont from 'next/font/local';
import './_styles/globals.scss';
import clsx from 'clsx';
import {ReactNode} from 'react';

const snellRoundhand = localFont({
  src: [
    {
      path: '../fonts/SnellRoundhand.ttf',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--fontSnellRoundhand',
});

const alistairSignature = localFont({
  src: [
    {
      path: '../fonts/AlistairSignature.ttf',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--fontSnellAlistairSignature',
});

const anastasiaScript = localFont({
  src: [
    {
      path: '../fonts/AnastasiaScript.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--fontAnastasiaScript',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--fontCormorantGaramond',
});
const cormorantInfant = Cormorant_Infant({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--fontCormorantInfant',
});
const cormorantInfant600 = Cormorant_Infant({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--fontCormorantInfant600',
});
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '800'],
  variable: '--fontFamilyMontserrat',
});
const raleway = Raleway ({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '800'],
  variable: '--fontFamilyRaleway',
});
const playfairDisplay = Playfair_Display ({
  subsets: ['latin'],
  weight: ['400', '500', '600', '800'],
  variable: '--fontFamilyPlayfairDisplay',
});

export const metadata: Metadata = {
  title: 'Le mariage d’Antoine et Vita',
  description: 'Rejoignez-nous pour célébrer notre journée spéciale !',
  metadataBase: new URL('https://antoine-vita-forevent-fr.vercel.app'),
  openGraph: {
    title: 'Le mariage d’Antoine et Vita',
    description: 'Rejoignez-nous pour célébrer notre journée spéciale !',
    url: '/',
    siteName: 'Forevent - studio d’invitations numériques',
    images: [
      {
        url: 'https://antoine-vita-forevent-fr.vercel.app/images/AntVitaL.jpg',
        width: 1200,
        height: 630,
        alt: 'Le mariage d’Antoine et Vita',
        type: 'image/jpeg',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Le mariage d’Antoine et Vita',
    description: 'Rejoignez-nous pour célébrer notre journée spéciale !',
    images: ['https://antoine-vita-forevent-fr.vercel.app/images/AntVitaL.jpg'],
  },
  icons: {
    icon: '/images/AntoineIcon.webp',
  },
  other: {
    google: 'notranslate',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
      <html lang="fr">
      <body className={clsx(montserrat.variable, cormorantInfant.variable, cormorantInfant600.variable, cormorantGaramond.variable, alistairSignature.variable, anastasiaScript.variable, raleway.variable, playfairDisplay.variable, snellRoundhand.variable)}>
      {children}
      </body>
      </html>
  );
}
