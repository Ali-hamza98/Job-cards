import React from 'react';
import Card from './Card.jsx';
import styles from './card.module.css';
import { AiFillAmazonCircle } from 'react-icons/ai';
import { AiFillGoogleCircle } from 'react-icons/ai';
import { PiDribbbleLogoDuotone } from 'react-icons/pi';
import { FaMeta } from 'react-icons/fa6';
import { SiAirbnb } from 'react-icons/si';
import { FaApple } from 'react-icons/fa';
const CardData = () => {
  const arrayData = [
    {
      id: 1,
      icon: <AiFillAmazonCircle />,
      company: 'Amazone',
      daysAgo: '5 days ago',
      designation: 'Senior UI/UX Designer',
      btn1: 'Part-Time',
      btn2: 'Senior Level',
      salary: '$120/hr',
      location: 'San Francisci,CA',
    },
    {
      id: 2,
      icon: <AiFillGoogleCircle />,
      company: 'Google',
      daysAgo: '30 days ago',
      designation: 'Graphic  Designer',
      btn1: 'Full Time ',
      btn2: 'Flexible Schedule',
      salary: '$120-150k',
      location: 'Mountain View,CA',
    },
    {
      id: 3,
      icon: <PiDribbbleLogoDuotone />,
      company: 'Dribble',
      daysAgo: '14 days ago',
      designation: 'Senior Motion Designer',
      btn1: 'contract',
      btn2: 'Remote',
      salary: '$85/hr',
      location: 'San Francisci,CA',
    },
    {
      id: 4,
      icon: <FaMeta />,
      company: 'Meta',
      daysAgo: '3 months ago',
      designation: 'UX Designer',
      btn1: 'Full-Time',
      btn2: 'In Office',
      salary: '$200-250k',
      location: 'New York,NY',
    },
    {
      id: 5,
      icon: <SiAirbnb />,
      company: 'Airbnb',
      daysAgo: '1 day ago',
      designation: 'Junior UI/UX Designer',
      btn1: 'Contract',
      btn2: 'Remote',
      salary: '$100/hr',
      location: 'San Francisco,CA',
    },
    {
      id: 6,
      icon: <FaApple />,
      company: 'Apple',
      daysAgo: '6 days ago',
      designation: 'Graphic Designer',
      btn1: 'Full-Time',
      btn2: 'Flexible schedule',
      salary: '$85-120k',
      location: 'Cupertino,CA',
    },
  ];
  return (
    <div className={styles.cardGrid}>
      {arrayData.map((i, index) => (
        <Card
          key={index}
          icon={i.icon}
          company={i.company}
          daysAgo={i.daysAgo}
          designation={i.designation}
          btn1={i.btn1}
          btn2={i.btn2}
          salary={i.salary}
          location={i.location}
        />
      ))}
    </div>
  );
};

export default CardData;
