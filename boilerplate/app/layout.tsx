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

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DevWeb | Agence de développement web.",
    template: "%s | Agence DevWev",
  },
  description: "DevWeb est une entreprise fictive de développement de site web.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DevWeb"
  },
  verification: {
    google: 'qyr0gjKCjf8ejdCa6qUCB-58fijIYbloWEeBSVLdt40'
  },
  openGraph:{
    siteName: "DevWeb",
    title: "DevWeb | Agence de développement web.",
    description: "DevWeb est une entreprise fictive de développement de site web.",
    url: "https://devweb-entreprise-fictive.vercel.app/",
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
  themeColor: "#0a0a0a",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/>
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
