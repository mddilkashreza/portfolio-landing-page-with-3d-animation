import Header from "./Components/Header";
import Hero from "./Components/Hero";
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import { useEffect } from "react";

export default function App() {

  useEffect(() => {
    // Initialize AOS (Animate On Scroll) library
    AOS.init({
      duration: 1500, // Animation duration in milliseconds
      once: true, // Whether animation should happen only once while scrolling down
      mirror: false, // Whether elements should animate out while scrolling up
    });
  }
  , []);
  return (
   <main>
    {/*  gradient image*/}
    <img src="/gradient.png" alt="Gradient Background" className="absolute top-0 right-0 opacity-60 -z-1 " />

    {/*  blur effect */}

    <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10"></div>
    

    {/*  Header */}
    <Header />
    <Hero />
   </main>
  )
}