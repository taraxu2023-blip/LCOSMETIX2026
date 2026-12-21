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
    src: "/assets/tara-xu-ceo-hd-1920.webp",
    srcSet: "/assets/tara-xu-ceo-hd-640.webp 640w, /assets/tara-xu-ceo-hd-1280.webp 1280w, /assets/tara-xu-ceo-hd-1920.webp 1920w",
    width: 1920,
    height: 2880,
    alt: "Tara Xu, CEO of L COSMETIX",
    sourceFile: "莱度独立站boss图片.jpg",
  },
} as const;
