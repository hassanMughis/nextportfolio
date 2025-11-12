"use client";

import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { stackCardData } from "./stackCardData";

interface ScrollStackProps {
  className?: string;
  lightMode?: boolean;
}

const ScrollStack: React.FC<ScrollStackProps> = ({ className = "", lightMode = false }) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [selectedCard, setSelectedCard] = useState<any>(null); // for popup

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const nodes = scroller.querySelectorAll(".scroll-stack-card");
    cardsRef.current = Array.from(nodes) as HTMLDivElement[];

    let rafId: number;

    const updateFocus = () => {
      if (!cardsRef.current.length) return;
      const centerY = window.innerHeight / 2;
      let bestIndex = 0;
      let bestDist = Infinity;

      cardsRef.current.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const dist = Math.abs(cardCenter - centerY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIndex = i;
        }
      });

      setFocusedIndex(bestIndex);
    };

    const loop = () => {
      updateFocus();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    window.addEventListener("resize", updateFocus);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateFocus);
    };
  }, []);

  // ✅ Disable background scroll when modal is open
  useEffect(() => {
    if (selectedCard) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCard]);

  return (
    <>
      <div
        ref={scrollerRef}
        className={`scroll-stack-container w-screen min-h-[200vh] ${className}`}
      >
        <div className="flex flex-col items-center relative w-full max-w-[90rem] mx-auto px-8 pt-[10vh] min-h-[150vh] space-y-12">
          {stackCardData.map((card, index) => {
            const isFocused = focusedIndex === index;
            return (
              <div
                key={index}
                className={`scroll-stack-card group flex flex-col md:flex-row mx-auto w-full h-[550px] rounded-3xl overflow-hidden border backdrop-blur-md transition-all duration-300 ease-out transform-gpu
              ${lightMode ? "bg-[#f8f8f8] border-[#17193F]/40" : "bg-[#17193F] border-white/10"}
              ${
                isFocused
                  ? lightMode
                    ? "z-30 scale-[1.02] shadow-2xl border-black/20"
                    : "z-30 scale-[1.02] shadow-2xl border-white/20"
                  : "z-10 scale-[1.00]"
              }`}
              >
                {/* Left Side */}
                <div
                  className={`flex flex-col justify-between py-10 pl-10 w-full md:w-1/2 ${
                    lightMode
                      ? "bg-gradient-to-br from-gray-100 to-transparent"
                      : "bg-gradient-to-br from-black/20 to-transparent"
                  }`}
                >
                  <div>
                    <img
                      src={card.image}
                      alt={card.title}
                      className={`w-[70px] h-[70px] object-cover rounded-xl mb-4 shadow-md transition-transform duration-300 ${
                        isFocused ? "scale-105" : ""
                      }`}
                    />
                    <h2
                      className={`text-3xl font-bold mb-3 tracking-tight transition-colors ${
                        lightMode
                          ? isFocused
                            ? "text-black"
                            : "text-gray-700"
                          : isFocused
                          ? "text-white"
                          : "text-gray-400"
                      }`}
                    >
                      {card.title}
                    </h2>

                    <p
                      className={`mb-6 leading-relaxed opacity-90 transition-opacity text-lg ${
                        lightMode ? "text-gray-700" : "text-gray-300"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedCard(card)} // open popup
                    className={`flex items-center gap-2 w-fit text-sm font-medium transition-all duration-300 ${
                      lightMode
                        ? "text-black/70 hover:text-black"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    <span className="inline-block transform transition-transform duration-300">
                      ›
                    </span>
                    <span>View More</span>
                  </button>
                </div>

                {/* Right Side Image */}
                <div className="w-full md:w-1/2 h-[250px] md:h-full flex justify-center items-center transition-transform duration-300">
                  <img
                    src={
                      lightMode
                        ? card.sideimg.extraSrcs?.[0] || card.sideimg.src
                        : card.sideimg.src
                    }
                    alt={card.sideimg.alt || `${card.title} side`}
                    className={`${card.sideimg.className} rounded-2xl transition-transform duration-300 ${
                      isFocused ? "scale-105" : "group-hover:scale-105"
                    }`}
                  />
                </div>
              </div>
            );
          })}
          <div className="scroll-stack-end h-[40vh]" />
        </div>
      </div>

      {/* ===== POPUP MODAL ===== */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={`rounded-2xl p-8 w-[90%] max-w-2xl relative h-fill flex flex-col justify-center items-center ${
                lightMode ? "bg-white text-black" : "bg-[#17193F] text-white z-50"
              }`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 text-2xl hover:opacity-70"
              >
                ✕
              </button>

              <h2 className="text-3xl font-bold mb-3">{selectedCard.title}</h2>
              <img
                src={selectedCard.sideimg.src}
                alt={selectedCard.title}
                className={`${
                  selectedCard.title === "Subbi –– The free subscriptions manager"
                    ? "w-60"
                    : "w-full"
                } rounded-xl mb-5`}
              />

              <p className="text-lg opacity-90 leading-relaxed">
                {selectedCard.description}
              </p>

              <div className="mt-6 text-right">
                <button
                  onClick={() => window.open(selectedCard.link, "_blank")}
                  className={`px-5 py-2 rounded-lg text-sm transition-all duration-300 ${
                    lightMode
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-white text-black hover:bg-gray-300"
                  }`}
                >
                  Visit Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ScrollStack;
