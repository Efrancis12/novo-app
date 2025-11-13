'use client';

import Link from 'next/link';
import { Search, Menu, User, Heart, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* Top Bar */}
      <div className="bg-[#D62828] text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <p className="hidden md:block">
            🚗 Marketplace de Veículos do Triângulo Mineiro
          </p>
          <div className="flex gap-4 ml-auto">
            <Link href="/empresas" className="hover:underline">
              Empresas Parceiras
            </Link>
            <Link href="/anunciar" className="hover:underline font-semibold">
              Anunciar Grátis
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-[#D62828] text-white px-3 py-2 rounded-lg font-bold text-xl">
              FM
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-bold text-gray-900">FrancisMotors</h1>
              <p className="text-xs text-gray-600">Triângulo Mineiro</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link href="/buscar" className="text-gray-700 hover:text-[#D62828] transition-colors font-medium">
              Buscar Veículos
            </Link>
            <Link href="/empresas" className="text-gray-700 hover:text-[#D62828] transition-colors font-medium">
              Empresas
            </Link>
            <Link href="/como-funciona" className="text-gray-700 hover:text-[#D62828] transition-colors font-medium">
              Como Funciona
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <MessageSquare className="w-5 h-5" />
            </Button>
            <Link href="/login">
              <Button variant="outline" className="hidden sm:flex items-center gap-2">
                <User className="w-4 h-4" />
                Entrar
              </Button>
            </Link>
            <Link href="/anunciar">
              <Button className="bg-[#D62828] hover:bg-[#B91C1C] text-white">
                Anunciar
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4 space-y-2">
            <Link
              href="/buscar"
              className="block py-2 text-gray-700 hover:text-[#D62828] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Buscar Veículos
            </Link>
            <Link
              href="/empresas"
              className="block py-2 text-gray-700 hover:text-[#D62828] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Empresas Parceiras
            </Link>
            <Link
              href="/como-funciona"
              className="block py-2 text-gray-700 hover:text-[#D62828] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Como Funciona
            </Link>
            <Link
              href="/login"
              className="block py-2 text-gray-700 hover:text-[#D62828] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Entrar
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
