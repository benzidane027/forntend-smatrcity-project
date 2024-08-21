import React, { FC } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

interface MapPosition {
  x: number;
  y: number;
  label:string
}

interface MapProps {
  lat: number;
  lng: number;
  zoom?: number;
  position?: MapPosition[];
}

const Map = (props: MapProps) => {
  return (
    <MapContainer
      center={[props.lat, props.lng]}
      zoom={props.zoom ?? 25}
      scrollWheelZoom={false}
      style={{ width: "100%", height: "100%" }}
      attributionControl={false}
    >
      <TileLayer url="http://{s}.tile.osm.org/{z}/{x}/{y}.png" attribution="" />
      {props.position?.map((_) => (
        <Marker position={[_.x, _.y]}>
          <Popup>
           {_.label}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};
export default Map;
