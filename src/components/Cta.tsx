import type { CallToAction } from "@/lib/mock-api";

interface CtaProps {
  readonly data: CallToAction;
}

export default function CtaComponent({ data }: CtaProps) {
  return (
    <section className="my-16 max-w-5xl mx-auto px-6">
      <div className="bg-purple-600 text-white rounded-[32px] p-12 text-center md:text-left md:flex justify-between items-center shadow-xl shadow-purple-600/10 relative overflow-hidden group">
        
        {/* Effet visuel d'arrière-plan */}
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-purple-500 rounded-full blur-2xl opacity-50 group-hover:scale-110 transition-transform duration-500" />
        
        <div className="space-y-3 max-w-xl z-10 relative">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">{data.title}</h2>
          <p className="text-purple-100 text-base leading-relaxed">
            {data.description}{" "}
            <span className="font-extrabold underline text-white decoration-emerald-400 decoration-2">
              {data.highlight}
            </span>.
          </p>
        </div>

        <div className="mt-8 md:mt-0 z-10 relative shrink-0">
          <a
            href={data.buttonHref}
            className="inline-flex items-center justify-center px-8 py-4 bg-emerald-400 text-slate-950 font-black rounded-2xl hover:bg-emerald-300 transition-all duration-300 shadow-lg shadow-emerald-400/20 hover:scale-[1.04] active:scale-[0.98]"
          >
            {data.buttonText} <span className="ml-2 text-xs">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}