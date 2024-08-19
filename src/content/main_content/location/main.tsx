import { useState } from "react";
import { useLocation } from "react-router-dom";
import { _Location } from "./interface";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const Map: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const location = useLocation();
  const _location: _Location = location.state;

  const position = [51.505, -0.09]

  return (
    <Tabs
      selectedIndex={tabIndex}
      onSelect={(index) => setTabIndex(index)}
      className="p-2"
    >
      <TabList>
        <Tab>Statistiques</Tab>
        <Tab>Map</Tab>
      </TabList>
      <TabPanel></TabPanel>
      <TabPanel>
        {/* <MapContainer >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">smart city</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              A pretty CSS3 popup. <br /> Easily customizable.
            </Popup>
          </Marker>
        </MapContainer> */}
      </TabPanel>
    </Tabs>
  );
};

export default Map;
