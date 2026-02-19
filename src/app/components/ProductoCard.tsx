"use client"; // <--- ESTA LÍNEA ES LA CLAVE

// src/components/ProductoCard.tsx
interface ProductoProps {
  nombre: string;
  precio: number;
  imagen: string;
  descripcion: string; // Nueva prop
  stock: number;      // Nueva prop
}

export default function ProductoCard({ nombre, precio, imagen, descripcion, stock }: ProductoProps) {
  return (
    <div className="bg-white border border-emerald-100 rounded-[2.5rem] p-6 shadow-lg shadow-emerald-900/5 hover:shadow-2xl hover:border-emerald-300 transition-all group flex flex-col h-full">
      {/* Contenedor de Imagen */}
      <div className="aspect-square overflow-hidden rounded-[2rem] mb-6 bg-slate-50 flex items-center justify-center p-4 border border-emerald-50">
        <img 
          src={imagen} 
          alt={nombre} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
          onError={(e) => { (e.target as any).src = 'https://placehold.co/400x400?text=No+Image'; }}
        />
      </div>

      {/* Información del Producto */}
      <div className="flex-grow">
        <h3 className="text-xl font-black text-emerald-950 mb-1 leading-tight">{nombre}</h3>
        <p className="text-slate-500 text-sm line-clamp-2 mb-4 italic">
          {descripcion || "Sin descripción disponible"}
        </p>
      </div>

      <div className="mt-auto">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-3xl font-black text-emerald-600">${precio.toFixed(2)}</p>
            {/* Etiqueta de Stock dinámica */}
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