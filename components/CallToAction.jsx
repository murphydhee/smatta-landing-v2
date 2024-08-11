'use client';

import React, { useState } from 'react';
import arrowLeft from '@/assets/svgs/arrow-left.svg';
import arrowiRight from '@/assets/svgs/arrow-right.svg';
import Image from 'next/image';
import '@/styles/components/CallToAction.scss';

const CallToAction = () => {
  const [isBusiness, setIsBusiness] = useState(true);

  const handleToggle = () => {
    setIsBusiness((prevIsBusiness) => !prevIsBusiness);
  };

  return (
    <div className="cta">
      <div className="cta__top">
        <Image
          onClick={handleToggle}
          src={arrowLeft}
          alt="arrow"
          className="cta__top__arrow"
        />
        <div className="cta__top__mid">
          <p className="cta__top__mid__heading">
            {isBusiness ? 'Join as a Business' : 'Join as a Talent'}
          </p>
          <p className="cta__top__mid__text">
            {isBusiness
              ? 'Build and manage winning teams, scale your organization faster with Colonees AI solutions and pool of global talents.'
              : 'Join our pool of global talents and find the perfect opportunities to showcase your skills and grow your career.'}
          </p>
          <button className="cta__top__mid__button">Join waitlist</button>
        </div>
        <Image
          onClick={handleToggle}
          src={arrowiRight}
          alt="arrow"
          className="cta__top__arrow"
        />
      </div>
    </div>
  );
};

export default CallToAction;
