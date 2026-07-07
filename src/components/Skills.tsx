import type { SkillsSection } from "@/lib/mock-api";

export default function SkillsComponent({ data }: { readonly data: SkillsSection }) {
  return (
    <section className="py-24 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
      
      {/* Côté Gauche : Le nuage de logos flottants amélioré */}
      <div className="lg:col-span-5 flex justify-center items-center relative h-[350px]">
        {/* Cercle central décoratif */}
        <div className="absolute w-64 h-64 rounded-full bg-purple-50/60 blur-xl" />
        
        {/* Logo Central (Figma) */}
        <div className="absolute z-10 w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center p-4 border border-slate-100 hover:scale-110 transition-transform duration-300">
          <svg viewBox="0 0 38 57" className="w-10 h-10"><path fill="#F24E1E" d="M19 0v19h19V0z"/><path fill="#A259FF" d="M0 19v19h19V19z"/><path fill="#1ABC9C" d="M0 0v19h19V0z"/><path fill="#19BC9C" d="M19 19v19h19V19z"/><path fill="#FF7262" d="M19 38V19h19v19z"/><path fill="#5551FF" d="M0 38a19 19 0 0 0 19 19V38z"/></svg>
        </div>

        {/* Logo Supérieur Gauche (Webflow) */}
        <div className="absolute top-4 left-12 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center p-3 border border-slate-100 animate-bounce [animation-duration:4s]">
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-blue-600" fill="currentColor"><path d="M23.2 5.5l-2.4 8.7c-.1.5-.4.8-.8.8h-.1c-.4 0-.7-.2-.9-.6L16.2 8l-2.8 6.4c-.2.4-.5.6-.9.6h-.1c-.4 0-.7-.3-.8-.7L8.3 5.4c-.1-.5.1-.9.6-1h.2c.4 0 .8.3.9.7l2.2 7.8 2.6-6c.2-.4.5-.6.9-.6h.1c.4 0 .7.2.9.6l2.3 5.3 1.9-7c.1-.4.5-.7.9-.7h.2c.5.1.7.5.6 1zM7.5 4.4h-.2c-.4 0-.8.3-.9.7L3.7 15c-.1.4-.4.6-.8.6H.9c-.5 0-.9.4-.9.9s.4.9.9.9h2.3c.9 0 1.6-.6 1.9-1.4l2.4-8.8c.1-.5-.1-.9-.6-1.2z"/></svg>
        </div>

        {/* Logo Supérieur Droit (React / Next) */}
        <div className="absolute top-8 right-12 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center p-3 border border-slate-100 animate-bounce [animation-duration:5s]">
          <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1"><circle r="2.05" fill="currentColor"/><ellipse rx="11" ry="4.2"/><ellipse rx="11" ry="4.2" transform="rotate(60)"/><ellipse rx="11" ry="4.2" transform="rotate(120)"/></svg>
        </div>

        {/* Logo Inférieur Gauche (Zapier ou similaire) */}
        <div className="absolute bottom-6 left-16 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center p-3 border border-slate-100 animate-bounce [animation-duration:4.5s]">
          <div className="w-6 h-6 bg-orange-500 rounded-md flex items-center justify-center text-white font-black text-xs">Z</div>
        </div>

        {/* Logo Inférieur Droit (Tailwind) */}
        <div className="absolute bottom-10 right-16 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center p-3 border border-slate-100 animate-bounce [animation-duration:3.8s]">
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-sky-400" fill="currentColor"><path d="M12 6.036c-2.286 0-3.428 1.143-3.428 3.429 0 2.285 1.142 3.428 3.428 3.428m0-10.286c-2.286 0-3.428 1.143-3.428 3.429 0 2.285 1.142 3.428 3.428 3.428m6.857-3.429c-2.286 0-3.428 1.143-3.428 3.429 0 2.285 1.142 3.429 3.428 3.429m0-6.857c-2.286 0-3.428 1.143-3.428 3.428 0 2.286 1.142 3.429 3.428 3.429"/></svg>
        </div>
      </div>

      {/* Côté Droit : Les cartes de compétences inclinées vues sur la vidéo */}
      <div className="lg:col-span-7">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-10">{data.title}</h2>
        <div className="space-y-5 -rotate-1 transform origin-top-left">
          {data.items
            .slice()
            .sort((a, b) => a.position - b.position)
            .map((skill) => (
              <div 
                key={skill.id} 
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md shadow-purple-900/5 hover:-rotate-1 hover:translate-x-3 hover:shadow-lg transition-all duration-300 flex items-start gap-5"
              >
                <div className="text-xl font-black text-purple-600/40 bg-purple-50/80 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                  {String(skill.position).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg tracking-tight">{skill.title}</h3>
                  <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">{skill.description}</p>
                </div>
              </div>
            ))}
        </div>
      </div>

    </section>
  );
}