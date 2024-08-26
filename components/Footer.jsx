import React from 'react';
import '@/styles/components/Footer.scss';
import logo from '@/assets/svgs/logo-white.svg';
import arrow from '@/assets/svgs/right-arrow-icon.svg';
import Linkedin from '@/assets/svgs/Linkedin.svg';
import Image from 'next/image';
import Twitter from '@/assets/svgs/Twitter.svg';
import Facebook from '@/assets/svgs/facebook.svg';
import Instagram from '@/assets/svgs/Instagram.svg';
import { Link as SLink } from 'react-scroll';

const Footer = () => {
  return (
    <div className="footer__layout">
      <div className="footer__container">
        {/*First Column*/}
        <div className="column__one">
          <div className="footer__logo">
            <Image src={logo} alt="colonees logo" />
          </div>
          <div>
            <p>+234-806-471-3542</p>
          </div>
          <div>
            <p>info@colonees.com</p>
          </div>
        </div>
        {/*Second Column*/}
        <div className="column__two">
          <div>
            <h4 className="footer__header__text">Quick Links</h4>
          </div>
          <div className="quick__links__section">
            <div className="footer__quick__links">
              <SLink to="hero" smooth={true}>
                <div>
                  <a className="footer__sub__text">Home</a>
                </div>
              </SLink>
              <SLink to="about" smooth={true}>
                <div href="/privacy-policy">
                  <a className="footer__sub__text">About</a>
                </div>
              </SLink>
            </div>
            <div className="footer__quick__links">
              <div href="/about">
                <a className="footer__sub__text">Privacy Policy</a>
              </div>
              <div href="/terms-of-service">
                <a className="footer__sub__text">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
        {/*Third Column*/}
        <div className="column__three">
          <div>
            <h4 className="footer__header__text">Subscribe to newsletter</h4>
          </div>
          <div className="quick__links__section">
            <div className="subscribe__layout">
              <input
                className="subscribe__text"
                placeholder="Get product updates"
              />
              <button className="subscribe__button">
                <Image src={arrow} alt="colonees Icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div>
        {/*Footer Lower section*/}
        <div className="footer__lower__section">
          {/*Social media Icon section*/}
          <div className="social__layout">
            <a
              className="subscribe__layout__icon"
              href="https://www.linkedin.com/company/colonees/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src={Linkedin} alt="Linkedin logo" />
            </a>
            <a
              className="subscribe__layout__icon"
              href="https://www.facebook.com/company/colonees/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src={Facebook} alt="Facebook logo" />
            </a>
            <a
              className="subscribe__layout__icon"
              href="https://twitter.com/colonees"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src={Twitter} alt="Twitter logo" />
            </a>
            <a
              className="subscribe__layout__icon"
              href="https://www.instagram.com/coloneesbykeusk?igsh=OXBleHE5OWI1N2Zz"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src={Instagram} alt="Instagram logo" />
            </a>
          </div>
          {/*Copyright */}
          <div>
            <p className="footer__lower__text">
              Copyright ©Colonees 2024- All rights reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
