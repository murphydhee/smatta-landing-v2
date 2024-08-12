import React from 'react';
import '@/styles/components/CollaborationTools.scss';
import Image from 'next/image';
import collab from '@/assets/images/collab.webp';
import rectangle from '@/assets/svgs/rectangle.svg';
import collabFirst from '@/assets/svgs/collabFirst.svg';
import collabSecond from '@/assets/svgs/collabSecond.svg';
import collabThird from '@/assets/svgs/collabThird.svg';
import collabLast from '@/assets/svgs/collabLast.svg';

const CollaborationTools = () => {
  return (
    <div className="cTools">
      <div className="cTools__box">
        <div className="cTools__box__inner">
          <Image
            className="cTools__box__inner__image"
            src={collab}
            alt="collab image"
          />
          <p className="cTools__box__inner__heading" data-animation="h">
            Collaboration Tools
          </p>
          <p className="cTools__box__inner__text" data-animation="h">
            Effortlessly create, assign, build and onboard teams to <br />{' '}
            assist your projects on schedule.
          </p>
          <div className="cTools__box__inner__wrapper">
            <Image
              src={rectangle}
              alt="rectangle"
              className="cTools__box__inner__wrapper__rectangle"
            />
            <div className="cTools__box__inner__wrapper__bottom">
              <div className="cTools__box__inner__wrapper__bottom__card">
                <Image
                  src={collabFirst}
                  alt="card icon"
                  className="cTools__box__inner__wrapper__bottom__card__icon"
                />
                <p className="cTools__box__inner__wrapper__bottom__card__text">
                  AI Driven Team Management Dashboard
                </p>
              </div>
              <div className="cTools__box__inner__wrapper__bottom__card">
                <Image
                  src={collabSecond}
                  alt="card icon"
                  className="cTools__box__inner__wrapper__bottom__card__icon"
                />
                <p className="cTools__box__inner__wrapper__bottom__card__text">
                  Real time Data-Driven Insights
                </p>
              </div>
              <div className="cTools__box__inner__wrapper__bottom__card">
                <Image
                  src={collabThird}
                  alt="card icon"
                  className="cTools__box__inner__wrapper__bottom__card__icon"
                />
                <p className="cTools__box__inner__wrapper__bottom__card__text">
                  Intelligent Team Building and Formation Design
                </p>
              </div>
              <div className="cTools__box__inner__wrapper__bottom__card">
                <Image
                  src={collabLast}
                  alt="card icon"
                  className="cTools__box__inner__wrapper__bottom__card__icon"
                />
                <p className="cTools__box__inner__wrapper__bottom__card__text">
                  Efficient Talent Selection and Vetting System
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaborationTools;
