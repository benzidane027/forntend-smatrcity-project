import { useState, useEffect, CSSProperties } from "react";
import img from "../../../assets/neo2.jpeg";
import { BeatLoader } from "react-spinners";

enum state {
  LOADING,
  SUCCESS,
  ERROR,
}
interface _Location {
  address: string;
  description: string;
  lat: number;
  lng: number;
  location_id: number;
  name: string;
  parent_id: number;
  shared_with: number[];
  username: object[];
}
const Location: React.FC = () => {
  const [fetchingState, setFetchingState] = useState<state>(state.LOADING);
  const [Data, setData] = useState<Array<_Location>>([]);

  useEffect(() => {
    const url = `${import.meta.env.VITE_API_HOST}:${
      import.meta.env.VITE_API_PORT
    }/api/location/`;
    const apiAccess = `Bearer ${import.meta.env.VITE_TEMP_ACCESS}`;
    fetch(url, {
      headers: {
        Authorization: apiAccess,
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          setFetchingState(state.ERROR);
          throw new Error("Network response was not ok " + response.statusText);
        }
        return response.json(); // Parse the JSON response into a JavaScript object
      })
      .then((data) => {
        //console.log(data);
        setFetchingState(state.SUCCESS);
        setData(data.locations);
      })
      .catch((error) => {
        setFetchingState(state.ERROR);
        console.error("There was a problem with the fetch operation:", error);
      });
  }, []);
  return (
    <div className="container mt-4" style={{ height: "min(100vh - 150px)" }}>
      {fetchingState != state.SUCCESS ? (
        <div className="d-flex justify-content-center">
          <BeatLoader
            color="rgba(0,0,255,0.9)"
            loading={true}
            size={20}
          />
        </div>
      ) : (
        <div className="row row-cols-sm-1 row-cols-md-2 row-cols-lg-4">
          {Data.map((_: _Location) => (
            <div className="col p-2 mb-3" key={_.location_id}>
              <div
                className="text-center border shadow-sm rounded-4 "
                style={{
                  height: "200px",
                  backgroundImage: `url(${img})`,
                  backgroundSize: "120% 120%",
                }}
              >
                <div
                  className="w-100 h-100 rounded-4 d-flex flex-column justify-content-center"
                  style={{
                    textShadow: "1px 1px 10px rgba(0, 0, 0, 0.8)",
                    backgroundImage:
                      "linear-gradient(to left, transparent,transparent 10%,transparent , rgba(255,255,0,0.8) ) ",
                  }}
                >
                  <p className="text-white fw-bold fs-6">{_.address}</p>
                  <p className="text-white fw-bolder fs-4">{_.name}</p>
                  <p className="text-white fw-bold fs-6">{_.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Location;
