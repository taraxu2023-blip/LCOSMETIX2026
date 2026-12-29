// Supplied company photography with responsive website variants.
export const aboutMedia = {
  reception: {
    src: "/assets/lcosmetix-reception.webp",
    srcSet: "/assets/lcosmetix-reception-mobile.webp 480w, /assets/lcosmetix-reception.webp 750w",
    width: 750,
    height: 750,
    alt: "L COSMETIX reception area with the company wordmark on the wall",
    sourceFile: "莱度公司图片.jpg",
  },
  leadership: {
    src: "/assets/lcosmetix-founders-1280.webp",
    srcSet: "/assets/lcosmetix-founders-480.webp 480w, /assets/lcosmetix-founders-800.webp 800w, /assets/lcosmetix-founders-1280.webp 1280w",
    width: 1280,
    height: 1932,
    alt: "Portrait of L COSMETIX founders Wenfen Ni and Tara Xu",
    sourceFile: "老板图片.png",
  },
} as const;
