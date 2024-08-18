import { useState, useEffect } from "react";
import img from "../../../assets/neo2.jpeg";

enum state {
  LOADING,
  SUCCESS,
  ERROR,
}
const Location: React.FC = () => {
  const [fetchingState, setFetchingState] = useState<state>(state.LOADING);
  const [Data, setData] = useState([]);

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
        setFetchingState(state.SUCCESS);
        setData(data);
      })
      .catch((error) => {
        setFetchingState(state.ERROR);
        console.error("There was a problem with the fetch operation:", error);
      });
  }, []);
  return (
    <div className="container mt-4" style={{ height: "min(100vh - 150px)" }}>
      <div className="row row-cols-sm-1 row-cols-md-2 row-cols-lg-4">
        {[1, 2, 3, 4, 5].map((_) => (
          <div className="col p-2 mb-3">
            <div
              className="text-center border shadow-sm rounded-4"
              style={{
                height: "200px",
                backgroundImage: `url(${img})`,
                backgroundSize: "120% 120%",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div
              className=""
                style={{
                  borderRadius:"15px",
                  backgroundSize: "100% 100%",
                  backgroundRepeat: "no-repeat",
                  height: "100%",
                  width: "100%",
                  backgroundImage:
                    "linear-gradient(to left, transparent, rgba(255,255,0,0.5))",
                }}
              >
                hellow
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Location;
