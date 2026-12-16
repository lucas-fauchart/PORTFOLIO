"use client"

//Importation
import React, { useState, useEffect } from "react"
import { Cookie } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "../ui/input"
import { Separateur } from "./separateur"
import { AnimatePresence, motion } from "framer-motion"

//Props
interface PreferencesCookies {
    essentiels: boolean
    statistiques: boolean
}

//Clé
const CLE_STOCKAGE = "preferences_cookies_site"

//Composant
export function BandeauCookies() {

    //Variable
    const [afficherBandeau, setAfficherBandeau] = useState(false)
    const [statistiques, setStatistiques] = useState(false)

    //Lancement au chargement du composant
    useEffect(() => {
        const sauvegarde = localStorage.getItem(CLE_STOCKAGE)

        if(!sauvegarde) {
            setAfficherBandeau(true)
        }
        else{
            const preferences : PreferencesCookies = JSON.parse(sauvegarde)
            setStatistiques(preferences.statistiques)
        }

        const rouvrir = () => {
            setAfficherBandeau(true)
        }

        window.addEventListener("ouvrir-gestion-cookies", rouvrir)

        return() => window.removeEventListener("ouvrir-gestion-cookies", rouvrir)
    }, [])

    //Enregistrer les choix cookies
    const enregistrerChoix = (accepterStats: boolean) => {
        const preferences : PreferencesCookies = { essentiels: true, statistiques: accepterStats }

        //Stock les préférences cookies dans le local storage
        localStorage.setItem(CLE_STOCKAGE, JSON.stringify(preferences))

        setStatistiques(accepterStats)
        window.dispatchEvent(new CustomEvent("cookies-mis-a-jour", { detail: preferences }))
        setAfficherBandeau(false)
    }

    return(
        <AnimatePresence>
            {afficherBandeau && (
            <motion.div initial={{ opacity: 0, y: 50, scale: 0.65 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.65 }} transition={{ type: "tween" }} className="fixed bottom-4 left-4 right-4 z-50 flex justify-center pointer-events-none">
                <div className="w-full max-w-2xl bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-2xl pointer-events-auto space-y-4">

                    <div className="flex items-start gap-3">
                        <div className="p-2.5 rounded-2xl bg-primary/15 text-primary shrink-0">
                            <Cookie className="w-5 h-5" aria-hidden="true"/>
                        </div>
                        {/* Titre et description */}
                        <div className="space-y-1">
                            <h3 className="font-bold text-base text-foreground">
                                Gestion de vos préférences cookies
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Nous utilisons des cookies essentiels au bon fonctionnement du site et, avec votre accord, des cookies de mesure d'audience pour améliorer votre expérience. {" "}
                                <span className="text-foreground/80 font-medium">
                                    Vous pourrez modifier ou retirer vos choix à tout moment via le lien « Gérer mes cookies » en bas de page.
                                </span>
                            </p>
                        </div>
                    </div>

                    <Separateur className="h-0.5 w-full"/>
                    
                    <div className="space-y-3 pt-3">
                        {/* Cookies nécessaires */}
                        <label className="flex items-center justify-between p-3 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors cursor-pointer">
                            <div className="space-y-0.5 pr-4">
                                <span className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
                                    Cookies strictement nécessaires
                                </span>

                                <p className="text-[11px] text-muted-foreground">
                                    Indispensables à la navigation et à la sécurité (toujours actifs).
                                </p>
                            </div>

                            <Input type="checkbox" checked disabled className="w-4 h-4 accent-primary rounded cursor-not-allowed"/>
                        </label>

                        {/* Cookies optionnels */}
                        <label className="flex items-center justify-between p-3 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors cursor-pointer">
                            <div className="space-y-0.5 pr-4">
                                <span className="text-xs sm:text-sm font-bold text-foreground">
                                    Mesure d'audience et statistiques
                                </span>

                                <p className="text-[11px] text-muted-foreground">
                                    Permet d'analyser la fréquentation du site de façon anonyme.
                                </p>
                            </div>
                            
                            <Input type="checkbox" checked={statistiques} onChange={(e) => setStatistiques(e.target.checked)} className="h-4 w-4 accent-primary rounded cursor-pointer"/>
                        </label>
                    </div>
                    
                    {/* Bouton */}
                    <div className="flex flex-col sm:flex-row items-center justify-end gap-2 pt-2">
                        <Button type="button" size="sm" onClick={() => enregistrerChoix(statistiques)} className="w-auto rounded-full py-5 px-4 text-xs cursor-pointer transition-all duration-300 horver:shadow-[0_0_20px_rgba(var(--primary), 0.30)] active:scale-95">
                            Enregistrer mes choix
                        </Button>
                    </div>
                </div>
            </motion.div>
            )}
        </AnimatePresence>
    )
}