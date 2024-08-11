'use client';

import scroll from '@/animations/scroll';
import { split } from '@/animations/text';
import AboutUs from '@/components/AboutUs';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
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
      <AboutUs />
    </>
  );
};

export default HomePage;
