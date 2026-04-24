// src/app/productos/page.tsx
import { prisma } from '@/lib/prisma'; //
import Navbar from '@/app/components/Navbar'; //
import ProductoCard from '@/app/components/ProductoCard'; //

export default async function ProductosPage() {
  // Consulta directa a la base de datos
  const productos = await prisma.producto.findMany();

  return (
    <div className="min-h-screen bg-[#f8faf7]"> 
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-16 px-8">
        {/* Encabezado con estilo IAFarming */}
        <header className="mb-12 border-l-8 border-yellow-400 pl-6 uppercase">
          <h1 className="text-4xl font-black text-emerald-900 leading-none">
            Catálogo de Insumos
          </h1>
          <p className="text-emerald-700/60 font-bold mt-2 lowercase italic">
            Tecnología aplicada al campo
          </p>
        </header>
        
        {/* Grid Responsivo */}
        // src/app/productos/page.tsx (Solo el fragmento del map)
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {productos.map((producto) => (
            <ProductoCard 
              key={producto.id}
              id={producto.id} // <--- NUEVA LÍNEA: Pasamos el ID
              nombre={producto.nombre}
              precio={producto.precio}
              imagen={producto.imagen || ""}
              descripcion={producto.descripcion || ""} 
              stock={producto.stock}                  
            />
          ))}
        </div>
      </main>
    </div>
  );
}