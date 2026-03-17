import React from 'react';
import { motion } from 'motion/react';

const Heading = () => {
    return (
        <div>
            <motion.h1
                initial={{ y: 50, filter: "blur(12px)" }}
                animate={{ y: 0, filter: "blur(0px)" }}
                transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1]
                }}
                className='font-extrabold text-4xl md:text-7xl lg:text-9xl uppercase leading-none flex items-center gap-2'>
                port
                <motion.span
                    initial={{
                        opacity: 0,
                        y: 40,
                        filter: "blur(25px)",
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
                        delay: 0.5,
                        ease: [0.16, 1, 0.3, 1]
                    }}
                    className='inline-block h-[1em] bg-black rounded-lg md:rounded-xl shrink-0 overflow-hidden'
                >
                    <img
                        className='className="h-full w-full object-cover'
                        src="https://imgs.search.brave.com/wL2kmYtvmijFVjWaSwLG1-Ynz9eMdVEjifDqeUh17hU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/aW1nLWNvbm5lY3Qu/Y29tL2ltYWdlcy9J/TUctbW9iaWxlLWhl/cm8tdGFnLXJldmlz/ZWQtMy1vcHRpbWl6/ZWQuanBn" alt="" />
                </motion.span>
                folio
            </motion.h1>
        </div>
    )
}

export default Heading