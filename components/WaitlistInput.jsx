import React from 'react';
import '@/styles/components/WaitlistInput.scss';

const WaitlistInput = ({
  heading,
  placeholder,
  type,
  id,
  disabled,
  register,
  error,
}) => {
  return (
    <div className="wInput">
      <p className="wInput__heading">{heading}</p>
      <input
        className="wInput__input"
        placeholder={placeholder}
        type={type}
        id={id}
        disabled={disabled}
        {...register(id, { required: true })}
      />
      {error && <span className="wInput__error">{error}</span>}
    </div>
  );
};

export default WaitlistInput;
