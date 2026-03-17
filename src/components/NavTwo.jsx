import React from 'react';
import { motion } from 'motion/react';


const NavTwo = () => {
    const navTwoData = [
        {
            label: "About Me",
        },
        {
            label: "Resume",
        },
    ]

    return (


        <div className='mx-auto flex flex-col items-center mt-16 lg:mt-20 gap-3 lg:gap-6' >
            {navTwoData.map((item, i) => (
                <motion.div
                    key={i}
                    initial={{ y: 50, opacity: 0, filter: "blur(12px)", visibility: "hidden" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)", visibility: "visible" }}
                    transition={{ duration: 0.5, delay: 2.5 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* hover wrapper */}
                    <motion.div
                        initial="initial"
                        whileHover="hover"
                        className='cursor-pointer relative overflow-hidden'>

                        {/* ghost — holds height */}
                        <h2 className='text-xl md:text-2xl lg:text-4xl font-body uppercase invisible'>
                            {item.label}
                        </h2>

                        {/* top text */}
                        <motion.h2
                            variants={{ initial: { y: 0 }, hover: { y: "-100%", } }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className='text-xl md:text-2xl lg:text-4xl font-body uppercase absolute top-0 left-0 w-full'>
                            {item.label}
                        </motion.h2>

                        {/* bottom text */}
                        <motion.h2
                            variants={{ initial: { y: "100%" }, hover: { y: 0 } }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className='text-xl md:text-2xl lg:text-4xl font-body uppercase absolute top-0 left-0 w-full'>
                            {item.label}
                        </motion.h2>

                    </motion.div>
                </motion.div>
            ))}
        </div>
    )
}

export default NavTwo