import type { PortfolioSection } from "@/lib/mock-api";

export default function PortfolioComponent({ data }: { readonly data: PortfolioSection }) {
  return (
    <section className="py-24 max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-black text-center text-slate-900 tracking-tight mb-16">
        {data.title}
      </h2>
      <div className="space-y-16">
        {data.items.map((project, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={project.id}
              className={`flex flex-col lg:flex-row gap-12 p-8 md:p-12 rounded-[32px] items-center transition-all duration-300 shadow-sm border border-black/5 ${
                isEven ? "bg-[#E6F4F1]" : "bg-[#F0E6F7]"
              }`}
            >
              {/* Infos Projet */}
              <div className="flex-1 space-y-5 order-2 lg:order-1">
                <div className="flex flex-wrap gap-2">
                  {project.badges.map((badge) => (
                    <span 
                      key={badge} 
                      className="px-4 py-1.5 bg-white text-slate-700 text-xs font-bold rounded-full shadow-sm"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">{project.title}</h3>
                <p className="text-slate-600 text-base leading-relaxed">{project.description}</p>
                <div className="pt-2">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-purple-600 text-white font-bold text-sm rounded-2xl hover:bg-purple-700 shadow-lg shadow-purple-600/20 hover:shadow-xl hover:scale-[1.02] transition-all"
                  >
                    {project.buttonText}
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>

              {/* Aperçu Image Incliné (Effet Figma de la vidéo) */}
              <div className="flex-1 w-full order-1 lg:order-2 overflow-hidden flex justify-center">
                <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-64 md:h-72 object-cover" 
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}