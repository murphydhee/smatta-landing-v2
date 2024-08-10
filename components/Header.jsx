import React from 'react';
import '@/styles/components/Header.scss';
import logo from '@/assets/svgs/logo.svg';
import Image from 'next/image';
import arrowDown from '@/assets/svgs/arrow-down.svg';

const Header = () => {
  return (
    <>
      <div className="header__placeholder" />
      <div className="header">
        <Image src={logo} alt="colonees logo" className="header__logo" />
        <div className="header__mid">
          <p className="header__mid__text">Why Colonees</p>
          <p className="header__mid__text">Business</p>
          <p className="header__mid__text">Talent</p>
        </div>
        <button className="header__button">
          <p className="header__button__text">Join Waitlist</p>
          <Image
            className="header__button__arrow"
            src={arrowDown}
            alt="arrow down"
          />
        </button>
      </div>
    </>
  );
};

export default Header;
