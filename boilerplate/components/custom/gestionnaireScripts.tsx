"use client"

import { useEffect, useState } from "react"
import Script from "next/script"

const GOOGLE_ANALYTICS_ID = process.env.NEXT_GOOGLE_ANALYTICS_ID

export function GestionnaireScripts() {
    const [autoriseStats, setAutoriseStats] = useState(false)
    
    useEffect(() => {
        const verifierConsentement = () => {
            const brut = localStorage.getItem("preferences_cookies_site")
            if (brut) {
                const preferences = JSON.parse(brut)
                setAutoriseStats(Boolean(preferences.statistiques))
            }
        }

        verifierConsentement()
        window.addEventListener("cookies-mis-a-jour", verifierConsentement)
        return() => window.removeEventListener("cookies-mis-a-jour", verifierConsentement)
    }, [])

    if(!autoriseStats) return null

    return(
        <>
            <Script src={`https://googletagmanager.com${GOOGLE_ANALYTICS_ID}`} strategy="afterInteractive"/>
            <Script id="google-analytics-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];           
                    function gtag(){dataLayer.push(arguments);}           
                    gtag('js', new Date());           
                    gtag('config', '${GOOGLE_ANALYTICS_ID}', {             
                        anonymize_ip: true           
                    });        
                `}
            </Script>
        </>
    )
}