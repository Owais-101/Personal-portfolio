import React from 'react';
import { motion } from 'motion/react';

const Contact = () => {
    return (
        <motion.div
            initial={{ x: 30, filter: "blur(12px)", opacity: 0 }}
            animate={{ x: 0, filter: "blur(0px)", opacity: 1 }}
            transition={{
                duration: 0.5,
                delay: 2.2,
                ease: [0.16, 1, 0.3, 1]
            }}
            className='font-body text-sm md:text-base'>
            <h2 className='font-bold'>Contact</h2>
            <a href="mailto:owaisali5371@gmail.com">owaisali5371@gmail.com</a>
        </motion.div>
    )
}

export default Contact