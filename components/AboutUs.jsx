import React from 'react';
import '@/styles/components/AboutUs.scss';
import Image from 'next/image';
import groupImage from '@/assets/images/Group.webp';
import arrowDown from '@/assets/svgs/arrow-down.svg';

const AboutUs = () => {
  return (
    <div className="aboutUs">
      <div className="aboutUs__top">
        <p className="aboutUs__top__heading" data-animation="h">
          Who can use Colonees AI?
        </p>
        <div className="aboutUs__top__textBox">
          <p className="aboutUs__top__textBox__text" data-animation="blurIn">
            Colonees is an AI for building and managing winning teams. Period!
          </p>
          <p className="aboutUs__top__textBox__text" data-animation="blurIn">
            Our AI will enable organisations of all sizes to build highly
            efficient teams, leveraging our proprietary intelligent team
            formation and team bonding system.
          </p>
          <p className="aboutUs__top__textBox__text" data-animation="blurIn">
            It’s the perfect solution for talents and professionals seeking to
            work in hybrid or remote environments with global companies.
          </p>
        </div>
      </div>

      <div className="aboutUs__bottom">
        <Image
          className="aboutUs__bottom__image"
          src={groupImage}
          alt="group image"
        />
      </div>
      <div className="aboutUs__buttonWrapper">
        <button className="aboutUs__buttonWrapper__button">
          <p className="aboutUs__buttonWrapper__button__text">Join Waitlist</p>
          <Image
            className="aboutUs__buttonWrapper__button__arrow"
            src={arrowDown}
            alt="arrow down"
          />
        </button>
      </div>
    </div>
  );
};

export default AboutUs;
