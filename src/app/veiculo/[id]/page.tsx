'use client';

import Header from '@/components/custom/Header';
import Footer from '@/components/custom/Footer';
import { mockVehicles, mockCompanies } from '@/lib/mockData';
import { MapPin, Phone, Mail, MessageSquare, Heart, Share2, Eye, Calendar, Gauge, Fuel, Settings, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Mock: buscar veículo por ID
  const vehicle = mockVehicles[0]; // Simulação
  const company = vehicle.companyId ? mockCompanies.find(c => c.id === vehicle.companyId) : null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat('pt-BR').format(mileage) + ' km';
  };

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no veículo: ${vehicle.title} - ${formatPrice(vehicle.price)}`
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-gray-600">
            <Link href="/" className="hover:text-[#D62828]">Início</Link>
            {' > '}
            <Link href="/buscar" className="hover:text-[#D62828]">Buscar</Link>
            {' > '}
            <span className="text-gray-900">{vehicle.brand} {vehicle.model}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="relative aspect-[16/10] bg-gray-100">
                  <Image
                    src={vehicle.images[selectedImage]}
                    alt={vehicle.title}
                    fill
                    className="object-cover"
                  />
                  {vehicle.isHighlight && (
                    <Badge className="absolute top-4 left-4 bg-[#D62828] text-white border-0">
                      Destaque
                    </Badge>
                  )}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button variant="secondary" size="icon">
                      <Heart className="w-5 h-5" />
                    </Button>
                    <Button variant="secondary" size="icon">
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="p-4 grid grid-cols-4 gap-2">
                  {vehicle.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index ? 'border-[#D62828]' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${vehicle.title} - Foto ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Title and Price */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {vehicle.title}
                    </h1>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Eye className="w-4 h-4" />
                      <span className="text-sm">{vehicle.views} visualizações</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-[#D62828]">
                      {formatPrice(vehicle.price)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{vehicle.city}, {vehicle.state}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    {vehicle.fuelType === 'flex' ? 'Flex' : 
                     vehicle.fuelType === 'gasoline' ? 'Gasolina' :
                     vehicle.fuelType === 'diesel' ? 'Diesel' :
                     vehicle.fuelType === 'electric' ? 'Elétrico' :
                     vehicle.fuelType === 'hybrid' ? 'Híbrido' : 'Etanol'}
                  </Badge>
                  <Badge variant="secondary">
                    {vehicle.transmission === 'automatic' ? 'Automático' :
                     vehicle.transmission === 'automated' ? 'Automatizado' : 'Manual'}
                  </Badge>
                  <Badge variant="secondary">
                    {vehicle.bodyType === 'sedan' ? 'Sedan' :
                     vehicle.bodyType === 'hatchback' ? 'Hatchback' :
                     vehicle.bodyType === 'suv' ? 'SUV' :
                     vehicle.bodyType === 'pickup' ? 'Caminhonete' :
                     vehicle.bodyType === 'motorcycle' ? 'Moto' :
                     vehicle.bodyType === 'van' ? 'Van' : 'Caminhão'}
                  </Badge>
                </div>
              </div>

              {/* Specifications */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Especificações</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Calendar className="w-6 h-6 text-[#D62828]" />
                    </div>
                    <p className="text-sm text-gray-600 mb-1">Ano</p>
                    <p className="font-bold text-gray-900">{vehicle.year}/{vehicle.modelYear}</p>
                  </div>

                  <div className="text-center">
                    <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Gauge className="w-6 h-6 text-[#D62828]" />
                    </div>
                    <p className="text-sm text-gray-600 mb-1">Quilometragem</p>
                    <p className="font-bold text-gray-900">{formatMileage(vehicle.mileage)}</p>
                  </div>

                  <div className="text-center">
                    <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Fuel className="w-6 h-6 text-[#D62828]" />
                    </div>
                    <p className="text-sm text-gray-600 mb-1">Combustível</p>
                    <p className="font-bold text-gray-900">
                      {vehicle.fuelType === 'flex' ? 'Flex' : 
                       vehicle.fuelType === 'gasoline' ? 'Gasolina' :
                       vehicle.fuelType === 'diesel' ? 'Diesel' : 'Outro'}
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Settings className="w-6 h-6 text-[#D62828]" />
                    </div>
                    <p className="text-sm text-gray-600 mb-1">Câmbio</p>
                    <p className="font-bold text-gray-900">
                      {vehicle.transmission === 'automatic' ? 'Automático' : 'Manual'}
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Car className="w-6 h-6 text-[#D62828]" />
                    </div>
                    <p className="text-sm text-gray-600 mb-1">Cor</p>
                    <p className="font-bold text-gray-900">{vehicle.color}</p>
                  </div>

                  {vehicle.doors && (
                    <div className="text-center">
                      <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-xl font-bold text-[#D62828]">{vehicle.doors}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Portas</p>
                      <p className="font-bold text-gray-900">{vehicle.doors} portas</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Descrição</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {vehicle.description}
                </p>
              </div>

              {/* Features */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Equipamentos e Opcionais</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {vehicle.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#D62828] rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Contact Card */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Entre em Contato</h3>

                  {company && (
                    <div className="mb-6 pb-6 border-b">
                      <Link href={`/empresa/${company.id}`} className="flex items-center gap-3 group">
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
                        <div>
                          <p className="font-bold text-gray-900 group-hover:text-[#D62828] transition-colors">
                            {company.name}
                          </p>
                          <p className="text-sm text-gray-600">{company.city}, {company.state}</p>
                        </div>
                      </Link>
                    </div>
                  )}

                  <div className="space-y-3">
                    <a
                      href={`https://wa.me/${company?.whatsapp || '5534999999999'}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                        <MessageSquare className="w-5 h-5 mr-2" />
                        WhatsApp
                      </Button>
                    </a>

                    <Button variant="outline" className="w-full">
                      <Phone className="w-5 h-5 mr-2" />
                      {company?.phone || '(34) 3232-1234'}
                    </Button>

                    <Button variant="outline" className="w-full">
                      <Mail className="w-5 h-5 mr-2" />
                      Enviar Email
                    </Button>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-2 text-sm text-gray-600">
                    <p>📍 {vehicle.city}, {vehicle.state}</p>
                    {company && (
                      <>
                        <p>📞 {company.phone}</p>
                        <p>✉️ {company.email}</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Safety Tips */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-3">⚠️ Dicas de Segurança</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Sempre teste o veículo antes de comprar</li>
                    <li>• Verifique a documentação</li>
                    <li>• Prefira locais públicos para negociar</li>
                    <li>• Desconfie de preços muito abaixo do mercado</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
