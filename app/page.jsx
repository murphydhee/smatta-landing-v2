"use client";

import scroll from '@/animations/scroll';
import { split } from '@/animations/text';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Video from '@/components/Video';
import Features from '@/components/Features';
import LowerBanner from '@/components/LowerBanner';
import Footer from '@/components/Footer';
import AboutUs from '@/components/AboutUs';
import CollaborationTools from '@/components/CollaborationTools';
import CallToAction from '@/components/CallToAction';
import LogoMarquee from '@/components/LogoMarquee';
import React, { useEffect } from 'react';
import Faq from '@/components/Faq';
import Testimonial from '@/components/Testimonial';

const HomePage = () => {
  useEffect(() => {
    scroll();
    // split();
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <LogoMarquee />
      <AboutUs />
      <Video />
      <Features />
      <CollaborationTools />
      <CallToAction />
      <Testimonial />
      <Faq />
      <LowerBanner />
      <Footer />
    </>
  );
};

export default HomePage;
