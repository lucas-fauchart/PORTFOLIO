"use client"

import { BandeauDefilant } from "@/components/custom/bandeauDefilant"
import { SiNextdotjs, SiPrisma, SiVercel, SiNodedotjs, SiMysql, SiReact, SiSqlite, SiTypescript, SiTailwindcss, SiHostinger, SiPostgresql, SiMongodb } from "react-icons/si"

const technologies1 = [
  {
    nom: "Next.js",
    description: "Sites ultra-rapides et optimisés pour Google (SEO)",
    icone: SiNextdotjs,
    couleurSurvol: "hover:text-primary",
    couleurActive: "text-primary",
  },
  {
    nom: "Prisma",
    description: "Accès sécurisé et fiable à vos données",
    icone: SiPrisma,
    couleurSurvol: "hover:text-[#9B51E0]",
    couleurActive: "text-[#9B51E0]",
  },
  {
    nom: "Vercel",
    description: "Hébergement haute vitesse disponible 24h/24",
    icone: SiVercel,
    couleurSurvol: "hover:text-primary",
    couleurActive: "text-primary",
  },
  {
    nom: "Node.js",
    description: "Serveur back-end rapide et évolutif",
    icone: SiNodedotjs,
    couleurSurvol: "hover:text-[#9B51E0]",
    couleurActive: "text-[#9B51E0]",
  },
  {
    nom: "MySQL",
    description: "Base de données relationnelle éprouvée",
    icone: SiMysql,
    couleurSurvol: "hover:text-primary",
    couleurActive: "text-primary",
  },
  {
    nom: "React",
    description: "Interfaces fluides, modernes et interactives",
    icone: SiReact,
    couleurSurvol: "hover:text-[#9B51E0]",
    couleurActive: "text-[#9B51E0]",
  },
]

const technologies2 = [
  {
    nom: "SQLite",
    description: "Base de données légère et instantanée",
    icone: SiSqlite,
    couleurSurvol: "hover:text-primary",
    couleurActive: "text-primary",
  },
  {
    nom: "TypeScript",
    description: "Code robuste et fiable sans bugs",
    icone: SiTypescript,
    couleurSurvol: "hover:text-[#9B51E0]",
    couleurActive: "text-[#9B51E0]",
  },
  {
    nom: "Tailwind CSS",
    description: "Design sur-mesure adapté mobile et ordinateur",
    icone: SiTailwindcss,
    couleurSurvol: "hover:text-primary",
    couleurActive: "text-primary",
  },
  {
    nom: "Hostinger",
    description: "Hébergement web performant et nom de domaine",
    icone: SiHostinger,
    couleurSurvol: "hover:text-[#9B51E0]",
    couleurActive: "text-[#9B51E0]",
  },
  {
    nom: "PostgreSQL",
    description: "Base de données avancée haute sécurité",
    icone: SiPostgresql,
    couleurSurvol: "hover:text-primary",
    couleurActive: "text-primary",
  },
  {
    nom: "MongoDB",
    description: "Stockage de données souple et rapide",
    icone: SiMongodb,
    couleurSurvol: "hover:text-[#9B51E0]",
    couleurActive: "text-[#9B51E0]",
  },
]

//Composant
export function BandeauTechnologie() {
  return (
    <div className="space-y-8 pb-8">
      <BandeauDefilant elements={technologies1} vitesseNormale={1} vitesseSurvol={0}/>
      <BandeauDefilant elements={technologies2} direction="droite" vitesseNormale={1} vitesseSurvol={0} positionBulleInfo="bottom"/>
    </div>
  )
}
