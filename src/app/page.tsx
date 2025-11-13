'use client';

import Header from '@/components/custom/Header';
import Footer from '@/components/custom/Footer';
import VehicleCard from '@/components/custom/VehicleCard';
import { mockVehicles, mockCompanies } from '@/lib/mockData';
import { CITIES_TRIANGULO_MINEIRO, POPULAR_BRANDS } from '@/lib/types';
import { Search, Car, Building2, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const highlightedVehicles = mockVehicles.filter(v => v.isHighlight).slice(0, 3);
  const recentVehicles = mockVehicles.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-[#D62828] text-white py-20 md:py-32">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Encontre o Veículo Ideal no Triângulo Mineiro
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              Carros, motos e caminhonetes de pessoas e empresas da região
            </p>
          </div>

          {/* Search Box */}
          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Marca" />
                </SelectTrigger>
                <SelectContent>
                  {POPULAR_BRANDS.map(brand => (
                    <SelectItem key={brand} value={brand.toLowerCase()}>
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Input
                placeholder="Modelo"
                className="h-12"
              />

              <Select>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Cidade" />
                </SelectTrigger>
                <SelectContent>
                  {CITIES_TRIANGULO_MINEIRO.map(city => (
                    <SelectItem key={city} value={city.toLowerCase()}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Link href="/buscar" className="w-full">
                <Button className="w-full h-12 bg-[#D62828] hover:bg-[#B91C1C] text-white text-lg">
                  <Search className="w-5 h-5 mr-2" />
                  Buscar
                </Button>
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              <Link href="/buscar?type=sedan">
                <Button variant="outline" size="sm">Sedans</Button>
              </Link>
              <Link href="/buscar?type=suv">
                <Button variant="outline" size="sm">SUVs</Button>
              </Link>
              <Link href="/buscar?type=pickup">
                <Button variant="outline" size="sm">Caminhonetes</Button>
              </Link>
              <Link href="/buscar?type=motorcycle">
                <Button variant="outline" size="sm">Motos</Button>
              </Link>
              <Link href="/buscar?type=hatchback">
                <Button variant="outline" size="sm">Hatchbacks</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">Variedade</h3>
              <p className="text-gray-600 text-sm">
                Carros, motos e caminhonetes de todas as marcas
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">Empresas Locais</h3>
              <p className="text-gray-600 text-sm">
                Revendas e concessionárias do Triângulo Mineiro
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">Segurança</h3>
              <p className="text-gray-600 text-sm">
                Anúncios verificados e contato direto
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">Grátis</h3>
              <p className="text-gray-600 text-sm">
                Anuncie seu veículo sem pagar nada
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlighted Vehicles */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Veículos em Destaque</h2>
              <p className="text-gray-600">As melhores ofertas da região</p>
            </div>
            <Link href="/buscar">
              <Button variant="outline" className="hidden md:flex">
                Ver Todos
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlightedVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Vehicles */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Anúncios Recentes</h2>
              <p className="text-gray-600">Últimos veículos cadastrados</p>
            </div>
            <Link href="/buscar">
              <Button variant="outline" className="hidden md:flex">
                Ver Todos
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/buscar">
              <Button className="bg-[#D62828] hover:bg-[#B91C1C] text-white px-8">
                Ver Mais Veículos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Partner Companies */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Empresas Parceiras</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Revendas, concessionárias e oficinas do Triângulo Mineiro que confiam no FrancisMotors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockCompanies.map(company => (
              <Link
                key={company.id}
                href={`/empresa/${company.id}`}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 group"
              >
                <div className="flex items-start gap-4">
                  {company.logo && (
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image
                        src={company.logo}
                        alt={company.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-[#D62828] transition-colors">
                      {company.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {company.description}
                    </p>
                    <p className="text-sm text-gray-500">
                      📍 {company.city}, {company.state}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/empresas">
              <Button variant="outline" className="px-8">
                Ver Todas as Empresas
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#D62828] to-[#B91C1C] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Quer Vender Seu Veículo?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Anuncie grátis e alcance milhares de compradores no Triângulo Mineiro
          </p>
          <Link href="/anunciar">
            <Button size="lg" className="bg-white text-[#D62828] hover:bg-gray-100 text-lg px-8">
              Anunciar Agora
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
