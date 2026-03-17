import React from 'react';
import { motion } from 'motion/react';

const Location = () => {
    return (
        <motion.div
            initial={{ x: 30, filter: "blur(12px)", opacity: 0 }}
            animate={{ x: 0, filter: "blur(0px)", opacity: 1 }}
            transition={{
                duration: 0.5,
                delay: 1.9,
                ease: [0.16, 1, 0.3, 1]
            }}
            className='font-body text-sm md:text-base ' >
            <h2>Based in<span className='font-bold' >📍New Delhi, IN</span></h2>
            <p>Open for Opportunities</p>
        </motion.div>
    )
}

export default Location