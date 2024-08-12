import React from 'react';
import '@/styles/components/Faq.scss';
import rRectangle from '@/assets/svgs/rotated-rectangle.svg';
import faqBottom from '@/assets/svgs/faq-bottom.svg';
import ellipse from '@/assets/svgs/ellipse.svg';
import Image from 'next/image';
import Accordion from './Accordion';

const Faq = () => {
  return (
    <div className="faq">
      <div className="faq__box">
        <Image src={rRectangle} className="faq__box__rRect" alt="rectangle" />
        <Image
          src={faqBottom}
          className="faq__box__bottomIcon"
          alt="bottom icon"
        />
        <Image src={ellipse} className="faq__box__ellipse" alt="ellipse icon" />
        <Image
          src={ellipse}
          className="faq__box__ellipseBottom"
          alt="ellipse icon"
        />
        <p className="faq__box__heading">FAQs</p>
        <p className="faq__box__text">Questions you might have</p>
        <div className="faq__accordion">
          <Accordion />
        </div>
      </div>
    </div>
  );
};

export default Faq;
