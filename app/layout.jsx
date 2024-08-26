import { Outfit } from 'next/font/google';
import '@/styles/main.scss';
import 'splitting/dist/splitting.css';
import 'splitting/dist/splitting-cells.css';
import { Theme } from '@radix-ui/themes';
import { Toaster } from 'react-hot-toast';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import ReactQueryProvider from '@/utils/ReactQueryProvider';
import Head from 'next/head';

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
      <Head>
        <link rel="icon" href="/public/colonees_logo.svg" />
      </Head>
      <body>
        <ReactQueryProvider>
          <ReactQueryDevtools initialIsOpen={false} />
          <Theme>
            <main>
              {' '}
              <Toaster
                position="top-center"
                gutter={12}
                containerStyle={{ margin: '0.5rem' }}
                toastOptions={{
                  success: {
                    duration: 3000,
                  },
                  error: {
                    duration: 4000,
                  },
                  style: {
                    fontSize: '1rem',
                    maxWidth: '31.25rem',
                    padding: '1rem 1.5rem',
                    backgroundColor: '#ffffff',
                    color: '#000000',
                    animation: 'fade-in 0.5s',
                    borderRadius: '0.4rem',
                  },
                }}
              />
              {children}
            </main>
          </Theme>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
