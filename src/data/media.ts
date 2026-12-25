export const capsuleStructureImage = {
  full: { src: "/assets/five-layer.webp", width: 1834, height: 1601 },
  preview: { src: "/assets/five-layer-preview.webp", width: 960, height: 838 },
} as const;

export const homepageMedia = {
  capsuleStructure: {
    src: "/assets/bobii-capsule-structure-4k.mp4",
    poster: capsuleStructureImage.preview.src,
    title: "BOBII BALL capsule structure — 4K video",
    width: 3840,
    height: 2880,
  },
} as const;
