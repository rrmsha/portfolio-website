// pages/index.js

import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Research from '@/components/Research';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';

import Head from 'next/head';

const Home = () => {
  return (
    <>
      <Head>
        <title>Ramsha Anwar</title>
        <meta name="description" content="Ramsha's Portfolio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <Hero />
        <Research />
        <Experience />
        <Achievements />
        <Skills />
        <Contact />
      </div>
    </>
  );
};

export default Home;