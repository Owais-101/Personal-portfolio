import React from 'react';
import { motion } from 'motion/react';

const Intro = () => {
  return (
    <div>

      <motion.div
        initial={{ x: 30, filter: "blur(12px)", opacity: 0 }}
        animate={{ x: 0, filter: "blur(0px)", opacity: 1 }}
        transition={{
          duration: 0.5,
          delay: 1.3,
          ease: [0.16, 1, 0.3, 1]
        }}
        className='font-body' >
        <div className='flex'>
          <img className='w-10 h-10 md:w-14 md:h-14 rounded-full flex justify-center items-center' src="https://image-cdn.hypb.st/https%3A%2F%2Fhypebeast.com%2Fimage%2F2020%2F07%2Fapple-memoji-update-headwear-masks-hairstyles-1.png?w=1260&cbr=1&q=90&format=png&fit=max" alt="" />
          <div>
            <h2 className='text-sm md:text-base lg:text-xl font-bold'>Owais Ali</h2>
            <p className='text-sm md:text-base'>Frontend Developer</p>
          </div>
        </div>

      </motion.div>

    </div>
  )
}

export default Intro