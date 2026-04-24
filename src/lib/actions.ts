"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
// Importamos utilidades de Node para guardar archivos
import { writeFile, mkdir } from "fs/promises"
import { join } from "path"

export async function crearProducto(formData: FormData) {
  const nombre = formData.get("nombre") as string
  const precio = parseFloat(formData.get("precio") as string)
  const stock = parseInt(formData.get("stock") as string)
  const codigoBarras = formData.get("codigoBarras") as string
  const costo = parseFloat(formData.get("costo") as string) || 0
  const descripcion = formData.get("descripcion") as string || ""

  // 1. Manejo de la Imagen
  const imagenFile = formData.get("imagen") as File | null
  let rutaImagenDB = "https://placehold.co/400x400?text=Sin+Imagen"

  if (imagenFile && imagenFile.size > 0) {
    const bytes = await imagenFile.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Creamos un nombre único y la ruta de la carpeta public/uploads
    const nombreUnico = `${Date.now()}-${imagenFile.name.replaceAll(" ", "_")}`
    const uploadDir = join(process.cwd(), "public", "uploads")
    
    // Guardamos el archivo
    await mkdir(uploadDir, { recursive: true })
    const filePath = join(uploadDir, nombreUnico)
    await writeFile(filePath, buffer)

    // Guardamos la ruta relativa para la base de datos
    rutaImagenDB = `/uploads/${nombreUnico}`
  }

  // 2. Guardar en Base de Datos
  await prisma.producto.create({
    data: { nombre, precio, stock, codigoBarras, costo, descripcion, imagen: rutaImagenDB }
  })

  // 3. Limpiar caché y avisar al cliente que todo salió bien
  revalidatePath("/admin/productos")
  revalidatePath("/productos")
  
  return { success: true }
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

// Añade esto al final de src/lib/actions.ts

export async function actualizarProducto(formData: FormData) {
  const id = formData.get("id") as string; // Recibimos el ID oculto
  const nombre = formData.get("nombre") as string;
  const precio = parseFloat(formData.get("precio") as string);
  const stock = parseInt(formData.get("stock") as string);
  const codigoBarras = formData.get("codigoBarras") as string;
  const costo = parseFloat(formData.get("costo") as string) || 0;
  const descripcion = formData.get("descripcion") as string || "";

  // Preparamos los datos básicos a actualizar
  let datosActualizados: any = { nombre, precio, stock, codigoBarras, costo, descripcion };

  // Verificamos si el usuario subió una NUEVA imagen
  const imagenFile = formData.get("imagen") as File | null;
  
  if (imagenFile && imagenFile.size > 0) {
    const bytes = await imagenFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const nombreUnico = `${Date.now()}-${imagenFile.name.replaceAll(" ", "_")}`;
    const uploadDir = join(process.cwd(), "public", "uploads");
    
    await mkdir(uploadDir, { recursive: true });
    await writeFile(join(uploadDir, nombreUnico), buffer);
    
    // Si hay nueva imagen, la añadimos a los datos a actualizar
    datosActualizados.imagen = `/uploads/${nombreUnico}`;
  }

  // Actualizamos el registro en SQLite
  await prisma.producto.update({
    where: { id },
    data: datosActualizados
  });

  revalidatePath("/admin/productos");
  revalidatePath("/productos");
  
  return { success: true };
}