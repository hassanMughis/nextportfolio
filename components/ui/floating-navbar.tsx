"use client";
import React, { JSX, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { FiSun, FiMoon } from "react-icons/fi";
import { HiMenu, HiX } from "react-icons/hi";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
  lightMode,
  setLightMode,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
  lightMode: boolean;
  setLightMode: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - scrollYProgress.getPrevious()!;
      if (scrollYProgress.get() < 0.05) setVisible(true);
      else setVisible(direction < 0);
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1, y: -100 }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.25 }}
        className={cn(
          `flex fixed top-10 inset-x-0 mx-auto backdrop-blur-md z-[5000]
           px-6 py-2 items-center justify-between h-16 border rounded-full
           shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-colors duration-500
           w-[90%] sm:w-[80%] md:max-w-[70%]`,
          lightMode
            ? "bg-white/70 border-gray-300 text-black"
            : "bg-[#18181D]/30 border-gray-800/30 text-white",
          className
        )}
      >
        {/* Left: Logo + Links */}
        <div className="flex items-center gap-6">
          <img
            src={`${lightMode ? "/HM.png" : "/HM.png"}`}
            alt="Logo"
            className="w-10 "
          />

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((navItem, idx) =>
              navItem.name === "More" ? (
                <div key={idx} className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={cn(
                      "hover:opacity-80 transition-colors flex items-center gap-1",
                      lightMode ? "text-gray-700" : "text-neutral-400"
                    )}
                  >
                    <span className="text-sm">{navItem.name}</span>
                    <span
                      className={`transition-transform ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                        className={cn(
                          "absolute left-0 top-9 flex flex-col backdrop-blur-md rounded-b-lg shadow-lg min-w-[150px] z-[9999]",
                          lightMode
                            ? "bg-white/80 border border-gray-300"
                            : "bg-[#18181D]/90 border border-gray-700"
                        )}
                      >
                        {["Help", "Feedback"].map((item) => (
                          <a
                            key={item}
                            href={`/${item.toLowerCase()}`}
                            className={cn(
                              "px-4 py-2 text-sm hover:opacity-70 rounded-md",
                              lightMode
                                ? "text-gray-700 hover:bg-gray-200/50"
                                : "text-neutral-400 hover:bg-gray-800/60"
                            )}
                          >
                            {item}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={idx}
                  href={navItem.link}
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.querySelector(navItem.link);
                    if (target)
                      target.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={cn(
                    "cursor-pointer transition-colors text-md",
                    lightMode
                      ? "text-gray-700 hover:text-black"
                      : "text-neutral-400 hover:text-white"
                  )}
                >
                  {navItem.name}
                </a>
              )
            )}
          </div>
        </div>

        {/* Right: Socials + Theme Toggle + Mobile Icon */}
        <div className="flex items-center gap-5">
          <div className="hidden md:flex items-center gap-5">
            <FaLinkedin
              className={cn(
                "w-5 h-5 cursor-pointer transition-colors",
                lightMode
                  ? "text-gray-700 hover:text-black"
                  : "text-neutral-400 hover:text-white"
              )}
            />
            <FaXTwitter
              className={cn(
                "w-5 h-5 cursor-pointer transition-colors",
                lightMode
                  ? "text-gray-700 hover:text-black"
                  : "text-neutral-400 hover:text-white"
              )}
            />
            <FaGithub
              className={cn(
                "w-5 h-5 cursor-pointer transition-colors",
                lightMode
                  ? "text-gray-700 hover:text-black"
                  : "text-neutral-400 hover:text-white"
              )}
            />
          </div>

          {lightMode ? (
            <FiMoon
              onClick={() => setLightMode(false)}
              className="w-5 h-5 text-gray-700 hover:text-black cursor-pointer transition-transform transform hover:rotate-12"
            />
          ) : (
            <FiSun
              onClick={() => setLightMode(true)}
              className="w-5 h-5 text-neutral-400 hover:text-yellow-400 cursor-pointer transition-transform transform hover:rotate-12"
            />
          )}

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden focus:outline-none"
          >
            {mobileOpen ? (
              <HiX
                className={cn(
                  "w-7 h-7",
                  lightMode
                    ? "text-gray-700 hover:text-black"
                    : "text-neutral-300 hover:text-white"
                )}
              />
            ) : (
              <HiMenu
                className={cn(
                  "w-7 h-7",
                  lightMode
                    ? "text-gray-700 hover:text-black"
                    : "text-neutral-300 hover:text-white"
                )}
              />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "absolute top-16 left-0 right-0 mx-auto flex flex-col items-center gap-4 py-6 rounded-2xl shadow-lg w-[90%] md:hidden",
                lightMode
                  ? "bg-white/80 border border-gray-200 text-gray-700"
                  : "bg-[#1f1f24]/90 border border-gray-700 text-white"
              )}
            >
              {navItems.map((navItem, idx) =>
                navItem.name === "More" ? (
                  <div key={idx} className="relative">
                    <button
                      onClick={() => setMobileDropdown(!mobileDropdown)}
                      className="flex items-center gap-1 text-lg hover:opacity-80"
                    >
                      <span>{navItem.name}</span>
                      <span
                        className={`transition-transform ${
                          mobileDropdown ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>
                    </button>

                    <AnimatePresence>
                      {mobileDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className={cn(
                            "mt-2 flex flex-col items-center backdrop-blur-md rounded-lg shadow-md w-40 py-2",
                            lightMode
                              ? "bg-white/80 border border-gray-300"
                              : "bg-[#18181D]/90 border border-gray-700"
                          )}
                        >
                          {["Help", "Feedback"].map((item) => (
                            <button
                              key={item}
                              onClick={() => {
                                setMobileDropdown(false);
                                setMobileOpen(false);
                              }}
                              className={cn(
                                "px-4 py-2 text-sm w-full text-center hover:opacity-70 rounded-md",
                                lightMode
                                  ? "text-gray-700 hover:bg-gray-200/50"
                                  : "text-neutral-400 hover:bg-gray-800/60"
                              )}
                            >
                              {item}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      const target = document.querySelector(navItem.link);
                      if (target)
                        target.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="text-lg hover:opacity-80 transition-colors"
                  >
                    {navItem.name}
                  </button>
                )
              )}

              <div className="flex gap-6 mt-4">
                <FaLinkedin className="w-6 h-6 hover:text-blue-500 transition" />
                <FaGithub className="w-6 h-6 hover:text-gray-700 transition" />
                <FaXTwitter className="w-6 h-6 hover:text-blue-400 transition" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};
