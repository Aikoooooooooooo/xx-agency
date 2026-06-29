export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  alt?: string;
};

export type Project = {
  title: string;
  img: string;
  description: string;
  media: ProjectMedia | ProjectMedia[];
};

export const projects: Project[] = [
  {
    title: "Campaign 01",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    description:
      "Une campagne éditoriale pensée pour raconter l’histoire d’une marque à travers des visuels immersifs et des contenus de marque cohérents.",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
        alt: "Campagne visuelle immersive",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f",
        alt: "Mise en scène brand content",
      },
    ],
  },
  {
    title: "Identity 02",
    img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d",
    description:
      "Une direction artistique raffinée qui transforme une identité en univers de marque immédiatement reconnaissable et vivant.",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d",
        alt: "Identité visuelle de marque",
      },
    ],
  },
  {
    title: "Direction 03",
    img: "https://images.unsplash.com/photo-1557683316-973673baf926",
    description:
      "Un récit cinématographique pour des lancements produits, mêlant texte, motion et ambiance à chaque point de contact.",
    media: [
      {
        type: "video",
        src: "https://www.w3schools.com/html/mov_bbb.mp4",
        alt: "Vidéo de direction artistique",
      },
    ],
  },
  {
    title: "Strategy 04",
    img: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa",
    description:
      "Une aventure digitale pensée comme une expérience fluide, de l’attention initiale au récit final, avec un impact mémorable.",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa",
        alt: "Stratégie de contenu numérique",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        alt: "Interface de stratégie digitale",
      },
    ],
  },
];

export const services = [
  ["Stratégie de marque", "Façonner une vision claire, forte et durable de votre identité."],
  ["Direction créative", "Orchestrer l’univers visuel et narratif de votre marque avec cohérence et intention."],
  ["Contenu & expérience", "Créer des contenus et des récits qui donnent du sens et marquent les esprits."],
  ["Présence digitale", "Développer une présence en ligne qui engage et inspire votre audience."],
];
