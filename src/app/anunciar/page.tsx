'use client';

import Header from '@/components/custom/Header';
import Footer from '@/components/custom/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { CITIES_TRIANGULO_MINEIRO, POPULAR_BRANDS } from '@/lib/types';
import { Upload, X } from 'lucide-react';
import { useState } from 'react';

export default function AnunciarPage() {
  const [images, setImages] = useState<string[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Simulação de upload
    if (e.target.files) {
      const newImages = Array.from(e.target.files).map(file => URL.createObjectURL(file));
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Anunciar Veículo
              </h1>
              <p className="text-gray-600">
                Preencha os dados do seu veículo e alcance milhares de compradores
              </p>
            </div>

            {/* Form */}
            <Card className="p-8">
              <form className="space-y-8">
                {/* Images Section */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Fotos do Veículo</h2>
                  <p className="text-sm text-gray-600 mb-4">
                    Adicione até 10 fotos. A primeira será a foto principal.
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                      <div key={index} className="relative aspect-video rounded-lg overflow-hidden border-2 border-gray-200">
                        <img src={image} alt={`Foto ${index + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        {index === 0 && (
                          <div className="absolute bottom-2 left-2 bg-[#D62828] text-white text-xs px-2 py-1 rounded">
                            Principal
                          </div>
                        )}
                      </div>
                    ))}

                    {images.length < 10 && (
                      <label className="aspect-video rounded-lg border-2 border-dashed border-gray-300 hover:border-[#D62828] cursor-pointer flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors">
                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600">Adicionar Foto</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* Basic Info */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Informações Básicas</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="brand">Marca *</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Selecione a marca" />
                        </SelectTrigger>
                        <SelectContent>
                          {POPULAR_BRANDS.map(brand => (
                            <SelectItem key={brand} value={brand.toLowerCase()}>
                              {brand}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="model">Modelo *</Label>
                      <Input
                        id="model"
                        placeholder="Ex: Corolla XEi"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="year">Ano do Modelo *</Label>
                      <Input
                        id="year"
                        type="number"
                        placeholder="Ex: 2023"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="modelYear">Ano de Fabricação *</Label>
                      <Input
                        id="modelYear"
                        type="number"
                        placeholder="Ex: 2022"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="price">Preço (R$) *</Label>
                      <Input
                        id="price"
                        type="number"
                        placeholder="Ex: 85000"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="mileage">Quilometragem (km) *</Label>
                      <Input
                        id="mileage"
                        type="number"
                        placeholder="Ex: 35000"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="color">Cor *</Label>
                      <Input
                        id="color"
                        placeholder="Ex: Prata"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="doors">Portas</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 portas</SelectItem>
                          <SelectItem value="4">4 portas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Technical Details */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Detalhes Técnicos</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="fuelType">Combustível *</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="flex">Flex</SelectItem>
                          <SelectItem value="gasoline">Gasolina</SelectItem>
                          <SelectItem value="diesel">Diesel</SelectItem>
                          <SelectItem value="electric">Elétrico</SelectItem>
                          <SelectItem value="hybrid">Híbrido</SelectItem>
                          <SelectItem value="ethanol">Etanol</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="transmission">Câmbio *</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="manual">Manual</SelectItem>
                          <SelectItem value="automatic">Automático</SelectItem>
                          <SelectItem value="automated">Automatizado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="bodyType">Tipo de Veículo *</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sedan">Sedan</SelectItem>
                          <SelectItem value="hatchback">Hatchback</SelectItem>
                          <SelectItem value="suv">SUV</SelectItem>
                          <SelectItem value="pickup">Caminhonete</SelectItem>
                          <SelectItem value="motorcycle">Moto</SelectItem>
                          <SelectItem value="van">Van</SelectItem>
                          <SelectItem value="truck">Caminhão</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="city">Cidade *</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Selecione a cidade" />
                        </SelectTrigger>
                        <SelectContent>
                          {CITIES_TRIANGULO_MINEIRO.map(city => (
                            <SelectItem key={city} value={city.toLowerCase()}>
                              {city}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Descrição</h2>
                  <div>
                    <Label htmlFor="description">Descrição Completa *</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva o veículo, seu estado de conservação, opcionais, histórico, etc."
                      rows={6}
                      className="mt-2"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Dica: Seja detalhado e honesto. Mencione se aceita troca ou financiamento.
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Opcionais</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      'Ar condicionado',
                      'Direção elétrica',
                      'Vidros elétricos',
                      'Trava elétrica',
                      'Airbag',
                      'ABS',
                      'Câmera de ré',
                      'Sensor de estacionamento',
                      'Bancos em couro',
                      'Teto solar',
                      'Central multimídia',
                      'Bluetooth',
                    ].map(feature => (
                      <label key={feature} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="cursor-pointer" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Contato</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone">Telefone / WhatsApp *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(34) 99999-9999"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="border-t pt-6">
                  <Button
                    type="submit"
                    className="w-full bg-[#D62828] hover:bg-[#B91C1C] text-white h-12 text-lg"
                  >
                    Publicar Anúncio Gratuitamente
                  </Button>
                  <p className="text-center text-sm text-gray-600 mt-4">
                    Ao publicar, você concorda com nossos{' '}
                    <Link href="/termos" className="text-[#D62828] hover:underline">
                      Termos de Uso
                    </Link>
                  </p>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
