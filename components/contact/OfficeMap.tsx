"use client";

import type { Office } from "@/config/contact";
import { cn } from "@/lib/cn";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import { useEffect, useRef } from "react";

type OfficeMapProps = {
 offices: Office[];
 center?: { lat: number; lng: number };
 zoom?: number;
 className?: string;
 singleOffice?: boolean;
 activeSlug?: string;
};

const markerIcon = L.divIcon({
 className: "fdn-map-marker",
 html: `<div style="width:32px;height:32px;background:#0d9488;border:3px solid white;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(0,0,0,0.3);"></div>`,
 iconSize: [32, 32],
 iconAnchor: [16, 32],
 popupAnchor: [0, -32],
});

function getDirectionsUrl(lat: number, lng: number) {
 return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

export default function OfficeMap({
 offices,
 center,
 zoom = 3,
 className,
 singleOffice = false,
 activeSlug,
}: OfficeMapProps) {
 const mapRef = useRef<HTMLDivElement>(null);
 const mapInstance = useRef<L.Map | null>(null);

 useEffect(() => {
 if (!mapRef.current || mapInstance.current) return;

    const defaultCenter =
      center ?? offices[0]?.coordinates ?? { lat: 23.588, lng: 58.3829 };
    const map = L.map(mapRef.current, {
 center: [defaultCenter.lat, defaultCenter.lng],
 zoom: singleOffice ? 14 : zoom,
 scrollWheelZoom: true,
 zoomControl: true,
 });

 L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
 attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
 maxZoom: 19,
 }).addTo(map);

    const clusterGroup = L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 50,
      spiderfyOnMaxZoom: true,
    });

 offices.forEach((office) => {
 const marker = L.marker([office.coordinates.lat, office.coordinates.lng], {
 icon: markerIcon,
 });

 const popupContent = `
 <div style="min-width:200px;font-family:system-ui,sans-serif;">
 <strong style="font-size:14px;color:#111;">${office.name}</strong>
 <p style="margin:4px 0 8px;font-size:12px;color:#666;">${office.city}, ${office.country}</p>
 <a href="${getDirectionsUrl(office.coordinates.lat, office.coordinates.lng)}"
 target="_blank" rel="noopener noreferrer"
 style="display:inline-block;padding:6px 12px;background:#0d9488;color:white;border-radius:999px;font-size:12px;font-weight:600;text-decoration:none;">
 Get Directions
 </a>
 </div>
 `;

 marker.bindPopup(popupContent);
 clusterGroup.addLayer(marker);
 });

 map.addLayer(clusterGroup);

 if (activeSlug) {
 const active = offices.find((o) => o.slug === activeSlug);
 if (active) {
 map.setView([active.coordinates.lat, active.coordinates.lng], 14);
 }
 } else if (offices.length === 1) {
 map.setView([offices[0].coordinates.lat, offices[0].coordinates.lng], 14);
 }

 mapInstance.current = map;

 return () => {
 map.remove();
 mapInstance.current = null;
 };
 }, [offices, center, zoom, singleOffice, activeSlug]);

 return (
 <div
 ref={mapRef}
 className={cn("relative z-0 h-full min-h-[400px] w-full rounded-2xl", className)}
 role="application"
 aria-label="Interactive office location map"
 />
 );
}
