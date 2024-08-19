import React from 'react';
import '@/styles/components/WaitlistInput.scss';

const WaitlistInput = ({ heading, placeholder }) => {
  return (
    <div className="wInput">
      <p className="wInput__heading">{heading}</p>
      <input className="wInput__input" placeholder={placeholder} />
    </div>
  );
};

export default WaitlistInput;
