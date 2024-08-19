import React from 'react';
import '@/styles/components/TalentWaitlistModal.scss';
import icon from '@/assets/svgs/waitlist.svg';
import Image from 'next/image';
import WaitlistInput from './WaitlistInput';
import CheckBox from './CheckBox';

const BusinessWaitlistModal = () => {
  return (
    <div className="wModal">
      <p className="wModal__heading">
        Join as a <span>Business</span>
      </p>
      <Image src={icon} alt="waitlist icon" className="wModal__icon" />
      <div className="wModal__box">
        <p className="wModal__box__heading">
          Please, fill out the form with your information.
        </p>
        <div className="wModal__box__cont">
          <div className="wModal__box__wrapper">
            <WaitlistInput heading="Full Name" placeholder="John Doe" />
            <WaitlistInput heading="Business Name" placeholder="Ex: Apple" />
          </div>
          <div className="wModal__box__wrapper">
            <WaitlistInput
              heading="Email Address"
              placeholder="name@company.com"
            />
            <WaitlistInput
              heading="Business Industry"
              placeholder="Ex: Fintech"
            />
          </div>
        </div>
        <div></div>
      </div>
      <div className="wModal__bottom">
        <CheckBox
          label="Yes, I would like to receive email and text messages with news from Colonees.
"
        />
        <button className="wModal__bottom__button">Join Waitlist</button>
      </div>
    </div>
  );
};

export default BusinessWaitlistModal;
