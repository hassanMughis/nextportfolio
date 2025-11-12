export interface Card {
  id: number;
  title: string;
  description: string;
  className?: string;
  image?: string;
  hoverImage?: string;
  fileFront?: string;
  fileBack?: string;
  papers?: string[];
  image1?: string;
  image2?: string;
  image3?: string;
}

export const cardsData = [
  {
    id: 1,
    title: "About me",
    description: "Who I am and what I do",
    image: "/My project 2.png",
    hoverImage: "/My project 2b.png",
    className: "w-60",
  },
  {
    id: 2,
    title: "Notebook",
    description: "My thoughts, insights, and reflections",
    fileFront: "/Frame 485.png",
    fileBack: "/Desknotes.png",
    papers: ["/ypaper.png", "/gpaper.png"],
  },
  {
    id: 3,
    title: "Bookshelf",
    description: "Simple static card.",
    image1: "/bookfirst.png",
    image2: "/bookmid.png",
    image3: "/bookend.png",
    className: "w-[200px]",
  },
  {
    id: 4,
    title: "Tech Stack",
    description: "The dev tools, apps, devices, and games I use and play.",
    logos: true, // flag to render logos
  },
];
