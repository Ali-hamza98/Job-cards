import React from 'react';
import './card.css';
import styles from './card.module.css';
import { FaRegBookmark } from 'react-icons/fa6';
const Card = (props) => {
  return (
    <div>
      <div className={styles.mainContainer}>
        <div className='container1'>
          <div className='icons'>{props.icon}</div>
          <div>
            <button className='saveBtn'>
              Save <FaRegBookmark />
            </button>
          </div>
        </div>
        <div className='container2'>
          <div className='company'>{props.company}</div>
          <div className='daysAgo'>{props.daysAgo}</div>
        </div>
        <div className='container3'>
          <div className='designation'>{props.designation}</div>
        </div>
        <div className='container4'>
          <button className='btn1'>{props.btn1}</button>
          <button className='btn2'>{props.btn2}</button>
        </div>
        <div className='container5'>
          <div className='HrLine'>
            <hr />
          </div>
        </div>
        <div className='container6'>
          <div className='container6-a'>
            <div className='salary'>{props.salary}</div>
            <div className='location'>{props.location}</div>
          </div>
          <div className='container6-b'>
            <button className='applyBtn'>Apply Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
