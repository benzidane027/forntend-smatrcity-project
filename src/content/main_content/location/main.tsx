import { useState } from "react";
import { useLocation } from "react-router-dom";
import { _Location } from "./interface";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import Map from "../../../global/components/map/map";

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
          <Map lat={51.505} lon={-0.09} position={[{x:51.505 , y:-0.09,label:"heloooo"}]} />
        </div>
      </TabPanel>
    </Tabs>
  );
};

export default LocationMain;
