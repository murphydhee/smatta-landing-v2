"use client";

import scroll from "@/animations/scroll";
import { split } from "@/animations/text";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import LogoMarquee from "@/components/LogoMarquee";
import React, { useEffect } from "react";
import LowerBanner from "@/components/LowerBanner";
import Features from "@/components/Features";
import Video from "@/components/Video";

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
      <Video />
      <Features />
      <LowerBanner />
      <Footer />
    </>
  );
};

export default HomePage;
