import React from 'react';
import arrowRight from '@/assets/svgs/arrow-right-small.svg';
import '@/styles/components/LowerBanner.scss';
import Image from 'next/image';

const LowerBanner = () => {
  return (
    <div className="lower__banner__layout">
      <h3 className="lower__banner__layout__main__text">
        Ready to get started as a business or talent on Colonees?
      </h3>
      <h3 className="lower__banner__layout__sub__text">
        Colonees AI equips organizations of all sizes to build and manage highly
        efficient teams. <br /> Click below to get started.
      </h3>
      <button className="lower__banner__button">
        <p className="button__text">Join Our Waitlist</p>
        <Image
          className="lower__banner__button__arrow"
          src={arrowRight}
          alt="arrow right"
        />
      </button>
    </div>
  );
};

export default LowerBanner;
