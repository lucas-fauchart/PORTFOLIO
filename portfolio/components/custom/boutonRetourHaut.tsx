"use client"

//Importation
import React, { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatePresence, motion } from "framer-motion"

import { Button } from "@/components/ui/button"

//Composant
export function BoutonRetourHaut() {
    //Variable
    const [visible, setVisible] = useState(false)

    //Lancement au chargement du composant
    useEffect(() => {
        const verifierScroll = () => {
            setVisible(window.scrollY > 200)
        }

        window.addEventListener("scroll", verifierScroll, { passive: true })
        return() => window.removeEventListener("scroll", verifierScroll)
    }, [])

    const remonterEnHaut = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return(
        <AnimatePresence>
            {visible && (
                //Bouton
                <motion.div initial={{ opacity: 0, scale: 0.6, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.6, y: 20 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} whileTap={{ scale: 0.92 }} className="fixed bottom-10 right-6 z-50">
                    <Button type="button" size="icon" onClick={remonterEnHaut} aria-label="Remonter en haut de la page" className={cn("h-12 w-12 rounded-full shadow-lg cursor-pointer")}>
                        <ArrowUp className="w-5 h-5" aria-hidden="true"/>
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    )
}