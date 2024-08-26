import React, { useState } from 'react';
import '@/styles/components/Header.scss';
import logo from '@/assets/svgs/logo.svg';
import Image from 'next/image';
import arrowDown from '@/assets/svgs/arrow-down.svg';
import { RxHamburgerMenu } from 'react-icons/rx';
import { IoCloseOutline } from 'react-icons/io5';
import { Popover } from '@radix-ui/themes';
import Modal from './Modal';
import BusinessWaitlistModal from './BusinessWaitlistModal';
import TalentWaitlistModal from './TalentWaitlistModal';
import { useWaitlistStore } from '@/store/waitlistStore';
import { Link as SLink } from 'react-scroll';
import Link from 'next/link';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const showJoinWaitlistSuccessful = useWaitlistStore(
    (state) => state.showJoinWaitlistSuccessful,
  );

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <Modal>
      <div className="header__placeholder" />
      <div className="header">
        <Link href="/">
          <Image src={logo} alt="colonees logo" className="header__logo" />
        </Link>
        <div className="header__mid">
          <SLink to="about" smooth={true}>
            <p className="header__mid__text">Why Colonees</p>
          </SLink>
          <SLink to="cta" smooth={true}>
            <p className="header__mid__text">Business</p>
          </SLink>
          <SLink to="cta" smooth={true}>
            <p className="header__mid__text">Talent</p>
          </SLink>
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
              <Modal.Open opens="businessWaitlist">
                <div className="header__popover__inner">
                  <p className="header__popover__inner__text header__popover__inner__text--first">
                    Join as a business
                  </p>
                </div>
              </Modal.Open>
              <Modal.Open opens="talentWaitlist">
                <div className="header__popover__inner">
                  <p className="header__popover__inner__text">
                    Join as a talent
                  </p>
                </div>
              </Modal.Open>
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

        <Popover.Root>
          <Popover.Trigger>
            <button className="mobile-menu__button">
              <p className="mobile-menu__button__text">Join Waitlist</p>
              <Image
                className="mobile-menu__button__arrow"
                src={arrowDown}
                alt="arrow down"
              />
            </button>
          </Popover.Trigger>
          <Popover.Content>
            <div className="header__popover">
              <Modal.Open opens="businessWaitlist">
                <div className="header__popover__inner">
                  <p className="header__popover__inner__text header__popover__inner__text--first">
                    Join as a business
                  </p>
                </div>
              </Modal.Open>
              <Modal.Open opens="talentWaitlist">
                <div className="header__popover__inner">
                  <p className="header__popover__inner__text">
                    Join as a talent
                  </p>
                </div>
              </Modal.Open>
            </div>
          </Popover.Content>
        </Popover.Root>
      </div>
      <Modal.Window
        name="businessWaitlist"
        waitlist={showJoinWaitlistSuccessful}
      >
        <BusinessWaitlistModal />
      </Modal.Window>
      <Modal.Window name="talentWaitlist" waitlist={showJoinWaitlistSuccessful}>
        <TalentWaitlistModal />
      </Modal.Window>
    </Modal>
  );
};

export default Header;
