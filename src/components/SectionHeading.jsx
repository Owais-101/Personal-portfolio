import React from 'react'


const SectionHeading = ({ sectionHeading, sectionDesc }) => {

    return (

        <>
            <div>
                <h1 className='font-body text-4xl lg:text-6xl font-extrabold uppercase text-center md:text-start'>{sectionHeading}</h1>
                <p className=' text-lg md:text-xl text-black/70'>{sectionDesc}</p>
            </div>
            <div className='w-full bg-[#111111]/10 h-px my-5 md:my-7'></div>
        </>

    )
}

export default SectionHeading