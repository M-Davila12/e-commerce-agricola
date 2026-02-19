"use client"; // Necesario para interactividad y efectos
import { Facebook, Instagram, Twitter, Sprout } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-emerald-100 py-4 px-8 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-2">
        <Sprout className="text-emerald-600" size={32} />
        <span className="font-black text-2xl tracking-tighter text-emerald-900">
          chagpt<span className="text-emerald-600">Agro</span>
        </span>
      </div>
      
      {/* Menú de Navegación solicitado */}
      <div className="hidden md:flex gap-8 font-bold text-emerald-900/70">
        <Link href="/" className="hover:text-emerald-600 transition-colors">Inicio</Link>
        <Link href="/productos" className="hover:text-emerald-600 transition-colors">Productos</Link>
        <Link href="/nosotros" className="hover:text-emerald-600 transition-colors">Nosotros</Link>
      </div>

      <div className="flex gap-6 text-emerald-700/60">
        <Facebook className="hover:text-emerald-500 cursor-pointer transition-all hover:scale-125" size={22} />
        <Instagram className="hover:text-emerald-500 cursor-pointer transition-all hover:scale-125" size={22} />
        <Twitter className="hover:text-emerald-500 cursor-pointer transition-all hover:scale-125" size={22} />
      </div>
    </nav>
  );
}