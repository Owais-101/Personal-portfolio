import React from 'react';
import { motion } from 'motion/react';

const TodayDate = () => {

    const date = new Date()  // ✅ lowercase 'new'

    return (
        <motion.div
            initial={{ x: 30, filter: "blur(12px)", opacity: 0 }}
            animate={{ x: 0, filter: "blur(0px)", opacity: 1 }}
            transition={{
                duration: 0.5,
                delay: 1.6,
                ease: [0.16, 1, 0.3, 1]
            }}
            className='flex font-body text-sm md:text-base'>
            <div>
                <p>{date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
        </motion.div>
    )
}

export default TodayDate