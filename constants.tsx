import React from 'react';
import { Bike, Car, ShieldCheck, Bus } from 'lucide-react';
import { ShuttleRoute, RideOption, BikeOption, TourPackage } from './types';

export const SHUTTLE_ROUTES: ShuttleRoute[] = [
  { id: 1, from: 'Canggu Station', to: 'Ubud Center', price: 75000, duration: '1j 15m', times: ['09:00', '11:00', '14:00', '17:00'] },
  { id: 2, from: 'Seminyak Square', to: 'Uluwatu Temple', price: 85000, duration: '1j 30m', times: ['10:00', '13:00', '16:00', '19:00'] },
  { id: 3, from: 'Kuta Beach', to: 'Sanur Harbor', price: 60000, duration: '45m', times: ['07:00', '09:00', '12:00'] },
  { id: 4, from: 'Airport Ngurah Rai', to: 'Canggu', price: 100000, duration: '1j', times: ['Every Hour'] },
  // New Routes
  { id: 5, from: 'Denpasar (Ubung)', to: 'Singaraja (Kota)', price: 125000, duration: '2j 45m', times: ['08:00', '14:00', '17:00'] },
  { id: 6, from: 'Canggu/Seminyak', to: 'Lovina Beach', price: 175000, duration: '3j', times: ['09:00', '13:00'] },
  { id: 7, from: 'Sanur / Ubud', to: 'Amed (East Bali)', price: 150000, duration: '2j 30m', times: ['10:00', '15:00'] },
  { id: 8, from: 'Mengwi Terminal', to: 'Banyuwangi (Jawa Timur)', price: 250000, duration: '4j 30m', times: ['07:00', '19:00'] },
];

export const RIDE_OPTIONS: RideOption[] = [
  { 
    id: 'bike', 
    name: 'Kinship Bike', 
    desc: 'Cepat & Anti Macet', 
    basePrice: 8000, 
    pricePerKm: 2500, 
    timeEstimateFactor: 2.5,
    icon: <Bike size={24} /> 
  },
  { 
    id: 'eco', 
    name: 'Kinship Eco', 
    desc: 'Avanza / Xenia (1-4 org)', 
    basePrice: 15000, 
    pricePerKm: 4500, 
    timeEstimateFactor: 2,
    icon: <Car size={24} /> 
  },
  { 
    id: 'comfort', 
    name: 'Kinship Comfort', 
    desc: 'Innova Reborn (1-6 org)', 
    basePrice: 25000, 
    pricePerKm: 6500, 
    timeEstimateFactor: 2,
    icon: <ShieldCheck size={24} /> 
  },
  { 
    id: 'group', 
    name: 'Kinship Van', 
    desc: 'Toyota HiAce (12 seat)', 
    basePrice: 50000, 
    pricePerKm: 8500, 
    timeEstimateFactor: 2.2,
    icon: <Bus size={24} /> 
  },
];

export const BIKE_OPTIONS: BikeOption[] = [
  {
    id: 'scoopy',
    name: 'Honda Scoopy',
    type: 'Matic 110cc',
    pricePerDay: 85000,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=400',
    features: ['2 Helm SNI', 'Jas Hujan', 'Phone Holder']
  },
  {
    id: 'nmax',
    name: 'Yamaha NMAX',
    type: 'Matic 155cc',
    pricePerDay: 150000,
    image: 'https://images.unsplash.com/photo-1590422749897-4061a995ce47?auto=format&fit=crop&q=80&w=400',
    features: ['Keyless', 'Bagasi Besar', 'Power Outlet']
  },
  {
    id: 'vespa',
    name: 'Vespa Sprint',
    type: 'Matic 150cc',
    pricePerDay: 250000,
    image: 'https://images.unsplash.com/photo-1623067868007-938722b51336?auto=format&fit=crop&q=80&w=400',
    features: ['Stylish', 'ABS Brake', 'Premium Helmet']
  }
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'uluwatu',
    title: 'Uluwatu Sunset & Kecak',
    duration: '6 Jam',
    price: 450000,
    description: 'Menikmati sunset indah di Pura Uluwatu dilanjutkan dengan tarian Kecak yang magis.',
    highlights: ['Pura Uluwatu', 'Tari Kecak', 'Jimbaran Seafood Dinner'],
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'bedugul',
    title: 'Bedugul & Tanah Lot',
    duration: '10 Jam',
    price: 600000,
    description: 'Wisata sejuk ke utara Bali melihat Pura Ulun Danu Beratan dan sunset di Tanah Lot.',
    highlights: ['Pura Ulun Danu', 'Handara Gate', 'Tanah Lot Sunset'],
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'penida',
    title: 'Nusa Penida West Trip',
    duration: '12 Jam',
    price: 850000,
    description: 'Jelajahi keindahan pulau Nusa Penida termasuk Kelingking Beach yang ikonik.',
    highlights: ['Fast Boat PP', 'Kelingking Beach', 'Broken Beach', 'Angel Billabong'],
    image: 'https://images.unsplash.com/photo-1598322695574-8aa43058a97c?auto=format&fit=crop&q=80&w=400'
  }
];

export const MOCK_HISTORY = [
    {
      id: 101,
      type: 'Private Car',
      detail: 'Kinship Eco to Seminyak',
      price: 85000,
      date: '12 Okt, 14:30',
      status: 'Selesai'
    },
    {
      id: 102,
      type: 'Shuttle',
      detail: 'Canggu - Ubud Center',
      price: 75000,
      date: '10 Okt, 09:00',
      status: 'Selesai'
    }
] as const;