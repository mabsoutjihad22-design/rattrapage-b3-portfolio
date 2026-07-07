"use client";

import { useState } from "react";
import { FaqSection } from "@/lib/mock-api";

export default function FaqComponent({ data }: { data: FaqSection }) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Partie Gauche */}
      <div>
        <span className="text-purple-600 font-bold text-sm tracking-wider uppercase block mb-2">
          {data.tagline}
        </span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
          {data.title}{" "}
          <span className="text-purple-600 block">{data.titleHighlight}</span>
        </h2>
        <p className="text-slate-500 mb-2">{data.description}</p>
        <a href={`mailto:${data.contactEmail}`} className="text-purple-600 font-medium underline">
          {data.contactEmail}
        </a>
      </div>

      {/* Partie Droite - Accordéons dynamiques */}
      <div className="space-y-4">
        {data.items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-sm transition-all">
              <button
                onClick={() => toggleFaq(item.id)}
                className="w-full flex justify-between items-center p-5 text-left font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                <span>{item.question}</span>
                <span className={`transform transition-transform text-xl text-purple-600 ${isOpen ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>
              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-48 border-t border-slate-100" : "max-h-0"}`}>
                <p className="p-5 text-slate-600 leading-relaxed text-sm bg-slate-50/50">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}