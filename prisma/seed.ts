// prisma/seed.ts
import { prisma } from '../src/lib/prisma' // Reutilizamos tu cliente configurado

async function main() {
  console.log('🌱 Iniciando siembra de datos agrícolas...')
  
  // Limpiamos la tabla antes de sembrar para evitar duplicados si corres el seed varias veces
  await prisma.producto.deleteMany()

  await prisma.producto.createMany({
    data: [
      { 
        nombre: "Fertilizante Urea 46%", 
        precio: 750.00, 
        costo: 500.00,
        stock: 40, 
        categoria: "Fertilizantes", 
        codigoBarras: "FERT-001",
        descripcion: "Saco de 50kg para optimizar el nitrógeno en suelo." 
      },
      { 
        nombre: "Semilla Maíz Blanco", 
        precio: 1200.00, 
        costo: 800.00,
        stock: 15, 
        categoria: "Semillas", 
        codigoBarras: "SEM-002",
        descripcion: "Bolsa de 20kg de alta productividad." 
      },
      { 
        nombre: "Herbicida Glifosato", 
        precio: 350.00, 
        costo: 210.00,
        stock: 60, 
        categoria: "Químicos", 
        codigoBarras: "HERB-003",
        descripcion: "Control de maleza de amplio espectro." 
      }
    ]
  })
  
  console.log('✅ Semilla completada con éxito.')
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })