import React from "react";
import { cardsData } from "./cardsData";
import { logos } from "./logo";

interface CardProps {
  className?: string;
  lightMode?: boolean;
}

const Cards: React.FC<CardProps> = ({ lightMode }) => {
  const [hoveredCardId, setHoveredCardId] = React.useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center">
      {cardsData.map((card) => {
        const isHovered = hoveredCardId === card.id;

        return (
          <div
            key={card.id}
            
            className={`  f rounded-3xl shadow-lg px-6 pt-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl flex flex-col max-w-[100%] h-127 overflow-hidden z-100 ${
              lightMode ? "bg-[#f8f8f8]" : "bg-[#17193F]"
            } border border-black/10`}
            onMouseEnter={() => setHoveredCardId(card.id)}
            onMouseLeave={() => setHoveredCardId(null)}
          >
            <h2
              className={`text-3xl font-semibold mb-2 text-center ${
                lightMode ? "text-black" : "text-white"
              }`}
            >
              {card.title}
            </h2>
            <p
              className={`text-lg mb-4 text-center ${
                lightMode ? "text-gray-700" : "text-gray-300"
              }`}
            >
              {card.description}
            </p>

            <div className="flex justify-center items-center h-full ">
              {/* === CARD 1 === */}
              {card.id === 1 && (
                <img
                  src={isHovered ? card.hoverImage : card.image}
                  alt={card.title}
                  className={`${card.className} ${isHovered ? "w-75 scale-110" : ""}`}
                />
              )}

              {/* === CARD 2 (File Open Effect with Separate Paper Motion) === */}
              {card.id === 2 && (
                <div className="relative w-80 h-60 ">
                  <img
                    src={card.fileBack}
                    alt="File back"
                    className="absolute w-full h-auto top-0 left-0 z-0"
                  />
                  {card.papers?.map((paper, index) => {
                    const baseClass = "absolute w-25 transition-transform duration-700 z-20";
                    const paper1 = index === 0
                      ? "-top-[25px] left-45 rotate-[0deg]"
                      : "-top-[35px] left-40 rotate-[-3deg]";
                    const hoverMotion = index === 0
                      ? "translate-y-[-20px] translate-x-[20px] rotate-[8deg]"
                      : "translate-y-[-35px] translate-x-[40px] rotate-[12deg]";
                    return (
                      <img
                        key={index}
                        src={paper}
                        alt={`Paper ${index + 1}`}
                        className={`${baseClass} ${isHovered ? hoverMotion : ""} ${paper1}`}
                        style={{ zIndex: 5 + index }}
                      />
                    );
                  })}
                  <img
                    src={card.fileFront}
                    alt="File front"
                    className={`absolute w-full top-0 left-0 transition-all duration-700 ease-in-out origin-left ${
                      isHovered ? "scale-x-[0.9] translate-y-[-10px]" : ""
                    }`}
                    style={{ zIndex: 20 }}
                  />
                </div>
              )}

              {/* === CARD 3 === */}
              {card.id === 3 && (
                <div className="relative w-127 -bottom-12 h-99 flex justify-center items-center">
                  <img
                    src={card.image1}
                    alt={card.title}
                    className="absolute w-60 h-auto z-3 rotate-4 -right-6 transition-all duration-500 bottom-0 hover:translate-y-[-20px]"
                  />
                  <img
                    src={card.image2}
                    alt={card.title}
                    className="absolute w-60 h-auto z-2 -top-4 transition-all duration-500 hover:translate-y-[-20px]"
                  />
                  <img
                    src={card.image3}
                    alt={card.title}
                    className="absolute w-60 h-auto z-1 -left-6 -rotate-4 transition-all duration-500 bottom-0 hover:translate-y-[-20px]"
                  />
                  
                </div>
              )}

              {card.id === 4 && (
  <div className="relative w-full h-full px-8 overflow-hidden">
    {/* Gradient fade on both sides */}
<div
  className={`pointer-events-none absolute inset-y-0 left-0 w-20 ${
    lightMode
      ? "bg-gradient-to-r from-[#f8f8f8] to-transparent"
      : "bg-gradient-to-r from-[#17193F] to-transparent"
  } z-10`}
/>

<div
  className={`pointer-events-none absolute inset-y-0 right-0 w-20 ${
    lightMode
      ? "bg-gradient-to-l from-[#f8f8f8] to-transparent"
      : "bg-gradient-to-l from-[#17193F] to-transparent"
  } z-10`}
/>

    {/* Logos absolutely positioned */}
    <div className="relative w-full h-full">
      {logos.map((logo, index) => (
        <img
          key={index}
          src={logo}
          alt={`Logo ${index + 1}`}
          className={`absolute transition-transform duration-500 hover:scale-110 hover:translate-y-[-10px] hover:z-50 hover:filter hover:drop-shadow-[2px_4px_6px_lightblue]

            ${index === 0 ? "top-5 left-31 w-48 h-31" : ""}
            ${index === 1 ? "top-36 left-34.5 w-40 h-26" : ""}
            ${index === 2 ? "top-21.5 left-57.5 w-40 h-26" : ""}
            ${index === 3 ? "top-22.5 left-15 w-36 h-24" : ""}
            ${index === 4 ? "top-65.5 left-35.5 w-38 h-24.5" : ""}
            ${index === 5 ? "top-50.5 left-58 w-40 h-26" : ""}
            ${index === 6 ? "top-36 left-80 w-40 h-26" : ""}
            ${index === 7 ? "top-80 left-58 w-38 h-24.5" : ""}
            ${index === 8 ? "top-50 left-11.5 w-40 h-26" : ""}
            ${index === 9 ? "top-77 left-9 w-46 h-30" : ""}
            ${index === 10 ? "top-66 left-81 w-38 h-24.5" : ""}
            ${index === 11 ? "top-93 left-34 w-40 h-26" : ""}
            ${index === 12 ? "top-50.5 left-102 w-40 h-26" : ""}
            ${index === 13 ? "top-37.5 -left-5 w-31.5 h-21.5" : ""}
            ${index === 14 ? "top-65.5 -left-8 w-36 h-24 rotate-1 " : ""}
            ${index === 15 ? "top-50 -left-29 w-36 h-24" : ""}
          `}
        />
      ))}
    </div>
  </div>
)}


            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Cards;
