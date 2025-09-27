import React from 'react'

const Navbar = () => {
  return (
    <div>
        <header className=" h-25 text-white m-0 p-0 flex justify-around items-center 
            bg-[rgba(34,34,34,0.6)] backdrop-blur-sm 
            fixed top-0 w-full z-[1000]">
        <h1 className="text-3xl cursor-pointer text-[#00bcd4] font-bold">Portfolio</h1>
        <p className="md:hidden font-xl">☰</p>
        <div className="md:flex hidden list-none   items-center ">
          <li className="mx-[30px] my-[20px]">
            <a href="#home" className="group relative inline-block text-white transition-colors duration-300 hover:text-[#00bcd4]"> Home
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#00bcd4] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li className="mx-[30px] my-[20px]">
            <a href="#about" className="group relative inline-block text-white transition-colors duration-300 hover:text-[#00bcd4]">About
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#00bcd4] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li className="mx-[30px] my-[20px]">
            <a href="#skills" className="group relative inline-block text-white transition-colors duration-300 hover:text-[#00bcd4]"> Skills
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#00bcd4] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li className="mx-[30px] my-[20px]">
            <a href="#services" className="group relative inline-block text-white transition-colors duration-300 hover:text-[#00bcd4]"> Services
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#00bcd4] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li className="mx-[30px] my-[20px]">
            <a href="#projects" className="group relative inline-block text-white transition-colors duration-300 hover:text-[#00bcd4]"> Project
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#00bcd4] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li className="mx-[30px] my-[20px]">
            <a href="#contact" className="group relative inline-block text-white transition-colors duration-300 hover:text-[#00bcd4]"> Contact
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#00bcd4] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
        </div>

      </header>
    </div>
  )
}

export default Navbar