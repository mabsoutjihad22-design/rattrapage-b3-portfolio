import type { Footer } from "@/lib/mock-api";

export default function FooterComponent({ data }: { readonly data: Footer }) {
  return (
    <footer className="bg-white border-t border-slate-100 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        
        {/* Ligne principale du Footer */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 pb-12 border-b border-slate-100">
          
          {/* Section gauche : Avatar + Titre d'accroche */}
          <div className="flex items-center space-x-5">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-purple-100 p-0.5 bg-white shadow-md shrink-0">
              <img 
                src="/jihad.jpeg"  
                alt="Avatar étudiant" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight max-w-sm leading-tight">
              {data.title}
            </h3>
          </div>

          {/* Section droite : Les boutons d'action noirs vus sur la vidéo */}
          <div className="flex flex-wrap gap-4 w-full lg:w-auto">
            {data.buttons.map((btn) => (
              <a
                key={btn.id}
                href={btn.href}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-3 px-6 py-4 bg-slate-950 text-white rounded-2xl text-sm font-bold hover:bg-purple-600 shadow-md shadow-slate-950/10 hover:shadow-purple-600/20 transition-all duration-300 hover:scale-[1.02]"
              >
                {btn.label}
                <span className="text-xs opacity-60">↗</span>
              </a>
            ))}
          </div>

        </div>

        {/* Ligne inférieure : Copyrights et Contact rapide */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-400 font-medium">
          <div className="flex items-center gap-1">
            <span>{data.madeWith}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{data.contactLabel}</span>
            <a 
              href={`mailto:${data.contactEmail}`} 
              className="text-purple-600 font-bold hover:underline transition-all"
            >
              {data.contactEmail}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}