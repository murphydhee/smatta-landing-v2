/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect } from 'react';
import '@/styles/components/LogoSlider.scss';
import Image from 'next/image';
import africaAgility from '@/assets/svgs/africa-agility.svg';
import alx from '@/assets/svgs/alx.svg';
import beyondVisual from '@/assets/svgs/beyond-visual.svg';
import yourekaa from '@/assets/svgs/yourekaa.svg';
import majeurs from '@/assets/svgs/majeurs.svg';
import sturdie from '@/assets/svgs/sturdie.svg';

const companyContents = [
  {
    attributes: {
      name: 'africa agility logo',
      logoSrc: africaAgility,
    },
  },
  {
    attributes: {
      name: 'alx logo',
      logoSrc: alx,
    },
  },
  {
    attributes: {
      name: 'Beyond visual logo',
      logoSrc: beyondVisual,
    },
  },
  {
    attributes: {
      name: 'Yourekaa logo',
      logoSrc: yourekaa,
    },
  },
  {
    attributes: {
      name: 'Majeurs logo',
      logoSrc: majeurs,
    },
  },
  {
    attributes: {
      name: 'sturdie logo',
      logoSrc: sturdie,
    },
  },
];

function LogoSlider() {
  useEffect(() => {
    const container = document.querySelector('.logos');
    const slide = document.querySelector('.logos__slide');

    let animationFrameId = null;
    let scrollAmount = 2;

    const animateScroll = () => {
      container.scrollLeft += scrollAmount;

      if (container.scrollLeft >= slide.scrollWidth / 2) {
        container.scrollLeft -= slide.scrollWidth / 2;
      }

      animationFrameId = requestAnimationFrame(animateScroll);
    };

    animationFrameId = requestAnimationFrame(animateScroll);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="logos">
      <div className="logos__slide">
        {companyContents?.map((company, i) => (
          <div key={i}>
            <Image
              className={`logos__slide__image--${i + 1}`}
              src={company.attributes.logoSrc}
              alt={company.attributes.name}
            />
          </div>
        ))}
        {companyContents?.map((company, i) => (
          <div key={`duplicate-${i}`}>
            <Image
              className={`logos__slide__image--${i + 1}`}
              src={company.attributes.logoSrc}
              alt={company.attributes.name}
              width={200}
              height={100}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default LogoSlider;
