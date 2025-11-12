import React, { useState } from "react";
import BottomBlurCir from "./bottomblurcir";
import ContactForm from "../components/contactform";

interface CardProps {
  className?: string;
  lightMode?: boolean;
}

const Footerbar: React.FC<CardProps> = ({ lightMode }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <footer
      className={`relative z-10 flex flex-col items-center text-center justify-center px-8 py-32 ${
        lightMode ? "bg-[#f8f8f8]" : "bg-[#0F1131]"
      } border-t border-[#2B2B2B] transition-colors duration-500 overflow-hidden`}
    >
      {/* === Background Blur === */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <BottomBlurCir />
      </div>

      {/* === Main Section === */}
      <div className="relative z-10 flex flex-col items-center">
        <h2
          className={`text-5xl font-semibold mb-6 tracking-tight transition-colors duration-500 ${
            lightMode ? "text-black" : "text-white"
          }`}
        >
          Let’s work together
        </h2>

        <p
          className={`max-w-2xl text-lg mb-8 leading-relaxed transition-colors duration-500 ${
            lightMode ? "text-gray-700" : "text-gray-400"
          }`}
        >
          Want to discuss an opportunity to create something great? I’m ready
          when you are. Let’s bring your ideas to life.
        </p>

        <button
          onClick={() => setShowModal(true)}
          className={`px-10 py-3 rounded-full text-lg font-medium shadow-md hover:shadow-xl transition-all duration-300 ${
            lightMode
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-white text-black hover:bg-amber-600"
          }`}
        >
          Get in Touch →
        </button>
      </div>

      {/* === Modal Popup === */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative animate-scaleIn">
            <button
              onClick={() => setShowModal(false)}
              className="absolute -top-4 -right-4 bg-gray-900 hover:bg-gray-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg font-bold shadow-md transition"
            >
              ×
            </button>
            <ContactForm  />
          </div>
        </div>
      )}

      {/* === Bottom Section === */}
      <section
        className={`relative z-10 mt-24 w-full flex flex-col md:flex-row items-center justify-between px-8 py-10 border-t ${
          lightMode ? "border-gray-300" : "border-[#2B2B2B]"
        } transition-colors duration-500`}
      >
        {/* Left Side */}
        <div className="h-80 flex flex-col items-center md:items-start text-center md:text-left justify-around gap-4">
          <div className="flex flex-col gap-7">
            <img
              src={`${
                lightMode ?  "/HM.png" : "/HM.png"
              }`}
              alt="Logo"
              className="w-20 "
            />
            <p
              className={`text-sm ${
                lightMode ? "text-gray-700" : "text-gray-400"
              }`}
            >
              Thanks for stopping by ッ
            </p>
          </div>
          <p
            className={`text-xs ${
              lightMode ? "text-gray-500" : "text-gray-500"
            }`}
          >
            © 2025 Hassan Mughis. All Rights Reserved.
          </p>
        </div>

        {/* Right Side */}
        <div
          className={`flex md:flex-row items-start gap-10 mt-10 md:mt-0 text-sm ${
            lightMode ? "text-gray-700" : "text-gray-400"
          }`}
        >
          <div className="flex flex-col text-left gap-3">
            <h4
              className={`text-base font-semibold mb-1 ${
                lightMode ? "text-black" : "text-white"
              }`}
            >
              Links
            </h4>
            <a href="#home" className="hover:text-blue-500 transition">
              Home
            </a>
            <a href="#about" className="hover:text-blue-500 transition">
              About
            </a>
            <a href="#projects" className="hover:text-blue-500 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-blue-500 transition">
              Contact
            </a>
          </div>

          <div className="flex flex-col text-left gap-3">
            <h4
              className={`text-base font-semibold mb-1 ${
                lightMode ? "text-black" : "text-white"
              }`}
            >
              Elsewhere
            </h4>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-blue-500 transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              className="hover:text-blue-500 transition"
            >
              GitHub
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="hover:text-blue-500 transition"
            >
              Twitter
            </a>
          </div>
        </div>
      </section>

      {/* === Animations === */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.25s ease-out;
        }
      `}</style>
    </footer>
  );
};

export default Footerbar;
