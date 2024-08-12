import React, { useRef, useState } from 'react';
import { RiArrowDropDownLine } from 'react-icons/ri';
import '@/styles/components/Accordion.scss';
import arrowDown from '@/assets/svgs/arrow-down-faq.svg';
import Image from 'next/image';

const AccordionItem = ({ title, content, isOpen, onToggle }) => {
  return (
    <div className="accordion-item" onClick={onToggle}>
      <div className="accordion-header">
        <p>{title}</p>
        <span className={`arrow ${isOpen ? 'open' : ''}`}>
          <Image src={arrowDown} alt="accordion arrow" />
        </span>
      </div>
      {isOpen && (
        <div className="accordion-content">
          <p>{content}</p>
        </div>
      )}
    </div>
  );
};

export default AccordionItem;
