import React, { useState } from 'react';
import '@/styles/components/Header.scss';
import logo from '@/assets/svgs/logo.svg';
import Image from 'next/image';
import arrowDown from '@/assets/svgs/arrow-down.svg';
import { RxHamburgerMenu } from 'react-icons/rx';
import { IoCloseOutline } from 'react-icons/io5';
import { Popover } from '@radix-ui/themes';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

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
        <Popover.Root>
          <Popover.Trigger>
            <button className="header__button">
              <p className="header__button__text">Join Waitlist</p>
              <Image
                className="header__button__arrow"
                src={arrowDown}
                alt="arrow down"
              />
            </button>
          </Popover.Trigger>
          <Popover.Content>
            <div className="header__popover">
              <div className="header__popover__inner">
                <p className="header__popover__inner__text header__popover__inner__text--first">
                  Join as a business
                </p>
              </div>
              <div className="header__popover__inner">
                <p className="header__popover__inner__text">Join as a talent</p>
              </div>
            </div>
          </Popover.Content>
        </Popover.Root>
        <div className="header__menu-icon" onClick={toggleMenu}>
          {isMenuOpen ? (
            <IoCloseOutline className="header__menu-icon__svg header__menu-icon__svg--lg" />
          ) : (
            <RxHamburgerMenu className="header__menu-icon__svg" />
          )}
        </div>
      </div>
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <p className="mobile-menu__text">Why Colonees</p>
        <p className="mobile-menu__text">Business</p>
        <p className="mobile-menu__text">Talent</p>

        <button className="mobile-menu__button">
          <p className="mobile-menu__button__text">Join Waitlist</p>
          <Image
            className="mobile-menu__button__arrow"
            src={arrowDown}
            alt="arrow down"
          />
        </button>
      </div>
    </>
  );
};

export default Header;
