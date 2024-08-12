'use client';

import React, { useRef, useState } from 'react';
import data from '@/data/AccordionData';
import '@/styles/components/Accordion.scss';
import AccordionItem from './AccordionItem';

const Accordion = () => {
  const accordionItems = [
    {
      title: 'What is Colonees?',
      content:
        'Colonees is an Al powered SaaS team creation and management tool for businesses (startups, scaleups, and multinationals) seeking to build and manage winning teams (long term or project based) to foster improved productivity and efficiency through real time data and insights.',
    },
    {
      title: 'Does Colonees support all organograms?',
      content:
        'Yes. Furthermore, the organogram provides transparency on team formation and team selection to empower employees and foster a sense of belonging.',
    },
    {
      title: 'Can i extend my trial?',
      content:
        'Your trial will expire after 14 days. To continue using the platform, you will have to become a subscriber to any of our packages.',
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {accordionItems.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
