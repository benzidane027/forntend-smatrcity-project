import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { _Location } from "./interface";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import Map from "../../../global/components/map";
import img from "../../../assets/neo2.jpeg";
import NavBar from "../../nav_bar/main";
import CardSolution from "../../../global/components/solution_card";

const levels = { numerise: true, intelligent: true, connecte: true };

interface Any {
  solution_id: string | undefined;
}
const LocationMain: React.FC = () => {
  const navigate = useNavigate();
  const [tabIndex, setTabIndex] = useState(0);
  const location = useLocation();
  const _location: _Location = location.state;
  useEffect(() => {
    console.log(_location);
  }, []);

  return (
    <Tabs
      selectedIndex={tabIndex}
      onSelect={(index) => setTabIndex(index)}
      className="p-2 m-1 rounded-4"
    >
      <TabList>
        <Tab>Statistiques</Tab>
        <Tab>Map</Tab>
      </TabList>

      <TabPanel>
        <div className="m-3">
          <div className="fw-bold">{_location.address}</div>
          <div className="fw-bold fs-2">{_location.name}</div>
          <div className="fw-bold">
            <small>{_location.description}</small>
          </div>
          <div
            className="text-center border shadow-sm rounded-4 col-sm-6 col-md-5 col-lg-3"
            style={{
              height: "200px",
              backgroundImage: `url(${img})`,
              backgroundSize: "120% 120%",
            }}
          />
          <NavBar title="Solutions " color="#0CDE08" />

          <div>
            {_location.solution_set.map((_: unknown) => (
              <CardSolution
                title={_.name}
                key={_.solution_id}
                numeriser={levels.numerise}
                intelligent={levels.intelligent}
                connecte={levels.connecte}
                click_action={() => navigate("/solutions/main", { state: _ })}
              />
            ))}
          </div>
          <NavBar title="Resource " color="#F5A503" />
          <div></div>
        </div>
      </TabPanel>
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
          <Map
            lat={_location.lat}
            lng={_location.lng}
            position={[
              { x: _location.lat, y: _location.lng, label: _location.name },
            ]}
          />
        </div>
      </TabPanel>
    </Tabs>
  );
};

export default LocationMain;
