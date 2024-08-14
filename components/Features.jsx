import React, { useState, useEffect } from 'react';
import '@/styles/components/Features.scss';
import TeamFormation from '@/assets/images/team-formation.webp';
import TeamChemistry from '@/assets/images/team-chemistry.webp';
import ProjectMgt from '@/assets/images/project-mgt.webp';
import TeamBuilding from '@/assets/images/team-building.webp';
import Image from 'next/image';

const Features = () => {
  const [showFirstSet, setShowFirstSet] = useState(true);
  const [currentCard, setCurrentCard] = useState(0);

  const features = [
    {
      image: TeamFormation,
      title: 'Team Formation',
      text: 'Effortlessly craft winning team structures that improve your brand’s overall experience.',
    },
    {
      image: TeamBuilding,
      title: 'Team Building',
      text: 'Easily create, select, and manage high-performing teams with Colonees AI.',
    },
    {
      image: TeamChemistry,
      title: 'Team Chemistry Calculator',
      text: 'Go deeper into team dynamics by analyzing chemistry, performance, and success with our advanced team chemistry calculator.',
    },
    {
      image: ProjectMgt,
      title: 'Project Management',
      text: 'Access a comprehensive suite of tools, including project management, to enhance business efficiency.',
    },
  ];

  // Auto-scrolling logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (window.innerWidth > 765) {
        // Desktop view: toggle between card sets
        setShowFirstSet((prev) => !prev);
      } else {
        // Mobile view: cycle through individual cards
        setCurrentCard((prevCard) => (prevCard + 1) % features.length);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <section>
      <div className="features__layout">
        {/* Header */}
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
        {/* Features Cards - Desktop */}
        <div className="features__card__layout">
          {showFirstSet ? (
            <>
              {/* TEAM FORMATION */}
              <div className="feature__card">
                <div>
                  <Image
                    src={TeamFormation}
                    alt="feature image"
                    className="feature__card__image"
                  />
                </div>
                <div className="feature__card__text__section">
                  <h3 className="feature__card__main__text">Team Formation</h3>
                  <p className="feature__card__sub__text">
                    Effortlessly craft winning team structures <br /> that
                    improve your brand’s overall <br /> experience.
                  </p>
                </div>
              </div>
              {/* TEAM BUILDING */}
              <div className="feature__card">
                <div>
                  <Image
                    src={TeamBuilding}
                    alt="feature image"
                    className="feature__card__image"
                  />
                </div>
                <div className="feature__card__text__section">
                  <h3 className="feature__card__main__text">Team Building</h3>
                  <p className="feature__card__sub__text">
                    Easily create, select, and manage high- <br /> performing
                    teams with Colonees AI.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* TEAM CHEMISTRY */}
              <div className="feature__card">
                <div>
                  <Image
                    src={TeamChemistry}
                    alt="feature image"
                    className="feature__card__image"
                  />
                </div>
                <div className="feature__card__text__section">
                  <h3 className="feature__card__main__text">
                    Team Chemistry Calculator
                  </h3>
                  <p className="feature__card__sub__text">
                    Go deeper into team dynamics by <br /> analyzing chemistry,
                    performance, and <br /> success with our advanced team
                    chemistry <br /> calculator.
                  </p>
                </div>
              </div>
              {/* PROJECT MANAGEMENT */}
              <div className="feature__card">
                <div>
                  <Image
                    src={ProjectMgt}
                    alt="feature image"
                    className="feature__card__image"
                  />
                </div>
                <div className="feature__card__text__section">
                  <h3 className="feature__card__main__text">
                    Project Management
                  </h3>
                  <p className="feature__card__sub__text">
                    Access a comprehensive suite of tools, <br /> including
                    project management, to <br /> enhance business efficiency.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
        {/* Features Cards - Mobile */}
        <div className="features__card__mobile__layout">
          <div className="feature__card">
            <div>
              <Image
                src={features[currentCard].image}
                alt="feature image"
                className="feature__card__image"
              />
            </div>
            <div className="feature__card__text__section">
              <h3 className="feature__card__main__text">
                {features[currentCard].title}
              </h3>
              <p className="feature__card__sub__text">
                {features[currentCard].text}
              </p>
            </div>
          </div>
        </div>
        {/* CARD SCROLLER NAVIGATOR */}
        <div className="scroll__section">
          <div
            className={`scroll__circle ${showFirstSet ? 'active__scroll' : 'inactive__scroll'}`}
            onClick={() => setShowFirstSet(true)}
          ></div>
          <div
            className={`scroll__circle ${!showFirstSet ? 'active__scroll' : 'inactive__scroll'}`}
            onClick={() => setShowFirstSet(false)}
          ></div>
        </div>
        {/* MOBILE CARD SCROLLER NAVIGATOR */}
        <div className="mobile__scroll__section">
          {features.map((_, index) => (
            <div
              key={index}
              className={`scroll__circle ${
                currentCard === index ? 'active__scroll' : 'inactive__scroll'
              }`}
              onClick={() => setCurrentCard(index)}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
