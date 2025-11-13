'use client';

import { Vehicle } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Gauge, Calendar, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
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

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100">
      {/* Image */}
      <Link href={`/veiculo/${vehicle.id}`} className="block relative aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={vehicle.images[0]}
          alt={vehicle.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {vehicle.isHighlight && (
          <Badge className="absolute top-3 left-3 bg-[#D62828] text-white border-0">
            Destaque
          </Badge>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 bg-white/90 hover:bg-white"
        >
          <Heart className="w-5 h-5" />
        </Button>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link href={`/veiculo/${vehicle.id}`}>
          <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-[#D62828] transition-colors">
            {vehicle.title}
          </h3>
        </Link>

        {/* Price */}
        <p className="text-2xl font-bold text-[#D62828] mb-3">
          {formatPrice(vehicle.price)}
        </p>

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{vehicle.year}/{vehicle.modelYear}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Gauge className="w-4 h-4" />
            <span>{formatMileage(vehicle.mileage)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{vehicle.city}, {vehicle.state}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="secondary" className="text-xs">
            {vehicle.fuelType === 'flex' ? 'Flex' : 
             vehicle.fuelType === 'gasoline' ? 'Gasolina' :
             vehicle.fuelType === 'diesel' ? 'Diesel' :
             vehicle.fuelType === 'electric' ? 'Elétrico' :
             vehicle.fuelType === 'hybrid' ? 'Híbrido' : 'Etanol'}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {vehicle.transmission === 'automatic' ? 'Automático' :
             vehicle.transmission === 'automated' ? 'Automatizado' : 'Manual'}
          </Badge>
        </div>

        {/* CTA */}
        <Link href={`/veiculo/${vehicle.id}`}>
          <Button className="w-full bg-[#D62828] hover:bg-[#B91C1C] text-white">
            Ver Detalhes
          </Button>
        </Link>
      </div>
    </div>
  );
}
