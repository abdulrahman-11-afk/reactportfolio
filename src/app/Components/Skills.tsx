import React from 'react'
import Image from "next/image";
const Skills = () => {
    return (
        <div className='flex  items-center justify-center '>
            <section id="skills" className='flex items-center justify-center flex-col gap-15' >
                <h2 className='text-3xl font-bold text-[#00bcd4] mt-30 '>Skills</h2>
                <div className='grid gap-5 mx-5 md:gap-9 md:grid-cols-4 grid-cols-2  ' >
                    <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-40 md:h-55 w-40 md:w-70 rounded-lg hover:text-[#00bcd4] hover:scale-107 flex items-center justify-center '>

                        <div className='text-xl'>HTML5</div>
                    </div>
                    <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-40 md:h-55 w-40 md:w-70 rounded-lg hover:text-[#00bcd4] hover:scale-107 flex items-center justify-center ' >

                        <div className='text-xl'>CSS3</div>
                    </div>
                    <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-40 md:h-55 w-40 md:w-70 rounded-lg hover:text-[#00bcd4] hover:scale-107 flex items-center justify-center '>

                        <div className='text-xl'>JavaScript</div>
                    </div>
                    <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-40 md:h-55 w-40 md:w-70 rounded-lg hover:text-[#00bcd4] hover:scale-107 flex items-center justify-center '>

                        <div className='text-xl'>git</div>
                    </div>
                    <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-40 md:h-55 w-40 md:w-70 rounded-lg hover:text-[#00bcd4] hover:scale-107 flex items-center justify-center '>

                        <div className='text-xl'>GitHub</div>
                    </div>
                    <div className='bg-[#1e1e1e]   hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-40 md:h-55 w-40 md:w-70 rounded-lg hover:text-[#00bcd4] hover:scale-107 flex items-center justify-center '>

                        <div className='text-xl'>React</div>
                    </div>
                    <div className='bg-[#1e1e1e]   hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-40 md:h-55 w-40 md:w-70 rounded-lg hover:text-[#00bcd4] hover:scale-107 flex items-center justify-center '>

                        <div className='text-xl'>Tailwind</div>
                    </div>
                    <div className='bg-[#1e1e1e]   hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-40 md:h-55 w-40 md:w-70 rounded-lg hover:text-[#00bcd4] hover:scale-107 flex items-center justify-center '>

                        <div className='text-xl text-center'>Mobile Responsive</div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Skills