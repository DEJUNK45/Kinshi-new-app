import React, { useState, useEffect, useCallback } from 'react';
import { User, Star, CheckCircle, Car, MapPin, X, Navigation, Clock, LocateFixed, ExternalLink } from 'lucide-react';
import LiveMap, { LatLng } from '../components/LiveMap';
import { RideOption } from '../types';
import { RIDE_OPTIONS } from '../constants';

interface RideBookingProps {
  addToHistory: (type: string, detail: string, price: number) => void;
  showNotification: (msg: string) => void;
}

interface SearchResult {
  place_id: string | number;
  display_name: string;
  lat: string | number;
  lon: string | number;
  uri?: string; // Link
  address?: {
      road?: string;
      suburb?: string;
      city?: string;
      town?: string;
      village?: string;
      county?: string;
      state?: string;
      building?: string;
      amenity?: string;
      shop?: string;
      tourism?: string;
      historic?: string;
  };
}

// Fixed Pickup Location (Initial Default)
const INITIAL_PICKUP: LatLng = { lat: -8.6475, lng: 115.1439 };

// Fallback Mock Data in case API fails
const MOCK_LOCATIONS: SearchResult[] = [
    { place_id: 991, display_name: "Ubud Palace, Jalan Raya Ubud, Bali", lat: -8.506854, lon: 115.262485 },
    { place_id: 992, display_name: "Kuta Beach, Kuta, Bali", lat: -8.718463, lon: 115.168923 },
    { place_id: 993, display_name: "Uluwatu Temple, Pecatu, Bali", lat: -8.8291, lon: 115.0849 },
    { place_id: 994, display_name: "Sanur Harbour, Denpasar, Bali", lat: -8.6738, lon: 115.2635 },
    { place_id: 995, display_name: "Potato Head Beach Club, Seminyak, Bali", lat: -8.6792, lon: 115.1487 },
    { place_id: 996, display_name: "Finns Beach Club, Canggu, Bali", lat: -8.6635, lon: 115.1353 },
    { place_id: 997, display_name: "Ngurah Rai International Airport, Bali", lat: -8.7482, lon: 115.1675 },
];

const RideBooking: React.FC<RideBookingProps> = ({ addToHistory, showNotification }) => {
  const [rideState, setRideState] = useState<'idle' | 'searching' | 'found'>('idle');
  const [selectedRide, setSelectedRide] = useState<RideOption | null>(null);
  const [finalPrice, setFinalPrice] = useState<number>(0);
  
  // Selection Mode: Which field is currently active?
  const [activeField, setActiveField] = useState<'pickup' | 'dropoff'>('dropoff');

  // Location States
  const [pickup, setPickup] = useState<LatLng>(INITIAL_PICKUP);
  const [dropoff, setDropoff] = useState<LatLng | null>(null);
  const [driverLoc, setDriverLoc] = useState<LatLng | null>(null);
  
  // Route Data
  const [tripDistance, setTripDistance] = useState<number>(0); // Meters
  const [tripDuration, setTripDuration] = useState<number>(0); // Minutes
  const [driverArrivalEst, setDriverArrivalEst] = useState<number>(0); // Minutes

  // Input Text States
  const [pickupQuery, setPickupQuery] = useState('Canggu Community School');
  const [dropoffQuery, setDropoffQuery] = useState('');

  // Search UI States
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Helper: Get active query
  const currentQuery = activeField === 'pickup' ? pickupQuery : dropoffQuery;

  // Helper: Format Duration
  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours} jam ${mins} min` : `${hours} jam`;
  };

  // Route calculation callback from map
  const handleRouteCalculated = useCallback((distanceMeters: number, durationSeconds: number) => {
     setTripDistance(distanceMeters);
     setTripDuration(Math.ceil(durationSeconds / 60));
  }, []);

  // Helper: Calculate Distance (Haversine)
  const getDistanceFromLatLonInKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const deg2rad = (deg: number) => deg * (Math.PI / 180);

  // Calculate Price Function
  const calculatePrice = (option: RideOption, distanceMeters: number) => {
      const distanceKm = distanceMeters / 1000;
      // Base Price + (Distance * Rate)
      // We assume minimum 1km charge
      const chargedDist = Math.max(distanceKm, 1);
      return option.basePrice + (chargedDist * option.pricePerKm);
  };

  // Improved Reverse Geocoding Helper
  const fetchAddress = async (lat: number, lng: number): Promise<string> => {
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`);
        if(response.ok) {
            const data = await response.json();
            if (data && data.address) {
                const { amenity, shop, tourism, historic, building, road, village, suburb, city, town } = data.address;
                
                // Construct a shorter, more relevant name by prioritizing specific places
                const placeName = amenity || shop || tourism || historic || building;
                const street = road;
                const area = suburb || village || city || town;

                let formatted = "";
                
                if (placeName) {
                    formatted = placeName;
                    if (area) formatted += `, ${area}`;
                } else if (street) {
                    formatted = street;
                    if (area) formatted += `, ${area}`;
                } else if (area) {
                    formatted = area;
                } else {
                    formatted = data.display_name.split(',').slice(0, 2).join(',');
                }
                
                return formatted;
            }
            if (data && data.display_name) {
                return data.display_name.split(',').slice(0, 2).join(',');
            }
        }
    } catch (e) {
        console.error("Reverse geocode failed", e);
    }
    return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  };

  // Handle Current Location
  const handleUseCurrentLocation = () => {
    if ('geolocation' in navigator) {
      setPickupQuery("Mendapatkan lokasi...");
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        setPickup({ lat: latitude, lng: longitude });
        setActiveField('pickup');
        const address = await fetchAddress(latitude, longitude);
        setPickupQuery(address);
      }, (error) => {
        showNotification("Gagal mendapatkan lokasi. Pastikan GPS aktif.");
        setPickupQuery("");
      });
    } else {
      showNotification("Browser tidak mendukung geolokasi.");
    }
  };

  // Debounce Search Handler using OpenStreetMap Nominatim
  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    const delayDebounceFn = setTimeout(async () => {
      if (currentQuery.length > 2 && showSuggestions) {
        setIsSearching(true);
        try {
          // Add viewbox for Bali to bias results
          const baliViewbox = '&viewbox=114.4,-8.0,115.7,-9.0&bounded=1';
          const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(currentQuery)}&limit=5&addressdetails=1${baliViewbox}`,
            { signal: controller.signal }
          );
          
          if (!response.ok) throw new Error("Network response was not ok");
          
          const data = await response.json();
          
          if (isActive) {
             setSuggestions(data);
          }
        } catch (error) {
          if (isActive && (error as Error).name !== 'AbortError') {
             console.warn("Search failed, using mock/fallback:", error);
             const mockResults = MOCK_LOCATIONS.filter(loc => 
               loc.display_name.toLowerCase().includes(currentQuery.toLowerCase())
             );
             setSuggestions(mockResults);
          }
        } finally {
          if (isActive) setIsSearching(false);
        }
      } else if (currentQuery.length <= 2) {
        if (isActive) setSuggestions([]);
      }
    }, 600); 

    return () => {
      isActive = false;
      clearTimeout(delayDebounceFn);
      controller.abort();
    };
  }, [currentQuery, showSuggestions]);

  const handleSelectLocation = (location: SearchResult) => {
    const lat = typeof location.lat === 'string' ? parseFloat(location.lat) : location.lat;
    const lng = typeof location.lon === 'string' ? parseFloat(location.lon) : location.lon;
    
    // Construct display name if not simple
    let displayName = location.display_name;
    // Split for simpler view if it's a long Nominatim string
    if (displayName.includes(',')) {
        displayName = displayName.split(',').slice(0, 3).join(',');
    }

    if (activeField === 'pickup') {
        setPickup({ lat, lng });
        setPickupQuery(displayName);
    } else {
        setDropoff({ lat, lng });
        setDropoffQuery(displayName);
    }
    setShowSuggestions(false);
  };

  const handleMapClick = async (latlng: LatLng) => {
    if (rideState !== 'idle') return;
    
    // Determine target based on active field
    if (activeField === 'pickup') {
        setPickup(latlng);
        setPickupQuery("Mencari alamat..."); 
        const address = await fetchAddress(latlng.lat, latlng.lng);
        setPickupQuery(address);
    } else {
        setDropoff(latlng);
        setDropoffQuery("Mencari alamat...");
        const address = await fetchAddress(latlng.lat, latlng.lng);
        setDropoffQuery(address);
    }
    
    setShowSuggestions(false);
  };

  const clearInput = (field: 'pickup' | 'dropoff') => {
      if (field === 'pickup') {
          setPickupQuery('');
      } else {
          setDropoffQuery('');
          setDropoff(null);
          setTripDistance(0);
      }
      setSuggestions([]);
      setActiveField(field);
  };

  // Simulation effect for finding driver
  useEffect(() => {
    if (rideState === 'searching') {
      const timer = setTimeout(() => {
        setRideState('found');
        setDriverLoc({ 
            lat: pickup.lat + 0.015, 
            lng: pickup.lng + 0.01 
        }); 
        setDriverArrivalEst(4);
        
        if (selectedRide && dropoff) {
            const price = calculatePrice(selectedRide, tripDistance);
            setFinalPrice(price);
            addToHistory(selectedRide.name, `Trip to ${dropoffQuery.split(',')[0]}`, price);
            showNotification('Driver Ditemukan! Menuju lokasi Anda.');
        }
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [rideState, selectedRide, dropoff, pickup, addToHistory, showNotification, dropoffQuery, tripDistance]);

  // Driver Movement & ETA Simulation
  useEffect(() => {
      if (rideState === 'found' && driverLoc && pickup) {
          const interval = setInterval(() => {
              setDriverLoc(prev => {
                  if (!prev) return null;
                  const distKm = getDistanceFromLatLonInKm(prev.lat, prev.lng, pickup.lat, pickup.lng);
                  const speedKmH = 30;
                  const etaHours = distKm / speedKmH;
                  const etaMins = Math.ceil(etaHours * 60);
                  setDriverArrivalEst(etaMins < 1 ? 1 : etaMins);

                  const dLat = pickup.lat - prev.lat;
                  const dLng = pickup.lng - prev.lng;
                  const len = Math.sqrt(dLat*dLat + dLng*dLng);
                  
                  if (len < 0.0001) return pickup; 

                  const speedFactor = 0.00008; 
                  return {
                      lat: prev.lat + (dLat / len) * speedFactor,
                      lng: prev.lng + (dLng / len) * speedFactor
                  };
              });
          }, 100);
          return () => clearInterval(interval);
      }
  }, [rideState, pickup, driverLoc]);

  // Render suggestion list helper
  const renderSuggestions = () => (
      <div className="absolute top-full left-0 w-full bg-white rounded-xl shadow-2xl border border-gray-100 mt-2 overflow-hidden z-50 max-h-60 overflow-y-auto animate-fade-in-up">
          <div className="px-3 py-2 bg-gray-50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex justify-between">
              <span>Saran Lokasi</span>
              <span className="text-blue-500">OpenStreetMap</span>
          </div>
          {suggestions.map((place) => (
              <div 
                key={place.place_id}
                onClick={() => handleSelectLocation(place)}
                className="p-3 hover:bg-blue-50 cursor-pointer flex items-center gap-3 border-b border-gray-50 last:border-0 group transition-colors"
              >
                  <div className="bg-gray-100 p-2 rounded-full text-gray-500 shrink-0 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                      <MapPin size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-gray-800 truncate">{place.display_name.split(',')[0]}</p>
                      <p className="text-xs text-gray-500 truncate">{place.display_name}</p>
                  </div>
              </div>
          ))}
      </div>
  );

  return (
    <div className="flex h-full relative flex-col md:flex-row">
      {/* Left Panel: Booking Interface */}
      <div className="w-full md:w-[480px] bg-white h-full shadow-2xl z-10 flex flex-col overflow-y-auto order-2 md:order-1">
        <div className="p-6 border-b border-gray-100 bg-white sticky top-0 z-20">
           <h2 className="text-2xl font-bold mb-4">Mau ke mana?</h2>
           <div className="space-y-3">
              
              {/* Pickup Input Container */}
              <div className="relative z-30">
                  <div 
                    onClick={() => setActiveField('pickup')}
                    className={`p-3 rounded-xl flex items-center ring-1 transition-all relative cursor-text ${activeField === 'pickup' ? 'ring-black bg-white shadow-md' : 'ring-gray-100 bg-gray-50'}`}
                  >
                     <div className="w-2 h-2 bg-black rounded-full mr-3 shrink-0"></div>
                     <div className="flex-1">
                        <div className="flex justify-between items-center">
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Lokasi Jemput</p>
                            {activeField === 'pickup' && isSearching && <span className="text-[10px] text-blue-500 animate-pulse">Searching...</span>}
                        </div>
                        <div className="flex items-center">
                            <input 
                                type="text" 
                                placeholder="Cari lokasi jemput" 
                                className="bg-transparent outline-none w-full font-medium text-gray-900 placeholder-gray-400 text-sm"
                                value={pickupQuery}
                                onChange={(e) => {
                                    setPickupQuery(e.target.value);
                                    setShowSuggestions(true);
                                    setActiveField('pickup');
                                }}
                                onFocus={() => {
                                    setActiveField('pickup');
                                    setShowSuggestions(true);
                                }}
                                autoComplete="off"
                            />
                            <button 
                                onClick={(e) => { e.stopPropagation(); handleUseCurrentLocation(); }}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg ml-2 transition-colors"
                                title="Gunakan Lokasi Saat Ini"
                            >
                                <LocateFixed size={18} />
                            </button>
                        </div>
                     </div>
                     {pickupQuery && activeField === 'pickup' && (
                        <button onClick={(e) => { e.stopPropagation(); clearInput('pickup'); }} className="p-1 hover:bg-gray-200 rounded-full ml-1">
                            <X size={14} className="text-gray-400" />
                        </button>
                     )}
                  </div>
                  {/* Suggestions for Pickup */}
                  {activeField === 'pickup' && showSuggestions && suggestions.length > 0 && renderSuggestions()}
              </div>

              {/* Destination Input Container */}
              <div className="relative z-20">
                  <div 
                    onClick={() => setActiveField('dropoff')}
                    className={`p-3 rounded-xl flex items-center ring-1 transition-all relative cursor-text ${activeField === 'dropoff' ? 'ring-black bg-white shadow-md' : 'ring-gray-100 bg-gray-50'}`}
                  >
                     <div className="w-2 h-2 bg-red-500 rounded-none mr-3 shrink-0"></div>
                     <div className="flex-1">
                         <div className="flex justify-between">
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Tujuan Anda</p>
                            {activeField === 'dropoff' && isSearching && <span className="text-[10px] text-blue-500 animate-pulse">Searching...</span>}
                         </div>
                        <input 
                            type="text" 
                            placeholder="Cari lokasi tujuan" 
                            className="bg-transparent outline-none w-full font-medium text-gray-900 placeholder-gray-400 text-sm" 
                            value={dropoffQuery}
                            onChange={(e) => {
                                setDropoffQuery(e.target.value);
                                setShowSuggestions(true);
                                setActiveField('dropoff');
                                if (e.target.value === '') {
                                    setDropoff(null);
                                    setTripDistance(0);
                                }
                            }}
                            onFocus={() => {
                                setActiveField('dropoff');
                                setShowSuggestions(true);
                            }}
                            autoComplete="off"
                        />
                     </div>
                     {dropoffQuery && activeField === 'dropoff' && (
                        <button onClick={(e) => { e.stopPropagation(); clearInput('dropoff'); }} className="p-1 hover:bg-gray-200 rounded-full">
                            <X size={14} className="text-gray-400" />
                        </button>
                     )}
                  </div>
                  {/* Suggestions for Dropoff */}
                  {activeField === 'dropoff' && showSuggestions && suggestions.length > 0 && renderSuggestions()}
              </div>

           </div>

           {/* Distance Info Display */}
           {tripDistance > 0 && dropoff && (
               <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg mt-2 animate-fade-in-up">
                   <div className="flex items-center gap-2 text-blue-700">
                       <Navigation size={16} />
                       <span className="text-sm font-bold">Jarak Perjalanan</span>
                   </div>
                   <div className="text-right">
                       <span className="block text-lg font-bold text-blue-800">{(tripDistance / 1000).toFixed(1)} km</span>
                       <span className="text-xs text-blue-600">Est. {formatDuration(tripDuration)}</span>
                   </div>
               </div>
           )}
        </div>

        {rideState === 'idle' && (
           <div className="flex-1 p-6">
              <h3 className="font-bold text-gray-400 text-xs mb-4 uppercase tracking-wider">Pilih Kendaraan</h3>
              <div className="space-y-3">
                 {RIDE_OPTIONS.map((option) => {
                    const price = tripDistance > 0 ? calculatePrice(option, tripDistance) : option.basePrice;
                    const estimatedDuration = tripDuration > 0 
                        ? (option.id === 'bike' ? Math.ceil(tripDuration * 0.75) : 
                           option.id === 'group' ? Math.ceil(tripDuration * 1.2) : tripDuration)
                        : 0;
                    
                    return (
                        <div 
                          key={option.id} 
                          onClick={() => { setSelectedRide(option); setFinalPrice(price); }}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between group ${
                             selectedRide?.id === option.id 
                                ? 'border-black bg-gray-50 shadow-inner' 
                                : 'border-transparent hover:bg-gray-50'
                          }`}
                        >
                           <div className="flex items-center gap-4">
                              <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors ${selectedRide?.id === option.id ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>
                                 {option.icon}
                              </div>
                              <div>
                                 <h4 className="font-bold text-gray-900">{option.name}</h4>
                                 <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                                    {tripDistance > 0 ? (
                                        <>
                                            <Clock size={10} />
                                            {formatDuration(estimatedDuration)}
                                        </>
                                    ) : option.desc}
                                 </p>
                              </div>
                           </div>
                           <div className="text-right">
                               <span className="block font-bold text-lg text-gray-900">
                                   Rp {price.toLocaleString('id-ID')}
                               </span>
                               {tripDistance === 0 && (
                                   <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Mulai dari</span>
                               )}
                           </div>
                        </div>
                    );
                 })}
              </div>
              
              <div className="mt-8 pb-8">
                 <button 
                    disabled={!selectedRide || !dropoff || !pickup}
                    onClick={() => setRideState('searching')}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg active:scale-[0.98] ${
                       selectedRide && dropoff && pickup
                        ? 'bg-black text-white hover:bg-gray-800 shadow-xl' 
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                    }`}
                 >
                    {dropoff ? `Pesan • Rp ${finalPrice.toLocaleString('id-ID')}` : 'Pilih Tujuan Dulu'}
                 </button>
              </div>
           </div>
        )}

        {rideState === 'searching' && (
           <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[400px]">
              <div className="relative mb-8">
                <div className="w-24 h-24 border-4 border-gray-100 rounded-full"></div>
                <div className="absolute top-0 left-0 w-24 h-24 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                <Car className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Mencari Driver...</h3>
              <p className="text-gray-500 max-w-xs mx-auto">Kami sedang mencarikan driver terbaik terdekat untuk {selectedRide?.name} Anda.</p>
           </div>
        )}

        {rideState === 'found' && (
           <div className="flex-1 flex flex-col justify-between p-6 bg-green-50/50">
              <div className="text-center mt-6">
                 <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm animate-bounce-slow">
                    <CheckCircle size={40} />
                 </div>
                 <h3 className="text-2xl font-bold text-green-900 mb-2">Driver Ditemukan!</h3>
                 <p className="text-green-700 font-medium">
                     Bli Ketut sedang menuju lokasi Anda.<br/>
                     <span className="text-sm font-bold bg-green-200 px-2 py-0.5 rounded-full mt-1 inline-block text-green-800">
                        Tiba dalam {formatDuration(driverArrivalEst)}
                     </span>
                 </p>
              </div>
              
              <div className="bg-white p-5 rounded-2xl shadow-lg border border-green-100 mb-6">
                 <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-100 rounded-full overflow-hidden border-2 border-white shadow-sm flex items-center justify-center">
                       <User size={32} className="text-gray-400" />
                    </div>
                    <div className="flex-1">
                       <h4 className="font-bold text-lg text-gray-900">Ketut Suardana</h4>
                       <div className="flex items-center text-sm text-gray-500 mt-1">
                          <Star size={14} className="text-yellow-400 fill-current mr-1" />
                          <span className="font-semibold text-gray-700 mr-1">4.9</span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full mx-2"></span>
                          <span>Toyota Innova</span>
                       </div>
                    </div>
                    <div className="text-right">
                        <div className="bg-gray-100 px-3 py-1 rounded text-sm font-mono font-bold text-gray-600 mb-1">
                            DK 8821 XA
                        </div>
                        <span className="text-sm font-bold text-green-700">Rp {finalPrice.toLocaleString('id-ID')}</span>
                    </div>
                 </div>
              </div>

              <div className="space-y-3 pb-6">
                <button className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg">
                    Hubungi Driver
                </button>
                <button onClick={() => {setRideState('idle'); setSelectedRide(null); setDropoff(null); setDropoffQuery(''); setDriverLoc(null); setTripDistance(0); }} className="w-full bg-white border border-gray-200 text-red-600 py-4 rounded-xl font-bold hover:bg-red-50 transition">
                    Selesai / Batalkan
                </button>
              </div>
           </div>
        )}
      </div>

      {/* Right Panel: Real Map */}
      <div className="flex-1 relative order-1 md:order-2 h-64 md:h-full bg-slate-200">
         <LiveMap 
            pickup={pickup} 
            dropoff={dropoff} 
            driverLocation={driverLoc} 
            onMapClick={handleMapClick}
            onRouteCalculated={handleRouteCalculated}
         />
         <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-lg z-[400] pointer-events-none border border-gray-200">
             <div className="text-[10px] text-gray-500 font-bold flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${activeField === 'pickup' ? 'bg-black' : 'bg-red-500'} animate-pulse`}></div>
                LIVE MAP - Klik untuk set {activeField === 'pickup' ? 'Lokasi Jemput' : 'Tujuan'}
             </div>
         </div>
      </div>
    </div>
  );
};

export default RideBooking;