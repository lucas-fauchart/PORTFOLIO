"use client"

import { useEffect } from "react"

export function ProtectionContenu(){
    useEffect(() => {
        const bloquerClicDroit = (e: MouseEvent) => e.preventDefault()
        const bloquerGlisser = (e: DragEvent) => e.preventDefault()

        document.addEventListener("contextmenu", bloquerClicDroit)
        document.addEventListener("dragstart", bloquerGlisser)

        return() => {
            document.removeEventListener("contextmenu", bloquerClicDroit)
            document.removeEventListener("dragstart", bloquerGlisser)
        }
    }, [])

    return null
}