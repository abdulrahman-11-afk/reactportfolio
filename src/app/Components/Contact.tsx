import React from 'react'

const Contact = () => {
    return (
        <div>
            <section className=' flex items-center justify-center gap-10 flex-col' id='contact'>
                <p className='text-3xl font-bold text-[#00bcd4] mt-30'>Contact</p>
                <div className='flex items-center justify-center flex-col'>
                    <input className='md:w-130 w-70 rounded-xl md:rounded-3xl focus:outline-none border-2 placeholder:text-[#00bcd4] text-[#00bcd4] border-[#00bcd4] h-12 pl-7 mt-5'  type='text' placeholder='Enter your Full Name' />
                    <input className='md:w-130 w-70 rounded-xl md:rounded-3xl  focus:outline-none border-2 placeholder:text-[#00bcd4] text-[#00bcd4] border-[#00bcd4] h-12 pl-7 mt-5' type='text' placeholder='Enter your Email' />
                    <textarea className='md:w-130 w-70 rounded-xl md:rounded-3xl  focus:outline-none border-2 placeholder:text-[#00bcd4] text-[#00bcd4] border-[#00bcd4] h-30 md:h-50 resize-none pt-3 pl-7 mt-5' rows={1} placeholder='Enter your message'></textarea>
                </div>
                <div className='w-50 h-10 flex items-center justify-center hover:bg-[#00bcd4] hover:text-black transition ease-in-out duration-700 hover:scale-107 border-2 border-[#00bcd4] text-[#00bcd4] rounded-xl md:rounded-3xl'>Submit</div>
            </section>
        </div>
    )
}

export default Contact