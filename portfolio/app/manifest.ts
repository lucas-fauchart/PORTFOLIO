import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Lucas Fauchart | Développeur Web",
    short_name: "Lucas Fauchart",
    description: "Création de sites internet sur-mesure, rapides et optimisés pour booster l'activité des professionnels.",
    start_url: "/",
    display: "standalone",
    background_color: "#16111f",
    theme_color: "#16111f",
    orientation: "portrait",
    lang: "fr",
    categories: ["business", "productivity", "utilities"],
    icons: [
      {
        src: "/images/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/images/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    screenshots: [ //----------------NE PAS OUBLIER------------------
      {
        src: "/images/screenshots/",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
        label: "",
      },
      {
        src: "/images/screenshots/",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
        label: "",
      },
      {
        src: "/images/screenshots/",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
        label: "",
      },
      {
        src: "/images/screenshots/",
        sizes: "390x844",
        type: "image/png",
        form_factor: "narrow",
        label: "",
      },
      {
        src: "/images/screenshots/",
        sizes: "390x844",
        type: "image/png",
        form_factor: "narrow",
        label: "",
      },
      {
        src: "/images/screenshots/",
        sizes: "390x844",
        type: "image/png",
        form_factor: "narrow",
        label: "",
      },
    ],
  };
}
