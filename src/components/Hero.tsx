"use client";

import type { Hero } from "@/lib/mock-api";
import Image from "next/image";

export default function HeroComponent({ data }: { readonly data: Hero }) {
  return (
    <section className="relative py-28 max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
      {/* Background blobs subtils */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-100/30 rounded-full blur-3xl -z-10" />

      {/* Gauche : Textes & Réseaux Sociaux */}
      <div className="md:col-span-7 space-y-6">
        <span className="text-purple-600 text-sm font-extrabold tracking-widest uppercase bg-purple-50 px-3 py-1 rounded-full inline-block">
          {data.greeting}
        </span>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
          I'm <span className="text-purple-600">{data.name}</span>, <br />
          <span className="text-slate-800 font-extrabold">{data.role}</span>
        </h1>
        <p className="text-slate-500 text-lg md:text-xl font-normal leading-relaxed max-w-xl">
          {data.description}
        </p>
        
        {/* Liens avec design en pilule/cercle de la vidéo */}
        <div className="flex flex-wrap gap-4 pt-4">
          {data.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm font-bold text-sm text-slate-800 hover:border-purple-600 hover:text-purple-600 hover:shadow-md transition-all duration-300"
              title={social.label}
            >
              {social.label.substring(0, 2)}
            </a>
          ))}
        </div>
      </div>

      {/* Droite : Avatar local sécurisé pour Next.js */}
      <div className="md:col-span-5 flex justify-center relative">
        <div className="relative w-80 h-80 md:w-96 md:h-96">
          {/* Cercle graphique arrière plan */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-indigo-400 rounded-full scale-[0.95] translate-y-2 opacity-10 animate-pulse" />
          
          {/* Cadre de l'image */}
          <div className="absolute inset-0 rounded-full border-[6px] border-white shadow-2xl overflow-hidden bg-slate-100">
            <Image 
              src="/jihad.jpeg" 
              alt={data.name}
              fill
              sizes="(max-width: 768px) 320px, 384px"
              priority
              className="object-cover scale-105 hover:scale-110 transition-transform duration-500" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}