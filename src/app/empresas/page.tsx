'use client';

import Header from '@/components/custom/Header';
import Footer from '@/components/custom/Footer';
import { mockCompanies } from '@/lib/mockData';
import { MapPin, Phone, Mail, Globe, Instagram, Facebook, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import Link from 'next/link';

export default function EmpresasPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50">
        {/* Hero */}
        <section className="bg-gradient-to-r from-[#D62828] to-[#B91C1C] text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <Building2 className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Empresas Parceiras
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Revendas, concessionárias e oficinas do Triângulo Mineiro que confiam no FrancisMotors
            </p>
          </div>
        </section>

        {/* Search */}
        <section className="py-8 bg-white border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <Input
                placeholder="Buscar empresa por nome ou cidade..."
                className="h-12 text-lg"
              />
            </div>
          </div>
        </section>

        {/* Companies Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <p className="text-gray-600">
                <span className="font-semibold">{mockCompanies.length}</span> empresas encontradas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCompanies.map(company => (
                <div
                  key={company.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
                >
                  {/* Header with Logo */}
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 border-b">
                    <div className="flex items-center gap-4">
                      {company.logo ? (
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white shadow-md flex-shrink-0">
                          <Image
                            src={company.logo}
                            alt={company.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-20 h-20 rounded-lg bg-[#D62828] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                          {company.name.charAt(0)}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-xl text-gray-900 mb-1 group-hover:text-[#D62828] transition-colors">
                          {company.name}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{company.city}, {company.state}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-gray-700 mb-4 line-clamp-3">
                      {company.description}
                    </p>

                    {/* Contact Info */}
                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4 text-[#D62828]" />
                        <a href={`tel:${company.phone}`} className="hover:text-[#D62828]">
                          {company.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4 text-[#D62828]" />
                        <a href={`mailto:${company.email}`} className="hover:text-[#D62828]">
                          {company.email}
                        </a>
                      </div>
                      {company.website && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <Globe className="w-4 h-4 text-[#D62828]" />
                          <a
                            href={company.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#D62828]"
                          >
                            Site
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Social Media */}
                    {(company.instagram || company.facebook) && (
                      <div className="flex gap-2 mb-4">
                        {company.instagram && (
                          <a
                            href={`https://instagram.com/${company.instagram.replace('@', '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gray-100 p-2 rounded-lg hover:bg-[#D62828] hover:text-white transition-colors"
                          >
                            <Instagram className="w-5 h-5" />
                          </a>
                        )}
                        {company.facebook && (
                          <a
                            href={`https://facebook.com/${company.facebook}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gray-100 p-2 rounded-lg hover:bg-[#D62828] hover:text-white transition-colors"
                          >
                            <Facebook className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    )}

                    {/* CTA */}
                    <Link href={`/empresa/${company.id}`}>
                      <Button className="w-full bg-[#D62828] hover:bg-[#B91C1C] text-white">
                        Ver Veículos
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-white border-t">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Sua Empresa Ainda Não Tem Site?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Cadastre-se no FrancisMotors e tenha uma vitrine digital completa para seus veículos
            </p>
            <Link href="/cadastro">
              <Button size="lg" className="bg-[#D62828] hover:bg-[#B91C1C] text-white px-8">
                Cadastrar Minha Empresa
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
