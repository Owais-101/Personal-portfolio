import React, { useState } from 'react';
import Intro from '../components/Intro';
import Heading from '../components/Heading';
import TodayDate from '../components/Date';
import Location from '../components/Location';
import Contact from '../components/Contact';
import NavOne from '../components/NavOne';
import NavTwo from '../components/NavTwo';

const LandingPage = () => {



  return (
    <div className='bg-primary min-h-screen container mx-auto py-5  flex flex-col justify-between'>

      <div className='flex justify-between lg:px-0 px-5'>
        <Intro />
        <TodayDate />
      </div>

      <div className='mx-auto'>
        <NavOne  />
        <Heading  />
        <NavTwo  />
      </div>

      <div className='flex justify-between lg:px-0 px-5'>
        <Location />
        <Contact />
      </div>

    </div>
  )
}

export default LandingPage