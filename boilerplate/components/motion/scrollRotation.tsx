"use client"

//Importation
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { useRef } from "react"
import { cn } from "@/lib/utils"

interface ScrollRotationProps{
    children: React.ReactNode,
    className?: string
}

//Composant
export function ScrollRotation({children, className}: ScrollRotationProps) {

    //Variable
    const conteneurRef = useRef(null)

    const { scrollYProgress } = useScroll({
        target: conteneurRef,
        offset: ["start end", "end start"]
    })

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 15,
        restDelta: 0.001,
    })

    const rotation = useTransform(smoothProgress, [0, 1], [0, 360])

    return (
        <div ref={conteneurRef} className={cn("w-full flex justify-center", className)} >
            <motion.div style={{ rotate: rotation }} className="will-change-transform transform-gpu [backface-visibility:hidden]">
                {children}
            </motion.div>
        </div>
    );
}