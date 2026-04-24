// src/components/FormularioEditar.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { actualizarProducto } from "@/lib/actions";

export default function FormularioEditar({ producto }: { producto: any }) {
  const router = useRouter();
  
  // Iniciamos la vista previa con la imagen actual del producto
  const [preview, setPreview] = useState<string | null>(producto.imagen);
  const [guardando, setGuardando] = useState(false);
  const [alerta, setAlerta] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPreview(file ? URL.createObjectURL(file) : producto.imagen);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGuardando(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await actualizarProducto(formData);
    
    if (result.success) {
      setAlerta(true);
      setTimeout(() => router.push("/admin/productos"), 2000);
    }
  };

  return (
    <div className="relative">
      {alerta && (
        <div className="absolute top-0 left-0 right-0 -mt-16 mx-auto w-fit bg-blue-100 border border-blue-400 text-blue-800 px-6 py-3 rounded-2xl shadow-lg font-bold flex items-center gap-3 animate-bounce">
          <span>🔄</span> ¡Cambios guardados correctamente!
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6 bg-white p-8 rounded-[2.5rem] shadow-lg border border-blue-50">
        {/* Campo oculto con el ID del producto */}
        <input type="hidden" name="id" value={producto.id} />

        <div className="col-span-2">
          <label className="block text-sm font-bold mb-2 text-slate-700">Nombre del Producto</label>
          <input name="nombre" defaultValue={producto.nombre} className="w-full p-4 bg-slate-50 text-slate-900 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" required />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2 text-slate-700">Código de Barras</label>
          <input name="codigoBarras" defaultValue={producto.codigoBarras || ""} className="w-full p-4 bg-slate-50 text-slate-900 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2 text-slate-700">Stock Actual</label>
          <input name="stock" type="number" defaultValue={producto.stock} className="w-full p-4 bg-slate-50 text-slate-900 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" required />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2 text-slate-700">Costo (Compra)</label>
          <input name="costo" type="number" step="0.01" defaultValue={producto.costo} className="w-full p-4 bg-slate-50 text-slate-900 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2 text-slate-700">Precio (Venta)</label>
          <input name="precio" type="number" step="0.01" defaultValue={producto.precio} className="w-full p-4 bg-slate-50 text-slate-900 rounded-2xl border-none ring-1 ring-blue-500 focus:ring-2 focus:ring-blue-600 outline-none" required />
        </div>

        <div className="col-span-2 bg-slate-50 p-6 rounded-2xl ring-1 ring-slate-200">
          <label className="block text-sm font-bold mb-4 text-slate-700">Actualizar Imagen (Opcional)</label>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 flex items-center justify-center">
              {preview ? <img src={preview} alt="Vista previa" className="w-full h-full object-cover" /> : <span className="text-3xl opacity-20">📷</span>}
            </div>
            <input 
              type="file" name="imagen" accept="image/*" onChange={handleImageChange}
              className="w-full text-slate-500 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 cursor-pointer" 
            />
          </div>
          <p className="text-xs text-slate-400 mt-2 ml-[120px]">Si no seleccionas un archivo, se mantendrá la imagen actual.</p>
        </div>
        
        <button type="submit" disabled={guardando} className={`col-span-2 text-white p-4 rounded-2xl font-black transition-all shadow-lg mt-2 ${guardando ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20 active:scale-95'}`}>
          {guardando ? 'Actualizando insumo...' : 'Guardar Cambios'}
        </button>
      </form>
    </div>
  );
}