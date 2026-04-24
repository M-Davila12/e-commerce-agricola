"use client"; 
import { useState } from 'react';
import { Sprout, Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  // Estado para controlar si el menú móvil está abierto o cerrado
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-emerald-100 py-4 px-8 flex justify-between items-center sticky top-0 z-50 shadow-sm relative">
      <div className="flex items-center gap-2">
        <Sprout className="text-emerald-600" size={32} />
        <span className="font-black text-2xl tracking-tighter text-emerald-900">
          chagpt<span className="text-emerald-600">Agro</span>
        </span>
      </div>
      
      {/* Menú de Escritorio (Oculto en móviles) */}
      <div className="hidden md:flex gap-8 font-bold text-emerald-900/70">
        <Link href="/" className="hover:text-emerald-600 transition-colors">Inicio</Link>
        <Link href="/productos" className="hover:text-emerald-600 transition-colors">Productos</Link>
        <Link href="/nosotros" className="hover:text-emerald-600 transition-colors">Nosotros</Link>
      </div>

      {/* Botón de Menú para Móviles (Oculto en escritorio) */}
      <div className="md:hidden flex items-center">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-emerald-900 hover:text-emerald-600 transition-colors focus:outline-none"
          aria-label="Alternar menú"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menú Desplegable Móvil */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-emerald-100 shadow-lg flex flex-col p-6 gap-6 md:hidden font-bold text-emerald-900/80 animate-in slide-in-from-top-2">
          <Link href="/" onClick={() => setIsOpen(false)} className="hover:text-emerald-600 transition-colors text-center text-lg">Inicio</Link>
          <Link href="/productos" onClick={() => setIsOpen(false)} className="hover:text-emerald-600 transition-colors text-center text-lg">Productos</Link>
          <Link href="/nosotros" onClick={() => setIsOpen(false)} className="hover:text-emerald-600 transition-colors text-center text-lg">Nosotros</Link>
        </div>
      )}
    </nav>
  );
}