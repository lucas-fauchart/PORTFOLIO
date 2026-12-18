"use client"
 
//Importation
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowDown, Dot, FolderBookmark, Send } from "lucide-react"
import { motion } from "framer-motion"

//Composant
export function Introduction() {
    
    //Variable
    const router = useRouter()

    //Handle de redirection 
    const handleRedirectionProjet = () => {
        router.push("/#projet")
    }

    const handleRedirectionMeContacter = () => {
        router.push("/#me-contacter")
    }

    return(
        <section id="accueil" className="relative scroll-mt-32 min-h-[calc(100vh-64px)] w-full flex flex-col items-center justify-center px-6 md:px-24 py-16 overflow-hidden">
           
            <div className="flex flex-col space-y-10 sm:space-y-18 max-w-4xl text-center z-10">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{duration: 0.4, delay: 0.2, ease: "easeOut" }} className="inline-flex items-center mx-auto w-fit gap-2 px-3 py-1 rounded-full border border-chart-1 bg-chart-2 text-xs font-medium text-muted-foreground shadow-sm">
                    <Dot strokeWidth={10} className="w-3.5 h-3.5 text-chart-1"/>
                    <span className="text-chart-1">Disponible pour de nouveaux projets</span>
                </motion.div>

                <div className="space-y-4 sm:space-y-8">
                    <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }} className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1]">
                        Créateur d’expériences {" "}
                        <motion.span animate={{backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]}} transition={{duration: 5, repeat: Infinity, ease: "easeOut",}} style={{backgroundImage: "linear-gradient(90deg, #5410b4 0%, #9b51e0 30%, #e5fe0c 65%, #541cb4 100%)", backgroundSize: "200% auto"}} className="bg-clip-text text-transparent">
                            web moderne
                        </motion.span>
                        {" "} sur mesure.
                    </motion.h1>

                    <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }} className="text-base md:text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                        "De la conception à la mise en ligne, je vous accompagne de A à Z pour créer un site clé en main, moderne et rapide, qui valorise votre savoir-faire et attire de nouveaux clients."
                    </motion.p>
                </div>

                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }} className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
                    <Button onClick={handleRedirectionProjet} size="lg" className="gap-2 h-12 px-6 text-base group/btn relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(217,242,36,0.2)] hover:bg-primary active:scale-95" aria-label="Voir mes réalisations">
                        Voir mes réalisations 
                        <span className="relative inline-flex w-4 h-4 items-center justify-center">
                            <FolderBookmark className="w-4 h-4 transition-all duration-500 ease-out group-hover/btn:opacity-0 group-hover/btn:rotate-45 group-hover/btn:scale-75" aria-hidden="true"/>
                            <ArrowDown className="w-4 h-4 absolute inset-0 opacity-0 -rotate-90 scale-75 transition-all duration-500 ease-out group-hover/btn:opacity-100 group-hover/btn:rotate-0 group-hover/btn:scale-100 group-hover/btn:translate-x-0.5"/>
                        </span>
                    </Button>
                    <Button onClick={handleRedirectionMeContacter} size="lg" className="h-12 px-6 text-base bg-secondary group/btn hover:shadow-[0_0_15px_rgba(89,30,180,0.45)] transition-all duration-300 hover:bg-secondary text-foreground active:scale-95" aria-label="Me contacter">
                        Me contacter 
                        <span className="relative inline-flex w-4 h-4 group/btn relative overflow-hidden items-center justify-center" >
                            <Send className="w-4 h-4 transition-all duration-500 ease-out group-hover/btn:opacity-0 group-hover/btn:rotate-45 group-hover/btn:scale-75" aria-hidden="true"/>
                            <ArrowDown className="w-4 h-4 absolute inset-0 opacity-0 -rotate-90 scale-75 transition-all duration-500 ease-out group-hover/btn:opacity-100 group-hover/btn:rotate-0 group-hover/btn:scale-100 group-hover/btn:translate-x-0.5"/>
                        </span>
                    </Button>
                </motion.div>
            </div>
        </section>
    )
}