"use client";

import Link from "next/link";

interface ProductoProps {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
  descripcion: string;
  stock: number;
}

export default function ProductoCard({ id, nombre, precio, imagen, descripcion, stock }: ProductoProps) {
  
  // SOLUCIÓN: Validamos estrictamente que la imagen no sea un string vacío
  const imagenValida = imagen && imagen.trim() !== "" 
    ? imagen 
    : 'https://placehold.co/400x400?text=Sin+Imagen';

  return (
    <div className="bg-white border border-emerald-100 rounded-[2.5rem] p-6 shadow-lg shadow-emerald-900/5 hover:shadow-2xl hover:border-emerald-300 transition-all group flex flex-col h-full">
      
      <Link href={`/productos/${id}`} className="block flex-grow cursor-pointer">
        <div className="aspect-square overflow-hidden rounded-[2rem] mb-6 bg-slate-50 flex items-center justify-center p-4 border border-emerald-50 relative">
          <div className="absolute inset-0 bg-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
            <span className="bg-white text-emerald-800 font-bold px-4 py-2 rounded-full shadow-lg text-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              Ver detalles
            </span>
          </div>
          
          <img 
            src={imagenValida} 
            alt={nombre} 
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" 
            onError={(e) => { (e.target as any).src = 'https://placehold.co/400x400?text=No+Image'; }}
          />
        </div> {/* <--- ESTE DIV FALTABA EN TU CÓDIGO */}

        <div>
          <h3 className="text-xl font-black text-emerald-950 mb-1 leading-tight group-hover:text-emerald-600 transition-colors">{nombre}</h3>
          <p className="text-slate-500 text-sm line-clamp-2 mb-4 italic">
            {descripcion || "Sin descripción disponible"}
          </p>
        </div>
      </Link>

      <div className="mt-auto pt-4 border-t border-emerald-50">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-3xl font-black text-emerald-600">${precio.toFixed(2)}</p>
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${stock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
              {stock > 0 ? `${stock} en stock` : 'Agotado'}
            </span>
          </div>
        </div>

        <button 
          disabled={stock === 0}
          className={`w-full py-4 rounded-2xl font-black transition-all shadow-md uppercase text-xs tracking-widest ${stock > 0 ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20 active:scale-95' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
        >
          {stock > 0 ? 'Agregar al carrito' : 'Sin existencias'}
        </button>
      </div>
    </div>
  );
}