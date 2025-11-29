import { ReactNode } from 'react';

export interface ShuttleRoute {
  id: number;
  from: string;
  to: string;
  price: number;
  duration: string;
  times: string[];
}

export interface RideOption {
  id: string;
  name: string;
  desc: string;
  basePrice: number;
  pricePerKm: number;
  icon?: ReactNode;
  timeEstimateFactor: number; // minutes per km
}

export interface BikeOption {
  id: string;
  name: string;
  type: string;
  pricePerDay: number;
  image: string;
  features: string[];
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  price: number;
  description: string;
  highlights: string[];
  image: string;
}

export interface HistoryItem {
  id: number;
  type: string;
  detail: string;
  price: number;
  date: string;
  status: 'Selesai' | 'Proses' | 'Batal';
}

export type TabId = 'home' | 'rides' | 'shuttle' | 'bike' | 'tour' | 'activity' | 'account';

export interface DriverLocation {
  x: number;
  y: number;
}