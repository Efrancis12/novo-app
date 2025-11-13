// Tipos do sistema FrancisMotors

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'individual' | 'company';
  createdAt: Date;
}

export interface Company {
  id: string;
  userId: string;
  name: string;
  logo?: string;
  description: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  whatsapp: string;
  email: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  isPartner: boolean;
  createdAt: Date;
}

export interface Vehicle {
  id: string;
  userId: string;
  companyId?: string;
  title: string;
  description: string;
  brand: string;
  model: string;
  year: number;
  modelYear: number;
  price: number;
  mileage: number;
  color: string;
  fuelType: 'gasoline' | 'ethanol' | 'flex' | 'diesel' | 'electric' | 'hybrid';
  transmission: 'manual' | 'automatic' | 'automated';
  bodyType: 'sedan' | 'hatchback' | 'suv' | 'pickup' | 'van' | 'motorcycle' | 'truck';
  doors?: number;
  images: string[];
  city: string;
  state: string;
  features: string[];
  isHighlight: boolean;
  views: number;
  status: 'active' | 'sold' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  vehicleId: string;
  content: string;
  read: boolean;
  createdAt: Date;
}

export interface SearchFilters {
  brand?: string;
  model?: string;
  yearMin?: number;
  yearMax?: number;
  priceMin?: number;
  priceMax?: number;
  mileageMax?: number;
  city?: string;
  bodyType?: string;
  fuelType?: string;
  transmission?: string;
  sellerType?: 'individual' | 'company';
}

export const CITIES_TRIANGULO_MINEIRO = [
  'Uberlândia',
  'Uberaba',
  'Araguari',
  'Ituiutaba',
  'Patrocínio',
  'Araxá',
  'Frutal',
  'Patos de Minas',
  'Monte Carmelo',
  'Tupaciguara',
  'Centralina',
  'Canápolis',
  'Capinópolis',
  'Campina Verde',
  'Coromandel',
];

export const POPULAR_BRANDS = [
  'Chevrolet',
  'Volkswagen',
  'Fiat',
  'Ford',
  'Toyota',
  'Honda',
  'Hyundai',
  'Renault',
  'Nissan',
  'Jeep',
  'Mitsubishi',
  'Peugeot',
  'Citroën',
  'BMW',
  'Mercedes-Benz',
  'Audi',
];
