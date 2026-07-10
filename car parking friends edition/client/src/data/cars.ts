export type CarId = 'sedan' | 'sport' | 'suv' | 'truck' | 'compact' | 'muscle';

export interface CarDefinition {
  id: CarId;
  name: string;
  price: number;
  description: string;
  stats: {
    speed: number;
    handling: number;
    acceleration: number;
  };
  dimensions: {
    width: number;
    length: number;
    height: number;
  };
}

export const CARS: CarDefinition[] = [
  {
    id: 'sedan',
    name: 'Classic Sedan',
    price: 0,
    description: 'Balanced starter car. Reliable and easy to park.',
    stats: { speed: 70, handling: 75, acceleration: 65 },
    dimensions: { width: 1.8, length: 4.2, height: 1.4 },
  },
  {
    id: 'compact',
    name: 'City Compact',
    price: 2500,
    description: 'Tiny footprint. Perfect for tight parking spots.',
    stats: { speed: 60, handling: 90, acceleration: 70 },
    dimensions: { width: 1.6, length: 3.5, height: 1.3 },
  },
  {
    id: 'sport',
    name: 'Turbo Sport',
    price: 8000,
    description: 'Low and fast. Handles like a dream.',
    stats: { speed: 95, handling: 85, acceleration: 95 },
    dimensions: { width: 1.9, length: 4.0, height: 1.2 },
  },
  {
    id: 'suv',
    name: 'Urban SUV',
    price: 12000,
    description: 'Big and bold. Great visibility, harder to fit.',
    stats: { speed: 75, handling: 55, acceleration: 60 },
    dimensions: { width: 2.0, length: 4.5, height: 1.8 },
  },
  {
    id: 'muscle',
    name: 'Muscle Beast',
    price: 15000,
    description: 'Raw power. Wide body, loud exhaust.',
    stats: { speed: 90, handling: 60, acceleration: 100 },
    dimensions: { width: 2.1, length: 4.6, height: 1.35 },
  },
  {
    id: 'truck',
    name: 'Pickup Pro',
    price: 18000,
    description: 'Massive truck bed. Parking is a challenge.',
    stats: { speed: 65, handling: 45, acceleration: 55 },
    dimensions: { width: 2.1, length: 5.2, height: 1.7 },
  },
];

export function getCar(id: CarId): CarDefinition {
  return CARS.find((c) => c.id === id) ?? CARS[0];
}
