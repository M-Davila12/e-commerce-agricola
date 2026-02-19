// src/app/nosotros/page.tsx
import Navbar from '@/app/components/Navbar';

export default function NosotrosPage() {
  const valores = [
    { title: "Innovación", desc: "Aplicamos las últimas tecnologías de software para optimizar el rendimiento del campo." },
    { title: "Sustentabilidad", desc: "Promovemos el uso responsable de insumos para proteger el futuro de nuestra tierra." },
    { title: "Calidad", desc: "Solo ofrecemos productos certificados que garantizan resultados en cada cosecha." }
  ];

  return (
    <div className="min-h-screen bg-[#fcfdfa]">
      <Navbar />
      
      <main className="max-w-5xl mx-auto py-20 px-8">
        {/* Encabezado Principal */}
        <section className="text-center mb-20">
          <span className="text-emerald-600 font-black tracking-widest uppercase text-sm">Nuestra Misión</span>
          <h1 className="text-5xl font-black text-emerald-950 mt-4 mb-6 leading-tight">
            Impulsando el futuro de la <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-yellow-500">
              Agricultura Inteligente
            </span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            En <strong>IAFarming</strong>, nacimos con la visión de cerrar la brecha entre la tecnología avanzada y el trabajo arduo en el campo. Somos un equipo apasionado por el desarrollo de software dedicado a facilitar el acceso a insumos de alta calidad.
          </p>
        </section>

        {/* Sección de Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {valores.map((valor, index) => (
            <div key={index} className="bg-white p-8 rounded-[2rem] border border-emerald-50 shadow-xl shadow-emerald-900/5">
              <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 font-black">
                0{index + 1}
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-3">{valor.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{valor.desc}</p>
            </div>
          ))}
        </div>

        {/* Banner Informativo */}
        <section className="bg-emerald-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-4 text-emerald-50">¿Por qué elegirnos?</h2>
            <p className="text-emerald-100/80 mb-8 max-w-xl mx-auto font-medium">
              Actualmente estamos trabajando en integrar soluciones de Inteligencia Artificial para el monitoreo de cultivos, transformando este e-commerce en una herramienta integral para el campesino moderno.
            </p>
            <button className="bg-yellow-400 hover:bg-yellow-300 text-emerald-950 px-8 py-4 rounded-2xl font-black transition-all transform hover:scale-105 active:scale-95 uppercase text-sm tracking-widest">
              Contáctanos ahora
            </button>
          </div>
          {/* Decoración abstracta */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full -mr-20 -mt-20 opacity-50 shadow-inner"></div>
        </section>
      </main>
    </div>
  );
}