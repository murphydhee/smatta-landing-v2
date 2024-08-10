'use client';

import scroll from '@/animations/scroll';
import { split } from '@/animations/text';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import LogoMarquee from '@/components/LogoMarquee';
import React, { useEffect } from 'react';

const HomePage = () => {
  useEffect(() => {
    scroll();
    split();
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <LogoMarquee />
        <Footer />
    </>
  );
};

export default HomePage;
