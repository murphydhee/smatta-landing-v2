'use client';

import React, { useRef } from 'react';
import '@/styles/components/Hero.scss';
import play from '@/assets/svgs/play.svg';
import Image from 'next/image';
import heroImage from '@/assets/images/heroImage.webp';
import { gsap } from '@/lib/gsap';
import useIsomorphicLayoutEffect from '@/hooks/useIsomorphicLayoutEffect';

const Hero = () => {
  const containerRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const tl = gsap.timeline();
    const init = () => {
      tl.from(containerRef.current, { ease: 'linear', autoAlpha: 0 }).to(
        containerRef.current,
        {
          ease: 'linear',
          autoAlpha: 1,
        },
      );
    };

    init();
  }, []);

  return (
    <div className="hero" ref={containerRef}>
      <div className="hero__top">
        <p className="hero__top__heading" data-animation="p">
          AI for building and managing winning teams
        </p>
        <p data-animation="p" className="hero__top__text">
          Collaborate with us as we build the most intelligent system out of
          Africa that will redefine the hiring and global work process.{' '}
        </p>
        <div className="hero__top__buttonWrapper">
          <button className="hero__top__buttonWrapper__buttonLeft">
            <p className="hero__top__buttonWrapper__buttonLeft__text">
              Watch Demo
            </p>
            <Image
              className="hero__top__buttonWrapper__buttonLeft__icon"
              src={play}
              alt="play icon"
            />
          </button>
          <button className="hero__top__buttonWrapper__buttonRight">
            Learn More
          </button>
        </div>
      </div>
      <Image className="hero__image" src={heroImage} alt="hero frame" />
    </div>
  );
};

export default Hero;
