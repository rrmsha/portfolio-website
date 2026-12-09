import '@/styles/globals.css';
import { Inter } from 'next/font/google';
import Layout from '../components/Layout';

// To try a different font, swap Inter for another Google Font,
// e.g. `import { Poppins } from 'next/font/google'` (Poppins also needs `weight: ['400', '600']`).
const mainFont = Inter({ subsets: ['latin'] });

export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-main: ${mainFont.style.fontFamily};
        }
      `}</style>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
