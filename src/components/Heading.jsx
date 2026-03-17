import React from 'react';
import { motion } from 'motion/react';

const Heading = () => {
    return (
        <div>
            <h1 className='font-extrabold text-4xl md:text-7xl lg:text-9xl uppercase leading-none flex items-center gap-2'>
                port
                    <motion.span
                        initial={{
                            opacity: 0,
                            y: 40,
                            filter: "blur(12px)",
                            clipPath: "inset(0 0 100% 0)",
                            width: 0,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                            clipPath: "inset(0 0 0% 0)",
                            width: "2em",
                        }}
                        transition={{
                            duration: 0.9,
                            delay: 0.8,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                        className='inline-block h-[1em] bg-black rounded-xl shrink-0'
                    />
                folio
            </h1>
        </div>
    )
}

export default Heading