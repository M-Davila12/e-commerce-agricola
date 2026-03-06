import { prisma } from '@/lib/prisma';
import { eliminarProducto } from '@/lib/actions';
import Link from 'next/link';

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
                   <button className="text-blue-600 hover:underline">Editar</button>
                   <form action={eliminarProducto.bind(null, p.id)}>
                     <button className="text-red-500 hover:text-red-700 font-medium">Eliminar</button>
                   </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}