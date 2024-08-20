import React, { useState } from 'react';
import arrowLeft from '@/assets/svgs/arrow-left.svg';
import arrowRight from '@/assets/svgs/arrow-right.svg';
import aanu from '@/assets/images/aanu.webp';
import seun from '@/assets/images/seun.webp';
import udeme from '@/assets/images/udeme.webp';
import Image from 'next/image';
import '@/styles/components/Testimonial.scss';

const testimonials = [
  {
    text: (
      <>
        <h3 className="testimonial__header__text">
          {' '}
          <span className="testimonial__header__text__span">Colonees</span> is a
          Must-Have for Global Teams.
        </h3>
        <h5 className="testimonial__sub__text">
          “Colonees AI has been a breakthrough for our organization. It
          efficiently brought together talents from different parts of the
          world, creating cohesive and high-performing teams
        </h5>
        <h5 className="testimonial__sub__text">
          If you manage a global team, this solution is a must-have.”
        </h5>
        <div className="testimonial__source__layout">
          <Image
            src={aanu}
            alt="Aanu Gopald"
            className="testimonial__source__image"
          />
          <div>
            <h4 className="testimonial__source__text">Aanu Gopald</h4>
            <p className="testimonial__source__position">CEO, Africa Agility</p>
          </div>
        </div>
      </>
    ),
  },
  {
    text: (
      <>
        <h3 className="testimonial__header__text">
          Optimising Remote Teams Made Easy with{' '}
          <span className="testimonial__header__text__span">Colonees</span>{' '}
        </h3>
        <h5 className="testimonial__sub__text">
          “Colonees AI has streamlined the process of finding the right talent
          and ensuring they work well together for us.
        </h5>
        <h5 className="testimonial__sub__text">
          Highly recommended for any organization looking to optimize their
          remote teams.”
        </h5>
        <div className="testimonial__source__layout">
          <Image
            src={seun}
            alt="Seun Babajide-Durosola"
            className="testimonial__source__image"
          />
          <div>
            <h4 className="testimonial__source__text">
              Seun Babajide-Durosola
            </h4>
            <p className="testimonial__source__position">
              Marketing Manager (Nigeria), ALx Africa
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    text: (
      <>
        <h3 className="testimonial__header__text">
          {' '}
          <span className="testimonial__header__text__span">Colonees</span> AI
          is a Game-Changer for Team Efficiency.
        </h3>
        <h5 className="testimonial__sub__text">
          We&apos;ve seen a significant improvement in team efficiency and
          collaboration, especially in our hybrid and remote setups. The
          intelligent team formation has allowed us to create well-balanced
          teams that hit the ground running.
        </h5>
        <h5 className="testimonial__sub__text">
          It’s been a game-changer for our organization.”
        </h5>
        <div className="testimonial__source__layout">
          <Image
            src={udeme}
            alt="Udeme Emmanson"
            className="testimonial__source__image"
          />
          <div>
            <h4 className="testimonial__source__text">Udeme Emmanson</h4>
            <p className="testimonial__source__position">
              Product Lead, Yourekaa
            </p>
          </div>
        </div>
      </>
    ),
  },
];

const Testimonial = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const handleNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleScrollClick = (index) => {
    setCurrentTestimonial(index);
  };

  return (
    <section>
      {/* Testimonial Header Text */}
      <div>
        <h1 className="testimonial__main__text">Teams Loves Colonees</h1>
      </div>
      <div className="testimonial__content__layout">
        {/* Left Arrow Icon */}
        <div className="testimonial__top" onClick={handlePrev}>
          <Image
            src={arrowLeft}
            alt="arrow"
            className="testimonial__top__arrow"
          />
        </div>
        <div className="testimonial__top__mid">
          {/* Testimonial Text Content */}
          <div className="testimonial__content__section">
            {testimonials[currentTestimonial].text}
          </div>

          {/* Scroll Navigator */}
          <div className="scrolling__section">
            {testimonials.map((_, index) => (
              <div
                key={index}
                className={
                  index === currentTestimonial
                    ? 'active__scroll'
                    : 'inactive__scroll'
                }
                onClick={() => handleScrollClick(index)}
              ></div>
            ))}
          </div>
        </div>
        {/* Right Arrow Icon */}
        <div onClick={handleNext}>
          <Image
            src={arrowRight}
            alt="arrow"
            className="testimonial__top__arrow"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
