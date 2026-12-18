export type BikeCategory = 'Sport' | 'Cruiser' | 'Adventure' | 'Naked';

export interface BikeSpecs {
  engine: string;
  power: string;
  torque: string;
  weight: string;
  topSpeed: string;
  seatHeight: string;
  fuelEconomy: string;
}

export interface Bike {
  id: number;
  name: string;
  brand: string;
  price: number;
  category: BikeCategory;
  year: number;
  image: string;
  description: string;
  specs: BikeSpecs;
  isNew: boolean;
  isPopular: boolean;
  rating: number;
  colors: string[];
}
