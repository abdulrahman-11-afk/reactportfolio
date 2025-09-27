import React from 'react'

const Service = () => {
    return (
        <div>
            <section className=' flex items-center justify-center gap-10 flex-col pt-[50px] pb-[50px] md:px-48' id="services">
                <h2 className='text-3xl font-bold text-[#00bcd4] mt-30'>Services</h2>
                <div className='grid gap-9 md:grid-cols-2 md:px-0 px-10 grid-cols-1'>
                    <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4]  transition ease-in-out duration-700 h-55 flex-col rounded-2xl  hover:scale-107 flex items-center justify-center '>
                        <h3 className='text-[#00bcd4] text-xl mb-5'>Responsive Website Design</h3>
                        <p className='text-center text-[#bbb] text-[1rem]'>I create modern, mobile-friendly websites that work seamlessly on all devices.</p>
                    </div>
                   <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4]  transition ease-in-out duration-700 h-55 flex-col rounded-2xl px-5 hover:scale-107 flex items-center justify-center '>
                        <h3 className='text-[#00bcd4] text-xl mb-5'>Frontend Development</h3>
                        <p className='text-center text-[#bbb] text-[1rem]'>Using HTML, CSS, JavaScript, and React, I build interactive and user-friendly web apps.</p>
                    </div>
                    <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-55 flex-col px-5 rounded-2xl hover:scale-107 flex items-center justify-center '>
                        <h3 className='text-[#00bcd4] text-xl mb-5'>UI Implementation</h3>
                        <p className='text-center text-[#bbb] text-[1rem]'>I convert UI/UX designs into functional websites using Tailwind CSS for speed and consistency.</p>
                    </div>
                   <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-55 flex-col rounded-2xl px-5 hover:scale-107 flex items-center justify-center '>
                        <h3 className='text-[#00bcd4] text-xl mb-5'>Portfolio & Business Sites</h3>
                        <p className='text-center text-[#bbb] text-[1rem]'>Need a personal portfolio or business website? I'll design and build it to match your brand.</p>
                    </div>
                   <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-55 flex-col rounded-2xl px-5 hover:scale-107 flex items-center justify-center '>
                        <h3 className='text-[#00bcd4] text-xl mb-5'>Version Control & Deployment</h3>
                        <p className='text-center text-[#bbb] text-[1rem]'>I use Git/GitHub for code management and can deploy your project to Vercel or Netlify.</p>
                    </div>
                  <div className='bg-[#1e1e1e] hover:shadow-[0_0_15px_#00bcd4,0_0_20px_#00bcd4,0_0_25px_#00bcd4] transition ease-in-out duration-700 h-55 flex-col rounded-2xl px-5 hover:scale-107 flex items-center justify-center '>
                        <h3 className='text-[#00bcd4] text-xl mb-5'>Performance Optimization</h3>
                        <p className='text-center text-[#bbb] text-[1rem]'>I improve website loading speed, SEO, and overall performance for a better user experience.</p>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Service