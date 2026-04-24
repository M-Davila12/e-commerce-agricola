import { prisma } from '@/lib/prisma';
import { eliminarProducto } from '@/lib/actions';
import Link from 'next/link';
import BotonEliminar from '@/components/BotonEliminar';

export default async function AdminPage() {
  const productos = await prisma.producto.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-slate-900">Gestión de Inventario</h1>
        <Link href="/admin/productos/nuevo" className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-emerald-700 transition">
          + Nuevo Producto
        </Link>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-slate-200">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4">Producto</th>
              <th className="px-6 py-4">Código</th>
              <th className="px-6 py-4">Precio Venta</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {productos.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 font-bold text-slate-900">{p.nombre}</td>
                <td className="px-6 py-4 text-slate-500 font-mono text-sm">{p.codigoBarras || '---'}</td>
                <td className="px-6 py-4 text-emerald-600 font-bold">${p.precio.toFixed(2)}</td>
                <td className={`px-6 py-4 font-bold ${p.stock < 5 ? 'text-red-500' : 'text-slate-700'}`}>{p.stock} units</td>
                <td className="px-6 py-4 text-right flex justify-end gap-4">
                   <Link 
    href={`/admin/productos/${p.id}/editar`} 
    className="text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
    title="Editar producto"
  >
    {/* Ícono de Lápiz (SVG) */}
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.89 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.89l12.683-12.683z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 7.125L16.862 4.487" />
    </svg>
  </Link>
                   <BotonEliminar id={p.id} nombre={p.nombre} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}