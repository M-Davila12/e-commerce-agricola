import Navbar from '@/app/components/Navbar';
// Agregamos Facebook, Instagram y Twitter a las importaciones
import { MessageSquare, ShieldCheck, Zap, Leaf, Sprout, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fcfdfa] font-sans text-slate-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-[650px] flex items-center justify-center text-white overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2070" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.35] scale-105" 
          alt="Agricultura Inteligente" 
        />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="inline-block bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 px-4 py-1 rounded-full mb-6 text-emerald-300 font-bold text-sm uppercase tracking-widest">
            Innovación Universitaria • 2026
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] drop-shadow-2xl">
            Cultiva con <br />
            <span className="text-emerald-400 italic underline decoration-yellow-400">Inteligencia</span>
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 text-emerald-50/80 max-w-2xl mx-auto leading-relaxed">
            Evita errores críticos analizando incompatibilidades químicas mediante IA entrenada con fichas técnicas de cultivos.
          </p>
          <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-3xl text-xl font-black shadow-lg transition-all hover:-translate-y-1 flex items-center gap-4 mx-auto uppercase">
            <MessageSquare size={28} /> Iniciar chagptAgro
          </button>
        </div>
      </section>

      {/* SECCIÓN DE CARACTERÍSTICAS */}
      <section id="nosotros" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10">
          <FeatureCard 
            Icon={ShieldCheck} 
            title="Seguridad Química" 
            desc="Protección contra mezclas de agroquímicos incompatibles." 
          />
          <FeatureCard 
            Icon={Zap} 
            title="Análisis Veloz" 
            desc="Respuestas en segundos para no detener el trabajo en el campo." 
            iconColor="text-yellow-500"
          />
          <FeatureCard 
            Icon={Leaf} 
            title="Fichas Técnicas" 
            desc="Información respaldada por documentos oficiales de cultivos." 
          />
        </div>
      </section>

      {/* FOOTER ACTUALIZADO */}
      <footer className="bg-emerald-950 text-emerald-400 py-16 px-8 text-center border-t-8 border-yellow-400">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <Sprout className="mb-6 opacity-40" size={40} />
          
          {/* Contenedor de Redes Sociales */}
          <div className="flex gap-8 mb-10 text-emerald-400/70">
            <Facebook className="hover:text-emerald-300 cursor-pointer transition-all hover:scale-125" size={28} />
            <Instagram className="hover:text-emerald-300 cursor-pointer transition-all hover:scale-125" size={28} />
            <Twitter className="hover:text-emerald-300 cursor-pointer transition-all hover:scale-125" size={28} />
          </div>

          <p className="text-white font-bold text-lg mb-2 italic">Proyecto: Desarrollo y Gestión de Software</p>
          <p className="opacity-60 text-sm tracking-widest uppercase">Universidad de Software • 2026</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ Icon, title, desc, iconColor = "text-emerald-600" }: any) {
  return (
    <div className="bg-white p-10 rounded-[2rem] shadow-xl shadow-emerald-900/5 border border-emerald-50 hover:border-emerald-200 transition-colors group">
      <Icon className={`${iconColor} mb-6 group-hover:scale-110 transition-transform`} size={50} />
      <h3 className="text-2xl font-bold mb-4 text-emerald-950">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}