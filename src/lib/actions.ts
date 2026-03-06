"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

// Acción para crear productos
export async function crearProducto(formData: FormData) {
  const nombre = formData.get("nombre") as string
  const precio = parseFloat(formData.get("precio") as string)
  const stock = parseInt(formData.get("stock") as string)
  const codigoBarras = formData.get("codigoBarras") as string
  const costo = parseFloat(formData.get("costo") as string) || 0
  const descripcion = formData.get("descripcion") as string || ""

  await prisma.producto.create({
    data: { 
      nombre, 
      precio, 
      stock, 
      codigoBarras, 
      costo, 
      descripcion,
      imagen: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=400" // Imagen temporal
    }
  })

  revalidatePath("/admin/productos")
  revalidatePath("/productos")
  redirect("/admin/productos")
}

// ESTA ES LA FUNCIÓN QUE TE FALTABA
export async function eliminarProducto(id: string) {
  try {
    await prisma.producto.delete({
      where: { id }
    })
    
    // Esto limpia el caché para que el producto desaparezca de la lista de inmediato
    revalidatePath("/admin/productos")
    revalidatePath("/productos")
  } catch (error) {
    console.error("Error al eliminar producto:", error)
  }
}