'use client';
import React from 'react';
import '@/styles/components/AboutUs.scss';
import Image from 'next/image';
import groupImage from '@/assets/images/Group.webp';
import arrowDown from '@/assets/svgs/arrow-down.svg';
import { Popover } from '@radix-ui/themes';
import Modal from './Modal';
import '@/styles/components/Header.scss';
import BusinessWaitlistModal from './BusinessWaitlistModal';
import TalentWaitlistModal from './TalentWaitlistModal';
import { useWaitlistStore } from '@/store/waitlistStore';

const AboutUs = () => {
  const showJoinWaitlistSuccessful = useWaitlistStore(
    (state) => state.showJoinWaitlistSuccessful,
  );

  return (
    <Modal>
      <div className="aboutUs" id="about">
        <div className="aboutUs__top">
          <p className="aboutUs__top__heading">Who can use Colonees AI?</p>
          <div className="aboutUs__top__textBox">
            <p className="aboutUs__top__textBox__text">
              Colonees is an AI for building and managing winning teams. Period!
            </p>
            <p className="aboutUs__top__textBox__text">
              Our AI will enable organisations of all sizes to build highly
              efficient teams, leveraging our proprietary intelligent team
              formation and team bonding system.
            </p>
            <p className="aboutUs__top__textBox__text">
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
          <Popover.Root>
            <Popover.Trigger>
              <button className="aboutUs__buttonWrapper__button">
                <p className="aboutUs__buttonWrapper__button__text">
                  Join Waitlist
                </p>
                <Image
                  className="aboutUs__buttonWrapper__button__arrow"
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

export default AboutUs;
