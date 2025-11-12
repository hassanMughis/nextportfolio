"use client";
import React from "react";
import { FloatingNav } from "./ui/floating-navbar";
import {
  IconUser,
  IconBriefcase,
  IconBook,
  IconSignature,
  IconDots,
} from "@tabler/icons-react";

export function FloatingNavDemo({
  lightMode,
  setLightMode,
}: {
  lightMode: boolean;
  setLightMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const navItems = [
    {
      name: "About",
      link: "#about",
      icon: <IconUser className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Work",
      link: "#work",
      icon: <IconBriefcase className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Notebook",
      link: "#about",
      icon: <IconBook className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Contact",
      link: "#contact",
      icon: <IconSignature className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "More",
      link: "/more",
      icon: <IconDots className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
  ];

  return (
    <div className="relative w-full">
      <FloatingNav
        navItems={navItems}
        lightMode={lightMode}
        setLightMode={setLightMode}
      />
    </div>
  );
}

export default FloatingNavDemo;
