"use client"

//Importation
import React, { useEffect, useRef, useState } from "react"
import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

//Props
export interface ElementBandeau {
    nom: string,
    description?: string,
    icone?: React.ElementType,
    couleurSurvol?: string,
    couleurActive?: string
}

interface BandeauDefilantProps {
    elements: ElementBandeau[]
    vitesseNormale?: number
    vitesseSurvol?: number
    direction?: "gauche" | "droite"
    positionBulleInfo?: "top" | "bottom" | "left" | "right"
    className?: string
}

//Composant
export function BandeauDefilant({elements, vitesseNormale = 5, vitesseSurvol = 1.2, direction = "gauche", positionBulleInfo = "top", className}: BandeauDefilantProps) {
    
    //Variable
    const [estSurvole, setEstSurvole] = useState(false)
    const [elementSurvolePc, setElementSurvolePc] = useState<number | null>(null)
    const [elementActifMobile, setElementActifMobile] = useState<number | null>(null)
    const conteneurRef = useRef<HTMLDivElement>(null)
    const baseDeplacementHorizontale = useMotionValue(direction === "gauche" ? 0 : -50)
    const vitesseActuelle = useRef(vitesseNormale)

    //Chargement au lancement du composant
    useEffect(() => {
        if (elementActifMobile === null) return

        const fermerClicExterieur = (e: TouchEvent | MouseEvent) => {
            if (conteneurRef.current && !conteneurRef.current.contains(e.target as Node)) {
                setElementActifMobile(null)
            }
        }

        document.addEventListener("touchstart", fermerClicExterieur)
        document.addEventListener("mousedown", fermerClicExterieur)

        return () => {
            document.removeEventListener("touchstart", fermerClicExterieur)
            document.removeEventListener("mousedown", fermerClicExterieur)
        }
    }, [elementActifMobile])

    //Execution à chaque frame
    useAnimationFrame((_, delta) => {

        //Détermine la vitesse
        const vitesseCible = elementActifMobile !== null ? 0 : estSurvole ? vitesseSurvol : vitesseNormale

        //Transition progressive de la vitesse
        vitesseActuelle.current += (vitesseCible - vitesseActuelle.current) * 0.08

        //Calcule le déplacement
        const deplacement = vitesseActuelle.current * delta / 1000

        //Calcule la nouvelle position
        let nouvellePosition = baseDeplacementHorizontale.get() + (direction === "gauche" ? -deplacement : deplacement)

        // Réinitialise la position à la fin du parcours
        if (direction === "gauche" && nouvellePosition <= -25) nouvellePosition += 25
        if (direction === "droite" && nouvellePosition >= 0) nouvellePosition -= 25

        //Applique la position
        baseDeplacementHorizontale.set(nouvellePosition)
    })

    //Transforme en valeur CSS
    const positionHorizontale = useTransform( baseDeplacementHorizontale, (valeur) => `${valeur}%`)

    return(
        <TooltipProvider delayDuration={100}>
            <div ref={conteneurRef}  
                onMouseEnter={() => {
                    if (!window.matchMedia("(pointer: coarse)").matches) { setEstSurvole(true)}
                }}
                onMouseLeave={() => { 
                    setEstSurvole(false), setElementSurvolePc(null) 
                }} 
                className={cn("relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]", className)}
            >
                {/* Bandeau */}
                <motion.div style={{x: positionHorizontale}} className="flex w-max items-center">
                    {[...elements, ...elements, ...elements, ...elements].map((unElement, index) => {
                        //Icone de chaqu'un des éléments du contenu
                        const Icone = unElement.icone
                        const estSelectionne = elementActifMobile === index
                        const estTooltipOuvert = estSelectionne || elementSurvolePc === index

                        //Contenu du bandeau
                        const contenuBandeau = (
                            <div onMouseEnter={() => {
                                    if (!window.matchMedia("(pointer: coarse)").matches) {
                                        setElementSurvolePc(index)
                                    }
                                }}
                                onMouseLeave={() => {
                                    if (!window.matchMedia("(pointer: coarse)").matches) {
                                        setElementSurvolePc(null)
                                    }
                                }} 
                                onClick={() => { const estTactile = window.matchMedia("(pointer: coarse)").matches
                                    if (!estTactile) return

                                    if (estSelectionne) {
                                        setElementActifMobile(null)
                                        setEstSurvole(false)
                                    } 
                                    else {
                                        setElementActifMobile(index)
                                    }
                                }} 
                                className={cn("flex items-center gap-3 transition-transform duration-300 hover:scale-105",  unElement.couleurSurvol, estSelectionne && cn("scale-105", unElement.couleurActive))}
                            >
                                
                                {Icone && <Icone className={cn("h-6 w-6 shrink-0")} aria-hidden="true"/>}
                                <span className={cn("text-base md:text-xl font-bold tracking-tight")}>
                                    {unElement.nom}
                                </span>
                            </div>
                        )

                        //Bulle d'information des élements du bandeau
                        return(
                            <div key={`${unElement.nom}-${index}`} className="px-6 md:px-10">
                                {unElement.description ? (
                                    <Tooltip open={estTooltipOuvert}>
                                        <TooltipTrigger asChild 
                                            onPointerDown={(unEvenement) => {
                                                if (!window.matchMedia("(pointer: coarse)").matches) {
                                                    unEvenement.preventDefault()
                                                }
                                            }}
                                            onClick={(unEvenement) => {
                                                if (!window.matchMedia("(pointer: coarse)").matches) {
                                                    unEvenement.preventDefault()
                                                }
                                            }}
                                        >
                                            <div>{contenuBandeau}</div>
                                        </TooltipTrigger>
                                        <TooltipContent side={positionBulleInfo} className="font-medium">
                                            <p>{unElement.description}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                ) : (
                                    contenuBandeau
                                )}
                            </div>
                        )
                    })}
                </motion.div>
            </div>
        </TooltipProvider>
    )
}