import React from "react";
import "@/styles/components/Footer.scss";
import logo from "@/assets/svgs/logo-white.svg";
import arrow from "@/assets/svgs/right-arrow-icon.svg";
import Image from "next/image";

const Footer = () => {
  return (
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
            <p className="footer__sub__text">Home</p>
            <p className="footer__sub__text">Privacy Policy</p>
          </div>
          <div className="footer__quick__links">
            <p className="footer__sub__text">About</p>
            <p className="footer__sub__text">Terms of Service</p>
          </div>
        </div>
      </div>
      {/*Third Column*/}
      <div className="column__three">
        <div>
          <h4 className="footer__header__text">Subscribe</h4>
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
  );
};

export default Footer;
