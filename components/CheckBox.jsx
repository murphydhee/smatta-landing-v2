import React, { useState } from 'react';
import '@/styles/components/CheckBox.scss';

const CheckBox = ({ label, checked = false, onClick, ticked = false }) => {
  const defaultTicked = ticked ? ticked : false;
  const [isTicked, setIsTicked] = useState(defaultTicked);

  const handleChange = () => {
    if (onClick) {
      onClick();
    } else {
      setIsTicked((prev) => !prev);
    }
  };

  return (
    <div className="checkboxWrapper">
      <label className="checkboxWrapper__label">
        <input
          type="checkbox"
          checked={checked ? checked : isTicked}
          onChange={handleChange}
          className={checked || isTicked ? 'checked' : ''}
        />
        <span className="checkboxWrapper__label__text">{label}</span>
      </label>
    </div>
  );
};

export default CheckBox;
