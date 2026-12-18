import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { BarreNavigation } from "@/components/common/barreNavigation";
import { PiedPage } from "@/components/common/piedPage";
import { ThemeProvider } from "@/components/themeProvider"
import { ApparitionFonduHautProps } from "@/components/motion/apparitionFonduHaut";
import { BandeauCookies } from "@/components/custom/bandeauCookies";
import { GestionnaireScripts } from "@/components/custom/gestionnaireScripts";
import { ProtectionContenu } from "@/components/custom/protectionContenu";
import { Toaster } from "@/components/ui/sonner";
import { ThemeCouleur } from "@/components/custom/themeCouleur";
import { Zalando_Sans_SemiExpanded, Lora, JetBrains_Mono } from "next/font/google";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const fontSans = Zalando_Sans_SemiExpanded({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontSerif = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Lucas Fauchart | Développeur Web",
    template: "%s | Développeur Web",
  },
  description: "Création de sites internet sur-mesure, rapides et optimisés pour booster l'activité des professionnels.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Lucas Fauchart | Développeur Web"
  },
  verification: {
    google: ''  //----------------NE PAS OUBLIER------------------
  },
  openGraph:{
    siteName: "Lucas Fauchart",
    title: "Lucas Fauchart | Développeur Web",
    description: "Création de sites internet sur-mesure, rapides et optimisés pour booster l'activité des professionnels.",
    url: "", //----------------NE PAS OUBLIER------------------
    type: "website",
  }
};

const jsonLd = {
  "@context" : "https://schema.org",
  "@type": "WebSite",
  name: "DevWeb",
  alternateName: ["Agence DevWeb", "DevWeb Paris", "Agence DevWeb Paris", "Agence Paris"],
  url: "https://devweb-entreprise-fictive.vercel.app"
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#16111f",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("h-full", "antialiased", fontMono.variable, fontSans.variable, fontSerif.variable, "font-sans", inter.variable)}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/>
        <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none bg-quadrillage"/>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <BarreNavigation/>
          <main>
            {children} 
            <ThemeCouleur/>
            <BandeauCookies/>
            <GestionnaireScripts/>
            <ProtectionContenu/>
            <Toaster position="bottom-right" richColors/> 
          </main>
          <ApparitionFonduHautProps>
            <PiedPage/>
          </ApparitionFonduHautProps> 
        </ThemeProvider>
      </body>
    </html>
  );
}
