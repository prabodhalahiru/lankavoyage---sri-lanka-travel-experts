
import { TourPackage, Vehicle, Guide } from './types';

export const WHATSAPP_NUMBER = '94771234567'; // Mock SL Number

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: '1',
    title: 'Cultural Triangle Explorer',
    duration: '5 Days',
    price: 450,
    category: 'Cultural',
    image: 'https://cdn.pixabay.com/photo/2014/09/24/14/40/sigiriya-459197_1280.jpg',
    description: 'Immerse yourself in the ancient ruins of Sigiriya, Polonnaruwa, and Anuradhapura.',
    locations: ['Sigiriya', 'Dambulla', 'Kandy']
  },
  {
    id: '2',
    title: 'Southern Beach Bliss',
    duration: '7 Days',
    price: 520,
    category: 'Beach',
    image: 'https://cdn.pixabay.com/photo/2019/04/29/17/52/twilight-4166666_1280.jpg',
    description: 'Golden sands, whale watching, and stilt fishing in Mirissa and Unawatuna.',
    locations: ['Galle', 'Mirissa', 'Hikkaduwa']
  },
  {
    id: '3',
    title: 'Wild Safari Adventure',
    duration: '4 Days',
    price: 380,
    category: 'Wildlife',
    image: 'https://cdn.pixabay.com/photo/2019/03/09/07/50/sri-lankan-elephant-4043774_1280.jpg',
    description: 'Track leopards in Yala and witness the elephant gathering in Minneriya.',
    locations: ['Yala', 'Udawalawe', 'Minneriya']
  },
  {
    id: '4',
    title: 'Mist-Covered Hills',
    duration: '6 Days',
    price: 490,
    category: 'Adventure',
    image: 'https://cdn.pixabay.com/photo/2020/02/04/15/34/horse-4818515_1280.jpg',
    description: 'Tea plantations, waterfalls, and the scenic train ride to Ella.',
    locations: ['Nuwara Eliya', 'Ella', 'Kandy']
  }
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    name: 'Toyota Prius / Axio',
    type: 'Luxury Sedan',
    seats: 4,
    image: 'https://cdnv3.casons.lk/VehicleModelmodel/14/thumbnail.png',
    features: ['AC', 'USB Charging', 'English Speaking Driver']
  },
  {
    id: 'v2',
    name: 'Toyota KDH Highroof',
    type: 'Luxury Van',
    seats: 12,
    image: 'https://static-01.daraz.lk/p/cdc2589c078a17cceb924278bf079950.jpg',
    features: ['Dual AC', 'Adjustable Seats', 'Tour Guide']
  }
];

export const GUIDES: Guide[] = [
  {
    id: 'g1',
    name: 'Amila Perera',
    role: 'Both',
    experience: 10,
    languages: ['English', 'German', 'Sinhala'],
    image: 'https://picsum.photos/seed/amila/300/300',
    rating: 4.9
  },
  {
    id: 'g2',
    name: 'Samantha Silva',
    role: 'Guide',
    experience: 7,
    languages: ['English', 'French'],
    image: 'https://picsum.photos/seed/samantha/300/300',
    rating: 4.8
  }
];
