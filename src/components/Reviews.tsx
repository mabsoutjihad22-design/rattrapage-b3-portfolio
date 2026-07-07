"use client";

import { useState } from "react";
import { ReviewsSection } from "@/lib/mock-api";

export default function ReviewsComponent({ data }: { data: ReviewsSection }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    if (currentIndex < data.items.length - 3) { // Affiche 3 cartes à la fois sur desktop
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevReview = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-12">{data.title}</h2>
        
        {/* Grille / Conteneur coulissant */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 transition-transform duration-500">
          {data.items.slice(currentIndex, currentIndex + 3).map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between items-center text-center relative group hover:shadow-md transition-shadow">
              <img 
                src={review.avatarUrl} 
                alt={review.author} 
                className="w-16 h-16 rounded-full border-2 border-purple-100 mb-4"
              />
              <p className="text-slate-600 italic text-sm mb-6 leading-relaxed">"{review.quote}"</p>
              <div>
                <h4 className="font-bold text-slate-800">{review.author}</h4>
                <p className="text-xs text-slate-400">{review.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Boutons de navigation (Flèches de la vidéo) */}
        <div className="flex justify-center space-x-4 mt-8">
          <button 
            onClick={prevReview} 
            disabled={currentIndex === 0}
            className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-colors"
          >
            ←
          </button>
          <button 
            onClick={nextReview} 
            disabled={currentIndex >= data.items.length - 3}
            className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-colors"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}