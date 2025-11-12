export interface SideImage {
  src: string;
  alt?: string;
  className?: string;
  width?: number;
  height?: number;
  extraSrcs?: string[]; // optional extra images
}

export interface StackCard {
  title: string;
  description: string;
  image: string;
  sideimg: SideImage;
  link: string;
  className?: string;
}

export const stackCardData: StackCard[] = [
  {
    title: "Subbi –– The free subscriptions manager",
    description:
      "Subbi helps you track subscriptions like Netflix, Spotify, and Xbox Game Pass. You can set reminders, categorize payments, and visualize monthly expenses easily.",
    image: "/flask-920x518.png-removebg-preview.png",
    sideimg: {
      src: "/iPhone 16 Pro - 1.png",
      alt: "Subbi iPhone mockup",
      className: "w-[40%] mt-30 rotate-8",
    },
    link: "#",
  },
  {
    title: "React Documentation",
    description:
      "I contributed to localizing the new React website into Arabic, improving accessibility and learning more about open-source collaboration and Arabic grammar along the way.",
    image: "/React.svg",
    sideimg: {
      src: "/image 1.png",
      extraSrcs: ["./image 18.png"],
      alt: "React docs screenshot",
      className: "w-[100%] mt-10 ml-20 scale-105",
    },
    link: "#",
  },
  {
    title: "React Portfolio",
    description:
      "My first open-source contribution was translating Storybook docs into Arabic. It taught me collaboration, PR handling, and the power of accessible documentation.",
    image: "/React.svg",
    sideimg: {
      src: "./Group 1989.png",
      extraSrcs: ["./Group 1988.png"], 
      alt: "Storybook mockup",
      className: "w-[100%] ml-38 rotate-4 p-15",
    },
    link: "#",
  },
];
