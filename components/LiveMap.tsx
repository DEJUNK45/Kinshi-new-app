import React, { useEffect, useRef } from 'react';
import * as L from 'leaflet';

export interface LatLng {
  lat: number;
  lng: number;
}

interface LiveMapProps {
  pickup: LatLng | null;
  dropoff: LatLng | null;
  driverLocation: LatLng | null;
  onMapClick?: (latlng: LatLng) => void;
  onRouteCalculated?: (distanceMeters: number, durationSeconds: number) => void;
}

const LiveMap: React.FC<LiveMapProps> = ({ pickup, dropoff, driverLocation, onMapClick, onRouteCalculated }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{
    pickup?: L.Marker;
    dropoff?: L.Marker;
    driver?: L.Marker;
    routeLine?: L.Polyline;
  }>({});
  
  const animationFrameId = useRef<number | null>(null);

  // Helper: Validate LatLng
  const isValidLatLng = (pos: LatLng | null | undefined): pos is LatLng => {
    return !!pos && typeof pos.lat === 'number' && typeof pos.lng === 'number' && !isNaN(pos.lat) && !isNaN(pos.lng);
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Default center (Bali)
    const defaultCenter = [-8.6478, 115.1385] as [number, number];

    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: 13,
        zoomControl: false,
        attributionControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapRef.current);
      
      L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);
    }

    // Force map invalidation to fix gray tiles on init
    setTimeout(() => {
        mapRef.current?.invalidateSize();
    }, 100);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Handle Resize to fix gray map issues
  useEffect(() => {
    if (!mapContainerRef.current || !mapRef.current) return;
    const resizeObserver = new ResizeObserver(() => {
       mapRef.current?.invalidateSize();
    });
    resizeObserver.observe(mapContainerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Handle Map Clicks
  useEffect(() => {
    if (!mapRef.current) return;
    
    const handleMapClick = (e: L.LeafletMouseEvent) => {
       if (onMapClick) {
         onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
       }
    };

    mapRef.current.on('click', handleMapClick);

    return () => {
       mapRef.current?.off('click', handleMapClick);
    };
  }, [onMapClick]);

  // Helper for icons
  const createIcon = (color: string, label: string) => L.divIcon({
      className: 'custom-div-icon',
      html: `
        <div class="marker-pop-in" style="position: relative; display: flex; flex-direction: column; align-items: center; width: 40px;">
          <div style="background-color: ${color}; color: white; padding: 2px 6px; border-radius: 6px; font-size: 10px; font-weight: bold; margin-bottom: 2px; box-shadow: 0 3px 6px rgba(0,0,0,0.2); white-space: nowrap;">
            ${label}
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 4px 3px rgba(0,0,0,0.3)); display: block;">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
            <circle cx="12" cy="10" r="3" fill="white"></circle>
          </svg>
        </div>
      `,
      iconSize: [40, 60], 
      iconAnchor: [20, 52] // Tuned to match the bottom tip of the 36px SVG + Label height
  });

  const createCarIcon = () => L.divIcon({
      className: 'custom-div-icon',
      html: `
        <div style="background: black; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
          <svg class="car-svg-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transition: transform 0.3s ease;">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" />
            <circle cx="17" cy="17" r="2" />
            <path d="M14 17h-4" />
          </svg>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
  });

  // Handle Pickup/Dropoff/Route Markers
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;
    const markers = markersRef.current;
    let isMounted = true;

    // --- Pickup Marker ---
    if (isValidLatLng(pickup)) {
      if (!markers.pickup) {
        markers.pickup = L.marker([pickup.lat, pickup.lng], { icon: createIcon('#0f172a', 'Pickup') }).addTo(map);
      } else {
        markers.pickup.setLatLng([pickup.lat, pickup.lng]);
        markers.pickup.setIcon(createIcon('#0f172a', 'Pickup'));
      }
    } else if (markers.pickup) {
      markers.pickup.remove();
      delete markers.pickup;
    }

    // --- Dropoff Marker ---
    if (isValidLatLng(dropoff)) {
      if (!markers.dropoff) {
        markers.dropoff = L.marker([dropoff.lat, dropoff.lng], { icon: createIcon('#dc2626', 'Tujuan') }).addTo(map);
      } else {
        markers.dropoff.setLatLng([dropoff.lat, dropoff.lng]);
        markers.dropoff.setIcon(createIcon('#dc2626', 'Tujuan'));
      }
    } else if (markers.dropoff) {
      markers.dropoff.remove();
      delete markers.dropoff;
    }

    // --- Dynamic Route Line with OSRM ---
    const drawRoute = async () => {
        if (!isValidLatLng(pickup) || !isValidLatLng(dropoff)) {
            if (markers.routeLine) {
                markers.routeLine.remove();
                delete markers.routeLine;
            }
            return;
        }

        const fallbackToStraightLine = () => {
             if (!isMounted) return;
             if (!isValidLatLng(pickup) || !isValidLatLng(dropoff)) return;
             
             // Dashed line for fallback/estimated route
             const latlngs: L.LatLngExpression[] = [[pickup.lat, pickup.lng], [dropoff.lat, dropoff.lng]];
             const color = '#0f172a';
             const dashArray = '10, 10';
             
             // Fallback distance calculation (Haversine approximation)
             const R = 6371e3; 
             const φ1 = pickup.lat * Math.PI/180;
             const φ2 = dropoff.lat * Math.PI/180;
             const Δφ = (dropoff.lat-pickup.lat) * Math.PI/180;
             const Δλ = (dropoff.lng-pickup.lng) * Math.PI/180;
             const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
                       Math.cos(φ1) * Math.cos(φ2) *
                       Math.sin(Δλ/2) * Math.sin(Δλ/2);
             const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
             const d = R * c; // in meters
             
             if (onRouteCalculated) {
                onRouteCalculated(d, d / 8.33); // approx 30km/h
             }

             if (!markers.routeLine) {
                markers.routeLine = L.polyline(latlngs, { 
                    color, 
                    weight: 4, 
                    opacity: 0.6, 
                    dashArray 
                }).addTo(map);
            } else {
                markers.routeLine.setLatLngs(latlngs);
                markers.routeLine.setStyle({ color, dashArray, weight: 4, opacity: 0.6 });
            }

            const bounds = L.latLngBounds(latlngs as [number, number][]);
            map.flyToBounds(bounds, { padding: [50, 50], maxZoom: 15, duration: 1.5 });
        };

        try {
            // Fetch driving route from OSRM
            // Switch to openstreetmap.de mirror which is often more stable for demos
            const response = await fetch(
                `https://routing.openstreetmap.de/routed-car/route/v1/driving/${pickup.lng},${pickup.lat};${dropoff.lng},${dropoff.lat}?overview=full&geometries=geojson`
            );
            
            if (!response.ok) throw new Error(`OSRM API Error: ${response.status} ${response.statusText}`);
            
            const data = await response.json();

            if (!isMounted) return;

            // Re-validate coordinates inside async block before usage
            if (!isValidLatLng(pickup) || !isValidLatLng(dropoff)) return;

            if (data.code === 'Ok' && data.routes && data.routes[0]) {
                 // Parse GeoJSON coordinates
                 let latlngs = data.routes[0].geometry.coordinates.map((coord: number[]) => [coord[1], coord[0]]);
                 
                 // FIX: Ensure route visually connects to markers
                 if (latlngs.length > 0) {
                     const startPoint = latlngs[0];
                     const endPoint = latlngs[latlngs.length - 1];
                     
                     // Prepend pickup if distance > epsilon
                     if (Math.abs(startPoint[0] - pickup.lat) > 0.00001 || Math.abs(startPoint[1] - pickup.lng) > 0.00001) {
                         latlngs.unshift([pickup.lat, pickup.lng]);
                     }
                     // Append dropoff if distance > epsilon
                     if (Math.abs(endPoint[0] - dropoff.lat) > 0.00001 || Math.abs(endPoint[1] - dropoff.lng) > 0.00001) {
                         latlngs.push([dropoff.lat, dropoff.lng]);
                     }
                 } else {
                     latlngs = [[pickup.lat, pickup.lng], [dropoff.lat, dropoff.lng]];
                 }

                 if (onRouteCalculated) {
                    onRouteCalculated(data.routes[0].distance, data.routes[0].duration);
                 }

                 const color = '#2563eb'; // Blue 600
                 const dashArray = '';

                 if (!markers.routeLine) {
                    markers.routeLine = L.polyline(latlngs, { 
                        color, 
                        weight: 6, 
                        opacity: 0.8, 
                        lineCap: 'square',
                        lineJoin: 'round',
                        dashArray 
                    }).addTo(map);
                } else {
                    markers.routeLine.setLatLngs(latlngs);
                    markers.routeLine.setStyle({ color, dashArray, weight: 6, opacity: 0.8 });
                }

                const bounds = L.latLngBounds(latlngs as [number, number][]);
                if (bounds.isValid()) {
                    map.flyToBounds(bounds, { 
                        padding: [80, 80], 
                        maxZoom: 15, 
                        duration: 1.5 
                    });
                }

            } else {
                throw new Error('No route found');
            }

        } catch (error) {
            console.warn("Switching to straight-line estimation:", error);
            fallbackToStraightLine();
        }
    };

    // Debounce the route drawing
    const timerId = setTimeout(() => {
        drawRoute();
    }, 200);

    return () => {
        isMounted = false;
        clearTimeout(timerId);
    };

  }, [pickup, dropoff, onRouteCalculated]);

  // Handle Driver Marker Animation
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;
    const markers = markersRef.current;

    if (isValidLatLng(driverLocation)) {
        if (!markers.driver) {
            markers.driver = L.marker([driverLocation.lat, driverLocation.lng], { 
                icon: createCarIcon(), 
                zIndexOffset: 1000 
            }).addTo(map);
        } else {
            const startLatLng = markers.driver.getLatLng();
            const startLat = startLatLng.lat;
            const startLng = startLatLng.lng;
            const targetLat = driverLocation.lat;
            const targetLng = driverLocation.lng;

            const isMovingLeft = targetLng < startLng;
            const markerEl = markers.driver.getElement();
            if (markerEl) {
                 const svg = markerEl.querySelector('.car-svg-icon') as HTMLElement;
                 if (svg) {
                     svg.style.transform = isMovingLeft ? 'scaleX(-1)' : 'scaleX(1)';
                 }
            }

            const duration = 1000;
            let startTime: number | null = null;

            const animate = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const elapsed = timestamp - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const ease = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
                const t = ease(progress);
                
                const currentLat = startLat + (targetLat - startLat) * t;
                const currentLng = startLng + (targetLng - startLng) * t;

                if (markers.driver) {
                    markers.driver.setLatLng([currentLat, currentLng]);
                }

                if (progress < 1) {
                    animationFrameId.current = requestAnimationFrame(animate);
                }
            };
            
            if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
            animationFrameId.current = requestAnimationFrame(animate);
        }
    } else {
        if (markers.driver) {
            if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
            markers.driver.remove();
            delete markers.driver;
        }
    }

    return () => {
        if (animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
        }
    };
  }, [driverLocation]);

  return (
    <>
      <style>{`
        @keyframes markerPop {
          0% { opacity: 0; transform: translate(0, 50%) scale(0.3); }
          50% { opacity: 1; transform: translate(0, 0) scale(1.1); }
          100% { opacity: 1; transform: translate(0, 0) scale(1); }
        }
        .marker-pop-in {
          animation: markerPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          transform-origin: bottom center;
        }
      `}</style>
      <div ref={mapContainerRef} className="w-full h-full relative z-0" />
    </>
  );
};

export default LiveMap;