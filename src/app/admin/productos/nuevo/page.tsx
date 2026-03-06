import { crearProducto } from "@/lib/actions";

export default function NuevoProducto() {
  return (
    <div className="max-w-2xl mx-auto p-10">
      <h1 className="text-3xl font-black mb-8 text-emerald-900">Registrar Insumo</h1>
      <form action={crearProducto} className="grid grid-cols-2 gap-6 bg-white p-8 rounded-[2.5rem] shadow-lg border border-emerald-50">
        <div className="col-span-2">
          <label className="block text-sm font-bold mb-2">Nombre del Producto</label>
          <input name="nombre" className="w-full p-4 bg-slate-50 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500" required />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Código de Barras</label>
          <input name="codigoBarras" className="w-full p-4 bg-slate-50 rounded-2xl border-none ring-1 ring-slate-200" />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Stock Inicial</label>
          <input name="stock" type="number" className="w-full p-4 bg-slate-50 rounded-2xl border-none ring-1 ring-slate-200" required />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Costo (Compra)</label>
          <input name="costo" type="number" step="0.01" className="w-full p-4 bg-slate-50 rounded-2xl border-none ring-1 ring-slate-200" />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Precio (Venta)</label>
          <input name="precio" type="number" step="0.01" className="w-full p-4 bg-slate-50 rounded-2xl border-none ring-1 ring-emerald-500" required />
        </div>
        <button type="submit" className="col-span-2 bg-emerald-600 text-white p-4 rounded-2xl font-black hover:bg-emerald-700 transition shadow-lg shadow-emerald-200">
          Guardar Producto en Inventario
        </button>
      </form>
    </div>
  );
}