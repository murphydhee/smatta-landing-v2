import React from 'react';
import arrowRight from '@/assets/svgs/arrow-right-small.svg';
import '@/styles/components/LowerBanner.scss';
import Image from 'next/image';
import { Popover } from '@radix-ui/themes';
import Modal from './Modal';
import { useWaitlistStore } from '@/store/waitlistStore';
import BusinessWaitlistModal from './BusinessWaitlistModal';
import TalentWaitlistModal from './TalentWaitlistModal';

const LowerBanner = () => {
  const showJoinWaitlistSuccessful = useWaitlistStore(
    (state) => state.showJoinWaitlistSuccessful,
  );
  return (
    <Modal>
      <div className="lower__banner__layout">
        <h3 className="lower__banner__layout__main__text">
          Ready to get started as a business or talent on Colonees?
        </h3>
        <h3 className="lower__banner__layout__sub__text">
          Colonees AI equips organizations of all sizes to build and manage
          highly efficient teams. <br /> Click below to get started.
        </h3>
        <Popover.Root>
          <Popover.Trigger>
            <button className="lower__banner__button">
              <p className="button__text">Join Our Waitlist</p>
              <Image
                className="lower__banner__button__arrow"
                src={arrowRight}
                alt="arrow right"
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

export default LowerBanner;
