"use client"

//Importation
import { useTheme } from "next-themes"
import { useEffect } from "react"

//Composant
export function ThemeCouleur() {

    //Variable
    const { resolvedTheme } = useTheme()

    useEffect(() => {
        const couleur = resolvedTheme === "dark" ? "#0a0a0a" : "#ffffff"

        const metaThemeColor = document.querySelector('meta[name="theme-color"]')

        metaThemeColor?.setAttribute("content", couleur)

    }, [resolvedTheme])

    return null
}