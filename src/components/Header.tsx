"use client";

import type { NavLink, SiteMeta } from "@/lib/mock-api";

interface HeaderProps {
  readonly navigation: readonly NavLink[];
  readonly meta: SiteMeta;
}

const labelTranslations: Record<string, string> = {
  "Home": "Accueil",
  "About me": "Nous connaître",
  "Portfolio": "Portfolio",
  "Reviews": "Avis",
  "FAQ": "FAQ",
  "Contact": "Contact"
};

export default function HeaderComponent({ navigation, meta }: HeaderProps) {
  
  // Fonction magique pour animer la descente
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault(); // Empêche le saut instantané
    
    // On extrait l'identifiant (ex: "/portfolio" devient "portfolio")
    const targetId = href.startsWith('/') ? href.slice(1) : href;
    const element = document.getElementById(targetId);
    
    if (element) {
      element.scrollIntoView({
        behavior: "smooth", // Force l'effet glisse fluide vers le bas
        block: "start",     // Aligne le haut de la section avec le haut de l'écran
      });
    }
  };

  return (
   <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100/80 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md shadow-purple-600/20 group-hover:bg-purple-700 transition-all duration-300">
            {meta.siteName.charAt(0)}
          </div>
          <span className="font-black text-slate-950 tracking-tight text-lg hidden sm:block">
            {meta.siteName}
          </span>
        </div>

        {/* Navigation interactive */}
        <nav className="hidden md:flex items-center space-x-1 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
          {navigation.map((link) => {
            const translatedLabel = labelTranslations[link.label] || link.label;

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)} // Déclenche le scroll JavaScript
                className="px-4 py-2 text-sm font-bold text-slate-600 rounded-xl hover:text-purple-600 hover:bg-white hover:shadow-sm transition-all duration-300 ease-out"
              >
                {translatedLabel}
              </a>
            );
          })}
        </nav>

        {/* Bouton Contact de droite */}
        <div>
          <a
            href={meta.contactButtonHref}
            onClick={(e) => handleScroll(e, meta.contactButtonHref)} // Fonctionne aussi pour le bouton principal
            className="inline-flex items-center justify-center px-6 py-2.5 bg-slate-950 text-white font-bold text-sm rounded-xl hover:bg-purple-600 shadow-md transition-all duration-300 hover:scale-[1.03]"
          >
            {meta.contactButtonText}
          </a>
        </div>

      </div>
    </header>
  );
}