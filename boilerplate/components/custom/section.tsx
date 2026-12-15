"use client"

//Importation
import React from "react";
import {cn } from "@/lib/utils"

//Props
interface SectionProps {
    children : React.ReactNode
    sectionClassName?: string;
    containerClassName?: string;
}

//Composant
export function Section({ children, sectionClassName, containerClassName, ...props}: SectionProps){
    return(
        <section className={cn("w-full py-16 md:py-24", sectionClassName)} {...props}>
            <div className={cn("container mx-auto px-4 max-w-6xl", containerClassName)}>
                {children}
            </div>
        </section>
    )
}