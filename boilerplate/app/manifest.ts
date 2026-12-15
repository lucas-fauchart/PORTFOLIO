import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "DevWeb — Agence de développement web",
    short_name: "DevWeb",
    description: "Agence de développement web spécialisée dans la création de sites internet pour les professionnels.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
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
    screenshots: [
      {
        src: "/images/screenshots/accueil-pc.png",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
        label: "Page d'accueil de l'agence DevWeb",
      },
      {
        src: "/images/screenshots/prestation-pc.png",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
        label: "Découverte des préstations",
      },
      {
        src: "/images/screenshots/contact-pc.png",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
        label: "Formulaire de contact en ligne",
      },
      {
        src: "/images/screenshots/accueil-mobile.png",
        sizes: "390x844",
        type: "image/png",
        form_factor: "narrow",
        label: "Page d'accueil de l'agence DevWeb",
      },
      {
        src: "/images/screenshots/prestation-mobile.png",
        sizes: "390x844",
        type: "image/png",
        form_factor: "narrow",
        label: "Découverte des préstations",
      },
      {
        src: "/images/screenshots/contact-mobile.png",
        sizes: "390x844",
        type: "image/png",
        form_factor: "narrow",
        label: "Formulaire de contact en ligne",
      },
    ],
  };
}
