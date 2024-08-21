import { useState } from "react";
import { useLocation } from "react-router-dom";
import { _Location } from "./interface";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import Map from "../../../global/components/map";

const LocationMain: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const location = useLocation();
  const _location: _Location = location.state;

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
        <div
          className=""
          style={{
            height: "80vh",
            width: "100%",
            overflow: "hidden",
            border: "1px solid black",
          }}
        >
          <Map lat={_location.lat} lng={_location.lng} position={[{x:_location.lat, y:_location.lng,label:_location.name}]} />
        </div>
      </TabPanel>
    </Tabs>
  );
};

export default LocationMain;
