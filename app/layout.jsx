import { Outfit } from 'next/font/google';
import '@/styles/main.scss';
import 'splitting/dist/splitting.css';
import 'splitting/dist/splitting-cells.css';
import { Theme } from '@radix-ui/themes';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  adjustFontFallback: false,
});

export const metadata = {
  title: 'Colonees AI',
  description: 'Colonees is an AI for building and managing winning teams.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} font-sans`}>
      <body>
        <Theme>
          <main>{children}</main>
        </Theme>
      </body>
    </html>
  );
}
