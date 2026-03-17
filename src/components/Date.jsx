import React from 'react'

const TodayDate = () => {

    const date = new Date()  // ✅ lowercase 'new'

    return (
        <div className='flex font-body text-sm md:text-base'>
            <div>
                <p>{date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
        </div>
    )
}

export default TodayDate