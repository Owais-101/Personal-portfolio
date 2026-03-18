import React from 'react';
import textortion from '../assets/images/textortion.png';
import { motion, spring } from 'motion/react';
import { MoveRight } from 'lucide-react';
import TodayDate from '../components/Date';

const Projects = () => {

    const projectsData = [
        {
            title: "Textortion",
            img: textortion,
            desc: "Textify is an open-source React animation library focused on hero section headings. Drop in production-ready text animations with a single copy-paste — no configuration, no setup, just results.",
            techStack: [
                "Javascript", "React", "Tailwind", "Motion"
            ]
        },
        {
            title: "Textortion",
            img: textortion,
            desc: "Textify is an open-source React animation library focused on hero section headings. Drop in production-ready text animations with a single copy-paste — no configuration, no setup, just results.",
            techStack: [
                "Javascript", "React", "Tailwind", "Motion"
            ]
        },
        {
            title: "Textortion",
            img: textortion,
            desc: "Textify is an open-source React animation library focused on hero section headings. Drop in production-ready text animations with a single copy-paste — no configuration, no setup, just results.",
            techStack: [
                "Javascript", "React", "Tailwind", "Motion"
            ]
        },
        {
            title: "Textortion",
            img: textortion,
            desc: "Textify is an open-source React animation library focused on hero section headings. Drop in production-ready text animations with a single copy-paste — no configuration, no setup, just results.",
            techStack: [
                "Javascript", "React", "Tailwind", "Motion"
            ]
        },
    ]

    return (
        <div className='w-full min-h-screen container mx-auto px-5 lg:py-10 py-10 lg:p-0'>
            <div>
                <h1 className='font-body text-4xl lg:text-6xl font-extrabold uppercase text-center md:text-start'>Projects</h1>
            </div>
            <div className='w-full bg-[#111111]/10 h-px my-5 md:my-7'></div>

            {/* Projects Container */}
            <motion.div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-5'>

                {projectsData.map((project, i) => (
                    <div key={i} className='flex flex-col gap-3 font-body mb-8 md:mb-16'>

                        {/* Image wrapper with hover group */}
                        <motion.div
                            initial="initial"
                            whileHover="animate"
                            className='w-full overflow-hidden cursor-pointer relative group'>

                            {/* Grayscale + blur on hover */}
                            <motion.img
                                className='w-full h-full object-contain transition-all duration-500 group-hover:blur-sm group-hover:grayscale'
                                src={project.img}
                                alt="logo"
                            />

                            {/* Project Link — slides up from bottom on hover */}
                            <div className='absolute inset-0 flex items-center justify-center'>
                                <motion.p
                                    variants={{
                                        initial: { y: 10, opacity: 0 },
                                        animate: {
                                            y: 0,
                                            opacity: 1,
                                            transition: { duration: 0.1, type: "spring", damping: 6, stiffness: 150 }
                                        },
                                    }}
                                    className='absolute text-xl text-white bg-black px-4 py-1.5 rounded-md translate-y-10 opacity-0
                                group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out flex items-center gap-2'
                                >
                                    Link <span><MoveRight />
                                    </span>
                                </motion.p>
                            </div>

                        </motion.div>

                        <div>
                            <div className='flex flex-col gap-2'>
                                <h1 className='text-xl md:text-2xl font-extrabold uppercase'>{project.title}</h1>
                                <p className='text-black/40 text-sm lg:text-base'>{project.desc}</p>
                                <div className='flex gap-3 text-sm md:text-base font-sans'>
                                    {project.techStack.map((stack,i)=>(
                                        <span key={i} className='text-black border-b border-black/70'>{stack}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                ))
                }

            </motion.div >
        </div >
    )
}

export default Projects