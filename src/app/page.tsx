import Image from "next/image";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Homepage from "./Components/Homepage";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Service from "./Components/Service";
import Projectfile from "./Components/Projectfile";
import Contact from "./Components/Contact";


export default function Home() {
  return (
    <div className=" bg-[#0a0a0a]  text-white ">

      <Navbar />
      <Homepage />
      <About />
      <Skills />
      <Service />
      <Projectfile />
      <Contact/>
      <Footer />
  
      
      


    </div>
  );
}
