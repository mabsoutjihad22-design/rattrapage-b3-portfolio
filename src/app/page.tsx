"use client";

import { useEffect, useState } from "react";
import {
  getHero,
  getSkills,
  getPortfolio,
  getReviews,
  getCta,
  getFaq,
  getFooter,
  getSiteMeta,       // <-- Ajouté
  getNavigation,     // <-- Ajouté
  type Hero,
  type SkillsSection,
  type PortfolioSection,
  type ReviewsSection,
  type CallToAction,
  type FaqSection,
  type Footer as FooterType,
  type SiteMeta,     // <-- Ajouté
  type NavLink       // <-- Ajouté
} from "@/lib/mock-api";

import HeaderComponent from "@/components/Header"; // <-- Ajouté
import HeroComponent from "@/components/Hero";
import SkillsComponent from "@/components/Skills";
import PortfolioComponent from "@/components/Portfolio";
import ReviewsComponent from "@/components/Reviews";
import CtaComponent from "@/components/Cta";
import FaqComponent from "@/components/Faq";
import FooterComponent from "@/components/Footer";

interface AppData {
  meta: SiteMeta | null;
  navigation: readonly NavLink[];
  hero: Hero | null;
  skills: SkillsSection | null;
  portfolio: PortfolioSection | null;
  reviews: ReviewsSection | null;
  cta: CallToAction | null;
  faq: FaqSection | null;
  footer: FooterType | null;
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<AppData>({
    meta: null,
    navigation: [],
    hero: null,
    skills: null,
    portfolio: null,
    reviews: null,
    cta: null,
    faq: null,
    footer: null,
  });

  useEffect(() => {
    let isMounted = true;
    
    const fetchAllData = async () => {
      try {
        const [meta, navigation, hero, skills, portfolio, reviews, cta, faq, footer] = await Promise.all([
          getSiteMeta(),
          getNavigation(),
          getHero(),
          getSkills(),
          getPortfolio(),
          getReviews(),
          getCta(),
          getFaq(),
          getFooter(),
        ]);

        if (isMounted) {
          setData({ meta, navigation, hero, skills, portfolio, reviews, cta, faq, footer });
        }
      } catch (error) {
        console.error("Erreur lors du fetch :", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchAllData();
    return () => { isMounted = false; };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-purple-600 border-t-transparent mx-auto" />
          <p className="mt-4 text-slate-600 font-medium">Chargement du portfolio...</p>
        </div>
      </div>
    );
  }

return (
    <main className="min-h-screen bg-[#FAFAFA] text-slate-900 antialiased overflow-x-hidden scroll-smooth">
      {/* Le Header reçoit les données de navigation */}
      {data.meta && <HeaderComponent navigation={data.navigation} meta={data.meta} />}
      
      {/* On entoure chaque composant d'une div avec l'ID correspondant au href du mock */}
      {data.hero && (
        <div id="home">
          <HeroComponent data={data.hero} />
        </div>
      )}
      
      {data.skills && (
        <div id="about">
          <SkillsComponent data={data.skills} />
        </div>
      )}
      
      {data.portfolio && (
        <div id="portfolio">
          <PortfolioComponent data={data.portfolio} />
        </div>
      )}
      
      {data.reviews && (
        <div id="reviews">
          <ReviewsComponent data={data.reviews} />
        </div>
      )}
      
      {data.cta && <CtaComponent data={data.cta} />}
      
      {data.faq && (
        <div id="faq">
          <FaqComponent data={data.faq} />
        </div>
      )}
      
      {data.footer && (
        <div id="contact">
          <FooterComponent data={data.footer} />
        </div>
      )}
    </main>
  );}