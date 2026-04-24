"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { crearProducto } from "@/lib/actions";

export default function NuevoProducto() {
  const router = useRouter();
  
  // Estados para la interactividad
  const [preview, setPreview] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);
  const [alerta, setAlerta] = useState(false);

  // Función para mostrar la vista previa cuando el usuario elige una foto
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  // Función que intercepta el envío del formulario
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Evita que la página recargue
    setGuardando(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await crearProducto(formData);
    
    if (result.success) {
      setAlerta(true); // Muestra la alerta verde
      // Espera 2 segundos para que el usuario lea la alerta y luego redirige
      setTimeout(() => {
        router.push("/admin/productos");
      }, 2000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-10 relative">
      
      {/* ALERTA DE ÉXITO FLOTANTE */}
      {alerta && (
        <div className="absolute top-0 left-0 right-0 -mt-4 mx-auto w-fit bg-emerald-100 border border-emerald-400 text-emerald-800 px-6 py-3 rounded-2xl shadow-lg font-bold flex items-center gap-3 animate-bounce">
          <span>✅</span> ¡Insumo guardado correctamente! Redirigiendo...
        </div>
      )}

      <h1 className="text-3xl font-black mb-8 text-emerald-500">Registrar Insumo</h1>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6 bg-white p-8 rounded-[2.5rem] shadow-lg border border-emerald-50">
        
        <div className="col-span-2">
          <label className="block text-sm font-bold mb-2 text-slate-700">Nombre del Producto</label>
          <input name="nombre" placeholder="Ej. Fertilizante Urea 46%" className="w-full p-4 bg-slate-50 text-slate-900 placeholder:text-slate-400 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" required />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2 text-slate-700">Código de Barras</label>
          <input name="codigoBarras" placeholder="Ej. FERT-001" className="w-full p-4 bg-slate-50 text-slate-900 placeholder:text-slate-400 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2 text-slate-700">Stock Inicial</label>
          <input name="stock" type="number" placeholder="0" className="w-full p-4 bg-slate-50 text-slate-900 placeholder:text-slate-400 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" required />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2 text-slate-700">Costo (Compra)</label>
          <input name="costo" type="number" step="0.01" placeholder="0.00" className="w-full p-4 bg-slate-50 text-slate-900 placeholder:text-slate-400 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2 text-slate-700">Precio (Venta)</label>
          <input name="precio" type="number" step="0.01" placeholder="0.00" className="w-full p-4 bg-slate-50 text-slate-900 placeholder:text-slate-400 rounded-2xl border-none ring-1 ring-emerald-500 focus:ring-2 focus:ring-emerald-600 outline-none transition-all" required />
        </div>

        {/* ÁREA DE IMAGEN CON VISTA PREVIA */}
        <div className="col-span-2 bg-slate-50 p-6 rounded-2xl ring-1 ring-slate-200">
          <label className="block text-sm font-bold mb-4 text-slate-700">Imagen del Producto</label>
          <div className="flex items-center gap-6">
            {/* Si hay vista previa, mostramos la foto, si no, un cuadro gris */}
            <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 flex items-center justify-center">
              {preview ? (
                <img src={preview} alt="Vista previa" className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl opacity-20">📷</span>
              )}
            </div>
            
            <input 
              type="file"
              name="imagen"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-slate-500 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-emerald-100 file:text-emerald-700 hover:file:bg-emerald-200 cursor-pointer transition-all" 
            />
          </div>
        </div>
        
        {/* BOTÓN CON ESTADO DE CARGA */}
        <button 
          type="submit" 
          disabled={guardando}
          className={`col-span-2 text-white p-4 rounded-2xl font-black transition-all shadow-lg mt-2 ${guardando ? 'bg-slate-400 cursor-not-allowed shadow-none' : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20 active:scale-95'}`}
        >
          {guardando ? 'Guardando insumo...' : 'Guardar Producto en Inventario'}
        </button>
      </form>
    </div>
  );
}