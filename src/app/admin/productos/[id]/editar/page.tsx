// src/app/admin/productos/[id]/editar/page.tsx
import { prisma } from "@/lib/prisma";
import FormularioEditar from "@/components/FormularioEditar";
import { notFound } from "next/navigation";

// Next.js 16 requiere que params sea tratado como una Promesa en rutas dinámicas
export default async function EditarPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  const producto = await prisma.producto.findUnique({
    where: { id: resolvedParams.id }
  });

  if (!producto) {
    return notFound(); // Muestra página 404 si el ID no existe
  }

  return (
    <div className="max-w-2xl mx-auto p-10">
      <h1 className="text-3xl font-black mb-8 text-blue-600">Editar Insumo</h1>
      <FormularioEditar producto={producto} />
    </div>
  );
}