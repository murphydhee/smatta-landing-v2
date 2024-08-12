import React from "react";
import arrowRight from "@/assets/svgs/arrow-right-small.svg";
import "@/styles/components/LowerBanner.scss";
import Image from "next/image";

const LowerBanner = () => {
  return (
    <div className="lower__banner__layout">
      <h3 className="lower__banner__layout__main__text">
        Ready to get connected with either Business or <br /> Talents on
        Colonees AI with ease?
      </h3>
      <h3 className="lower__banner__layout__sub__text">
        Our AI will enable organisations of all sizes to build and manage highly
        efficients teams. Start with a 14 <br /> days trial today, no credit
        card required.
      </h3>
      <button className="lower__banner__button">
        <p className="button__text">Join Our Waitlist</p>
        <Image
          className="lower__banner__button__arrow"
          src={arrowRight}
          alt="arrow right"
        />
      </button>
    </div>
  );
};

export default LowerBanner;
