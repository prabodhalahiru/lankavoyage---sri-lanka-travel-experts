
export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  price: number;
  image: string;
  category: 'Cultural' | 'Beach' | 'Wildlife' | 'Honeymoon' | 'Adventure';
  description: string;
  locations: string[];
}

export interface Vehicle {
  id: string;
  name: string;
  type: string;
  seats: number;
  image: string;
  features: string[];
}

export interface Guide {
  id: string;
  name: string;
  role: 'Guide' | 'Driver' | 'Both';
  experience: number;
  languages: string[];
  image: string;
  rating: number;
}
