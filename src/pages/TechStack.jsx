import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'motion/react';
import { CodeXml } from 'lucide-react';

const TechStack = () => {

    const stackOne = [
        { stack: "HTML", id: "001", desc: "Scripting", icon: CodeXml },
        { stack: "CSS", id: "002", desc: "Styling", icon: CodeXml },
        { stack: "Javascript", id: "003", desc: "Programming", icon: CodeXml },
    ]

    const stackTwo = [
        { stack: "React", id: "004", desc: "Framework", icon: CodeXml },
        { stack: "React Form / Zod", id: "005", desc: "Validation", icon: CodeXml },
        { stack: "Motion", id: "006", desc: "Animations", icon: CodeXml },
    ]

    const stackThree = [
        { stack: "Firebase", id: "007", desc: "Auth/Databse", icon: CodeXml },
        { stack: "Redux", id: "008", desc: "State Management", icon: CodeXml },
        { stack: "React Native", id: "009", desc: "Mobile", icon: CodeXml },
    ]

    const StackCard = ({ stack, i }) => {
        const Icon = stack.icon
        return (
            <motion.div
                initial="initial"
                whileHover="hover"
                key={i}
                className='h-50 lg:h-72 p-5 flex flex-col justify-between border border-black/10 hover:bg-black/5 hover:border-black/30 transition-all text-sm'>

                <div className='flex justify-between text-black/50 lg:text-[14px]'>
                    <p>ID / {stack.id}</p>
                    <p>{stack.desc}</p>
                </div>

                <motion.h1
                    variants={{ initial: { x: 0 }, hover: { x: 20 } }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className='text-lg lg:text-2xl font-extrabold'>
                    {stack.stack}
                    <motion.div
                        variants={{ initial: { width: "50px" }, hover: { width: "80%" } }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className='bg-black/50 h-px'>
                    </motion.div>
                </motion.h1>

                <span className='text-black/50'><Icon size={20} /></span>

            </motion.div>
        )
    }

    return (
        <div className='w-full min-h-screen container mx-auto px-5 lg:py-10 py-10 lg:p-0'>

            <SectionHeading
                sectionHeading={"Tech Stack"}
                sectionDesc={"Types of technologies i have command on ."}
            />

            {/* row 1 — 2fr 1fr 1fr */}
            <div className='grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] gap-3 mb-3'>
                {stackOne.map((stack, i) => <StackCard key={i} stack={stack} i={i} />)}
            </div>

            {/* row 2 — 1fr 2fr 1fr */}
            <div className='grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-3 mb-3'>
                {stackTwo.map((stack, i) => <StackCard key={i} stack={stack} i={i} />)}
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-[1fr_1fr_2fr] gap-3 mb-3'>
                {stackThree.map((stack, i) => <StackCard key={i} stack={stack} i={i} />)}
            </div>

        </div>
    )
}

export default TechStack