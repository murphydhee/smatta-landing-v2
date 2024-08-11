import React from "react";
import "@/styles/components/Features.scss";
import featureImage from "@/assets/svgs/feature-image-one.svg";
import Image from "next/image";

const Features = () => {
  return (
    <section>
      <div className="features__layout">
        {/*Header*/}
        <div className="features__layout__text__section">
          <h2 className="features__main__text">Our features</h2>
          <p className="features__sub__text">
            With intuitive features like Team Formation, Team Building, Project
            <br />
            Management, and Team Chemistry, you can ensure that every project
            runs <br />
            smoothly from start to finish.
          </p>
        </div>
        {/*Features Cards*/}
        <div className="features__card__layout">
          <div className="feature__card">
            {/*Image*/}
            <div>
              <Image src={featureImage} alt="feature image" />
            </div>
            <div className="feature__card__text__section">
              {/*Text*/}
              <h3 className="feature__card__main__text">Team Formation</h3>
              <p className="feature__card__sub__text">
                Effortlessly craft winning team structures <br /> that improves
                your brand’s overall <br /> experience.
              </p>
            </div>
          </div>
          <div className="feature__card">
            {/*Image*/}
            <div>
              <Image src={featureImage} alt="feature image" />
            </div>
            <div className="feature__card__text__section">
              {/*Text*/}
              <h3 className="feature__card__main__text">Team Formation</h3>
              <p className="feature__card__sub__text">
                Effortlessly craft winning team structures <br /> that improves
                your brand’s overall <br /> experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
