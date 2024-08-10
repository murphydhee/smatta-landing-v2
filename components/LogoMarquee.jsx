import React from 'react';
import '@/styles/components/LogoMarquee.scss';
import LogoSlider from './LogoSlider';
import companyData from '@/data/companyData';

const LogoMarquee = () => {
  return (
    <div className="logoMarquee">
      <p>Brands that leveraged Colonees AI</p>
      <LogoSlider companyContents={companyData} />
    </div>
  );
};

export default LogoMarquee;
