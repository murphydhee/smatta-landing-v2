'use client';

import React, { useState } from 'react';
import arrowLeft from '@/assets/svgs/arrow-left.svg';
import arrowiRight from '@/assets/svgs/arrow-right.svg';
import Image from 'next/image';
import '@/styles/components/CallToAction.scss';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';
import { useMediaQuery } from 'react-responsive';
import '@splidejs/react-splide/css';
import image1 from '@/assets/images/Rectangle-95.webp';
import image2 from '@/assets/images/Rectangle-96.webp';
import image3 from '@/assets/images/Rectangle-97.webp';
import image4 from '@/assets/images/man-on-suit.webp';
import Modal from './Modal';
import BusinessWaitlistModal from './BusinessWaitlistModal';
import TalentWaitlistModal from './TalentWaitlistModal';
import { useWaitlistStore } from '@/store/waitlistStore';

const images = [image1, image2, image3, image4];

const CallToAction = () => {
  const showJoinWaitlistSuccessful = useWaitlistStore(
    (state) => state.showJoinWaitlistSuccessful,
  );

  const isTablet = useMediaQuery({ query: '(max-width: 865px)' });
  const isMobile = useMediaQuery({ query: '(max-width: 500px)' });

  const [isBusiness, setIsBusiness] = useState(true);

  const handleToggle = () => {
    setIsBusiness((prevIsBusiness) => !prevIsBusiness);
  };

  let perPageValue;

  if (isMobile) {
    perPageValue = 2;
  } else if (isTablet) {
    perPageValue = 2;
  } else {
    perPageValue = 4;
  }

  return (
    <Modal>
      <div className="cta" id="cta">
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
            {isBusiness ? (
              <Modal.Open opens="businessWaitlist">
                <button className="cta__top__mid__button">Join waitlist</button>
              </Modal.Open>
            ) : (
              <Modal.Open opens="talentWaitlist">
                <button className="cta__top__mid__button">Join waitlist</button>
              </Modal.Open>
            )}
          </div>
          <Image
            onClick={handleToggle}
            src={arrowiRight}
            alt="arrow"
            className="cta__top__arrow"
          />
        </div>
        <div className="cta__bottom">
          <Splide
            extensions={{ AutoScroll }}
            options={{
              type: 'loop',
              gap: isMobile ? '0rem' : '1.5rem',
              perPage: perPageValue,
              arrows: false,
              pagination: false,
              rewind: true,
              rewindByDrag: true,
              easingFunc: (t) =>
                t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
              autoScroll: {
                pauseOnHover: false,
              },
            }}
          >
            {images.map((image, index) => {
              return (
                <SplideSlide key={index}>
                  <Image
                    src={image}
                    alt="highlights"
                    className="cta__bottom__image"
                  />
                </SplideSlide>
              );
            })}
          </Splide>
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

export default CallToAction;
