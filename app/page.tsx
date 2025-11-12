"use client";
import { useState } from "react";
import BlurCir from "../components/blurcir";
import { FloatingNavDemo } from "@/components/floatingnavdemo";
import ScrollStack from "../components/ScrollStack";
import Cards from "@/components/cards";
import FooterBar from "../components/footerbar"; // adjust path if needed
export default function Home() {
  const [lightMode, setLightMode] = useState(false);

  return (
    <div
      className={`relative min-h-[500vh] overflow-hidden transition-colors duration-700 ${
        lightMode ? "bg-white" : "bg-[#0F1131]"
      }`}
    >
      {/* === Background Blurs === */}
      <BlurCir />

      {/* === Navbar === */}
      <div className="z-19 flex">
        <FloatingNavDemo lightMode={lightMode} setLightMode={setLightMode} />
      </div>

      {/* === Hero Section === */}
      <section className="relative z-10 flex flex-col md:flex-row items-start justify-between px-[10%] pt-[13%] gap-10">
        {/* Left Text */}
        <div className="max-w-[45rem]">
          <h1
            className={`font-bold transition-all duration-500 ${
              lightMode ? "text-black" : "text-white"
            } text-4xl sm:text-5xl md:text-6xl lg:text-7xl`}
          >
            <span className="text-gray-500">I'm</span> Hassan Mughis
          </h1>

          <p
            className={`mt-6 leading-relaxed text-lg sm:text-xl md:text-2xl lg:text-2xl transition-all duration-500 ${
              lightMode ? "text-gray-700" : "text-gray-400"
            }`}
          >
            A passionate developer with a knack for creating stunning web
            applications. I love bringing ideas to life in the digital world
            through clean design, strong logic, and creativity.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="rounded px-6 py-2 text-white transition-all duration-300 bg-gradient-to-b from-[#181B43] to-[#14173B] hover:opacity-80 border-b-0 border border-[#1f2357]">
              Contact Me
            </a>

            <a
              href="/Hassan_Mughis_Resume.pdf"  // replace with your resume path
              download
              className="rounded bg-[#181B43] px-6 py-2 text-gray-500 transition-all duration-300 hover:bg-[#1d2153] border border-[#2B2B2B] hover:text-white inline-block text-center"
            >
              Download Resume
            </a>

          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center md:justify-end">
          <img
            src={lightMode ? "/geist-modified.png" : "/geist.png"}
            alt="Geist"
            className="w-[280px] sm:w-[320px] md:w-[400px] lg:w-[480px] object-contain"
          />
        </div>
      </section>

      {/* === Selected Work Section === */}
      <h1
      id="work"
        className={`relative z-10 mt-40 text-5xl font-bold text-center ${
          lightMode ? "text-black" : "text-white"
        }`}
      >
        Selected Work
      </h1>

      <section className="relative z-10 flex flex-col items-center justify-center mt-20">
        <div className="w-full">
          <ScrollStack lightMode={lightMode} />
        </div>
      </section>

      {/* === Get to Know Me Section === */}
      <section
            id="about"  // <-- add this
            className="relative z-10 flex flex-col items-center justify-center mb-40 gap-10 px-7 -mt-40"
          >
            <h1
              className={`relative text-5xl font-bold text-center ${
                lightMode ? "text-black" : "text-white z-0" 
              }`}
            >
              Get to know me
            </h1>
            <Cards lightMode={lightMode} />
          </section>
      <div id="contact">
        {/* === Footer Bar === */}
      
          <FooterBar lightMode={lightMode} />

      </div>

      
    </div>
  );
}



