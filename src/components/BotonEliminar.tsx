// src/components/BotonEliminar.tsx
"use client";

import { useTransition } from "react";
import { eliminarProducto } from "@/lib/actions";

export default function BotonEliminar({ id, nombre }: { id: string, nombre: string }) {
  const [isPending, startTransition] = useTransition();

  const handleEliminar = () => {
    // Aquí está la alerta nativa del navegador
    if (window.confirm(`⚠️ ¿Estás seguro de que deseas eliminar "${nombre}"? Esta acción no se puede deshacer.`)) {
      startTransition(() => {
        eliminarProducto(id);
      });
    }
  };

  return (
    <button 
      onClick={handleEliminar} 
      disabled={isPending}
      className={`text-slate-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition font-bold ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
      title="Borrar producto"
    >
      {isPending ? 'Borrando...' : '🗑️ Eliminar'}
    </button>
  );
}