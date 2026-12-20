"use client"

//Importation
import Link from "next/link"
import { useRouter } from "next/navigation"
import React from "react"
import { Menu, Send, ArrowDown, FolderBookmark, Toolbox, UserRound, House } from "lucide-react"
import { motion } from "framer-motion"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useIsIosPwa } from "@/hooks/useIsIosPwa";
import { cn } from "cn";
import Image from "next/image"

//Liste des catégories
const categories = [
    { label: "Accueil", href: "/#accueil", icone: House },
    { label: "Projets", href:"/#projets", icone: FolderBookmark  },
    { label: "Services", href:"/#services", icone: Toolbox  },
    { label: "A propos", href:"/#a-propos", icone: UserRound  },
]

//Composant
export function BarreNavigation(){
    //Variable
    const router = useRouter()
    const isIosPwa = useIsIosPwa()

    //Handle redirection
    const handleRedirectionMeContacter = () => {
        router.push("/#me-contacter")
    }

    const handleSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault()

        const element = document.getElementById(id)

        if (element) {
            element.scrollIntoView({ behavior: "smooth" })

            window.history.pushState(null, "", `#${id}`)
        }
    }

    return(
        <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="sticky top-9 z-50 w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] md:w-[calc(100%-6rem)] lg:w-full border rounded-full max-w-4xl mx-auto backdrop-blur px-2 md:px-2 pt-[env(safe-area-inset-top)] overflow-hidden">

            {/* Halo lumineux */}
            <motion.div aria-hidden="true" initial={{ x: "-100%", opacity: 0 }} animate={{ x: "200%", opacity: [1, 1, 1, 1] }} transition={{ duration: 1.8, delay: 0.35, ease: [0.22, 1, 0.22, 1] }} className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-primary/20 to-transparent"/>
        
            <div className="container mx-auto flex h-16 items-center justify-between px-4">

                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2 font-extrabold text-lg md:text-xl tracking-tight">
                    <Image src="/images/logo/logo-LF.png" alt="Logo avec les initiales LF." width={500} height={500} className="h-9 md:h-10 w-auto object-contain rounded-lg transition-transform duration-300 hover:shadow-[0_0_15px_rgba(89,30,180,0.45)] hover:scale-95 active:scale-95"/>
                    <span>Lucas</span><span className="text-foreground/50">Fauchart</span>
                </Link>

                {/* Navigation PC */}
                <NavigationMenu className="hidden lg:flex">
                    <NavigationMenuList className="gap-1">
                        {categories.map((uneCategorie, index) => (
                            <motion.div key={uneCategorie.label} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.1, ease: "easeOut"}}> 
                                <NavigationMenuItem> 
                                    <NavigationMenuLink asChild className={`${navigationMenuTriggerStyle()} relative bg-transparent hover:bg-tranparent text-muted-foreground hover:text-foreground transition-colors cursor-pointer py-2 group/link`}>
                                        <a href={uneCategorie.href}>
                                            {uneCategorie.label}
                                            <span className="absolute bottom-1 left-2 right-2 h-[2px] bg-primary scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300 origin-center ease-out"/>
                                        </a>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            </motion.div>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>

                {/* Bouton d'action PC */}
                <motion.div className="hidden lg:flex items-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.4}}>
                    <Button size="sm" onClick={handleRedirectionMeContacter} className="gap-2 p-4 group/btn relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_15px_rgba(217,242,36,0.2)] hover:bg-primary active:scale-95" aria-label="Me contacter">
                        <span>Me contacter</span> 
                        <span className="relative inline-flex w-4 h-4 items-center justify-center">
                            <Send className="w-4 h-4 transition-all duration-500 ease-out group-hover/btn:opacity-0 group-hover/btn:rotate-45 group-hover/btn:scale-75"/>
                            <ArrowDown className="w-4 h-4 absolute inset-0 opacity-0 -rotate-90 scale-75 transition-all duration-500 ease-out group-hover/btn:opacity-100 group-hover/btn:rotate-0 group-hover/btn:scale-100 group-hover/btn:translate-x-0.5" aria-hidden="true"/>
                        </span>
                    </Button>
                </motion.div>

                {/* Navigation mobile */}
                <div className="flex lg:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            {/* Ouverture menu */}
                            <Button variant="ghost" size="icon" aria-label="Ouvrir le menu" className="active:scale-95 hover:bg-transparent active:bg-transparent">
                                <Menu className="size-5" aria-hidden="true"/>
                            </Button>
                        </SheetTrigger>

                        <SheetContent side="left" className={cn("w-[300px] bg-background", isIosPwa && "pt-12")}>
                            <SheetTitle className="text-left font-extrabold text-xl border-b py-4 pl-4">
                                <Image src="/images/logo/logo-LF.png" alt="Logo avec les initiales LF." width={500} height={500} className="h-9 md:h-10 w-auto object-contain rounded-lg transition-transform duration-300 active:scale-95"/>
                            </SheetTitle>

                            <nav className="flex flex-col space-y-3 mt-6">
                                {categories.map((uneCategorie, index ) => {
                                    const Icone = uneCategorie.icone
                                    return(
                                        <motion.div key={uneCategorie.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 260, damping: 22, delay: index * 0.10 }}>
                                            <SheetClose asChild>
                                                <a href={uneCategorie.href} className="text-lg transition-colors py-2 pl-4 relative block w-fit group/mobile-link transition-transform duration-300 active:scale-95">
                                                    <span className="flex flex-row items-center justify-center gap-2" aria-hidden="true">
                                                        <Icone className="w-5 h-5"/> 
                                                        {uneCategorie.label}
                                                    </span>
                                                </a>
                                            </SheetClose>
                                        </motion.div>
                                    )
                                })}
                                
                                <div className="flex flex-col space-y-2 mt-6">
                                    <motion.div className=" mx-auto" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: 0.5 }}>
                                        <SheetClose asChild>
                                            <Button onClick={handleRedirectionMeContacter} className="w-full gap-2 px-6 py-4 hover:bg-primary active:scale-95" aria-label="Me contacter">
                                                Me contacter <Send className="w-4 h-4" aria-hidden="true"/>
                                            </Button>
                                        </SheetClose>
                                    </motion.div>
                                </div>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </motion.header>
    )
}