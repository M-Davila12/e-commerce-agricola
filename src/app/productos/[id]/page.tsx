// src/app/productos/[id]/page.tsx
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
// Asegúrate de que la ruta a tu Navbar sea la correcta
import Navbar from "@/app/components/Navbar"; 
import { ArrowLeft, ShoppingCart, CreditCard, ShieldCheck } from "lucide-react";

export default async function ProductoDetallePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  // Buscamos el producto en la base de datos
  const producto = await prisma.producto.findUnique({
    where: { id: resolvedParams.id }
  });

  // Si alguien pone un ID falso en la URL, mandamos un error 404
  if (!producto) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-[#fcfdfa] font-sans text-slate-900">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-12 px-8">
        {/* Botón de regreso */}
        <Link href="/productos" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-800 font-bold mb-10 transition-colors group">
          <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={20} /> 
          Volver al catálogo
        </Link>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          
          {/* COLUMNA IZQUIERDA: Imagen Grande */}
          <div className="bg-white rounded-[3rem] p-10 border border-emerald-100 shadow-2xl shadow-emerald-900/5 aspect-square flex items-center justify-center relative overflow-hidden group">
            <img 
              src={producto.imagen || 'https://placehold.co/600x600?text=Sin+Imagen'} 
              alt={producto.nombre} 
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" 
            />
          </div>

          {/* COLUMNA DERECHA: Detalles e Interacción */}
          <div>
            <div className="mb-6">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                {producto.categoria || "Insumo Agrícola"}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-emerald-950 mb-4 leading-tight">
              {producto.nombre}
            </h1>
            
            <p className="text-4xl font-black text-emerald-600 mb-8">
              ${producto.precio.toFixed(2)}
            </p>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-8">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">Especificaciones Técnicas</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                {producto.descripcion || "Este producto no cuenta con una descripción detallada por el momento. Consulte con nuestro equipo para más información técnica sobre su aplicación."}
              </p>
            </div>

            {/* Información de Stock y Código */}
            <div className="flex flex-wrap gap-8 mb-10 p-6 bg-emerald-50/50 rounded-2xl border border-emerald-100">
              <div>
                <p className="text-emerald-800/60 font-bold mb-1 uppercase tracking-wider text-[10px]">Disponibilidad en Almacén</p>
                <p className={`font-black text-lg ${producto.stock > 0 ? 'text-emerald-700' : 'text-red-500'}`}>
                  {producto.stock > 0 ? `✅ ${producto.stock} unidades listas para envío` : '❌ Agotado temporalmente'}
                </p>
              </div>
              {producto.codigoBarras && (
                <div>
                  <p className="text-emerald-800/60 font-bold mb-1 uppercase tracking-wider text-[10px]">Código SKU (Barras)</p>
                  <p className="font-mono text-slate-700 font-bold text-lg">{producto.codigoBarras}</p>
                </div>
              )}
            </div>

            {/* BOTONES DE ACCIÓN */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                disabled={producto.stock === 0} 
                className={`flex-1 py-5 rounded-2xl font-black transition-all shadow-lg flex justify-center items-center gap-3 uppercase text-sm tracking-widest ${producto.stock > 0 ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 shadow-emerald-200/50 active:scale-95' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
              >
                <ShoppingCart size={22} /> Agregar al Carrito
              </button>
              
              <button 
                disabled={producto.stock === 0} 
                className={`flex-1 py-5 rounded-2xl font-black transition-all shadow-lg flex justify-center items-center gap-3 uppercase text-sm tracking-widest ${producto.stock > 0 ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-600/30 active:scale-95' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
              >
                <CreditCard size={22} /> Comprar Ahora
              </button>
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500 font-medium">
              <ShieldCheck size={18} className="text-emerald-600" />
              Garantía de calidad chagptAgro en cada compra.
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}